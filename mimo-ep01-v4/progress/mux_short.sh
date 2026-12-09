#!/bin/bash
set -e
cd "$(dirname "$0")/.."
ffmpeg -v error -y -i out/short_video.mp4 -i progress/short_vo.wav -i progress/sfx_short.wav \
  -filter_complex "[1:a]aformat=channel_layouts=stereo[n];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.45[s];[n][s]amix=inputs=2:duration=first:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -color_range tv -profile:v high -c:a aac -b:a 192k -t 26.2 -movflags +faststart out/YOUR_STORY_SHORT.mp4
