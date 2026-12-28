# Hind & Deman v2: assemble the three merged vertical episodes (reusing the v1 renders + the new v2 ranges)
# and build every audio track from the very same frame plan (src/hdm/merge.json).
# Usage: python3 progress/hdm/merge.py ep 1|2|3   -> /home/user/hend178/hind_deman_v2/Hind_Deman_v2_EP0N.mp4
#        python3 progress/hdm/merge.py yt          -> .../Hind_Deman_v2_YouTube_Full_16x9.mp4 (needs out/v2/yt.mp4)
import json, subprocess, sys, os
P = json.load(open('src/hdm/merge.json'))
D = '/home/user/hend178/hind_deman_v2'; os.makedirs(D, exist_ok=True); T = 'out/v2/tmp'; os.makedirs(T, exist_ok=True)
MIXED = '/home/user/hend178/hind_deman/Hind_Deman_EP0%d.mp4'
AMB = {'room': ('room', -2), 'home': ('home', 0), 'cafe': ('cafe', -2), 'yard': ('yard', -3)}
CLIPVO = {'q1': 'public/hdm/q1.mp3', 'q2': 'public/hdm/q2.mp3', 'dtr': 'public/hdm/dtr.mp3', 'out3': 'public/hdm/out3.mp3'}
HEAD = {(1, 1): 'm1p1', (2, 0): 'm2p0', (2, 1): 'm2p1', (3, 0): 'm3p0', (3, 1): 'm3p1'}
CLIPV = {'q1': 'm1q', 'q2': 'm2q', 'dtr': 'm3d', 'out3': 'm3o'}
run = lambda a: subprocess.run(a, check=True)
plen = lambda p: p['len'] if 'clip' in p else p['b'] - p['a']

def clip_audio(c, n, out):
    L = n / 30; segs = P['amb'][c]
    args = ['ffmpeg', '-y', '-v', 'error', '-i', CLIPVO[c]]; fl = ['[0:a]pan=stereo|c0=c0|c1=c0,apad[vo]']; lab = []
    for i, (a, kind) in enumerate(segs):
        b = segs[i + 1][0] if i + 1 < len(segs) else L
        a0, b0 = max(0, a - 0.25), min(L, b + 0.25); f, db = AMB[kind]; ms = int(a0 * 1000)
        args += ['-stream_loop', '-1', '-i', f'public/hdm/sfx/{f}.mp3']
        fl.append(f'[{i+1}:a]atrim=0:{b0-a0:.3f},afade=t=in:d=0.4,afade=t=out:st={max(0,b0-a0-0.5):.3f}:d=0.5,volume={db}dB,adelay={ms}|{ms},aformat=channel_layouts=stereo[m{i}]'); lab.append(f'[m{i}]')
    fl.append(f'{"".join(lab)}amix=inputs={len(lab)}:normalize=0:duration=longest[bed]')
    fl.append(f'[vo][bed]amix=inputs=2:normalize=0:duration=first,atrim=0:{L:.4f},alimiter=limit=0.95:level=disabled,aresample=48000[o]')
    run(args + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '48000', '-c:a', 'pcm_s16le', out])

def part_audio(p, out, fin, fout):
    n = plen(p)
    if 'clip' in p: clip_audio(p['clip'], n, out + '.raw.wav'); src, a = out + '.raw.wav', 0
    else: src, a = MIXED % p['ep'], p.get('aas', p['a'] / 30)  # aas: tail audio starts in the silence before the closing call
    L = n / 30
    if 'fo' in p: fout, end = 0.08, p['fo'] - a  # fo: fade out before the next word starts (never clip its first syllable)
    else: end = L
    af = f'atrim=start={a:.4f}:end={a+L:.4f},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:d={fin},afade=t=out:st={end-fout:.4f}:d={fout},apad,atrim=0:{L:.4f}'
    run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', af, '-c:a', 'pcm_s16le', out])

def audio(parts, out):
    files = []
    for i, (p, fin, fout) in enumerate(parts):
        f = f'{T}/a{i}.wav'; part_audio(p, f, fin, fout); files.append(f)
    args = ['ffmpeg', '-y', '-v', 'error']
    for f in files: args += ['-i', f]
    run(args + ['-filter_complex', ''.join(f'[{i}:a]' for i in range(len(files))) + f'concat=n={len(files)}:v=0:a=1[o]', '-map', '[o]', '-c:a', 'aac', '-b:a', '192k', out])

def fades(parts):
    """(part, fade-in, fade-out): soft 0.6 s fade into each dip to black, 30 ms elsewhere"""
    r = []
    for i, p in enumerate(parts):
        prev_dip = i > 0 and (parts[i - 1].get('dip') or parts[i - 1].get('_dipEnd'))
        r.append((p, 0.3 if prev_dip else 0.03, 0.6 if (p.get('dip') or p.get('_dipEnd')) else 0.03))
    return r

def ep(m):
    parts = P['eps'][str(m)]
    segs = []  # (file, start_frame, end_frame, dip)
    for i, p in enumerate(parts):
        if 'clip' in p: segs.append((f'out/v2/{CLIPV[p["clip"]]}.mp4', 0, p['len'], False)); continue
        raw = f'out/hdm{p["ep"]}.mp4'
        if p['a'] == 0 and (m, i) in HEAD: segs.append((f'out/v2/{HEAD[(m, i)]}.mp4', 0, 100, False)); segs.append((raw, 100, p['b'], p.get('dip', False)))
        else: segs.append((raw, p['a'], p['b'], p.get('dip', False)))
    args = ['ffmpeg', '-y', '-v', 'error']; fl = []
    for k, (f, a, b, dip) in enumerate(segs):
        args += ['-i', f]; n = b - a
        fl.append(f'[{k}:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS,settb=1/30,setpts=N' + (f',fade=t=out:start_frame={n-18}:nb_frames=18' if dip else '') + f'[v{k}]')
    fl.append(''.join(f'[v{k}]' for k in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0[v]')
    vid = f'{T}/v{m}.mp4'
    run(args + ['-filter_complex', ';'.join(fl), '-map', '[v]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-fps_mode', 'passthrough', vid])
    aud = f'{T}/a{m}.m4a'; audio(fades(parts), aud)
    out = f'{D}/Hind_Deman_v2_EP0{m}.mp4'
    run(['ffmpeg', '-y', '-v', 'error', '-i', vid, '-i', aud, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', out]); print(out)

def yt():
    parts = []
    for m in (1, 2, 3):
        ps = [dict(p) for p in P['eps'][str(m)] if not (p.get('tail') and m < 3)]
        if m < 3: ps[-1]['_dipEnd'] = True
        parts += ps
    aud = f'{T}/ayt.m4a'; audio(fades(parts), aud)
    out = f'{D}/Hind_Deman_v2_YouTube_Full_16x9.mp4'
    run(['ffmpeg', '-y', '-v', 'error', '-i', 'out/v2/yt.mp4', '-i', aud, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', out]); print(out)

if sys.argv[1] == 'ep': ep(int(sys.argv[2]))
else: yt()
