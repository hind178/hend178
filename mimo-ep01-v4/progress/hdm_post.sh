#!/bin/sh
# waits for the 9:16 renders, then: mix -> deliver, covers, thumbnail, YouTube 16:9 full cut (video + audio)
cd /home/user/mimo-v4
D=/home/user/hend178/hind_deman; mkdir -p $D
L=progress/hdm_post.log; : > $L
until grep -q DONE progress/hdm_render.log 2>/dev/null; do sleep 60; done
for i in 1 2 3 4 5 6; do
  python3 progress/hdm/mix.py $i out/hdm$i.mp4 $D/Hind_Deman_EP0$i.mp4 >> $L 2>&1 || echo "MIXFAIL $i" >> $L
done
AT="0 5.6 3.6 28.2 35.5 1.6 53.5"
for i in 1 2 3 4 5 6; do
  f=$(python3 -c "print(round([$(echo $AT | tr ' ' ',')][$i]*30))")
  npx remotion still build-hdm2 HDMCover $D/Hind_Deman_EP0${i}_cover.png --props="{\"ep\":$i}" --frame=$f >> $L 2>&1 || echo "COVERFAIL $i" >> $L
done
npx remotion still build-hdm2 HDMThumb $D/Hind_Deman_YouTube_thumbnail.png --frame=168 >> $L 2>&1 || echo THUMBFAIL >> $L
rm -rf /tmp/remotion-webpack-bundle-*
npx remotion render build-hdm2 HDMYT out/hdm_yt.mp4 --concurrency 4 --muted > progress/hdm_ryt.log 2>&1; echo "EXIT $? YT" >> $L
# audio: each mixed episode up to its cut point, short fade at each join, concatenated
python3 - >> $L 2>&1 <<'PY'
import subprocess
cut=[53.75,57.1,60.45,51.4,43.8,None]
D='/home/user/hend178/hind_deman'
fr=[round(x*30) for x in cut[:5]]
args=['ffmpeg','-y','-v','error']; fl=[]
for i in range(6):
    args+=['-i',f'{D}/Hind_Deman_EP0{i+1}.mp4']
    if i<5:
        d=fr[i]/30; fl.append(f'[{i}:a]atrim=0:{d:.4f},asetpts=PTS-STARTPTS,afade=t=out:st={d-0.6:.4f}:d=0.6[a{i}]')
    else: fl.append(f'[{i}:a]asetpts=PTS-STARTPTS[a{i}]')
fl.append(''.join(f'[a{i}]' for i in range(6))+'concat=n=6:v=0:a=1[a]')
subprocess.run(args+['-filter_complex',';'.join(fl),'-map','[a]','-c:a','aac','-b:a','192k','out/hdm_yt_audio.m4a'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','out/hdm_yt.mp4','-i','out/hdm_yt_audio.m4a','-map','0:v','-map','1:a','-c','copy','-shortest','-movflags','+faststart',f'{D}/Hind_Deman_YouTube_Full_16x9.mp4'],check=True)
print('YT ok')
PY
echo ALLDONE >> $L
