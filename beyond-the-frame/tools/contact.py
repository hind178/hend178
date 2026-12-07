# contact sheet of stills: python3 tools/contact.py out.png t1 t2 ...  (renders them first)
import sys, subprocess, os
from PIL import Image, ImageDraw
out, ts = sys.argv[1], sys.argv[2:]
subprocess.run(['node', 'engine/render.js', 'stills', *ts], check=True, capture_output=True)
W, H = 360, 640; cols = min(len(ts), 4); rows = (len(ts) + cols - 1) // cols
sheet = Image.new('RGB', (W * cols, H * rows), 'white')
d = ImageDraw.Draw(sheet)
for i, t in enumerate(ts):
    im = Image.open('out/stills/t_%06.2f.png' % float(t)).resize((W, H))
    sheet.paste(im, ((i % cols) * W, (i // cols) * H))
    d.text(((i % cols) * W + 6, (i // cols) * H + 6), t, fill='red')
sheet.save(out)
