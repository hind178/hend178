// YouTube thumbnail (1280×720, rendered from 1920×1080) -> deliverables/thumbnail_*.jpg
const path = require('path');
const { openPage, setFrame, wrap, setExtraDefs, ROOT } = require('../src/engine');
setExtraDefs(() => require('../src/environments/backgrounds').paintDefs);
const K = require('../src/scenes/kit');
const { mother } = require('../src/characters/villager');
const kid = require('../src/characters/kid');
const { f, mkRng } = K;

function straw(x0, y0, x1, y1, w, tone = 0) {
  const c = [['#e6c77e', '#b88a40', '#fff0b8'], ['#d9b66b', '#a87a34', '#f6e0a0'], ['#cfa858', '#9a6e2c', '#f0d896']][tone % 3];
  return `<path d="M${x0},${y0} L${x1},${y1}" stroke="${c[1]}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="M${x0},${y0} L${x1},${y1}" stroke="${c[0]}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x0 - w * .25},${y0} L${x1 - w * .25},${y1}" stroke="${c[2]}" stroke-width="${w * .2}" opacity=".8"/>`;
}
function lentil(x, y, w) {
  return `<ellipse cx="${x}" cy="${y + w * .17}" rx="${w * .52}" ry="${w * .1}" fill="#3a2010" opacity=".35" filter="url(#blur4)"/>
  <path d="M${x - w / 2},${y} C${x - w * .35},${y - w * .22} ${x + w * .35},${y - w * .22} ${x + w / 2},${y} C${x + w * .35},${y + w * .16} ${x - w * .35},${y + w * .16} ${x - w / 2},${y} Z" fill="#c8743a" stroke="#8a4a1e" stroke-width="4"/>
  <path d="M${x - w * .3},${y - w * .08} C${x - w * .1},${y - w * .15} ${x + w * .15},${y - w * .14} ${x + w * .3},${y - w * .07}" stroke="#f0a868" stroke-width="${w * .04}" fill="none"/>`;
}
function scene(v) {
  let s = `<g transform="translate(-700,-500) scale(2.2)">${K.bg('kitchen_blur.jpg')}</g><rect width="1920" height="1080" fill="#2a1408" opacity=".35"/>`;
  // floured table surface
  s += `<path d="M-50,760 L1970,760 L1970,1130 L-50,1130 Z" fill="#efe3c8"/><rect x="-50" y="730" width="2020" height="60" fill="#efe3c8" opacity=".7" filter="url(#blur14)"/>`;
  const r = mkRng(5); let g = ''; for (let i = 0; i < 70; i++) { const x = r() * 1920, y = 780 + r() * 300; g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2 + r() * 6)}" fill="#fffdf6" stroke="#e0d2b4"/>`; } s += g;
  // mother, huge, on the right — looking down-left, searching
  s += `<g opacity=".97">${mother.draw({ x: 1500, y: 540 + 1520 * 1.25, s: 1.25, turn: -0.2, look: [-0.8, 0.55], worry: 0.75, brow: 0.6, smile: -0.05, open: 0.25, tears: v === 'b' ? 0.6 : 0, armR: { a: 6, e: -10 }, armL: { a: 6, e: -10 } }, { noLegs: true })}</g>`;
  // golden glow behind Nisko
  s += `<circle cx="700" cy="800" r="420" fill="url(#magic)" opacity=".9"/><circle cx="640" cy="720" r="230" fill="#fff2c0" opacity=".35" filter="url(#blur30)"/>`;
  // straws of the broom at the far left
  for (let i = 0; i < 4; i++) s += straw(30 + i * 80, -60, 10 + i * 90, 1140, 46, i);
  // Nisko next to a lentil of the same size
  s += lentil(1010, 960, 400);
  s += kid.draw({ x: 640, y: 1000, s: 1.6, look: [0.75, -0.35], smile: 0.15, worry: 0.55, open: 0.35, armL: [20, -20], armR: [120, -40], blink: 0 }, 'nisko', 'TH');
  s += K.sparkles(2.3, 700, 740, 360, 40, 7, 1, 1.6);
  // text
  s += `<rect x="0" y="0" width="1920" height="330" fill="url(#thTop)"/>`;
  s += K.text('نيسكو الصغير', 700, 210, 190, { fill: '#F2CC6E', stroke: '#3a1206', sw: 16, font: 'Reem Kufi' });
  s += `<g transform="rotate(-3 640 330)"><rect x="300" y="265" width="700" height="120" rx="20" fill="#8F3A48" stroke="#F2CC6E" stroke-width="6"/></g>`;
  s += `<g transform="rotate(-3 640 330)">${K.text('بحجم حبة العدس!', 650, 350, 78, { fill: '#FFF6E2', stroke: '#3a1206', sw: 5, font: 'Reem Kufi' })}</g>`;
  s += `<rect x="1540" y="40" width="340" height="80" rx="40" fill="#25364E" opacity=".9" stroke="#D9B66B" stroke-width="4"/>` + K.text('حكايات جدتي', 1710, 95, 40, { fill: '#D9B66B' });
  s += K.grade({ warm: 0.12, vig: 0.55 });
  return `<defs><linearGradient id="thTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0a04" stop-opacity=".75"/><stop offset="1" stop-color="#1a0a04" stop-opacity="0"/></linearGradient></defs>` + s;
}
(async () => {
  const { browser, page } = await openPage(1);
  for (const v of ['a', 'b']) {
    await setFrame(page, wrap(scene(v)));
    const full = path.join(ROOT, 'build', `thumb_${v}.png`);
    await page.screenshot({ path: full });
    require('child_process').execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', full, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', path.join(ROOT, 'deliverables', `thumbnail_${v}.jpg`)]);
  }
  await browser.close(); console.log('ok');
})();
