#!/bin/bash
set -e
cd "$(dirname "$0")/.."
ffmpeg -v error -y -i out/lc3_video.mp4 -i progress/lc3_vo.wav -i progress/sfx_lc3.wav \
  -filter_complex "[1:a]apad=whole_dur=104.4,aformat=channel_layouts=stereo[n];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.45[s];[n][s]amix=inputs=2:duration=longest:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -color_range tv -profile:v high -c:a aac -b:a 192k -t 104.4 -movflags +faststart out/LAST_CALL_EP03.mp4
