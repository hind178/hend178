#!/bin/sh
cd /home/user/mimo-v4
for i in $EPS; do
  npx remotion render build-hdm HDM$i out/hdm$i.mp4 --concurrency 4 --muted > progress/hdm_r$i.log 2>&1
  echo "EXIT $? HDM$i" >> progress/hdm_render.log
done
echo DONE >> progress/hdm_render.log
