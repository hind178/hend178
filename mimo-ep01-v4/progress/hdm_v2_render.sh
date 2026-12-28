#!/bin/sh
# v2: render only the new frame ranges of the merged vertical episodes, then the full 16:9 cut
cd /home/user/mimo-v4
mkdir -p out/v2
L=progress/hdm_v2_render.log; : > $L
r() { npx remotion render build-hdm3 $1 out/v2/$2.mp4 --frames=$3 --concurrency 4 --muted > progress/hdm_v2_$2.log 2>&1; echo "EXIT $? $2" >> $L; rm -rf /tmp/remotion-webpack-bundle-*; }
r HDMM1 m1p1 1728-1827
r HDMM1 m1q 3442-3657
r HDMM2 m2p0 0-99
r HDMM2 m2p1 1814-1913
r HDMM2 m2q 3357-3614
r HDMM3 m3p0 0-99
r HDMM3 m3p1 1534-1633
r HDMM3 m3d 2365-3144
echo VDONE >> $L
r HDMYT2 yt 0-$(( $(node -e "const p=require('./src/hdm/merge.json').eps;const L=x=>x.clip?x.len:x.b-x.a;let s=0;for(const m of ['1','2','3'])for(const q of p[m])if(!(q.tail&&m!=='3'))s+=L(q);console.log(s)") - 1 ))
echo DONE >> $L
