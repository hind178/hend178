import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'HindSheet'});
await renderStill({serveUrl, composition, frame: 0, output: process.argv[2] || 'out/Hind_New_Character_Design.png', scale: Number(process.argv[3] || 1)});
console.log('ok');
