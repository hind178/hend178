#!/bin/sh
# YouTube 16:9: EP1 (cut before «تابعوا الصفحة…», audio faded at 103.16 s) + EP2, same SFX mix as the vertical episodes
set -e
H=/home/user/hend178
python3 progress/om/mix.py 1 out/omyt1.mp4 out/omyt1_a.mp4
python3 progress/om/mix.py 2 out/omyt2.mp4 out/omyt2_a.mp4
D1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/omyt1.mp4)
ffmpeg -y -v error -i out/omyt1_a.mp4 -i out/omyt2_a.mp4 -filter_complex "\
[0:a]atrim=0:103.16,afade=t=out:st=102.96:d=0.2,apad,atrim=0:$D1,aformat=sample_rates=44100:channel_layouts=stereo[a1];\
[1:a]aformat=sample_rates=44100:channel_layouts=stereo[a2];\
[0:v][a1][1:v][a2]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $H/Omar_YouTube_16x9_AR.mp4
echo yt-ok
