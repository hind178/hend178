import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [id, out, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id});
for (const s of secs) { const f = Math.round(parseFloat(s) * 30);
  await renderStill({serveUrl, composition, frame: f, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.4, output: `${out}/${id}_${s}.jpg`}); }
console.log('done');
