// Cover images (1080x1920) for both episodes, composed from the real episode frames + title typography.
// Usage: node src/covers.js  -> output/ALLAH_GUIDES_YOUR_PATH_EP0{1,2}_Cover.jpg
const path = require('path');
const { openPage, setFrame, wrap, ROOT } = require('./engine');
const { arabic, grade } = require('./scenes/kit');
const EP1 = require('./ep1');
const { cam, rays } = require('./scenes/kit');
const { layer } = require('./world/layers');
const { C } = require('./characters/cast');
const G = require('./characters/goat');
const ep2Bg = () => `<rect width="1080" height="1920" fill="#c4b48c"/>` + cam([700, 1050, 1.25], layer('sky_gold', -700, -500) + layer('owner_home', -360, 0)
  + C.owner.draw({ x: 860, y: 1560, s: 0.38, turn: -0.3, look: [-0.6, 0.5], smile: 0.9, smileEyes: 0.6, armR: { a: 38, e: -30, hand: 'open' } })
  + G.draw('g1', { x: 640, y: 1585, s: 0.34, head: 18, look: 0.5, tag: 'cv1' }) + G.draw('g2', { x: 470, y: 1610, s: 0.32, head: 22, look: 0.5, tag: 'cv2' }), 1) + rays(1, 950, -80, 0.2);

const shade = (top = 0.75, bot = 0.6) => `<defs><linearGradient id="cvT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c05" stop-opacity="${top}"/><stop offset="0.38" stop-color="#140c05" stop-opacity="0"/><stop offset="0.72" stop-color="#140c05" stop-opacity="0"/><stop offset="1" stop-color="#140c05" stop-opacity="${bot}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#cvT)"/>`;
const badge = (txt, y) => `<rect x="390" y="${y - 52}" width="300" height="72" rx="36" fill="#c9862e"/><g>${arabic(txt, 540, y, 44, { fill: '#fffaf0' })}</g>`;
const title = (y) => `<g filter="url(#textGlow)">${arabic('حين يسوقك الله', 540, y, 112, { fill: '#fffaf0', stroke: '#3a2410', sw: 10 })}${arabic('إلى المكان الصحيح', 540, y + 130, 112, { fill: '#ffe2a6', stroke: '#3a2410', sw: 10 })}</g>`;

const covers = {
  EP01: () => EP1.frame(67.6) + shade(0.85, 0.8) + badge('الحلقة ١', 330) + title(500)
    + `<g filter="url(#textGlow)">${arabic('السفرة اللي ما مشت مثل ما خططوا', 540, 1560, 58, { fill: '#fffaf0', stroke: '#3a2410', sw: 8 })}${arabic('وفي الطين… كان شي يتحرك', 540, 1650, 50, { fill: '#ffd98f', stroke: '#3a2410', sw: 7 })}</g>`,
  EP02: () => ep2Bg() + shade(0.85, 0.8) + grade({ warm: 0.12, leak: 0.3, vig: 0.3, tint: '#ffa050' }) + badge('الحلقة ٢', 330) + title(500)
    + `<g filter="url(#textGlow)">${arabic('لم تكن صدفة', 540, 1720, 96, { fill: '#ffe2a6', stroke: '#3a2410', sw: 10 })}${arabic('حين جعلهم الله سبباً في نجاة غيرهم', 540, 1810, 48, { fill: '#fffaf0', stroke: '#3a2410', sw: 7 })}</g>`,
};
// 16:9 YouTube thumbnail: drawn as a 1920x1080 composition scaled into the top of the 1080-wide stage,
// then captured at deviceScaleFactor 16/9 so the clip comes out at exactly 1920x1080.
const ytThumb = () => {
  const panel = (inner, x, vb) => `<svg x="${x}" y="0" width="960" height="1080" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  const comp = panel(EP1.frame(67.6), 0, '60 520 960 1080') + panel(ep2Bg() + grade({ warm: 0.12, leak: 0.3, vig: 0.3, tint: '#ffa050' }), 960, '-100 340 1280 1440')
    + `<defs><linearGradient id="ytT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c05" stop-opacity="0.85"/><stop offset="0.42" stop-color="#140c05" stop-opacity="0"/><stop offset="0.8" stop-color="#140c05" stop-opacity="0"/><stop offset="1" stop-color="#140c05" stop-opacity="0.9"/></linearGradient>
      <linearGradient id="ytD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3d9a4" stop-opacity="0"/><stop offset="0.5" stop-color="#f3d9a4"/><stop offset="1" stop-color="#f3d9a4" stop-opacity="0"/></linearGradient></defs>
      <rect width="1920" height="1080" fill="url(#ytT)"/><rect x="957" y="0" width="6" height="1080" fill="#f3d9a4" opacity="0.85"/>
      <g filter="url(#textGlow)">${arabic('حين يسوقك الله إلى المكان الصحيح', 960, 175, 118, { fill: '#fffaf0', stroke: '#3a2410', sw: 12 })}</g>
      <rect x="560" y="215" width="800" height="4" fill="url(#ytD)"/>
      <text x="960" y="282" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="46" letter-spacing="6" fill="#ffe2a6" stroke="#3a2410" stroke-width="6" paint-order="stroke">WHEN ALLAH GUIDES YOUR PATH</text>
      <g filter="url(#textGlow)">${arabic('السفرة اللي ما مشت مثل ما خططوا', 480, 1040, 58, { fill: '#fffaf0', stroke: '#3a2410', sw: 8 })}${arabic('لم تكن صدفة', 1440, 1045, 80, { fill: '#ffe2a6', stroke: '#3a2410', sw: 10 })}</g>
      <rect x="390" y="918" width="180" height="58" rx="29" fill="#c9862e"/>${arabic('الحلقة ١', 480, 960, 38, { fill: '#fffaf0' })}
      <rect x="1350" y="918" width="180" height="58" rx="29" fill="#c9862e"/>${arabic('الحلقة ٢', 1440, 960, 38, { fill: '#fffaf0' })}`;
  return `<rect width="1080" height="1920" fill="#000"/><g transform="scale(0.5625)">${comp}</g>`;
};
(async () => {
  {
    const { browser, page } = await openPage(16 / 9);
    await setFrame(page, wrap(ytThumb()));
    await page.waitForTimeout(200);
    const out = path.join(ROOT, 'output', 'ALLAH_GUIDES_YOUR_PATH_YouTube_Thumbnail.jpg');
    await page.screenshot({ path: out, type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: 1080, height: 608 } });
    console.log(out);
    await browser.close();
    if (process.argv[2] === 'yt') return;
  }
  const { browser, page } = await openPage(1);
  for (const [ep, fn] of Object.entries(covers)) {
    await setFrame(page, wrap(fn()));
    await page.waitForTimeout(150);
    const out = path.join(ROOT, 'output', `ALLAH_GUIDES_YOUR_PATH_${ep}_Cover.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 93 });
    console.log(out);
  }
  await browser.close();
})();
