#!/bin/bash
# re-render only the parts that show the exam hall (student/chair fix) and splice them into the existing renders
set -e
cd /home/user/mimo-v4
B=build-p; O=out/hh; A=public/hh/original_audio.m4a
rm -rf $B && npx remotion bundle src/index.ts --out-dir $B --log=error 2>&1 | grep -v "not a git" || true
splice () { # comp old_v from_frame out_v
  local comp=$1 old=$2 f0=$3 out=$4 n
  n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $old | cut -d, -f1)
  npx remotion render $B $comp $O/tail_$comp.mp4 --muted --frames=$f0-$((n-1)) --concurrency 4 --log=error
  ffmpeg -y -v error -i $old -i $O/tail_$comp.mp4 -filter_complex "[0:v]trim=end_frame=$f0,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0,fps=30[v]" -map "[v]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p $out
  echo "$comp spliced from $f0: $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $out) frames (was $n)"
}
mux () { # v a b out dur
  ffmpeg -y -v error -i $1 -ss $2 -to $3 -i $A -filter_complex "[1:a]afade=t=in:d=0.03,apad,atrim=0:$5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $4
}
# ep4: hall starts at 298.95 s -> local frame 1950
splice HHEp4 $O/ep4_v.mp4 1950 $O/ep4p_v.mp4 && mv $O/ep4p_v.mp4 $O/ep4_v.mp4
mux $O/ep4_v.mp4 233.5 317.167 $O/ep4.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/ep4_v.mp4); echo "ep4 done"
# ep5: whole episode
npx remotion render $B HHEp5 $O/ep5_v.mp4 --muted --concurrency 4 --log=error
mux $O/ep5_v.mp4 317.167 400.3 $O/ep5.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/ep5_v.mp4); echo "ep5 done"
# full film: frames 8960 .. 12015 replaced
NF=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $O/full_v.mp4 | cut -d, -f1)
npx remotion render $B HHFull $O/mid_full.mp4 --muted --frames=8960-12014 --concurrency 4 --log=error
ffmpeg -y -v error -i $O/full_v.mp4 -i $O/mid_full.mp4 -filter_complex "[0:v]trim=end_frame=8960,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[0:v]trim=start_frame=12015,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,fps=30[v]" -map "[v]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p $O/fullp_v.mp4
echo "full frames $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $O/fullp_v.mp4) (was $NF)"
mv $O/fullp_v.mp4 $O/full_v.mp4
ffmpeg -y -v error -i $O/full_v.mp4 -i $A -map 0:v -map 1:a -c copy -shortest -movflags +faststart $O/full.mp4; echo "full done"
echo PATCHDONE
