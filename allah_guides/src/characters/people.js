// Parametric cast rig — same local frame & joint system as Hind (head top ~128, chin ~415, shoulders y 520,
// waist ~790, feet 1850).  Every family member / villager is a spec: face style, skin, headwear, beard,
// outfit, build.  Faces reuse the shared parametric features (rig.features) so the whole cast shares one
// drawing language, while proportions, eyes, brows, noses, beards and clothing keep everyone distinct.
const { f, lerp, clamp, smooth, tube } = require('../lib/util');
const R = require('./rig');

const SKINS = {
  fair: { skin: '#f6d3bf', skinLight: '#fde6d9', skinShade: '#e7b099', skinDeep: '#d4937b', skinLine: '#b2705b', blush: '#ef9a92' },
  wheat: { skin: '#eec3a4', skinLight: '#f8dcc6', skinShade: '#dca385', skinDeep: '#c4846a', skinLine: '#a16350', blush: '#e48d7e' },
  tan: { skin: '#dcac88', skinLight: '#ecc6a8', skinShade: '#c48d6b', skinDeep: '#a87256', skinLine: '#875742', blush: '#d4836e' },
  olive: { skin: '#e6b994', skinLight: '#f3d2b6', skinShade: '#d29b76', skinDeep: '#b97f5e', skinLine: '#97604a', blush: '#dc8a76' },
  weathered: { skin: '#cf9b76', skinLight: '#e3b996', skinShade: '#b47e5c', skinDeep: '#986348', skinLine: '#7a4c38', blush: '#c8785f' },
  child: { skin: '#f8d8c4', skinLight: '#feebe0', skinShade: '#ebb6a0', skinDeep: '#d99a82', skinLine: '#b97661', blush: '#f4a09a' },
};

const FACE_F = `M408,230 C402,280 408,334 424,366 C442,396 470,414 500,415 C530,414 558,396 576,366 C592,334 598,280 592,230 C570,204 430,204 408,230 Z`;
const HOLE_F = `M500,200 C450,200 417,226 413,262 C409,300 415,336 429,364 C445,391 472,407 500,408 C528,407 555,391 571,364 C585,336 591,300 587,262 C583,226 550,200 500,200 Z`;
const FACE_M = `M404,214 C396,262 398,322 414,362 C432,404 468,426 500,427 C532,426 568,404 586,362 C602,322 604,262 596,214 C580,168 420,168 404,214 Z`;
const FACE_K = `M404,236 C398,292 410,344 432,374 C452,400 476,412 500,413 C524,412 548,400 568,374 C590,344 602,292 596,236 C572,196 428,196 404,236 Z`;

