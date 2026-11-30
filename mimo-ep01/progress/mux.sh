#!/bin/bash
# Final mux: narration untouched (gain 1.0), SFX bed underneath, H.264 video copied, AAC audio, exact narration length
set -e
cd "$(dirname "$0")/.."
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/Mimo_EP01.mp3)
ffmpeg -v error -y -i out/video_noaudio.mp4 -i public/audio/Mimo_EP01.mp3 -i progress/sfx.wav \
  -filter_complex "[1:a]aresample=48000,aformat=channel_layouts=stereo[n];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.45[s];[n][s]amix=inputs=2:duration=first:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -color_range tv -profile:v high -c:a aac -b:a 192k -t "$D" -movflags +faststart out/MIMO_EP01_Final.mp4
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of default=nw=1 out/MIMO_EP01_Final.mp4
