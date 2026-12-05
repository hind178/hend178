#!/bin/bash
# contact sheet: tools/sheet.sh <dir> <out> [cols]
dir=$1; out=$2; cols=${3:-6}
files=$(ls $dir/t*.jpg | sort)
n=$(echo "$files" | wc -l); rows=$(( (n + cols - 1) / cols ))
args=""; i=0
for f in $files; do args="$args -i $f"; i=$((i+1)); done
filter=""; for ((k=0;k<n;k++)); do lbl=$(basename ${files_arr} 2>/dev/null); filter="$filter[$k:v]scale=270:480,drawtext=text='$(basename $(echo "$files" | sed -n "$((k+1))p") .jpg)':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.5[v$k];"; done
layout=""; for ((k=0;k<n;k++)); do x=$(( (k % cols) * 270 )); y=$(( (k / cols) * 480 )); layout="$layout${x}_${y}|"; done
inputs=""; for ((k=0;k<n;k++)); do inputs="$inputs[v$k]"; done
ffmpeg -v error -y $args -filter_complex "${filter}${inputs}xstack=inputs=$n:layout=${layout%|}:fill=black" $out