/* ---------------------------------------------------------------- defs per character */
function lin(id, stops, x2 = 1, y2 = 0) { return `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`; }
function radi(id, stops, cx = 0.5, cy = 0.5, r = 0.6) { return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`; }
function shade(hex, k) { // k<0 darker, k>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (k < 0) { r *= 1 + k; g *= 1 + k; b *= 1 + k; } else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
  return '#' + [r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
}
function skinDefs(id, s) {
  return radi(`${id}Face`, [[0, s.skinLight], [0.55, s.skin], [1, s.skinShade]], 0.45, 0.42, 0.62)
    + lin(`${id}Limb`, [[0, s.skinShade], [0.45, s.skin], [1, s.skinLight]])
    + lin(`${id}LimbV`, [[0, s.skinShade], [0.5, s.skin], [1, s.skinShade]]);
}
function clothDefs(id, c, key) {
  return lin(`${id}${key}`, [[0, shade(c, -0.22)], [0.32, shade(c, 0.18)], [0.62, c], [1, shade(c, -0.3)]]);
}

/* ---------------------------------------------------------------- pieces */
function hijab(sp, id, sway) {
  const c = sp.hijab, line = shade(c, -0.5), deep = shade(c, -0.3), light = shade(c, 0.35);
  const head = `M500,128 C430,126 382,160 366,214 C352,260 352,316 358,366 C364,410 376,440 394,462 C364,480 336,500 320,530 C340,560 420,580 500,582 C580,580 660,560 680,530 C664,500 636,480 606,462 C624,440 636,410 642,366 C648,316 648,260 634,214 C618,160 570,126 500,128 Z`;
  const frame = `${head} ${HOLE_F}`;
  const tailL = `M330,520 C318,600 ${f(312 + sway * 8)},700 ${f(318 + sway * 12)},${sp.drapeLen || 820} L${f(380 + sway * 12)},${(sp.drapeLen || 820) - 10} C384,700 386,600 392,530 Z`;
  const tailR = `M670,520 C682,600 ${f(688 + sway * 8)},700 ${f(682 + sway * 12)},${sp.drapeLen || 820} L${f(620 + sway * 12)},${(sp.drapeLen || 820) - 10} C616,700 614,600 608,530 Z`;
  let pat = '';
  if (sp.hijabPattern === 'dots') pat = `<g clip-path="url(#${id}HijClip)" fill="${light}" opacity="0.8">${Array.from({ length: 60 }, (_, i) => `<circle cx="${350 + (i * 47) % 320}" cy="${130 + Math.floor(i / 7) * 52 + (i % 2) * 20}" r="4"/>`).join('')}</g>`;
  if (sp.hijabPattern === 'floral') pat = `<g clip-path="url(#${id}HijClip)" opacity="0.85">${Array.from({ length: 34 }, (_, i) => { const x = 350 + (i * 61) % 320, y = 140 + Math.floor(i / 5) * 64 + (i % 3) * 14; return `<g transform="translate(${x},${y})"><circle r="7" fill="${sp.hijab2 || light}"/><circle r="3" fill="${deep}"/></g>`; }).join('')}</g>`;
  return {
    back: `<path d="${tailL}" fill="url(#${id}Hij)" stroke="${line}" stroke-width="2"/><path d="${tailR}" fill="url(#${id}Hij)" stroke="${line}" stroke-width="2"/>`,
    front: `<clipPath id="${id}HijClip"><path d="${frame}" clip-rule="evenodd"/></clipPath>
      <path d="${frame}" fill-rule="evenodd" fill="url(#${id}Hij)"/>${pat}
      <g clip-path="url(#${id}HijClip)" fill="none"><path d="${HOLE_F}" stroke="${deep}" stroke-width="10" opacity="0.5" filter="url(#blur4)"/>
        <path d="M384,196 C420,146 520,130 604,156" stroke="${light}" stroke-width="7" opacity="0.5" filter="url(#blur4)"/>
        <path d="M612,186 C640,226 650,286 646,346" stroke="${deep}" stroke-width="10" opacity="0.35" filter="url(#blur8)"/>
        <path d="M380,470 C440,520 560,520 620,470" stroke="${deep}" stroke-width="3" opacity="0.5"/></g>
      ${sp.band ? `<path d="M416,244 C440,214 560,214 584,244 L584,256 C560,228 440,228 416,256 Z" fill="${sp.band}" stroke="${line}" stroke-width="1"/>` : ''}
      <path d="${frame}" fill-rule="evenodd" fill="none" stroke="${line}" stroke-width="2.2"/>`,
  };
}
function maleHair(sp) {
  const c = sp.hair || '#2b1d16', hi = shade(c, 0.3), dk = shade(c, -0.4);
  if (sp.hairStyle === 'bald') return `<path d="M404,232 C398,200 412,190 420,200 M596,232 C602,200 588,190 580,200" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  const cap = sp.hairStyle === 'curly'
    ? smooth(Array.from({ length: 22 }, (_, i) => { const a = Math.PI * (1 + i / 21); const r = (i % 2 ? 112 : 122); return [500 + Math.cos(a) * r * 0.98, 222 + Math.sin(a) * r * 0.9]; }), false) + ' L604,240 C580,206 420,206 396,240 Z'
    : `M396,250 C388,170 440,112 500,110 C566,110 614,160 604,250 C598,226 584,206 566,196 C540,206 470,206 438,196 C416,206 402,226 396,250 Z`;
  return `<path d="${cap}" fill="${c}" stroke="${dk}" stroke-width="2"/>
    <path d="M430,140 C470,120 540,120 570,140" stroke="${hi}" stroke-width="6" fill="none" opacity="0.6" filter="url(#blur2)"/>
    <path d="M398,246 C396,270 400,292 404,306 L412,306 C410,282 410,262 412,246 Z M602,246 C604,270 600,292 596,306 L588,306 C590,282 590,262 588,246 Z" fill="${c}"/>`;
}
function girlHair(sp, sway) {
  const c = sp.hair || '#3a2416', hi = shade(c, 0.35), dk = shade(c, -0.4);
  const back = sp.hairStyle === 'braids'
    ? `<path d="M410,300 C396,380 ${f(392 + sway * 6)},460 ${f(400 + sway * 10)},560" stroke="${c}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M590,300 C604,380 ${f(608 + sway * 6)},460 ${f(600 + sway * 10)},560" stroke="${c}" stroke-width="34" fill="none" stroke-linecap="round"/>
       <circle cx="${f(400 + sway * 10)}" cy="566" r="10" fill="${sp.tie || '#e2557a'}"/><circle cx="${f(600 + sway * 10)}" cy="566" r="10" fill="${sp.tie || '#e2557a'}"/>`
    : `<path d="M560,170 C640,170 ${f(680 + sway * 8)},260 ${f(660 + sway * 14)},380 C${f(650 + sway * 14)},420 ${f(620 + sway * 10)},430 ${f(610 + sway * 8)},400 C640,320 620,230 560,200 Z" fill="${c}" stroke="${dk}" stroke-width="2"/>`;
  const front = `<path d="M396,290 C380,180 440,118 500,118 C566,118 620,180 604,290 C596,240 574,212 540,200 C520,226 470,236 430,226 C412,240 402,262 396,290 Z" fill="${c}" stroke="${dk}" stroke-width="2"/>
    <path d="M436,150 C470,130 540,128 572,150" stroke="${hi}" stroke-width="7" fill="none" opacity="0.6" filter="url(#blur2)"/>
    ${sp.hairStyle === 'braids' ? '' : `<circle cx="566" cy="182" r="11" fill="${sp.tie || '#f2b63c'}"/>`}`;
  return { back, front };
}
function jamadani(sp) { // Kurdish turban-style head scarf (black & white check)
  const c = sp.turban || '#2b2b2e';
  return `<pattern id="${sp.id}Chk" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><rect width="16" height="16" fill="${c}"/><rect width="8" height="8" fill="#e9e4da"/><rect x="8" y="8" width="8" height="8" fill="#e9e4da" opacity="0.6"/></pattern>
    <path d="M388,236 C380,160 440,112 500,110 C560,112 620,160 612,236 C600,226 580,220 560,226 C540,214 460,214 440,226 C420,220 400,226 388,236 Z" fill="url(#${sp.id}Chk)" stroke="#111" stroke-width="2"/>
    <path d="M384,238 C420,212 580,212 616,238 C612,252 604,258 594,256 C560,236 440,236 406,256 C396,258 388,252 384,238 Z" fill="url(#${sp.id}Chk)" stroke="#111" stroke-width="2"/>
    <path d="M396,170 C440,150 520,140 590,168" stroke="#111" stroke-width="3" fill="none" opacity="0.5"/>
    <g fill="#111">${Array.from({ length: 9 }, (_, i) => `<path d="M${592 + i * 3},${250 + i * 9} l6,10 l-10,-2 Z"/>`).join('')}</g>`;
}
function beard(sp) {
  const c = sp.beardColor || sp.hair || '#2b1d16', dk = shade(c, -0.35), hi = shade(c, 0.3);
  const must = `<path d="M458,364 C470,352 488,354 500,360 C512,354 530,352 542,364 C530,374 514,372 500,368 C486,372 470,374 458,364 Z" fill="${c}" stroke="${dk}" stroke-width="1.2"/>`;
  if (sp.beard === 'mustache') return must;
  const full = sp.beard === 'full';
  const lowY = full ? 478 : 446;
  return `<path d="M400,286 C398,350 416,${lowY - 50} 450,${lowY - 16} C470,${lowY} 530,${lowY} 550,${lowY - 16} C584,${lowY - 50} 602,350 600,286 C594,330 584,360 566,374 C556,394 532,404 500,404 C468,404 444,394 434,374 C416,360 406,330 400,286 Z" fill="${c}" stroke="${dk}" stroke-width="1.6"/>
    <g stroke="${hi}" stroke-width="1.4" opacity="0.45" fill="none">${Array.from({ length: 10 }, (_, i) => { const x = 430 + i * 15; return `<path d="M${x},${400 + (i % 3) * 6} l${(i - 5) * 0.8},${full ? 50 : 24}"/>`; }).join('')}</g>
    ${must}`;
}
function wrinkles(sp) {
  return `<g fill="none" stroke="${SKINS[sp.skin].skinLine}" stroke-width="1.4" opacity="0.55" stroke-linecap="round">
    <path d="M450,236 C480,230 520,230 550,236"/><path d="M458,248 C484,244 516,244 542,248"/>
    <path d="M462,336 C452,352 452,366 458,380"/><path d="M538,336 C548,352 548,366 542,380"/>
    <path d="M430,302 C424,306 420,312 420,318"/><path d="M570,302 C576,306 580,312 580,318"/></g>`;
}
function glasses() {
  return `<g fill="none" stroke="#3a3330" stroke-width="3.4"><rect x="424" y="276" width="62" height="44" rx="14"/><rect x="514" y="276" width="62" height="44" rx="14"/><path d="M486,292 C494,286 506,286 514,292"/><path d="M424,290 L404,284 M576,290 L596,284"/></g>
    <rect x="428" y="280" width="54" height="36" rx="12" fill="#cfe6f2" opacity="0.18"/><rect x="518" y="280" width="54" height="36" rx="12" fill="#cfe6f2" opacity="0.18"/>`;
}

