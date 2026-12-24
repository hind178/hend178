#!/bin/sh
# trial versions: silent hook (with one ElevenLabs SFX) + full episode, slightly reframed/graded
set -e
H=/home/user/hend178
for ep in 1 2; do
  if [ $ep = 1 ]; then S=public/om/buzz.mp3; D=650; else S=public/om/ring.mp3; D=0; fi
  ffmpeg -y -v error -i out/hook$ep.mp4 -i $H/Omar_EP0${ep}_AR.mp4 -i $S -filter_complex "\
[0:v]fps=30,format=yuv420p,setsar=1[hv];\
[1:v]scale=1124:1998,crop=1080:1920:22:30,eq=saturation=1.07:contrast=1.03,fps=30,format=yuv420p,setsar=1[ev];\
[2:a]volume=-8dB,adelay=$D|$D,apad,atrim=0:1.5,aformat=sample_rates=44100:channel_layouts=stereo[ha];\
[1:a]aformat=sample_rates=44100:channel_layouts=stereo[ea];\
[hv][ha][ev][ea]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $H/Omar_EP0${ep}_AR_trial.mp4
done
echo trials-ok
