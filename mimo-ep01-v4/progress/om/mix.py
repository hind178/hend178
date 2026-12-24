# Mix: narration (base, untouched) + ElevenLabs SFX placed at scene times (no code-generated audio).
import subprocess, sys
ep = sys.argv[1]; video = sys.argv[2]; out = sys.argv[3]
EV = {
 '1': [('keys', 1.0, -10), ('buzz', 46.9, -12), ('tap', 60.1, -14), ('keys', 38.6, -12), ('keys', 89.6, -10), ('tap', 92.3, -14), ('tap', 95.2, -14)],
 '2': [('keys', 16.2, -12), ('keys', 25.8, -10), ('door', 32.9, -9), ('tap', 47.9, -14), ('ring', 56.6, -15), ('ring', 58.7, -13), ('ring', 62.7, -18), ('buzz', 67.0, -13), ('ring', 69.0, -16)],
}[ep]
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',video]).decode())
args = ['ffmpeg','-y','-v','error','-i',video,'-i',f'public/om/ep{ep}.mp3','-stream_loop','-1','-i','public/om/room.mp3']
fl = [f'[2:a]atrim=0:{dur},volume=-30dB,aformat=channel_layouts=stereo[rt]']
labels = ['[rt]']
for i,(n,t,db) in enumerate(EV):
    args += ['-i', f'public/om/{n}.mp3']
    fl.append(f'[{i+3}:a]volume={db}dB,adelay={int(t*1000)}|{int(t*1000)},aformat=channel_layouts=stereo[s{i}]'); labels.append(f'[s{i}]')
fl.append(f'{"".join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{dur}[sfx]')
fl.append('[1:a]aformat=channel_layouts=stereo[vo]')
fl.append(f'[vo][sfx]amix=inputs=2:normalize=0:duration=longest,atrim=0:{dur},alimiter=limit=0.95[a]')
args += ['-filter_complex',';'.join(fl),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',out]
subprocess.run(args, check=True); print('ok', out)
