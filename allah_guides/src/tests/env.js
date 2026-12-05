const { openPage, snapshot } = require('../engine');
const K = require('../scenes/kit');
const { layer } = require('../world/layers');
const N = require('../world/nature');
const V = require('../world/vehicles');
const { C } = require('../characters/cast');
const G = require('../characters/goat');
(async () => {
  const { browser, page } = await openPage(0.5);
  const t = 3;
  const a = K.cam([540, 960, 1], layer('sky_morning', -600, -200, 1), 0.1) + K.cam([540, 960, 1], layer('mtn_far', -1200, 300, 1), 0.2)
    + K.cam([540, 960, 1], layer('mtn_mid', -1500, 480, 1), 0.4) + K.cam([540, 960, 1], layer('village_far', -900, 900, 0.8), 0.7)
    + K.cam([540, 960, 1], layer('hills_fields', -1500, 1150, 1), 0.85) + N.grass(0, 1080, 1900, 120, t, 3, { h: 90, flowers: 0.2 }) + N.birds(t, 100, 300) + K.grade({ warm: 0.12 });
  await snapshot(page, a, '/tmp/claude-0/s/763831385716/scratchpad/envA.jpg');
  const b = layer('mudfield', -700, 0) + `<path d="M-100,1150 L1200,1110 L1200,1260 L-100,1300 Z" fill="#8d8579"/>`
    + N.mudPatch(560, 1500, 380, 120, t) + G.draw('g1', { x: 420, y: 1560, s: 0.55, dirt: 1, struggle: 1, breathe: t, tag: 'ga' }) + G.draw('g2', { x: 700, y: 1520, s: 0.5, dirt: 1, struggle: 1, breathe: t + 1, dir: -1, tag: 'gb' })
    + `<path d="M120,1530 C300,1600 800,1600 1000,1530 L1000,1700 L120,1700 Z" fill="url(#mudGrad)"/>`
    + V.car('pickup', { x: 300, y: 1220, s: 0.42, color: '#c8c2b4' }) + V.car('sedan', { x: 820, y: 1215, s: 0.38, color: '#f2f0ea' })
    + C.father.draw({ x: 260, y: 1420, s: 0.2, look: [0.5, 0.3] }) + C.hind.draw({ x: 900, y: 1440, s: 0.2, look: [-0.5, 0.3], turn: -0.3 })
    + N.grass(0, 1080, 1880, 100, t, 5, { h: 120 }) + K.grade();
  await snapshot(page, b, '/tmp/claude-0/s/763831385716/scratchpad/envB.jpg');
  const c = layer('yard', -260, 0) + V.car('suv', { x: 300, y: 1560, s: 0.6, color: '#b8bcc2' })
    + C.mother.draw({ x: 640, y: 1700, s: 0.38, ...K.idle(t) }) + C.hind.draw({ x: 860, y: 1760, s: 0.4, ...K.idle(t, 2), armR: { a: 30, e: -60, hand: 'grip' } }) + C.sister.draw({ x: 160, y: 1800, s: 0.4 }) + K.grade();
  await snapshot(page, c, '/tmp/claude-0/s/763831385716/scratchpad/envC.jpg');
  await browser.close();
})();
