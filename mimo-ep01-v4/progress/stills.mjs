import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [id, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id});
for (const f of frames.map(Number)) {
  await renderStill({serveUrl, composition, frame: f, output: `progress/stills/${id}_${String(f).padStart(4,'0')}.png`, scale: 0.5});
}
console.log('ok');
