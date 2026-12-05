// Static environment layers, rasterised once through the watercolor filter into build/layers/*.png.
// Frames place them as <image> planes with camera parallax; living elements (water, grass, trees in the
// foreground, insects, birds, vehicles, characters) are drawn on top every frame.
const path = require('path');
const fs = require('fs');
const N = require('./nature');
const { f, mkRng, lerp } = require('../lib/util');
const ROOT = path.join(__dirname, '..', '..');
const DIR = path.join(ROOT, 'build', 'layers');

const MT_FAR = ['#9fb3c4', '#8399ad', null, '#8ea2a6'];
const MT_MID = ['#8f9a6a', '#6f7a52', null, '#5c7034'];
const MT_NEAR = ['#9a9a62', '#76784a', null, '#4f6a2c'];
const HILL = ['#a9b467', '#8a9a4e', '#dcc47a', '#c2b25c'];

const L = {};
const def = (name, w, h, fn, filter = 'wc') => { L[name] = { name, w, h, fn, filter }; };

/* skies */
def('sky_morning', 2400, 1300, () => N.sky(2400, 1300, 'skyMorning', [1500, 820, 300], 6, 3));
def('sky_day', 2400, 1300, () => N.sky(2400, 1300, 'skyDay', [1900, 260, 220], 7, 5));
def('sky_gold', 2400, 1300, () => N.sky(2400, 1300, 'skyGold', [1650, 900, 340], 5, 9));

