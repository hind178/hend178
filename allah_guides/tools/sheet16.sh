#!/bin/bash
# 16:9 contact sheet with shot index labels: tools/sheet16.sh <dir> <out> [cols] [first-index]
dir=$1; out=$2; cols=${3:-5}; base=${4:-0}
files=$(ls $dir/t*.jpg | sort); n=$(echo "$files" | wc -l)
args=""; filter=""; layout=""; inputs=""
k=0; for f in $files; do args="$args -i $f"; lbl="#$((k+base)) $(basename $f .jpg)"
  filter="$filter[$k:v]scale=384:216,drawtext=text='$lbl':x=4:y=4:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.6[v$k];"
  layout="$layout$(( (k % cols) * 384 ))_$(( (k / cols) * 216 ))|"; inputs="$inputs[v$k]"; k=$((k+1)); done
ffmpeg -v error -y $args -filter_complex "${filter}${inputs}xstack=inputs=$n:layout=${layout%|}:fill=black" $out
