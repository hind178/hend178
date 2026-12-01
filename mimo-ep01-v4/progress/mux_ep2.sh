#!/bin/bash
# EP02 mux: narration untouched (gain 1.0) + soft SFX bed, exact narration length, yuv420p
set -e
cd "$(dirname "$0")/.."
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/Mimo_EP02.mp3)
ffmpeg -v error -y -i out/ep2_video.mp4 -i public/audio/Mimo_EP02.mp3 -i progress/sfx_ep2.wav \
  -filter_complex "[1:a]aresample=48000,aformat=channel_layouts=stereo[n];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.45[s];[n][s]amix=inputs=2:duration=first:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -color_range tv -profile:v high -c:a aac -b:a 192k -t "$D" -movflags +faststart out/MIMO_EP02_Final.mp4
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt -of default=nw=1 out/MIMO_EP02_Final.mp4
