#!/bin/bash
# usage: mux_reel_v.sh <video_in> <mp4_out> — voice-over untouched, padded to 57 s, + soft SFX bed
set -e
cd "$(dirname "$0")/.."
ffmpeg -v error -y -i "$1" -i public/audio/Story_VO.mp3 -i progress/sfx_reel.wav \
  -filter_complex "[1:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=57[n];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.45[s];[n][s]amix=inputs=2:duration=first:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -color_range tv -profile:v high -c:a aac -b:a 192k -t 57 -movflags +faststart "$2"
