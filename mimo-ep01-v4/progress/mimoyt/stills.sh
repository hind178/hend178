#!/bin/bash
# render test stills of MimoLand at given seconds, then a contact sheet
cd "$(dirname "$0")/../.."
rm -f progress/mimoyt/L_*.jpg
for s in "$@"; do npx remotion still src/index.ts MimoLand progress/mimoyt/L_$(printf %03d $s).jpg --frame $((s*30)) --jpeg-quality 70 >/dev/null 2>&1 & 
  while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 1; done; done; wait
python3 - <<'P'
from PIL import Image, ImageDraw; import glob
fs=sorted(glob.glob('progress/mimoyt/L_*.jpg')); W,H=480,270; c=4; r=(len(fs)+c-1)//c
sh=Image.new('RGB',(W*c,H*r),'white'); d=ImageDraw.Draw(sh)
for i,f in enumerate(fs):
    im=Image.open(f).resize((W,H)); sh.paste(im,((i%c)*W,(i//c)*H)); d.text(((i%c)*W+5,(i//c)*H+5),f[-7:-4],fill='red')
sh.save('progress/mimoyt/L_sheet.jpg',quality=85)
P
