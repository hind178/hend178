import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const names = process.argv.slice(2);
fs.mkdirSync('public/zplates', {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const name of names) {
  const composition = await selectComposition({serveUrl, id: 'ZPlate', inputProps: {name}});
  await renderStill({serveUrl, composition, frame: 0, inputProps: {name}, imageFormat: 'png', output: `public/zplates/${name}.png`});
  console.log(name);
}
