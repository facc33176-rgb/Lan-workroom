# 工程自检。用法：python verify.py（装了 bpy 5.2 的 Python），或 blender -b -P verify.py
# 只读，不改任何文件。最后一行 RESULT: PASS / FAIL。
import bpy,os,sys,csv,json,hashlib
H=os.path.dirname(os.path.abspath(__file__)); bad=[]
def ck(n,ok,v=''): print(('PASS ' if ok else 'FAIL ')+n,v); ok or bad.append(n)
bpy.ops.wm.open_mainfile(filepath=os.path.join(H,'01_project','smart_speaker.blend')); S=bpy.context.scene; D=bpy.data; r=S.render
print('Blender',bpy.app.version_string,'| 工程保存版本','.'.join(map(str,D.version)))
paths=bpy.utils.blend_paths(absolute=True,packed=False,local=False); miss=[p for p in paths if not os.path.exists(p)]
raw=bpy.utils.blend_paths(absolute=False,packed=False,local=False)
ck('缺失外部文件 = 0',not miss,miss or f'外部文件 {len(paths)} 个：{raw}'); ck('外部路径全部为 // 相对路径',all(p.startswith('//') for p in raw))
ck('链接库 = 0',len(D.libraries)==0); ck('图片贴图 = 0（材质全为程序化）',not [i for i in D.images if i.source=='FILE'])
ck('外部字体 = 0',not [f for f in D.fonts if f.filepath!='<builtin>'])
sims=[(o.name,m.type) for o in D.objects for m in o.modifiers if m.type in('CLOTH','FLUID','SOFT_BODY','DYNAMIC_PAINT','PARTICLE_SYSTEM','NODES')]+([('scene','RIGID_BODY')] if S.rigidbody_world else [])
ck('未烘焙仿真 = 0',not sims,sims); ms=[o for o in D.objects if o.type=='MESH']
ck('没有材质的网格 = 0',not [o.name for o in ms if not o.data.materials or not all(o.data.materials)],f'网格 {len(ms)}，材质 {len(D.materials)}')
ck('无用数据块 = 0',not [x.name for c in(D.meshes,D.materials,D.objects,D.actions,D.node_groups,D.cameras,D.lights) for x in c if x.users==0])
ck('分辨率 1920x1080 / 24 fps / 1–864 帧',(r.resolution_x,r.resolution_y,r.resolution_percentage,r.fps,S.frame_start,S.frame_end)==(1920,1080,100,24,1,864))
print('     采样',S.cycles.samples,'| 色彩管理',S.view_settings.view_transform,'/',S.view_settings.look,'| 输出',r.filepath)
def keys(*ids):
    s=set()
    for i in ids:
        ad=i and i.animation_data
        if ad and ad.action:
            for l in ad.action.layers:
                for st in l.strips:
                    for b in st.channelbags:
                        if b.slot==ad.action_slot:
                            for fc in b.fcurves: s|={(fc.data_path,fc.array_index,k.co.x) for k in fc.keyframe_points}
    return len(s)
mk=sorted(S.timeline_markers,key=lambda m:m.frame); shots=[]
for i,m in enumerate(mk):
    e=mk[i+1].frame-1 if i+1<len(mk) else S.frame_end; c=m.camera; S.frame_set(m.frame); p0=c.matrix_world.copy(); S.frame_set(e); mv=(c.matrix_world.translation-p0.translation).length
    k=keys(c,c.data,c.parent,c.constraints[0].target); shots.append((m.name,m.frame,e)); ck(f'{m.name} 相机有动画',k>0 and mv>1e-3,f'{c.name}，帧 {m.frame}–{e}，关键帧 {k}，机位移动 {mv*100:.1f} cm')
rig=D.objects['Speaker_Rig']; ck('旋钮由骨骼驱动',keys(rig)>0,f'骨骼 {[b.name for b in rig.pose.bones]}，关键帧 {keys(rig)}')
# 拍点：Beat_Level 在每拍第 2 帧到峰值
nt=D.materials['LED_Emission'].node_tree; fc=[f for l in nt.animation_data.action.layers for st in l.strips for b in st.channelbags for f in b.fcurves if 'Beat_Level' in f.data_path or 'Value' in f.data_path][0]
pk=[]
for b in range(72):
    f0=1+12*b; v=[fc.evaluate(f) for f in range(f0,f0+12)]; pk.append(f0+1 if v[1]>=max(v)-1e-6 else f0+v.index(max(v)))
ck('72 拍：灯环峰值都在该拍第 2 帧',all(p==2+12*b for b,p in enumerate(pk)))
if '--beats' in sys.argv:
    with open(os.path.join(H,'08_preview','beat_table.csv'),'w',newline='',encoding='utf-8-sig') as f:
        w=csv.writer(f); w.writerow(['拍','小节','小节内第几拍','起始帧','音乐时间(秒)','灯环峰值帧','峰值强度','镜头']); [w.writerow([b+1,b//4+1,b%4+1,1+12*b,f'{b*.5:.1f}',pk[b],round(fc.evaluate(pk[b]),3),next(n for n,s,e in shots if s<=1+12*b<=e)]) for b in range(72)]
sc=list(csv.DictReader(open(os.path.join(H,'shotlist.csv'),encoding='utf-8-sig'))) if os.path.exists(os.path.join(H,'shotlist.csv')) else []
ck('分镜表与时间轴一致',[(x['shot'],int(x['start_frame']),int(x['end_frame'])) for x in sc]==shots)
n=0
for s,a,e in shots:
    d=os.path.join(H,'04_render',s); g=sorted(os.listdir(d)) if os.path.isdir(d) else []; n+=len(g); ck(f'04_render/{s} 帧连续',g==[f'{s}_{f:04d}.exr' for f in range(a,e+1)],f'{len(g)} 帧')
ck('逐帧共 864 张',n==864,n); mp=os.path.join(H,'manifest.json')
if os.path.exists(mp):
    M=json.load(open(mp,encoding='utf-8')); x=[f['path'] for f in M['files'] if not os.path.exists(os.path.join(H,f['path'])) or hashlib.sha256(open(os.path.join(H,f['path']),'rb').read()).hexdigest()!=f['sha256']]
    ck('manifest 里每个文件 SHA-256 一致',not x,f"{len(M['files'])} 个文件 {x[:5]}")
else: ck('manifest.json 存在',False)
print('RESULT:','FAIL '+str(bad) if bad else 'PASS')
