#!/bin/bash
# amux.sh N [video] [out] — mux narration epN.wav (unchanged) + bedN.wav under the rendered video
N=$1; V=${2:-out/AseelEP0$N.mp4}; O=${3:-/home/user/hend178/ASEEL_SUHA_EP0${N}_FINAL.mp4}
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
ffmpeg -y -v error -i $V -i public/aseel/ep$N.wav -i /home/user/aseel/progress/bed$N.wav -filter_complex "[2:a]volume=0.25[b];[1:a][b]amix=inputs=2:normalize=0:duration=first,volume=3dB,apad,atrim=0:$D,aresample=48000,aformat=channel_layouts=stereo[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -t $D $O && echo "MUXED $O"
