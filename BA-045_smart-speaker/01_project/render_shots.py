# 从 smart_speaker.blend 逐帧渲染，每镜一个子目录；已有的帧跳过，断了再跑一次就接着渲。
# 用法：python render_shots.py [输出目录] [帧号,帧号…]   不写帧号＝全部 864 帧
import bpy,os,sys,time
H=os.path.dirname(os.path.abspath(__file__)); a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
bpy.ops.wm.open_mainfile(filepath=os.path.join(H,'smart_speaker.blend')); S=bpy.context.scene
out=os.path.abspath(a[0]) if a else os.path.join(os.path.dirname(H),'04_render')
mk=sorted(S.timeline_markers,key=lambda m:m.frame); rng=[(m.name,m.frame,(mk[i+1].frame-1 if i+1<len(mk) else S.frame_end)) for i,m in enumerate(mk)]
fr=[int(x) for x in a[1].split(',')] if len(a)>1 else [f for _,s,e in rng for f in(s,(s+e)//2,e)]+list(range(S.frame_start,S.frame_end+1))
for f in fr:
    n=next(n for n,s,e in rng if s<=f<=e); p=os.path.join(out,n,f'{n}_{f:04d}.exr')
    if os.path.exists(p): continue
    t=time.time(); os.makedirs(os.path.dirname(p),exist_ok=True); S.frame_set(f); S.render.filepath=p[:-4]+'.part.exr'; bpy.ops.render.render(write_still=True); os.replace(S.render.filepath,p); print('RESULT',f,n,round(time.time()-t,1),flush=True)
print('RESULT all done',flush=True)
