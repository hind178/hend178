#!/bin/bash
cd /home/user/mimo-v4
while pgrep -f "render src/index.ts AseelEP01" >/dev/null; do sleep 20; done
ok() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1" >/dev/null 2>&1; }
for N in 1 2 3 4; do
  [ "$N" = 1 ] && ok out/AseelEP01.mp4 || npx remotion render src/index.ts AseelEP0$N out/AseelEP0$N.mp4 --codec h264 --crf 18 --pixel-format yuv420p --concurrency 4 --muted --log error > out/ae$N.log 2>&1
  ok out/AseelEP0$N.mp4 && progress/amux.sh $N || echo "FAILED EP$N"
done
echo CHAIN_DONE