/* ---------------------------------------------------------------- body */
function torsoPath(bw, low = 790) {
  const L = (x) => f(500 + (x - 500) * bw);
  return `M${L(330)},505 C${L(318)},545 ${L(322)},605 ${L(332)},655 C${L(342)},705 ${L(352)},745 ${L(360)},${low} L${L(640)},${low} C${L(648)},745 ${L(658)},705 ${L(668)},655 C${L(678)},605 ${L(682)},545 ${L(670)},505 C${L(600)},478 ${L(400)},478 ${L(330)},505 Z`;
}
function shoe(cx, rot, col) {
  const dk = shade(col, -0.45), lt = shade(col, 0.3);
  return `<g transform="rotate(${rot} ${cx} 1800)"><path d="M${cx - 42},1814 C${cx - 44},1840 ${cx - 26},1853 ${cx},1853 C${cx + 26},1853 ${cx + 44},1840 ${cx + 42},1814 C${cx + 36},1780 ${cx + 22},1764 ${cx},1764 C${cx - 22},1764 ${cx - 36},1780 ${cx - 42},1814 Z" fill="${col}" stroke="${dk}" stroke-width="2"/>
    <ellipse cx="${cx - 10}" cy="1812" rx="12" ry="7" fill="${lt}" opacity="0.6" filter="url(#blur2)"/></g>`;
}
function lowerBody(sp, pz, id, sway) {
  const lift = (side) => pz.walkAmp ? Math.max(0, Math.sin(pz.walk + (side ? Math.PI : 0))) * 24 * pz.walkAmp : 0;
  const bw = sp.bw || 1, b = sp.bottom || {}, col = b.color || '#3b3f4a', dk = shade(col, -0.45);
  const l1 = lift(0), l2 = lift(1);
  const shoes = sp.shoe || '#3a2a22';
  if (b.type === 'dress') { // long dress to the ankles
    const hw0 = 150 * bw, hw1 = 250 * bw, top = b.from || 780, hem = 1760;
    const hemD = `M${f(500 - hw0)},${top} C${f(500 - hw0 - 20)},1100 ${f(500 - hw1 + 10)},1500 ${f(500 - hw1)},${hem} C${f(500 - hw1 / 2)},${hem + 18} ${f(500 + hw1 / 2)},${hem + 18} ${f(500 + hw1)},${hem} C${f(500 + hw1 - 10)},1500 ${f(500 + hw0 + 20)},1100 ${f(500 + hw0)},${top} Z`;
    return `<g transform="translate(0,${f(-l1)})">${shoe(452, 4, shoes)}</g><g transform="translate(0,${f(-l2)})">${shoe(548, -4, shoes)}</g>
      <g transform="translate(500,${top}) skewX(${f(sway)}) translate(-500,-${top})"><path d="${hemD}" fill="url(#${id}C2)" stroke="${dk}" stroke-width="2"/>
      ${b.band ? `<path d="M${f(500 - hw1 + 4)},${hem - 40} C${f(500 - hw1 / 2)},${hem - 24} ${f(500 + hw1 / 2)},${hem - 24} ${f(500 + hw1 - 4)},${hem - 40} L${f(500 + hw1)},${hem - 4} C${f(500 + hw1 / 2)},${hem + 12} ${f(500 - hw1 / 2)},${hem + 12} ${f(500 - hw1)},${hem - 4} Z" fill="${b.band}" opacity="0.9"/>` : ''}
      <g fill="none" stroke="${dk}" stroke-width="2" opacity="0.4"><path d="M${f(500 - hw0 * 0.4)},${top + 40} C${f(500 - hw1 * 0.5)},1300 ${f(500 - hw1 * 0.55)},1500 ${f(500 - hw1 * 0.6)},${hem}"/><path d="M500,${top + 40} L500,${hem}"/><path d="M${f(500 + hw0 * 0.4)},${top + 40} C${f(500 + hw1 * 0.5)},1300 ${f(500 + hw1 * 0.55)},1500 ${f(500 + hw1 * 0.6)},${hem}"/></g></g>`;
  }
  const baggy = b.type === 'shalwar';
  const top = b.from || 770, len = (b.short ? 1340 : 1784);
  const leg = (cx, side) => {
    const w0 = (baggy ? 78 : 58) * bw, w1 = baggy ? 66 : 50 * Math.min(bw, 1.1), wa = baggy ? 36 : 44;
    const d = baggy
      ? `M${f(cx - w0)},${top} C${f(cx - w0 - 14)},1300 ${f(cx - w1)},1640 ${cx - wa},1770 L${cx + wa},1770 C${f(cx + w1)},1640 ${f(cx + w0 + 14)},1300 ${f(cx + w0)},${top} Z`
      : `M${f(cx - w0)},${top} C${f(cx - w0)},1300 ${f(cx - w1)},1600 ${cx - wa},${len} L${cx + wa},${len} C${f(cx + w1)},1600 ${f(cx + w0)},1300 ${f(cx + w0)},${top} Z`;
    let s = `<path d="${d}" fill="url(#${id}C2)" stroke="${dk}" stroke-width="2"/>`;
    if (baggy) s += `<g fill="none" stroke="${dk}" stroke-width="2" opacity="0.45"><path d="M${cx - 30},${top + 80} C${cx - 40},1300 ${cx - 30},1600 ${cx - 20},1760"/><path d="M${cx + 24},${top + 120} C${cx + 34},1300 ${cx + 26},1600 ${cx + 16},1760"/></g><path d="M${cx - wa - 2},1758 L${cx + wa + 2},1758 L${cx + wa},1782 L${cx - wa},1782 Z" fill="${dk}"/>`;
    else s += `<path d="M${cx + (side ? 20 : -20)},${top + 60} L${cx + (side ? 14 : -14)},${len - 8}" stroke="${dk}" stroke-width="2" opacity="0.5"/>`;
    if (b.short) s += `<path d="M${cx - 30},${len} C${cx - 30},1600 ${cx - 26},1700 ${cx - 22},1784 L${cx + 22},1784 C${cx + 26},1700 ${cx + 30},1600 ${cx + 30},${len} Z" fill="url(#${id}LimbV)" stroke="${SKINS[sp.skin].skinLine}" stroke-width="1.5"/>`;
    return s;
  };
  return `<g transform="translate(0,${f(-l1)})">${leg(500 - 50 * bw, 0)}${shoe(500 - 50 * bw, 4, shoes)}</g><g transform="translate(0,${f(-l2)})">${leg(500 + 50 * bw, 1)}${shoe(500 + 50 * bw, -4, shoes)}</g>`;
}
function topBody(sp, id) {
  const bw = sp.bw || 1, t = sp.top || {}, col = t.color || '#7a8aa0', dk = shade(col, -0.45), lt = shade(col, 0.35);
  const low = t.long ? 1060 : 800;
  let tp = torsoPath(bw, 790);
  if (t.long) { // tunic / kurdish dress bodice continuing lower
    const L = (x) => f(500 + (x - 500) * bw);
    tp = `M${L(330)},505 C${L(318)},545 ${L(322)},605 ${L(332)},655 C${L(340)},720 ${L(340)},800 ${L(320)},${low} C${L(420)},${low + 14} ${L(580)},${low + 14} ${L(680)},${low} C${L(660)},800 ${L(660)},720 ${L(668)},655 C${L(678)},605 ${L(682)},545 ${L(670)},505 C${L(600)},478 ${L(400)},478 ${L(330)},505 Z`;
  }
  let s = `<clipPath id="${id}TorsoClip"><path d="${tp}"/></clipPath><path d="${tp}" fill="url(#${id}C1)"/>
    <g clip-path="url(#${id}TorsoClip)">
      <path d="M${f(500 + 140 * bw)},520 C${f(500 + 160 * bw)},600 ${f(500 + 160 * bw)},700 ${f(500 + 130 * bw)},${low} L${f(500 + 200 * bw)},${low} L${f(500 + 200 * bw)},500 Z" fill="${dk}" opacity="0.3" filter="url(#blur8)"/>
      <path d="M${f(500 - 120 * bw)},540 C${f(500 - 100 * bw)},600 ${f(500 - 60 * bw)},640 ${f(500 - 20 * bw)},650" stroke="${lt}" stroke-width="10" fill="none" opacity="0.35" filter="url(#blur4)"/>`;
  if (t.type === 'shirt') s += `<path d="M500,520 L500,${low}" stroke="${dk}" stroke-width="2"/>${[600, 660, 720].map((y) => `<circle cx="508" cy="${y}" r="4" fill="${lt}" stroke="${dk}" stroke-width="1"/>`).join('')}
      <path d="M${f(500 + 110 * bw)},600 l30,0 l0,34 l-30,0 Z" fill="none" stroke="${dk}" stroke-width="2" opacity="0.6"/>`;
  if (t.type === 'vest') s += `<path d="M${f(500 - 150 * bw)},500 C${f(500 - 100 * bw)},560 ${f(500 - 60 * bw)},640 ${f(500 - 40 * bw)},${low} L${f(500 - 170 * bw)},${low} Z M${f(500 + 150 * bw)},500 C${f(500 + 100 * bw)},560 ${f(500 + 60 * bw)},640 ${f(500 + 40 * bw)},${low} L${f(500 + 170 * bw)},${low} Z" fill="${t.vest}" opacity="0.95"/>
      <path d="M${f(500 - 150 * bw)},500 C${f(500 - 100 * bw)},560 ${f(500 - 60 * bw)},640 ${f(500 - 40 * bw)},${low} M${f(500 + 150 * bw)},500 C${f(500 + 100 * bw)},560 ${f(500 + 60 * bw)},640 ${f(500 + 40 * bw)},${low}" stroke="${t.trim || '#e8c770'}" stroke-width="5" fill="none"/>`;
  if (t.type === 'tshirt' && t.stripe) s += `${[600, 660, 720].map((y) => `<rect x="300" y="${y}" width="400" height="18" fill="${t.stripe}" opacity="0.9"/>`).join('')}`;
  if (t.pattern === 'floral') s += Array.from({ length: 40 }, (_, i) => `<circle cx="${320 + (i * 53) % 360}" cy="${500 + Math.floor(i / 6) * 80 + (i % 2) * 30}" r="5" fill="${t.dot || lt}"/>`).join('');
  s += `</g><path d="${tp}" fill="none" stroke="${dk}" stroke-width="2"/>`;
  if (t.collar) s += `<path d="M450,500 L500,560 L550,500 L530,492 L500,530 L470,492 Z" fill="${lt}" stroke="${dk}" stroke-width="1.6"/>`;
  if (t.sash) { // Kurdish pishtên (wide cloth sash)
    s += `<path d="M${f(500 - 168 * bw)},740 C${f(500 - 60 * bw)},728 ${f(500 + 60 * bw)},728 ${f(500 + 168 * bw)},740 L${f(500 + 170 * bw)},820 C${f(500 + 60 * bw)},810 ${f(500 - 60 * bw)},810 ${f(500 - 170 * bw)},820 Z" fill="${t.sash}" stroke="${shade(t.sash, -0.45)}" stroke-width="2"/>
      <g stroke="${shade(t.sash, 0.4)}" stroke-width="2" opacity="0.7">${[752, 770, 788, 806].map((y) => `<path d="M${f(500 - 166 * bw)},${y} C${f(500 - 60 * bw)},${y - 10} ${f(500 + 60 * bw)},${y - 10} ${f(500 + 166 * bw)},${y}"/>`).join('')}</g>`;
  }
  return s;
}
function neck(sp, id) {
  const s = SKINS[sp.skin];
  return `<path d="M462,392 C462,440 458,480 452,512 C480,526 520,526 548,512 C542,480 538,440 538,392 Z" fill="url(#${id}LimbV)" stroke="${s.skinLine}" stroke-width="1.5"/>
    <path d="M466,470 C486,486 514,486 534,470" stroke="${s.skinDeep}" stroke-width="8" fill="none" opacity="0.4" filter="url(#blur4)"/>`;
}
function ears(sp, id) {
  const s = SKINS[sp.skin];
  return `<path d="M404,282 C388,272 380,292 384,312 C388,332 398,340 410,336 Z" fill="url(#${id}Face)" stroke="${s.skinLine}" stroke-width="1.5"/>
    <path d="M596,282 C612,272 620,292 616,312 C612,332 602,340 590,336 Z" fill="url(#${id}Face)" stroke="${s.skinLine}" stroke-width="1.5"/>`;
}

