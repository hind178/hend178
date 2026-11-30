import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const times = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'MimoEP01'});
for (const s of times) {
  const frame = Math.min(2927, Math.round(s*30));
  await renderStill({serveUrl, composition, frame, output: `progress/stills/t${String(s).padStart(5,'0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.4});
  console.log('still', s);
}
