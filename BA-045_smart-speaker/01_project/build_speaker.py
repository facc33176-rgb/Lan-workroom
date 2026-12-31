# 用法：python build_speaker.py（Blender 5.2 的 bpy，或 blender -b -P build_speaker.py），重新生成 smart_speaker.blend
# 智能音箱 · 声波环绕，灯环随节拍变化。全部几何体与材质由本脚本原创生成，无第三方素材。
import bpy,bmesh,math,random,sys,time,os
from mathutils import Vector,Matrix
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); FPS=24; R=.048
random.seed(7); bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
S=bpy.context.scene; S.render.fps=FPS; S.unit_settings.system='METRIC'
def col(n):
    c=bpy.data.collections.new(n); S.collection.children.link(c); return c
PROD,SET,LGT,CAM,WAVE=[col(n) for n in('PRODUCT','SET','LIGHTS','CAMERAS','SOUND_WAVES')]
def add(o,c): c.objects.link(o); return o
def mat(n,c,rough=.4,metal=0,bump=None,**kw):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    for k,v in kw.items(): b.inputs[k.replace('_',' ')].default_value=v
    if bump:
        sc,st,stretch=bump; tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch
        nz=t.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=sc; nz.inputs['Detail'].default_value=3
        bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=.0002
        t.links.new(tc.outputs['Object'],mp.inputs['Vector']); t.links.new(mp.outputs[0],nz.inputs['Vector']); t.links.new(nz.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def lathe(name,prof,m,seg=128,ridge=0,ridges=0):
    bm=bmesh.new(); rings=[]
    for r,z in prof:
        rings.append([bm.verts.new(((r+(ridge if ridges and (i*ridges*2//seg)%2 else 0))*math.cos(2*math.pi*i/seg),(r+(ridge if ridges and (i*ridges*2//seg)%2 else 0))*math.sin(2*math.pi*i/seg),z)) for i in range(seg)])
    for a,b in zip(rings,rings[1:]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1]); bm.normal_update()
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(38)); me.materials.append(m)
    return add(bpy.data.objects.new(name,me),PROD)
def arc(cx,cz,r,a0,a1,n=8): return [(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cz+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
FLOOR=mat('Set_Floor',(.03,.034,.034),.22)

BPM=120; BEAT=FPS*60//BPM; TOTAL=36*FPS; H=.150
PLASTIC=mat('Cap_SoftTouch',(.012,.013,.015),.38,0,(3000,.12,(1,1,1))); METAL=mat('Trim_Anodized',(.62,.60,.57),.22,1); RUBBER=mat('Foot_Rubber',(.015,.015,.015),.75)
FAB=mat('Fabric_Knit',(.10,.12,.15),.85,0,None,Sheen_Weight=.12)
t=FAB.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; g=N.new('ShaderNodeNewGeometry'); tc=N.new('ShaderNodeTexCoord'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'],sx.inputs[0])
def M(op,a,b=None):
    m=N.new('ShaderNodeMath'); m.operation=op
    for i,v in enumerate((a,b)):
        if v is None: continue
        if isinstance(v,(int,float)): m.inputs[i].default_value=v
        else: L.new(v,m.inputs[i])
    return m.outputs[0]
ang=M('ARCTAN2',sx.outputs[1],sx.outputs[0]); row=M('MULTIPLY',sx.outputs[2],2*math.pi/.0019); u=M('MULTIPLY',ang,190)
h=M('MULTIPLY',M('ABSOLUTE',M('SINE',M('ADD',u,M('MULTIPLY',M('SINE',row),.9)))),M('ADD',M('MULTIPLY',M('COSINE',row),.25),.75))
bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.8; bp.inputs['Distance'].default_value=.0004; L.new(h,bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(h,mx.inputs[0]); mx.inputs[6].default_value=(.006,.008,.012,1); mx.inputs[7].default_value=(.075,.09,.115,1); L.new(mx.outputs[2],b.inputs['Base Color'])
def ripple(z):
    k=(z-.0115)/(H-.0255); return .0029*max(0,1-k)**.9*min(1,k/.05)*(math.cos(2*math.pi*(z-.0115)/.0125)-1)*.5
lathe('Foot',[(.040,0),(.0405,.003)],RUBBER); lathe('Trim_Bottom',[(.043,.003)]+arc(R-.0025,.0045,.0015,-90,0,5)+[(R-.0012,.008)],METAL)
lathe('Grille_Fabric',arc(R-.002,.0095,.002,-90,0,5)+[(R+ripple(z),z) for z in [.0115+i*(H-.0255)/150 for i in range(151)]]+arc(R-.002,H-.012,.002,0,90,5),FAB,seg=192)
lathe('Trim_Top',[(R-.0035,H-.0105)]+arc(R-.0022,H-.0095,.0012,-60,60,6)+[(R-.0035,H-.0085)],METAL)
cap=lathe('Cap',[(R-.0035,H-.0085)]+arc(R-.0045,H-.0060,.0014,0,48,6)+arc(.0390,H-.0006,.0014,48,90,4)+[(.0372,H+.0008),(.0370,H+.0002),(.0342,H+.0002),(.0340,H+.0010)],PLASTIC)
dial=lathe('Volume_Dial',[(.0325,H+.0008)]+arc(.0312,H+.0045,.0012,0,90,6)+[(.026,H+.0052),(0.0005,H+.0044)],PLASTIC,seg=240,ridge=.0004,ridges=60)
notch=lathe('Dial_Notch',[(.0011,H+.0050),(.0011,H+.0056),(.0008,H+.0058)],METAL,seg=32); notch.location=(0,-.0235,0)
# 旋钮用骨骼驱动
arm=bpy.data.armatures.new('Speaker_Rig'); rig=add(bpy.data.objects.new('Speaker_Rig',arm),PROD); bpy.context.view_layer.objects.active=rig; bpy.ops.object.mode_set(mode='EDIT')
eb=arm.edit_bones.new('Dial'); eb.head=(0,0,H); eb.tail=(0,0,H+.03); bpy.ops.object.mode_set(mode='OBJECT'); rig.hide_render=True
for o in(dial,notch):
    vg=o.vertex_groups.new(name='Dial'); vg.add(range(len(o.data.vertices)),1,'REPLACE'); o.parent=rig; o.modifiers.new('Rig','ARMATURE').object=rig
pb=rig.pose.bones['Dial']; pb.rotation_mode='XYZ'
# 灯环：72 段，level 越高从正面向两侧点亮越多
bm=bmesh.new(); lay=bm.faces.layers.float.new('pos'); SEG=72
_a,_b=Vector((R-.0045+.0014*math.cos(math.radians(48)),H-.0060+.0014*math.sin(math.radians(48)))),Vector((.0390+.0014*math.cos(math.radians(48)),H-.0006+.0014*math.sin(math.radians(48))))
_n=Vector((_a.y-_b.y,_b.x-_a.x)); _n=(_n if _n.x>0 else -_n).normalized()
LED=[_a.lerp(_b,.16)-_n*.0002,_a.lerp(_b,.16)+_n*.0004,_a.lerp(_b,.84)+_n*.0004,_a.lerp(_b,.84)-_n*.0002]
for i in range(SEG):
    for a0 in [2*math.pi*(i+.12)/SEG]:
        a1=a0+2*math.pi*.76/SEG; n=4
        q=[[bm.verts.new((rr*math.cos(a0+(a1-a0)*k/n),rr*math.sin(a0+(a1-a0)*k/n),zz)) for k in range(n+1)] for rr,zz in LED]
        am=(a0+a1)/2+math.pi/2; d=abs(math.atan2(math.sin(am),math.cos(am)))/math.pi
        for A,B in zip(q,q[1:]):
            for k in range(n): f=bm.faces.new((A[k],A[k+1],B[k+1],B[k])); f[lay]=d
me=bpy.data.meshes.new('LED_Ring'); bm.to_mesh(me); bm.free(); led=bpy.data.materials.new('LED_Emission'); led.use_nodes=True; me.materials.append(led); add(bpy.data.objects.new('LED_Ring',me),PROD)
t=led.node_tree; N=t.nodes; L=t.links; N.clear(); at=N.new('ShaderNodeAttribute'); at.attribute_name='pos'; lv=N.new('ShaderNodeValue'); lv.name=lv.label='Beat_Level'
on=N.new('ShaderNodeMapRange'); on.interpolation_type='SMOOTHSTEP'; L.new(M('SUBTRACT',lv.outputs[0],at.outputs['Fac']),on.inputs[0]); on.inputs[1].default_value=-.05; on.inputs[2].default_value=.06; on.inputs[3].default_value=.12; on.inputs[4].default_value=2.8
cr=N.new('ShaderNodeValToRGB'); L.new(at.outputs['Fac'],cr.inputs[0]); cr.color_ramp.elements[0].color=(.008,.60,.82,1); cr.color_ramp.elements[1].color=(1,.05,.30,1); em=N.new('ShaderNodeEmission'); L.new(cr.outputs[0],em.inputs[0]); L.new(on.outputs[0],em.inputs[1]); mo=N.new('ShaderNodeOutputMaterial'); L.new(em.outputs[0],mo.inputs[0])
# 声波：每拍一圈，重拍更亮；四个圆环轮流
wm=bpy.data.materials.new('SoundWave'); wm.use_nodes=True; t=wm.node_tree; N=t.nodes; L=t.links; N.clear(); oi=N.new('ShaderNodeObjectInfo'); em=N.new('ShaderNodeEmission'); L.new(oi.outputs['Color'],em.inputs[0]); em.inputs[1].default_value=3.2
tr=N.new('ShaderNodeBsdfTransparent'); ms=N.new('ShaderNodeMixShader'); ta=N.new('ShaderNodeAttribute'); ta.attribute_name='tail'; L.new(M('MULTIPLY',oi.outputs['Alpha'],ta.outputs['Fac']),ms.inputs[0]); L.new(tr.outputs[0],ms.inputs[1]); L.new(em.outputs[0],ms.inputs[2]); mo=N.new('ShaderNodeOutputMaterial'); L.new(ms.outputs[0],mo.inputs[0])
bm=bmesh.new(); wl=bm.faces.layers.float.new('tail'); A=720; Bn=6
for q in range(5):
    rad=1-.052*q; tb=.0036*(1-.13*q); g=[]
    for i in range(A):
        th=2*math.pi*i/A; z=.025*math.sin(30*th)*(.5+.5*math.cos(3*th+.5*q))**2*(1-.12*q)
        g.append([bm.verts.new(((rad+tb*math.cos(2*math.pi*j/Bn))*math.cos(th),(rad+tb*math.cos(2*math.pi*j/Bn))*math.sin(th),z+tb*math.sin(2*math.pi*j/Bn))) for j in range(Bn)])
    for i in range(A):
        for j in range(Bn): f=bm.faces.new((g[i][j],g[(i+1)%A][j],g[(i+1)%A][(j+1)%Bn],g[i][(j+1)%Bn])); f[wl]=(1-.2*q)**1.5
wme=bpy.data.meshes.new('Wave'); bm.to_mesh(wme); bm.free(); wme.shade_smooth(); wme.materials.append(wm)
waves=[add(bpy.data.objects.new(f'Wave_{i}',wme),WAVE) for i in range(4)]
for w_ in waves: w_.visible_shadow=False
lvl=lv.outputs[0]; GL=[]; lvl.default_value=-.06; lvl.keyframe_insert('default_value',frame=1); LIFE=BEAT*3
for k in range(TOTAL//BEAT+1):
    f0=1+k*BEAT; hit=[1,.55,.8,.62][k%4]*(.25 if k<4 else 1)
    lvl.default_value=hit; lvl.keyframe_insert('default_value',frame=f0+1); lvl.default_value=.10; lvl.keyframe_insert('default_value',frame=f0+BEAT-1)
    GL.append((f0,hit)); o=waves[k%4]; o.location=(0,0,.050+.022*(k%3)); o.keyframe_insert('location',frame=f0)
    c=(.12,.7,1) if k%2==0 else (1,.28,.5)
    for df,sc,al in((0,R*1.0,0),(3,R*1.6,.95*hit),(LIFE,.37,0)):
        o.scale=(sc,)*3; o.keyframe_insert('scale',frame=f0+df); o.color=(*c,al); o.keyframe_insert('color',frame=f0+df)
bm=bmesh.new(); W=4.0; prof=[(-1.2,0),(.45,0)]+[(.45+.25*math.sin(math.radians(a)),.25-.25*math.cos(math.radians(a))) for a in range(9,91,9)]+[(.70,1.5)]
vs=[[bm.verts.new((x,y,z-.0001)) for y,z in prof] for x in(-W,W)]
for i in range(len(prof)-1): bm.faces.new((vs[0][i],vs[1][i],vs[1][i+1],vs[0][i+1]))
me=bpy.data.meshes.new('Cyclorama'); bm.to_mesh(me); bm.free(); me.shade_smooth(); me.materials.append(FLOOR); add(bpy.data.objects.new('Cyclorama',me),SET)
w=bpy.data.worlds.new('World'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.6,.65,1); w.node_tree.nodes['Background'].inputs[1].default_value=.02
def empty(n,loc,c): o=add(bpy.data.objects.new(n,None),c); o.location=loc; o.empty_display_size=.03; return o
def track(o,t): k=o.constraints.new('TRACK_TO'); k.target=t; k.track_axis='TRACK_NEGATIVE_Z'; k.up_axis='UP_Y'
aim=empty('Light_Aim',(0,0,.09),LGT)
def area(n,loc,sx,sy,e,c,parent=None):
    l=bpy.data.lights.new(n,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=c; o=add(bpy.data.objects.new(n,l),LGT); o.location=loc; track(o,aim); o.parent=parent; return o
key=area('Key_Softbox',(-.62,-.12,.30),.14,.62,1.7,(1,.93,.86)); rim=area('Rim_Strip',(.50,.34,.40),.07,.6,6,(.75,.88,1)); rim.data.spread=math.radians(55); top=area('Top_Soft',(0,.05,.80),.5,.35,1.5,(1,1,1))
glow=area('Back_Glow',(0,.30,.22),.25,.25,3.4,(.30,.48,.95)); glow.constraints.clear(); glow.rotation_euler=(math.radians(100),0,0)
sw=empty('Sweep_Rig',(0,0,.09),LGT); sweep=area('Sweep_Strip',(0,-.55,.10),.045,.6,3.6,(1,.97,.92),sw)

SH=[('S01_wake',6,(0,-.034,H-.004),(0,-.026,H-.006),.17,.21,.205,.225,-30,10,80,9,-95,40),
('S02_orbit',8,(0,0,.080),(0,0,.080),.60,.53,.23,.25,-55,45,48,11,-70,95),
('S03_fabric',5,(0,-.045,.035),(0,-.043,.134),.20,.20,.075,.185,28,-6,80,9,90,-60),
('S04_ring_top',6,(0,0,H),(0,0,H),.05,.02,.55,.46,-40,35,50,8,-60,90),
('S05_wave_low',6,(0,0,.085),(0,0,.088),.50,.44,.030,.055,35,-10,36,20,80,-70),
('S06_hero',5,(0,0,.082),(0,0,.080),.50,.66,.19,.20,-14,0,46,11,-60,20)]
f=1; info=[]; sw.rotation_mode='XYZ'
for n,sec,t0,t1,r0,r1,h0,h1,a0,a1,lens,fs,s0,s1 in SH:
    e=f+sec*FPS-1; cd=bpy.data.cameras.new(n); c=add(bpy.data.objects.new('CAM_'+n,cd),CAM); tg=empty('AIM_'+n,t0,CAM); rg=empty('RIG_'+n,(0,0,0),CAM)
    cd.lens=lens; cd.clip_start=.005; c.parent=rg; track(c,tg); cd.dof.use_dof=True; cd.dof.focus_distance=1; cd.dof.aperture_fstop=fs
    for fr,t,r,h,a,s in((f,t0,r0,h0,a0,s0),(e,t1,r1,h1,a1,s1)):
        tg.location=t; tg.keyframe_insert('location',frame=fr); c.location=(0,-r,h); c.keyframe_insert('location',frame=fr)
        rg.rotation_euler=(0,0,math.radians(a)); rg.keyframe_insert('rotation_euler',index=2,frame=fr); sw.rotation_euler=(0,0,math.radians(s)); sw.keyframe_insert('rotation_euler',index=2,frame=fr)
        cd.dof.focus_distance=max(.05,(Vector((0,-r,h))-Vector((0,0,t[2]))).length-R*.95); cd.dof.keyframe_insert('focus_distance',frame=fr)
    m=S.timeline_markers.new(n,frame=f); m.camera=c; info.append((n,f,e)); f=e+1

for w_ in waves:
    for fr,hd in((1,False),(info[2][1],True),(info[3][1],False)): w_.hide_render=hd; w_.keyframe_insert('hide_render',frame=fr)
for fr,a in((1,0),(6*FPS,0),(6*FPS+19*FPS,0),(6*FPS+25*FPS,110),(TOTAL,110)): pb.rotation_euler=(0,math.radians(a),0); pb.keyframe_insert('rotation_euler',frame=fr)

for f0,hit in GL:
    for df,e in((1,2.2+2.6*hit),(BEAT-1,2.2)): glow.data.energy=e; glow.data.keyframe_insert('energy',frame=f0+df)
for o in LGT.objects:
    if o.type=='LIGHT': o.visible_camera=False
for fr,e in((1,.25),(84,3.6)): sweep.data.energy=e; sweep.data.keyframe_insert('energy',frame=fr)   # 开场由暗到亮
for fr,e in((1,.35),(84,1.7)): key.data.energy=e; key.data.keyframe_insert('energy',frame=fr)
for fr,e in((1,.5),(84,6),(144,6),(145,.08),(163,.2),(181,1.2),(205,6)): rim.data.energy=e; rim.data.keyframe_insert('energy',frame=fr)   # 第二镜开场机位正对反光，先压暗再恢复，顶盖不过曝
for k in [k for l in rim.data.animation_data.action.layers for st in l.strips for cb in st.channelbags for fc in cb.fcurves for k in fc.keyframe_points if round(k.co.x)==144]: k.interpolation='CONSTANT'
for fr,e in((1,.4),(84,1.5)): top.data.energy=e; top.data.keyframe_insert('energy',frame=fr)
# 扫光只照产品，不在地面留白斑
sweep.light_linking.receiver_collection=PROD
rim.light_linking.receiver_collection=PROD; top.light_linking.receiver_collection=PROD
topf=area('Top_Floor',(0,.05,.80),.5,.35,2.6,(1,1,1)); topf.light_linking.receiver_collection=SET
key.light_linking.receiver_collection=PROD; keyf=area('Key_Floor',(-.62,-.30,.34),.26,.62,3.2,(1,.93,.86)); keyf.light_linking.receiver_collection=SET; keyf.visible_camera=False
for o in (topf,glow,keyf): o.visible_glossy=False   # 背景和地面不映出灯的方块
topf.visible_camera=False
S.frame_start=1; S.frame_end=f-1; S.camera=bpy.data.objects['CAM_'+SH[0][0]]
r=S.render; r.engine='CYCLES'; r.image_settings.file_format='PNG'; r.use_persistent_data=True
S.cycles.device='CPU'; S.cycles.use_denoising=True; S.cycles.denoising_prefilter='FAST'; S.cycles.denoising_quality='BALANCED'; S.cycles.use_adaptive_sampling=True; S.cycles.max_bounces=6; S.cycles.transparent_max_bounces=128; S.cycles.caustics_reflective=S.cycles.caustics_refractive=False
S.view_settings.view_transform='AgX'
try: S.view_settings.look='AgX - Medium High Contrast'
except Exception as x: print('look',x)
cg=bpy.data.node_groups.new('Bloom_Comp','CompositorNodeTree'); S.compositing_node_group=cg; cg.interface.new_socket('Image',in_out='OUTPUT',socket_type='NodeSocketColor')
rl=cg.nodes.new('CompositorNodeRLayers'); gl=cg.nodes.new('CompositorNodeGlare'); go=cg.nodes.new('NodeGroupOutput')
gl.inputs['Type'].default_value='Bloom'; gl.inputs['Quality'].default_value='Medium'; gl.inputs['Threshold'].default_value=1.2; gl.inputs['Strength'].default_value=.55; gl.inputs['Size'].default_value=.55
cg.links.new(rl.outputs['Image'],gl.inputs['Image']); cg.links.new(gl.outputs['Image'],go.inputs[0]); gl.location=(300,0); go.location=(600,0)
# 输出设置与配乐（时间轴上能直接听着对拍）
r.resolution_x,r.resolution_y=1920,1080; r.resolution_percentage=100; S.cycles.samples=16
r.image_settings.file_format='OPEN_EXR'; r.image_settings.color_depth='16'; r.image_settings.exr_codec='DWAA'; r.use_sequencer=False
bpy.context.preferences.filepaths.save_version=0; bl=os.path.join(ROOT,'01_project','smart_speaker.blend'); r.filepath='//../04_render/frame_####'
bpy.ops.wm.save_as_mainfile(filepath=bl)
snd=S.sequence_editor_create().strips.new_sound('Music_120BPM',os.path.join(ROOT,'06_audio','music_120bpm.wav'),1,1); snd.sound.filepath='//../06_audio/music_120bpm.wav'
S.sync_mode='AUDIO_SYNC'; bpy.data.orphans_purge(do_recursive=True)
bpy.context.preferences.filepaths.save_version=0; bpy.ops.file.make_paths_relative(); bpy.ops.wm.save_as_mainfile(filepath=bl,compress=True); print('RESULT saved',info,snd.sound.filepath)
