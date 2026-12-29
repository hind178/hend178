#!/usr/bin/env python3
"""Sofi World — mix VO + ducked music + subtle SFX under a muted render.
usage: mix.py VIDEO VO MUSIC OUT DUR '<json cues>'   cue = [file, start, end|null, gain_dB, fade_in, fade_out, lowpass|0]"""
import json, subprocess, sys
video, vo, music, out, dur, cues = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], float(sys.argv[5]), json.loads(sys.argv[6])
S = 'public/sofi/sfx/'
args = ['ffmpeg', '-y', '-v', 'error', '-i', video, '-i', vo, '-i', S + music]
fl = [f'[1:a]aresample=48000,atrim=0:{dur},asetpts=PTS-STARTPTS,pan=stereo|c0=c0|c1=c0,apad,atrim=0:{dur},asplit=2[vo][sc]',
      # music: quiet bed, ducked further whenever someone speaks
      f'[2:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{dur},asetpts=PTS-STARTPTS,volume=-14dB,afade=t=in:d=1.2,afade=t=out:st={dur - 3}:d=3,apad,atrim=0:{dur}[m0]',
      '[m0][sc]sidechaincompress=threshold=0.02:ratio=6:attack=80:release=600:makeup=1[mus]']
labels = ['[mus]']
for i, (f, a, b, g, fi, fo, lp) in enumerate(cues):
	args += ['-stream_loop', '-1', '-i', S + f] if b is not None else ['-i', S + f]
	n = i + 3; L = (b - a) if b is not None else None
	ch = f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo'
	if L: ch += f',atrim=0:{L:.3f},asetpts=PTS-STARTPTS'
	if lp: ch += f',lowpass=f={lp}'
	ch += f',volume={g}dB,afade=t=in:d={fi}'
	if L: ch += f',afade=t=out:st={max(0, L - fo):.3f}:d={fo}'
	ch += f',adelay={int(a * 1000)}|{int(a * 1000)}[s{i}]'
	fl.append(ch); labels.append(f'[s{i}]')
fl.append(f'[vo]{"".join(labels)}amix=inputs={len(labels) + 1}:normalize=0:duration=first,afade=t=out:st={dur - 0.6}:d=0.6,alimiter=limit=0.89:level=disabled,atrim=0:{dur}[a]')
args += ['-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out]
subprocess.run(args, check=True)
print(out)
