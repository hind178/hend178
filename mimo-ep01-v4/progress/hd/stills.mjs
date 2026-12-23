import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [comp, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: comp});
for (const s of secs) {
  const f = Math.round(parseFloat(s) * 30);
  await renderStill({serveUrl, composition, frame: f, output: `progress/hd/st/${comp}_${s}.png`, scale: 0.5});
}
console.log('ok');
