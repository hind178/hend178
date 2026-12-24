import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [comp, sec, out, scale='0.5', props='{}'] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const inputProps = JSON.parse(props);
const composition = await selectComposition({serveUrl, id: comp, inputProps});
await renderStill({serveUrl, composition, frame: Math.round(parseFloat(sec) * 30), output: out, scale: parseFloat(scale), inputProps, imageFormat: out.endsWith('.jpg') ? 'jpeg' : 'png'});
console.log('ok');