/* ---------------------------------------------------------------- character factory */
function make(sp) {
  const id = sp.id;
  const sk = SKINS[sp.skin];
  const male = sp.sex === 'm';
  const kid = !!sp.kid;
  const fs = {
    ...sk, iris: 'irisDark', irisR: 13, sx: male ? 0.86 : 1, sy: male ? 0.82 : 1, wing: 0, lashes: male ? 1 : 5, lashW: male ? 0.8 : 1,
    brow: sp.browColor || shade(sp.hair || '#2b1d16', -0.1), arch: 0, thick: male ? 4 : 0, lip: male ? 'lipMale' : 'lipHind', lipDeep: male ? '#a86458' : '#bf6a68',
    freckles: false, eyeGap: 44, eyeY: 299, mouthY: male ? 380 : 377, ...(sp.face || {}),
  };
  const bw = sp.bw || 1;
  const armSpec = (() => {
    const t = sp.top || {}, col = t.color || '#7a8aa0', dk = shade(col, -0.45);
    const short = t.sleeves === 'short', rolled = t.sleeves === 'rolled';
    return {
      shoulder: [500 - 158 * bw, 520], len1: 250, len2: 238, handOffset: -4,
      upper: { fill: `url(#${id}C1)`, stroke: dk, to: short ? 0.62 : 1, wfn: (u) => lerp(78 * Math.min(bw, 1.15), 68, u) },
      ...(short || rolled ? {} : { fore: { fill: `url(#${id}C1)`, stroke: dk, from: -0.04, to: 0.92, gathers: 2, wfn: (u) => lerp(66, 58, u) } }),
      ...(rolled ? { fore: { fill: `url(#${id}C1)`, stroke: dk, from: -0.04, to: 0.3, wfn: (u) => lerp(72, 66, u) } } : {}),
      skinFore: short || rolled ? [46, 38] : null, skinUpper: short ? [50, 44] : null,
    };
  })();
  function draw(p, opt = {}) {
    const pz = R.pose(p);
    const sway = (pz.skirtSway || 0) + (pz.walkAmp ? Math.sin(pz.walk) * 2 * pz.walkAmp : 0);
    const A = R.arms(armSpec, pz, sk, id, { R: { inHand: opt.inHandR || '' }, L: { inHand: opt.inHandL || '' } });
    if (opt.joints) { opt.joints.R = A.jR; opt.joints.L = A.jL; }
    const breathe = 1 + Math.sin(pz.breathe * 2 * Math.PI / 3.8) * 0.007;
    const hj = sp.head === 'hijab' ? hijab(sp, id, sway * 0.2) : null;
    const gh = sp.head === 'girl' ? girlHair(sp, sway * 0.3) : null;
    const facePath = male ? FACE_M : kid ? FACE_K : FACE_F;
    const head = R.headGroup(pz, `
      ${gh ? gh.back : ''}
      ${hj ? '' : ears(sp, id)}
      <path d="${facePath}" fill="url(#${id}Face)" stroke="${sk.skinLine}" stroke-width="${hj ? 0 : 1.6}"/>
      <clipPath id="${id}FaceClip"><path d="${hj ? HOLE_F : facePath}"/></clipPath>
      <g clip-path="url(#${id}FaceClip)"><path d="M575,250 C585,300 580,350 555,392" stroke="${sk.skinShade}" stroke-width="18" fill="none" opacity="0.5" filter="url(#blur8)"/></g>
      ${sp.wrinkles ? wrinkles(sp) : ''}
      ${R.features(id, fs, pz)}
      ${sp.beard ? beard(sp) : ''}
      ${sp.glasses ? glasses() : ''}
      ${hj ? `<path d="M416,266 C420,246 454,231 500,231 C546,231 580,246 584,266" fill="none" stroke="${sk.skinShade}" stroke-width="6" opacity="0.6" filter="url(#blur2)"/>${hj.front}` : ''}
      ${sp.head === 'hair' ? maleHair(sp) : ''}${sp.head === 'jamadani' ? jamadani(sp) : ''}${gh ? gh.front : ''}`);
    const ground = pz.sit === 'ground';
    const lower = pz.sit ? '' : (opt.noShadow ? '' : R.groundShadow(220 * bw)) + lowerBody(sp, pz, id, sway);
    const lap = ground ? `<ellipse cx="500" cy="1088" rx="${f(250 * bw)}" ry="26" fill="#3c2a22" opacity="0.25" filter="url(#blur8)"/>
      <path d="M${f(500 - 200 * bw)},1000 C${f(500 - 210 * bw)},1040 ${f(500 - 190 * bw)},1080 ${f(500 - 140 * bw)},1086 C440,1092 470,1074 500,1060 C530,1074 560,1092 ${f(500 + 140 * bw)},1086 C${f(500 + 190 * bw)},1080 ${f(500 + 210 * bw)},1040 ${f(500 + 200 * bw)},1000 C640,960 360,960 ${f(500 - 200 * bw)},1000 Z" fill="url(#${id}C2)" stroke="${shade((sp.bottom || {}).color || '#555', -0.45)}" stroke-width="2"/>` : '';
    const headK = kid ? (sp.headK || 1.2) : 1;
    const headS = headK !== 1 ? `<g transform="translate(500,500) scale(${headK}) translate(-500,-500)">${hj ? hj.back : ''}${head}</g>` : head;
    const inner = `${hj && headK === 1 ? hj.back : ''}${lower}${lap}
      <g transform="translate(500,780) scale(1,${breathe.toFixed(4)}) translate(-500,-780)">${neck(sp, id)}${ground || pz.sit ? `<g clip-path="url(#${id}SitClip)">${topBody(sp, id)}</g>` : topBody(sp, id)}</g>
      ${A.R}${A.L}${headS}`;
    const ks = kid ? sp.kid : 1;
    const scaled = kid ? `<g transform="translate(500,1850) scale(${ks}) translate(-500,-1850)">${inner}</g>` : inner;
    const sitClip = `<clipPath id="${id}SitClip"><rect x="200" y="400" width="600" height="${ground ? 640 : 2000}"/></clipPath>`;
    const q = { ...pz, s: pz.s * (sp.h || 1) };
    if (ground) q.bob = (pz.bob || 0) + 760 * (kid ? 1 : 1);
    return R.place(q, sitClip + scaled, opt.tag || id);
  }
  function defs() {
    const t = sp.top || {}, b = sp.bottom || {};
    return skinDefs(id, sk) + clothDefs(id, t.color || '#7a8aa0', 'C1') + clothDefs(id, b.color || '#3b3f4a', 'C2')
      + (sp.hijab ? radi(`${id}Hij`, [[0, shade(sp.hijab, 0.3)], [0.45, sp.hijab], [1, shade(sp.hijab, -0.25)]], 0.38, 0.22, 0.85) : '');
  }
  return { draw, defs, sp, id };
}

