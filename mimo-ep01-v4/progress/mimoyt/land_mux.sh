#!/bin/bash
# native 16:9 film + the three original mixed soundtracks in order
set -e
cd "$(dirname "$0")/../.."
ffmpeg -v error -y -i out/MIMO_EP01_Final_V5.mp4 -i out/MIMO_EP02_Final.mp4 -i out/MIMO_EP03_Final.mp4 -filter_complex \
 "[0:a]aresample=48000,apad,atrim=0:97.6[a0];[1:a]aresample=48000,apad,atrim=0:122.3[a1];[2:a]aresample=48000,apad,atrim=0:98.3667[a2];[a0][a1][a2]concat=n=3:v=0:a=1[a]" \
 -map "[a]" -c:a pcm_s16le progress/mimoyt/land_audio.wav
ffmpeg -v error -y -i out/MimoLandV.mp4 -i progress/mimoyt/land_audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/MimoLand.mp4
echo MUXED