/* mountains (very wide so tracking shots never run out) */
def('mtn_far', 4200, 900, () => N.mountains(11, 0, 4200, 700, 480, MT_FAR, { n: 26, oaks: 260, oakSize: 5, jag: 0.6 }));
def('mtn_mid', 4200, 1000, () => N.mountains(23, 0, 4200, 760, 520, MT_MID, { n: 22, oaks: 900, oakSize: 8, jag: 0.45 }));
def('mtn_near', 4200, 1100, () => N.mountains(37, 0, 4200, 820, 460, MT_NEAR, { n: 16, oaks: 700, oakSize: 12, jag: 0.35 }));
def('hills_fields', 4200, 1000, () => {
  let s = N.hills(5, 0, 4200, 420, 260, HILL, { n: 14, fields: 70, fieldDepth: 500 });
  const r = mkRng(77);
  for (let i = 0; i < 60; i++) s += N.oak(r() * 4200, 360 + r() * 520, 0.18 + r() * 0.16, 0);
  for (let i = 0; i < 26; i++) { const x = r() * 4200, y = 420 + r() * 420; for (let k = 0; k < 5; k++) s += N.poplar(x + k * 26, y + k * 4, 0.28 + r() * 0.08, 0); }
  return s;
});
/* village on a slope (پاصي) */
function villageCluster(seed, x0, x1, y0, n, scale) {
  const r = mkRng(seed); let s = ''; const items = [];
  for (let i = 0; i < n; i++) items.push({ x: lerp(x0, x1, r()), y: y0 + r() * 260, k: scale * (0.7 + r() * 0.5), sd: Math.floor(r() * 1000) });
  items.sort((a, b) => a.y - b.y);
  for (const it of items) {
    if (r() < 0.5) s += N.poplar(it.x - 40, it.y - 10, it.k * 1.2, 0);
    s += N.house(it.x, it.y, it.k, it.sd, { stairs: r() < 0.3 });
    if (r() < 0.4) s += N.oak(it.x + 300 * it.k, it.y + 20, it.k * 0.8, 0, ['#5c7a34', '#7d9c46', '#3f5a24']);
  }
  return s;
}
def('village_far', 3000, 900, () => {
  let s = N.hills(8, 0, 3000, 360, 140, ['#a3ae62', '#86964a', '#d8c27a', '#bdb05a'], { n: 9, fields: 18, fieldDepth: 300 });
  s += villageCluster(4, 600, 2300, 300, 26, 0.32);
  return s;
});
/* family courtyard (house front, garden wall, grape trellis) */
def('yard', 1600, 1920, () => {
  let s = `<rect width="1600" height="1920" fill="#d9c7a3"/>`;
  s += `<rect x="0" y="0" width="1600" height="1180" fill="#e6d6b8"/>`;
  // house wall with windows & door
  s += `<rect x="0" y="120" width="1600" height="1080" fill="#e9dcc2"/>`;
  for (let i = 0; i < 3; i++) s += `<rect x="${140 + i * 480}" y="420" width="220" height="300" fill="#4c5f6e"/><rect x="${140 + i * 480}" y="420" width="220" height="300" fill="none" stroke="#7a5a3a" stroke-width="16"/><path d="M${250 + i * 480},420 L${250 + i * 480},720 M${140 + i * 480},560 L${360 + i * 480},560" stroke="#7a5a3a" stroke-width="10"/><rect x="${120 + i * 480}" y="720" width="260" height="20" fill="#cbb894"/>`;
  s += `<rect x="0" y="100" width="1600" height="40" fill="#bfa884"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${30 + i * 80}" y="140" width="22" height="22" fill="#6a4a30"/>`).join('')}`;
  // trellis with vine
  s += `<g stroke="#6a4a30" stroke-width="12">${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 200},150 L${i * 200 + 100},0"/>`).join('')}</g>`;
  const r = mkRng(31);
  for (let i = 0; i < 160; i++) { const x = r() * 1600, y = r() * 260; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(26 + r() * 30)}" ry="${f(18 + r() * 20)}" fill="${['#5f8a3a', '#7da64a', '#4a7030', '#94b85a'][i % 4]}" opacity="0.9"/>`; }
  for (let i = 0; i < 9; i++) { const x = 120 + r() * 1360, y = 200 + r() * 70; s += `<g fill="#6b8f3a">${Array.from({ length: 9 }, (_, k) => `<circle cx="${f(x + (k % 3) * 12 - 12)}" cy="${f(y + Math.floor(k / 3) * 14)}" r="8"/>`).join('')}</g>`; }
  // ground: packed earth & paving
  s += `<rect x="0" y="1180" width="1600" height="740" fill="#cdb995"/>`;
  for (let i = 0; i < 40; i++) s += `<rect x="${(i % 8) * 200 + (Math.floor(i / 8) % 2) * 100}" y="${1200 + Math.floor(i / 8) * 150}" width="190" height="140" fill="#d8c6a3" stroke="#b9a37e" stroke-width="4"/>`;
  s += `<rect x="0" y="1170" width="1600" height="30" fill="#b9a37e"/>`;
  // potted plants
  for (let i = 0; i < 4; i++) { const x = 80 + i * 450; s += `<path d="M${x},1180 l80,0 l-12,-90 l-56,0 Z" fill="#b8643a"/>${N.bush(x + 40, 1092, 0.7, ['#4f8a3a', '#7ab04e', '#3a6a28'])}${i % 2 ? `<circle cx="${x + 30}" cy="1040" r="10" fill="#e8495e"/><circle cx="${x + 56}" cy="1050" r="10" fill="#f4d35e"/>` : ''}`; }
  return s;
});
/* crowded Friday picnic valley */
def('picnic_valley', 2400, 1500, () => {
  let s = `<rect x="0" y="0" width="2400" height="1500" fill="#9fb35e"/>`;
  s += N.hills(14, 0, 2400, 160, 120, ['#94a85a', '#7a8e48', '#c9b86a', '#b1a856'], { n: 8, fields: 10, fieldDepth: 100 });
  const r = mkRng(5);
  for (let i = 0; i < 14; i++) s += N.poplar(80 + i * 170 + r() * 40, 300 + r() * 40, 0.55 + r() * 0.15, 0);
  for (let i = 0; i < 8; i++) s += N.oak(r() * 2400, 380 + r() * 60, 0.6 + r() * 0.3, 0);
  for (let i = 0; i < 18; i++) s += N.rock(r() * 2400, 700 + r() * 700, 0.3 + r() * 0.5, i);
  return s;
});
/* the unsuitable spot by a murky stream */
def('badspot', 1800, 1920, () => {
  let s = `<rect width="1800" height="1920" fill="#a6ad66"/>`;
  s += N.hills(21, 0, 1800, 520, 160, ['#9aa45e', '#7f8a4a', '#c7b56c', '#aaa158'], { n: 6, fields: 6, fieldDepth: 160 });
  const r = mkRng(8);
  for (let i = 0; i < 5; i++) s += N.oak(100 + i * 380 + r() * 60, 640 + r() * 40, 0.85 + r() * 0.2, 0, ['#6a7a3a', '#86964a', '#4a5a2a']);
  s += `<rect x="0" y="900" width="1800" height="1020" fill="#a3a462"/>`;
  for (let i = 0; i < 300; i++) s += `<path d="M${f(r() * 1800)},${f(920 + r() * 1000)} l${f(r() * 6 - 3)},-${f(14 + r() * 20)}" stroke="${['#7d8a42', '#9aa452', '#bcb468'][i % 3]}" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++) s += N.bush(r() * 1800, 960 + r() * 180, 0.9 + r() * 0.5, ['#6a7a36', '#8a9a46', '#4a5a28']);
  return s;
});
/* country road with the muddy depression */
def('mudfield', 2600, 1920, () => {
  let s = `<rect width="2600" height="1920" fill="#b4ad6c"/>`;
  s += N.hills(31, 0, 2600, 520, 180, ['#a4a862', '#879050', '#d4bf78', '#b7ab5c'], { n: 9, fields: 14, fieldDepth: 260 });
  const r = mkRng(19);
  for (let i = 0; i < 9; i++) s += N.oak(r() * 2600, 600 + r() * 120, 0.5 + r() * 0.4, 0, ['#647a38', '#829a48', '#465a28']);
  s += `<rect x="0" y="820" width="2600" height="1100" fill="#b7aa70"/>`;
  for (let i = 0; i < 500; i++) s += `<path d="M${f(r() * 2600)},${f(830 + r() * 1090)} l${f(r() * 6 - 3)},-${f(10 + r() * 22)}" stroke="${['#8f8a4a', '#a8a256', '#c8b870', '#7a7a3e'][i % 4]}" stroke-width="3"/>`;
  return s;
});
/* village lane for the search montage */
def('lane', 2600, 1920, () => {
  let s = `<rect width="2600" height="1920" fill="#d2c29c"/>`;
  s += N.hills(41, 0, 2600, 520, 200, ['#a0ac60', '#86944c', '#d8c27a', '#bcae5a'], { n: 8, fields: 10, fieldDepth: 200 });
  const r = mkRng(12);
  const items = [];
  for (let i = 0; i < 7; i++) items.push([80 + i * 380 + r() * 60, 980 + (i % 2) * 40, 0.95 + r() * 0.2]);
  for (const [x, y, k] of items) { s += N.poplar(x - 30, y - 20, 1.1, 0); s += N.house(x, y, k, Math.floor(r() * 99), { stairs: r() < 0.5 }); }
  s += `<rect x="0" y="1000" width="2600" height="920" fill="#c9b78f"/>`;
  s += `<path d="M0,1140 L2600,1140 L2600,1400 L0,1400 Z" fill="#a59a86"/>`;
  for (let i = 0; i < 80; i++) s += `<ellipse cx="${f(r() * 2600)}" cy="${f(1150 + r() * 240)}" rx="${f(8 + r() * 20)}" ry="${f(3 + r() * 5)}" fill="#8d8270" opacity="0.6"/>`;
  for (let i = 0; i < 20; i++) s += N.rock(r() * 2600, 1420 + r() * 120, 0.3 + r() * 0.3, i + 3);
  return s;
});
/* the goat owner's home: stone wall, gate, walnut tree */
def('owner_home', 1800, 1920, () => {
  let s = `<rect width="1800" height="1920" fill="#cfbf98"/>`;
  s += N.hills(51, 0, 1800, 520, 220, ['#a3ae62', '#86964a', '#d8c27a', '#bdb05a'], { n: 6, fields: 6, fieldDepth: 200 });
  s += N.house(260, 1000, 1.6, 7, { w: 520, h: 300, d: 120, doorCol: '#2f6a7a' });
  s += N.oak(1350, 1040, 1.9, 0, ['#55762f', '#78983f', '#3a5622']);
  s += `<rect x="0" y="1000" width="1800" height="920" fill="#c4b48c"/>`;
  // dry-stone wall
  const r = mkRng(3);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) s += `<ellipse cx="${i * 70 + (row % 2) * 35}" cy="${1060 - row * 34}" rx="${f(34 + r() * 8)}" ry="${f(18 + r() * 4)}" fill="${['#b5ab98', '#a39985', '#c7bfae'][Math.floor(r() * 3)]}" stroke="#8a806e" stroke-width="2"/>`;
  s += `<rect x="900" y="960" width="160" height="110" fill="#8a6a46" stroke="#5a4330" stroke-width="4"/><path d="M900,990 L1060,990 M900,1030 L1060,1030" stroke="#5a4330" stroke-width="4"/>`;
  return s;
});

function href(name) { return 'file://' + path.join(DIR, name + '.png'); }
/** place a layer; (x,y) = top-left in world space, k = scale */
function layer(name, x = 0, y = 0, k = 1, opt = {}) {
  const l = L[name];
  return `<image href="${href(name)}" x="${f(x)}" y="${f(y)}" width="${f(l.w * k)}" height="${f(l.h * k)}" preserveAspectRatio="none" ${opt.op != null ? `opacity="${opt.op}"` : ''} ${opt.blur ? `filter="url(#blur${opt.blur})"` : ''}/>`;
}
async function buildAll(force = false) {
  const { chromium } = require('playwright');
  const { natureDefs } = N;
  const { defs } = require('../lib/defs');
  fs.mkdirSync(DIR, { recursive: true });
  const browser = await chromium.launch();
  for (const l of Object.values(L)) {
    const out = path.join(DIR, l.name + '.png');
    if (!force && fs.existsSync(out)) continue;
    const page = await browser.newPage({ viewport: { width: l.w, height: l.h } });
    const html = `<!doctype html><html><body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="${l.w}" height="${l.h}" viewBox="0 0 ${l.w} ${l.h}"><defs>${defs()}${natureDefs()}</defs><g filter="url(#${l.filter})">${l.fn()}</g></svg></body></html>`;
    await page.setContent(html);
    await page.waitForTimeout(100);
    await page.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: l.w, height: l.h } });
    await page.close();
    console.log('layer', l.name);
  }
  await browser.close();
}
module.exports = { L, layer, buildAll, href, MT_FAR, MT_MID, MT_NEAR, HILL };
if (require.main === module) buildAll(process.argv.includes('--force'));
