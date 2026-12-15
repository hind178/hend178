#!/bin/bash
# YouTube film: render the four landscape episodes, mux each, join them into one MP4
cd /home/user/mimo-v4
ok() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1" >/dev/null 2>&1; }
for N in 1 2 3 4; do
  ok out/AYT$N.mp4 || npx remotion render src/index.ts AseelYT$N out/AYT$N.mp4 --codec h264 --crf 18 --pixel-format yuv420p --concurrency 4 --muted --log error > out/ayt$N.log 2>&1
  ok out/AYT$N.mp4 && progress/amux.sh $N out/AYT$N.mp4 out/AYT${N}_a.mp4 || { echo "FAILED YT$N"; exit 1; }
done
printf "file 'AYT%s_a.mp4'\n" 1 2 3 4 > out/ayt_list.txt
ffmpeg -y -v error -f concat -safe 0 -i out/ayt_list.txt -c copy -movflags +faststart /home/user/hend178/ASEEL_SUHA_YOUTUBE.mp4 && echo "YT_DONE"
