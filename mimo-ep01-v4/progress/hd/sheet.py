import sys
from PIL import Image, ImageDraw
comp=sys.argv[1]; secs=sys.argv[2:]
ims=[Image.open(f'progress/hd/st/{comp}_{s}.png').convert('RGB').resize((270,480)) for s in secs]
cols=8; rows=(len(ims)+cols-1)//cols
W=Image.new('RGB',(270*cols,(480+24)*rows),'white'); d=ImageDraw.Draw(W)
for i,(im,s) in enumerate(zip(ims,secs)):
    x=(i%cols)*270; y=(i//cols)*504; W.paste(im,(x,y)); d.text((x+6,y+484),s,fill='black')
W.save(f'progress/hd/{comp}_sheet.jpg',quality=85)
