// contact sheet: node cs.mjs COMP out.png t1 t2 ...
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import {execSync} from 'child_process'; import fs from 'fs';
const [comp, out, ...secs] = process.argv.slice(2);
const serveUrl = path.resolve(process.env.B || 'build-hdm');
const composition = await selectComposition({serveUrl, id: comp});
fs.mkdirSync('progress/om/cs', {recursive: true});
const files = [];
for (const s of secs) { const f = `progress/om/cs/${comp}_${s}.png`; await renderStill({serveUrl, composition, frame: Math.round(parseFloat(s) * 30), output: f, scale: parseFloat(process.env.SC || '0.25')}); files.push(f); }
execSync(`python3 -c "
import sys
from PIL import Image, ImageDraw
fs=sys.argv[1:]; ims=[Image.open(f) for f in fs]; w,h=ims[0].size; n=int('${process.env.NC || 8}'); r=(len(ims)+n-1)//n
S=Image.new('RGB',(w*n,h*r),'white'); d=ImageDraw.Draw(S)
for i,(f,im) in enumerate(zip(fs,ims)):
  S.paste(im,((i%n)*w,(i//n)*h)); d.text(((i%n)*w+6,(i//n)*h+6),f.split('_')[-1][:-4],fill='red')
S.save('${out}')" ${files.join(' ')}`);
console.log('ok');
