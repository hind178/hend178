#!/bin/bash
# render 8 vertical episodes + landscape full film (muted), then mux the ORIGINAL audio untouched in content
cd /home/user/mimo-v4
A=public/hh/original_audio.m4a
CUTS=(0 84.133 161.867 233.5 317.167 400.3 488.9 547.1 602.07)
for n in 1 2 3 4 5 6 7 8; do
  [ -f out/hh/ep$n.mp4 ] && continue
  npx remotion render build-hh-r HHEp$n out/hh/ep${n}_v.mp4 --muted --concurrency 4 --log=error || exit 1
  a=${CUTS[$((n-1))]}; b=${CUTS[$n]}
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/hh/ep${n}_v.mp4)
  ffmpeg -y -v error -i out/hh/ep${n}_v.mp4 -ss $a -to $b -i $A -filter_complex "[1:a]afade=t=in:d=0.03,apad,atrim=0:$D[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart out/hh/ep$n.mp4 || exit 1
  echo "ep$n done $(date)"
done
if [ ! -f out/hh/full.mp4 ]; then
  npx remotion render build-hh-r HHFull out/hh/full_v.mp4 --muted --concurrency 4 --log=error || exit 1
  ffmpeg -y -v error -i out/hh/full_v.mp4 -i $A -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart out/hh/full.mp4 || exit 1
  echo "full done $(date)"
fi
echo ALLDONE
