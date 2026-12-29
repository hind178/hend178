# build the 4-episode edition from the 8 rendered parts: re-render only the new title (first 3.3 s) and the joint between the two parts
import json, math, subprocess, os
CUT = json.load(open('src/hh/cuts.json')); TAIL = 2.4
C4 = [CUT[0], CUT[2], CUT[4], CUT[6], CUT[8]]
A = 'public/hh/original_audio.m4a'; O = 'out/hh'
def run(*a): subprocess.run(a, check=True)
def frames(p): return int(subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=nb_read_frames','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip().split(',')[0])
import sys
for m in [int(a) for a in sys.argv[1:]] or range(1, 5):
    a, b1, end = C4[m-1], CUT[2*m-1], C4[m]
    L1 = b1 - a
    NM = round((end - a + (0 if m == 4 else TAIL)) * 30)
    H = 99; J = math.floor((L1 - 0.8) * 30); K = math.ceil((L1 + 3.3) * 30); g0 = round(K - L1 * 30)
    odd, even = f'{O}/ep{2*m-1}.mp4', f'{O}/ep{2*m}.mp4'
    hp, jp = f'{O}/m{m}_head.mp4', f'{O}/m{m}_joint.mp4'
    for path, f0, f1 in ((hp, 0, H - 1), (jp, J, K - 1)):
        run('npx', 'remotion', 'render', 'build-p', f'HHM{m}', path, '--muted', f'--frames={f0}-{f1}', '--concurrency', '2', '--log=error')
    ne = frames(even)
    fc = (f'[0:v]trim=start_frame=0:end_frame={H},setpts=PTS-STARTPTS[v0];'
          f'[1:v]trim=start_frame={H}:end_frame={J},setpts=PTS-STARTPTS[v1];'
          f'[2:v]trim=start_frame=0:end_frame={K-J},setpts=PTS-STARTPTS[v2];'
          f'[3:v]trim=start_frame={g0}:end_frame={ne},setpts=PTS-STARTPTS[v3];'
          f'[v0][v1][v2][v3]concat=n=4:v=1:a=0,fps=30[v]')
    vtmp = f'{O}/m{m}_v.mp4'
    run('ffmpeg','-y','-v','error','-i',hp,'-i',odd,'-i',jp,'-i',even,'-filter_complex',fc,'-map','[v]','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p',vtmp)
    nv = frames(vtmp); D = nv / 30
    run('ffmpeg','-y','-v','error','-i',vtmp,'-ss',str(a),'-to',str(end),'-i',A,'-filter_complex',f'[1:a]afade=t=in:d=0.03,apad,atrim=0:{D}[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',f'{O}/M{m}.mp4')
    print(f'M{m}: frames {nv} (expected ~{NM}), {D:.2f}s; head 0-{H}, odd {H}-{J}, joint {J}-{K}, even from {g0}', flush=True)
