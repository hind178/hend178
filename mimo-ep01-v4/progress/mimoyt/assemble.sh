#!/bin/bash
# 16:9 YouTube film: each vertical episode centred, the same frame enlarged + blurred behind it; original mixed audio.
set -e
cd "$(dirname "$0")/../.."
A=(out/MIMO_EP01_Final_V5.mp4 out/MIMO_EP02_Final.mp4 out/MIMO_EP03_Final.mp4)
: > progress/mimoyt/list.txt
for n in 1 2 3; do
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ${A[$((n-1))]})
  FO=$(python3 -c "print(round($D-0.6,3))")
  ffmpeg -v error -y -i out/MYT$n.mp4 -i ${A[$((n-1))]} -filter_complex \
   "[0:v]split[a][b];[a]scale=1920:-2,crop=1920:1080,boxblur=36:3,eq=brightness=-0.13:saturation=0.75,vignette=PI/4[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,fade=t=in:st=0:d=0.4,fade=t=out:st=$FO:d=0.6,format=yuv420p[v];[1:a]aresample=48000,afade=t=in:st=0:d=0.3,afade=t=out:st=$FO:d=0.6[au]" \
   -map "[v]" -map "[au]" -t $D -r 30 -c:v libx264 -preset medium -crf 18 -profile:v high -c:a aac -b:a 192k -ar 48000 progress/mimoyt/seg$n.mp4
  echo "file 'seg$n.mp4'" >> progress/mimoyt/list.txt
done
ffmpeg -v error -y -f concat -safe 0 -i progress/mimoyt/list.txt -c copy -movflags +faststart out/MimoYT.mp4
echo ASSEMBLED
