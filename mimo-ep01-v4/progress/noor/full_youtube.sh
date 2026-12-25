#!/bin/sh
# Full 16:9 version: landscape renders (NRL1 cut at 114.27s, NRL2 at 116.3s, NRL3 full, NRLOut) + original narration and SFX.
set -e; D=progress/noor/yt; mkdir -p $D
python3 progress/noor/mix.py 1 out/NRL1.mp4 $D/p1.mp4
python3 progress/noor/mix.py 2 out/NRL2.mp4 $D/p2.mp4
python3 progress/noor/mix.py 3 out/NRL3.mp4 $D/p3.mp4
ffmpeg -y -v error -i out/NRLOut.mp4 -i public/noor/outro.mp3 -stream_loop -1 -i public/noor/sfx/room.mp3 -filter_complex "[1:a]adelay=600|600,aformat=channel_layouts=stereo[v];[2:a]atrim=0:8.5,volume=4dB,afade=t=out:st=7.3:d=1.2,aformat=channel_layouts=stereo[r];[v][r]amix=inputs=2:normalize=0:duration=longest,atrim=0:8.5,alimiter=limit=0.95[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $D/p4.mp4
printf "file 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\nfile 'p4.mp4'\n" > $D/list.txt
ffmpeg -y -v error -f concat -safe 0 -i $D/list.txt -c:v copy -c:a aac -b:a 192k -movflags +faststart "$1"
