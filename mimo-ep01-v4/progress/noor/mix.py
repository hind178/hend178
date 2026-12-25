# Noor mix: original Naya narration (untouched, not sped up) + ElevenLabs SFX at scene times + ElevenLabs room tone.
# Usage: python3 mix.py EP video.mp4 out.mp4   (EP = 1|2|3, or yt for the full landscape version with an event list file)
import subprocess, sys, json
ep, video, out = sys.argv[1], sys.argv[2], sys.argv[3]
S = 'public/noor/sfx/'
# (sfx, start s, gain dB, max duration s or None)
EV = {
 '1': [('buzz', 7.95, 8, None), ('cafe', 27.66, 6, 4.0), ('steps', 45.8, 0, 2.4), ('cafe', 49.7, 4, 3.4), ('steps', 58.2, -2, 4.0),
       ('cafe', 62.16, 2, 3.0), ('steps', 69.2, 0, 2.2), ('fest', 87.16, 6, 7.5), ('steps', 94.7, 0, 2.4), ('steps', 110.6, -2, 3.0), ('knock', 115.3, 2, None)],
 '2': [('door', 0.1, 4, 2.0), ('steps', 17.0, -2, 2.6), ('door', 43.6, 2, 1.6), ('city', 73.0, 6, 10.0), ('city', 83.0, 4, 12.0),
       ('door', 95.4, 2, 2.0), ('buzz', 113.3, 8, None), ('pack', 117.2, 6, None)],
 '3': [('door', 0.4, 4, 3.0), ('steps', 3.7, -2, 2.4), ('steps', 7.4, -4, 1.6), ('city', 61.96, 6, 6.8), ('steps', 74.7, -2, 4.4), ('door', 79.0, 0, 2.0)],
}
EV = EV[ep] if ep in EV else json.load(open(ep))
vo = {'1': 'public/noor/ep1.mp3', '2': 'public/noor/ep2.mp3', '3': 'public/noor/ep3.mp3'}.get(ep, sys.argv[4] if len(sys.argv) > 4 else None)
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',video]).decode())
args = ['ffmpeg','-y','-v','error','-i',video,'-i',vo,'-stream_loop','-1','-i',S+'room.mp3']
fl = [f'[2:a]atrim=0:{dur},volume=4dB,aformat=channel_layouts=stereo[rt]']
labels = ['[rt]']
for i,(n,t,db,d) in enumerate(EV):
    args += ['-i', S+n+'.mp3']
    tr = f'atrim=0:{d},afade=t=out:st={max(0,d-0.6)}:d=0.6,' if d else ''
    ms = int(t*1000)
    fl.append(f'[{i+3}:a]{tr}afade=t=in:d=0.08,volume={db}dB,adelay={ms}|{ms},aformat=channel_layouts=stereo[s{i}]'); labels.append(f'[s{i}]')
fl.append(f'{"".join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{dur}[sfx]')
fl.append('[1:a]aformat=channel_layouts=stereo[vo]')
fl.append(f'[vo][sfx]amix=inputs=2:normalize=0:duration=longest,atrim=0:{dur},alimiter=limit=0.95[a]')
args += ['-filter_complex',';'.join(fl),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out]
subprocess.run(args, check=True); print('ok', out)
