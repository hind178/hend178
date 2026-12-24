import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const ids = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const i of ids) {
  const composition = await selectComposition({serveUrl, id: 'OmSheet', inputProps: {i}});
  await renderStill({serveUrl, composition, frame: 0, inputProps: {i}, output: `progress/om/st/sheet_${i}.png`, scale: 0.4});
}
console.log('ok');
