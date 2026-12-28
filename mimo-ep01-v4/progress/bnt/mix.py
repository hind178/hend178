#!/usr/bin/env python3
"""«البنية اللي لعبت وياها» — mix narration + subtle SFX beds under a rendered (muted) video.
usage: mix.py VIDEO VO OUT DUR '<json cues>'   cue = [file, start, end|null, gain_dB, fade_in, fade_out, lowpass|0]"""
import json, subprocess, sys
video, vo, out, dur, cues = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), json.loads(sys.argv[5])
S = 'public/bnt/sfx/'
args = ['ffmpeg', '-y', '-v', 'error', '-i', video, '-i', vo]
fl, labels = [], []
fl.append(f'[1:a]atrim=0:{dur},asetpts=PTS-STARTPTS,pan=stereo|c0=c0|c1=c0,afade=t=out:st={dur - 0.5}:d=0.5,apad,atrim=0:{dur}[vo]')
for i, (f, a, b, g, fi, fo, lp) in enumerate(cues):
	args += ['-stream_loop', '-1', '-i', S + f] if b is not None else ['-i', S + f]
	n = i + 2; L = (b - a) if b is not None else None
	ch = f'[{n}:a]aformat=sample_rates=44100:channel_layouts=stereo'
	if L: ch += f',atrim=0:{L:.3f},asetpts=PTS-STARTPTS'
	if lp: ch += f',lowpass=f={lp}'
	ch += f',volume={g}dB,afade=t=in:d={fi}'
	if L: ch += f',afade=t=out:st={max(0, L - fo):.3f}:d={fo}'
	ch += f',adelay={int(a * 1000)}|{int(a * 1000)}[s{i}]'
	fl.append(ch); labels.append(f'[s{i}]')
fl.append(f'[vo]{"".join(labels)}amix=inputs={len(labels) + 1}:normalize=0:duration=first,alimiter=limit=0.89:level=disabled,atrim=0:{dur}[a]')
args += ['-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out]
subprocess.run(args, check=True)
print(out)