/** small, simplified background people (villagers, other picnickers) — cheap shapes, natural colours */
function tiny(x, y, s, o = {}) {
  const t = o.t || 0, ph = o.ph || 0;
  const sit = o.sit, skin = o.skin || '#e2b48f', top = o.top || '#5d7fa8', bot = o.bot || '#3b3f4a';
  const arm = o.wave ? Math.sin(t * 6 + ph) * 25 - 140 : Math.sin(t * 1.3 + ph) * 6 + 8;
  const head = o.hijab ? `<circle cx="0" cy="-160" r="24" fill="${o.hijab}"/><circle cx="0" cy="-158" r="15" fill="${skin}"/>`
    : `<circle cx="0" cy="-160" r="18" fill="${skin}"/><path d="M-18,-166 C-16,-184 16,-184 18,-166 C10,-174 -10,-174 -18,-166 Z" fill="${o.hair || '#2b1d16'}"/>`;
  const bob = Math.sin(t * 2 + ph) * (o.kid ? 3 : 1);
  const body = sit
    ? `<path d="M-26,-140 C-30,-100 -28,-70 -24,-50 L24,-50 C28,-70 30,-100 26,-140 Z" fill="${top}"/><path d="M-36,-52 C-40,-30 40,-30 36,-52 Z" fill="${bot}"/>`
    : `<path d="M-26,-140 C-30,-100 -28,-70 -26,-60 L26,-60 C28,-70 30,-100 26,-140 Z" fill="${top}"/>
       ${o.dress ? `<path d="M-26,-62 L-34,-4 L34,-4 L26,-62 Z" fill="${bot}"/>` : `<path d="M-24,-62 L-22,-4 L-6,-4 L-2,-60 L2,-60 L6,-4 L22,-4 L24,-62 Z" fill="${bot}"/>`}`;
  return `<g transform="translate(${f(x)},${f(y + bob)}) scale(${s})" opacity="${o.op ?? 1}">
    <ellipse cx="0" cy="0" rx="34" ry="7" fill="#2a2014" opacity="0.25"/>${body}
    <path d="M-24,-134 L${f(-24 - Math.sin(arm * Math.PI / 180) * 60)},${f(-134 + Math.cos(arm * Math.PI / 180) * 60)}" stroke="${top}" stroke-width="13" stroke-linecap="round"/>
    <path d="M24,-134 L${f(24 + Math.sin((o.wave ? 8 : arm) * Math.PI / 180) * 60)},${f(-134 + Math.cos((o.wave ? 8 : arm) * Math.PI / 180) * 60)}" stroke="${top}" stroke-width="13" stroke-linecap="round"/>
    ${head}</g>`;
}

module.exports = { make, tiny, SKINS, shade, lin, radi };
