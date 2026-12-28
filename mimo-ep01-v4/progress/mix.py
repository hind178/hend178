# Hind & Deman mix: original Naya narration (untouched, not sped up) + per-setting ambience (crossfaded) + subtle SFX.
# Usage: python3 progress/hdm/mix.py EP video.mp4 out.mp4
import subprocess, sys
ep, video, out = sys.argv[1], sys.argv[2], sys.argv[3]
S = 'public/hdm/sfx/'
AMB = {'room': ('room', -2), 'hall': ('room', -9), 'yard': ('yard', -3), 'home': ('home', 0), 'cafe': ('cafe', -2), 'office': ('office', -3)}
SEG = {
 '1': [(0, 'room'), (11.5, 'hall'), (16.4, 'room'), (24.7, 'hall'), (35.1, 'room'), (43.5, 'yard')],
 '2': [(0, 'yard'), (15.8, 'room'), (22.4, 'home'), (41.6, 'yard'), (44.6, 'room'), (48.7, 'home')],
 '3': [(0, 'home'), (12.0, 'hall'), (13.8, 'room'), (16.3, 'home'), (25.9, 'hall'), (35.3, 'home'), (46.3, 'room'), (49.9, 'yard')],
 '4': [(0, 'hall'), (5.0, 'yard'), (10.7, 'hall'), (17.2, 'room'), (24.1, 'yard'), (26.2, 'home'), (27.5, 'office'), (30.6, 'home'), (32.4, 'cafe')],
 '5': [(0, 'cafe'), (8.0, 'room'), (11.6, 'yard'), (15.6, 'hall'), (19.5, 'yard'), (24.1, 'room'), (32.0, 'cafe')],
 '6': [(0, 'cafe'), (35.4, 'home'), (41.0, 'yard'), (43.8, 'office'), (46.0, 'yard'), (47.8, 'home'), (52.2, 'cafe')],
}[ep]
# (sfx, start, gain dB, max dur)
EV = {
 '1': [('pencil', 16.6, -8, 2.4), ('pencil', 19.8, -8, 2.2), ('pencil', 22.4, -10, 2.2), ('steps', 24.8, -10, 3.6), ('pencil', 35.3, -8, 2.6), ('flip', 38.1, -6, None)],
 '2': [('pencil', 16.0, -9, 2.5), ('pencil', 18.9, -8, 1.6), ('pencil', 20.6, -8, 1.8), ('pencil', 22.6, -10, 2.0), ('ping', 35.1, -6, None), ('pencil', 44.8, -9, 3.0)],
 '3': [('pencil', 0.3, -9, 3.5), ('pencil', 8.6, -8, 1.7), ('steps', 12.0, -10, 1.8), ('pencil', 13.9, -8, 2.3)],
 '4': [('pencil', 17.4, -9, 2.5), ('flip', 24.1, -8, None), ('pour', 27.0, -6, 1.2), ('pour', 31.4, -6, 1.6)],
 '5': [('pencil', 24.3, -8, 3.6), ('pencil', 30.2, -9, 1.8)],
 '6': [],
}[ep]
MONO = subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=channels','-of','csv=p=0',f'public/hdm/ep{ep}.mp3']).decode().strip() == '1'
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',video]).decode())
args = ['ffmpeg','-y','-v','error','-i',video,'-i',f'public/hdm/ep{ep}.mp3']
fl, labels, n = [], [], 2
for i,(a,kind) in enumerate(SEG):
    b = SEG[i+1][0] if i+1 < len(SEG) else dur
    a0, b0 = max(0, a-0.25), min(dur, b+0.25)
    f, db = AMB[kind]
    args += ['-stream_loop','-1','-i',S+f+'.mp3']
    L = b0 - a0; ms = int(a0*1000)
    fl.append(f'[{n}:a]atrim=0:{L:.3f},afade=t=in:d=0.4,afade=t=out:st={max(0,L-0.5):.3f}:d=0.5,volume={db}dB,adelay={ms}|{ms},aformat=channel_layouts=stereo[m{i}]'); labels.append(f'[m{i}]'); n += 1
for i,(s,t,db,d) in enumerate(EV):
    args += ['-i', S+s+'.mp3']
    tr = f'atrim=0:{d},afade=t=out:st={max(0,d-0.5)}:d=0.5,' if d else ''
    ms = int(t*1000)
    fl.append(f'[{n}:a]{tr}afade=t=in:d=0.08,volume={db}dB,adelay={ms}|{ms},aformat=channel_layouts=stereo[s{i}]'); labels.append(f'[s{i}]'); n += 1
fl.append(f'{"".join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{dur},afade=t=out:st={dur-1.2}:d=1.2[bed]')
fl.append('[1:a]pan=stereo|c0=c0|c1=c0[vo]' if MONO else '[1:a]aformat=channel_layouts=stereo[vo]')
fl.append(f'[vo][bed]amix=inputs=2:normalize=0:duration=longest,atrim=0:{dur},alimiter=limit=0.95:level=disabled[a]')
args += ['-filter_complex',';'.join(fl),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out]
subprocess.run(args, check=True); print('ok', out)
