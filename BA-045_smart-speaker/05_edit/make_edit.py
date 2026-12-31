# 逐帧 EXR → 成片、逐镜小样、联系表。用法：python make_edit.py（需要 bpy 5.2 和 ffmpeg；中间 PNG 放临时目录，用完删掉）
# EXR 是线性画面；用工程同一套色彩管理（AgX / Medium High Contrast）转成 PNG，再由 FFmpeg 封装。没有使用 AE、PR、达芬奇。
import bpy,os,subprocess as sp,tempfile,csv,shutil,sys
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T=os.environ.get('EDIT_TMP') or tempfile.mkdtemp(); os.makedirs(T,exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=os.path.join(H,'01_project','smart_speaker.blend')); S=bpy.context.scene; i=S.render.image_settings; i.file_format='PNG'; i.color_mode='RGB'; i.color_depth='8'; i.compression=15
sh=list(csv.DictReader(open(os.path.join(H,'shotlist.csv'),encoding='utf-8-sig')))
for s in sh:
    for f in range(int(s['start_frame']),int(s['end_frame'])+1):
        p=f'{T}/{f:04d}.png'
        if os.path.exists(p): continue
        im=bpy.data.images.load(os.path.join(H,'04_render',s['shot'],f"{s['shot']}_{f:04d}.exr")); im.save_render(p+'.tmp.png',scene=S); os.replace(p+'.tmp.png',p); bpy.data.images.remove(im)
def ff(*a): sp.run(['ffmpeg','-v','error','-y',*map(str,a)],check=True)
C=['-c:v','libx264','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709']
ff('-framerate',24,'-i',f'{T}/%04d.png','-i',f'{H}/06_audio/music_120bpm.wav',*C,'-crf',14,'-preset','slow','-c:a','aac','-b:a','256k','-t',36,'-movflags','+faststart',f'{H}/07_output/smart_speaker_36s_1080p24.mp4')
for s in sh:
    a,e=int(s['start_frame']),int(s['end_frame']); m=(a+e)//2
    ff('-framerate',24,'-start_number',a,'-i',f'{T}/%04d.png','-ss',(a-1)/24,'-i',f'{H}/06_audio/music_120bpm.wav','-frames:v',e-a+1,'-t',(e-a+1)/24,'-c:v','libx264','-pix_fmt','yuv420p','-vf','scale=960:540','-crf',27,'-c:a','aac','-b:a','96k',f"{H}/08_preview/{s['shot']}_low.mp4")
    ff(*sum((['-i',f'{T}/{x:04d}.png'] for x in(a,m,e)),[]),'-filter_complex','[0]scale=960:540[a];[1]scale=960:540[b];[2]scale=960:540[c];[a][b][c]hstack=3','-q:v',2,'-frames:v',1,f"{H}/08_preview/{s['shot']}_contact.jpg")
ff(*sum((['-i',f"{H}/08_preview/{s['shot']}_contact.jpg"] for s in sh),[]),'-filter_complex','vstack=6,scale=1920:-1','-q:v',2,'-frames:v',1,f'{H}/08_preview/contact_all.jpg')
if not os.environ.get('EDIT_TMP'): shutil.rmtree(T)
print('RESULT edit done')
