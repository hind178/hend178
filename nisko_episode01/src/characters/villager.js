// Village woman rig (Mother «أم نيسكو» and Neighbour «الجارة»): traditional headscarf with tail,
// long Kurdish-inspired dress with embroidered yoke, sash and apron, bell sleeves, parametric face.
// Local units: body centre x=500, ground y=1850 (feet), head centre ≈ (500,300).
const { f, lerp, ease, mkRng, smooth, clamp } = require('../lib/util');
const { P } = require('../lib/defs');
const R = require('./rig');
const CX = 500;

const FACE_HOLE = `M500,200 C450,200 417,226 413,262 C409,300 415,336 429,364 C445,391 472,407 500,408 C528,407 555,391 571,364 C585,336 591,300 587,262 C583,226 550,200 500,200 Z`;
const SCARF_HEAD = `M500,128 C432,126 384,158 368,212 C355,256 353,312 359,362 C365,404 377,436 392,458 C366,474 338,494 322,520 C326,540 352,552 386,556 C410,566 440,578 470,576 C500,584 540,580 568,568 C600,560 632,544 652,524 L670,510 C656,492 634,476 614,462 C626,436 638,404 643,360 C649,310 647,256 634,212 C618,158 568,126 500,128 Z`;
const FACE_SHAPE = `M408,230 C402,280 408,334 424,366 C442,396 470,414 500,415 C530,414 558,396 576,366 C592,334 598,280 592,230 C570,204 430,204 408,230 Z`;
const NECK = `M462,380 L462,470 C470,486 530,486 538,470 L538,380 Z`;

function make(C) {
  const id = C.id, sk = P[C.skin];
  const sc = C.scarf, dr = C.dress;
  const WAIST = 800, HEM = 1832;
  const hemW = C.hemW || 300, waistW = (C.waistW || 118);
  const hw = (y) => y <= WAIST ? waistW : lerp(waistW, hemW, Math.pow((y - WAIST) / (HEM - WAIST), 0.85));

  /* ---------------- head pieces */
  function hairFront() {
    // soft centre-parted hair visible under the scarf edge
    return `<path d="M413,262 C414,228 450,206 500,205 C550,206 586,228 587,262 C578,246 556,236 530,233 C516,232 506,235 500,238 C494,235 484,232 470,233 C444,236 422,246 413,262 Z" fill="${P.hair}" stroke="#1e110a" stroke-width="1"/>
      <path d="M432,242 C452,230 474,228 492,234 M568,242 C548,230 526,228 508,234" fill="none" stroke="${P.hairLight}" stroke-width="2.4" opacity="0.7" stroke-linecap="round"/>`;
  }
  function scarfFrame() {
    const frame = `${SCARF_HEAD} ${FACE_HOLE}`;
    return `
    <clipPath id="${id}ScarfClip"><path d="${frame}" clip-rule="evenodd"/></clipPath>
    <path d="${frame}" fill-rule="evenodd" fill="url(#${sc.g}Grad)"/>
    <g clip-path="url(#${id}ScarfClip)" fill="none" stroke-linecap="round">
      <path d="M380,190 C420,140 520,124 600,150" stroke="${sc.light}" stroke-width="7" opacity="0.55" filter="url(#blur4)"/>
      <path d="M372,232 C420,170 540,156 630,200" stroke="${sc.deep}" stroke-width="3" opacity="0.4" filter="url(#blur2)"/>
      <path d="M612,180 C640,220 650,280 646,340" stroke="${sc.deep}" stroke-width="10" opacity="0.35" filter="url(#blur8)"/>
      <path d="M394,262 C392,320 404,380 430,420" stroke="${sc.deep}" stroke-width="2.4" opacity="0.45" filter="url(#blur2)"/>
      <path d="${FACE_HOLE}" stroke="${sc.deep}" stroke-width="10" opacity="0.5" filter="url(#blur4)"/>
      ${C.pattern ? patternDots(sc) : ''}
    </g>
    <path d="${frame}" fill-rule="evenodd" fill="none" stroke="${sc.line}" stroke-width="2.2" stroke-linejoin="round"/>
    ${C.coins ? coinBand() : ''}`;
  }
  function patternDots(s) {
    const r = mkRng(11); let d = '';
    for (let i = 0; i < 70; i++) { const x = 360 + r() * 300, y = 130 + r() * 440; d += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2 + r() * 2)}"/>`; }
    return `<g fill="${s.deep}" opacity="0.28">${d}</g>`;
  }
  // a row of small gold coins along the scarf edge (traditional Kurdish forehead ornament)
  function coinBand() {
    let s = `<path d="M418,240 C440,214 470,203 500,202 C530,203 560,214 582,240" fill="none" stroke="#7a5a28" stroke-width="3"/>`;
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, a = Math.PI * (1 - t);
      const x = 500 + Math.cos(a) * 86, y = 246 - Math.sin(a) * 44;
      s += `<circle cx="${f(x)}" cy="${f(y + 8)}" r="6.2" fill="url(#goldGrad)" stroke="${P.goldDeep}" stroke-width="1"/><circle cx="${f(x - 1.6)}" cy="${f(y + 6.4)}" r="1.6" fill="#fff8dc" opacity="0.9"/>`;
    }
    return s;
  }
  function scarfWrap() {
    const wrap = `M587,296 C592,352 572,396 534,412 C512,420 488,420 466,414 C440,430 410,460 384,488 C366,506 346,520 326,528 C352,546 392,552 430,542 C480,530 540,508 590,474 C616,452 632,420 640,380 C645,350 647,320 646,300 C628,288 604,288 587,296 Z`;
    return `<path d="${wrap}" transform="translate(0,8)" fill="#1c120a" opacity="0.3" filter="url(#blur4)"/>
    <path d="${wrap}" fill="url(#${sc.g}Grad)"/>
    <clipPath id="${id}WrapClip"><path d="${wrap}"/></clipPath>
    <g clip-path="url(#${id}WrapClip)" fill="none" stroke-linecap="round">
      <path d="M612,320 C606,390 560,440 470,470 C420,488 380,505 340,526" stroke="${sc.light}" stroke-width="8" opacity="0.5" filter="url(#blur4)"/>
      <path d="M630,360 C618,420 566,470 480,500 C430,516 390,530 350,536" stroke="${sc.deep}" stroke-width="2.4" opacity="0.55" filter="url(#blur2)"/>
      <path d="M596,300 C600,360 570,402 520,420" stroke="${sc.deep}" stroke-width="6" opacity="0.45" filter="url(#blur4)"/>
    </g>
    <path d="${wrap}" fill="none" stroke="${sc.line}" stroke-width="2" stroke-linejoin="round"/>
    ${C.fringe ? `<g stroke="${sc.deep}" stroke-width="2" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => { const x = 330 + i * 12, y = 530 + i * 1.5; return `<path d="M${x},${f(y)} l-3,14"/>`; }).join('')}</g>` : ''}`;
  }
  function scarfTail(sway) {
    const s = sway * 14;
    const tail = `M606,462 C630,478 650,500 660,528 C${f(672 + s * 0.3)},590 ${f(676 + s * 0.6)},670 ${f(672 + s * 0.8)},750 C${f(670 + s)},784 ${f(668 + s)},808 ${f(666 + s)},830 C${f(652 + s)},840 ${f(630 + s)},842 ${f(612 + s)},834 C${f(616 + s * 0.8)},790 ${f(616 + s * 0.6)},740 ${f(612 + s * 0.4)},690 C606,624 598,566 584,526 C592,504 598,484 606,462 Z`;
    return `<path d="${tail}" transform="translate(6,6)" fill="#1c120a" opacity="0.22" filter="url(#blur4)"/>
    <path d="${tail}" fill="url(#${sc.g}Tail)"/>
    <path d="M634,515 C650,590 656,690 ${f(652 + s)},836" stroke="${sc.light}" stroke-width="7" opacity="0.45" filter="url(#blur4)" fill="none"/>
    <path d="${tail}" fill="none" stroke="${sc.line}" stroke-width="2" stroke-linejoin="round"/>
    ${C.fringe ? `<g stroke="${sc.deep}" stroke-width="2" stroke-linecap="round">${Array.from({ length: 5 }, (_, i) => `<path d="M${f(616 + s + i * 12)},${f(836 + Math.sin(i) * 2)} l1,14"/>`).join('')}</g>` : ''}`;
  }

  /* ---------------- body pieces */
  function torso() {
    const t = `M330,505 C318,545 322,605 334,655 C346,705 366,745 386,790 C440,802 560,802 614,790 C634,745 654,705 666,655 C678,605 682,545 670,505 C600,478 400,478 330,505 Z`;
    let emb = '';
    if (C.embroidery) {
      // embroidered yoke: neckline band + front placket with diamond motifs
      emb += `<path d="M438,500 C450,560 476,590 500,596 C524,590 550,560 562,500" fill="none" stroke="url(#goldGrad)" stroke-width="16"/>
        <path d="M438,500 C450,560 476,590 500,596 C524,590 550,560 562,500" fill="none" stroke="${P.goldDeep}" stroke-width="1.2" stroke-dasharray="2 5"/>
        <rect x="488" y="596" width="24" height="200" fill="url(#goldGrad)" opacity="0.95"/>`;
      for (let y = 612; y < 790; y += 26) emb += `<path d="M500,${y - 9} L509,${y} L500,${y + 9} L491,${y} Z" fill="${dr.base}" stroke="${P.goldDeep}" stroke-width="0.8"/>`;
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.08 + 0.84 * i / 8); emb += `<circle cx="${f(500 - Math.cos(a) * 62)}" cy="${f(500 + Math.sin(a) * 90)}" r="3" fill="${dr.deep}"/>`; }
    } else {
      emb += `<path d="M446,500 C456,550 478,574 500,578 C522,574 544,550 554,500" fill="none" stroke="${dr.deep}" stroke-width="6" opacity="0.7"/>`;
    }
    return `<clipPath id="${id}TorsoClip"><path d="${t}"/></clipPath>
    <path d="${t}" fill="url(#${dr.g}Body)"/>
    <g clip-path="url(#${id}TorsoClip)">
      <path d="M380,610 C410,650 460,660 490,640" stroke="${dr.shade}" stroke-width="10" fill="none" opacity="0.6" filter="url(#blur4)"/>
      <path d="M640,520 C660,600 655,700 620,790 L700,790 L700,500 Z" fill="${dr.deep}" opacity="0.4" filter="url(#blur8)"/>
      ${emb}
    </g>
    <path d="${t}" fill="none" stroke="${dr.line}" stroke-width="2"/>`;
  }
  let SKIRT = null;
  function skirt() {
    if (SKIRT) return SKIRT;
    const rnd = mkRng(C.seed || 3);
    const left = [], right = [];
    for (let y = WAIST; y <= HEM - 4; y += 30) { left.push([CX - hw(y), y]); right.unshift([CX + hw(y), y]); }
    const hem = []; for (let x = CX - hemW; x <= CX + hemW; x += 14) { const t = (x - CX + hemW) / (2 * hemW); hem.push([x, HEM + Math.sin(t * Math.PI * 9) * 7 + Math.sin(t * Math.PI) * 8]); }
    const outline = smooth([...left, ...hem, ...right], true, 0.9);
    let folds = '';
    for (let i = 0; i < 11; i++) {
      const u = -0.9 + 1.8 * i / 10, xw = CX + u * waistW, xh = CX + u * hemW * 1.02 + (rnd() - 0.5) * 20, wB = 26 + rnd() * 14;
      folds += `<path d="M${f(xw - 4)},${WAIST} Q${f((xw + xh) / 2 - wB * 0.6)},${(WAIST + HEM) / 2} ${f(xh - wB)},${HEM + 16} L${f(xh + wB)},${HEM + 16} Q${f((xw + xh) / 2 + wB * 0.6)},${(WAIST + HEM) / 2} ${f(xw + 4)},${WAIST} Z" fill="url(#foldShadow)"/>`;
    }
    let hemBand = '';
    if (C.embroidery) {
      hemBand = `<path d="M${CX - hemW - 20},${HEM - 60} L${CX + hemW + 20},${HEM - 60} L${CX + hemW + 20},${HEM - 30} L${CX - hemW - 20},${HEM - 30} Z" fill="url(#goldGrad)" opacity="0.92"/>`;
      for (let x = CX - hemW; x < CX + hemW; x += 30) hemBand += `<path d="M${x},${HEM - 45} l10,-10 l10,10 l-10,10 Z" fill="${dr.base}"/>`;
    }
    // apron (front) with ties
    const aw0 = C.apronW || 150, aw1 = aw0 * 1.22, ay1 = C.apronLen || 1470;
    const apron = `M${CX - aw0},${WAIST - 6} C${CX - aw0 - 8},${WAIST + 200} ${CX - aw1 + 6},${ay1 - 200} ${CX - aw1},${ay1} C${CX - aw1 * 0.5},${ay1 + 16} ${CX + aw1 * 0.5},${ay1 + 16} ${CX + aw1},${ay1} C${CX + aw1 - 6},${ay1 - 200} ${CX + aw0 + 8},${WAIST + 200} ${CX + aw0},${WAIST - 6} Z`;
    SKIRT = `
    <clipPath id="${id}SkirtClip"><path d="${outline}"/></clipPath>
    <g clip-path="url(#${id}SkirtClip)">
      <rect x="150" y="${WAIST - 30}" width="700" height="${HEM - WAIST + 80}" fill="${dr.base}"/>
      ${hemBand}${folds}
      <rect x="160" y="${WAIST - 30}" width="680" height="${HEM - WAIST + 80}" fill="url(#dressSide)"/>
    </g>
    <path d="${outline}" fill="none" stroke="${dr.line}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="${apron}" fill="url(#${C.apron}Grad)" stroke="${P[C.apron + 'Line']}" stroke-width="2"/>
    <g fill="none" stroke="${P[C.apron + 'Shade']}" stroke-width="2.4" opacity="0.8"><path d="M${CX - 60},${WAIST + 40} C${CX - 70},${WAIST + 300} ${CX - 90},${ay1 - 120} ${CX - 100},${ay1}"/><path d="M${CX + 50},${WAIST + 60} C${CX + 56},${WAIST + 300} ${CX + 74},${ay1 - 120} ${CX + 86},${ay1}"/></g>
    ${C.embroidery ? `<path d="M${CX - aw1 + 6},${ay1 - 20} C${CX - aw1 * 0.5},${ay1 - 6} ${CX + aw1 * 0.5},${ay1 - 6} ${CX + aw1 - 6},${ay1 - 20}" fill="none" stroke="${P.burgundy}" stroke-width="3" stroke-dasharray="6 6" opacity="0.7"/>` : ''}
    <path d="M${CX - waistW - 4},${WAIST - 26} C${CX - 60},${WAIST - 32} ${CX + 60},${WAIST - 32} ${CX + waistW + 4},${WAIST - 26} L${CX + waistW + 6},${WAIST + 12} C${CX + 60},${WAIST + 6} ${CX - 60},${WAIST + 6} ${CX - waistW - 6},${WAIST + 12} Z" fill="${C.sash}" stroke="${dr.line}" stroke-width="1.8"/>
    ${C.embroidery ? `<path d="M${CX - waistW},${WAIST - 8} C${CX - 60},${WAIST - 14} ${CX + 60},${WAIST - 14} ${CX + waistW},${WAIST - 8}" fill="none" stroke="url(#goldGrad)" stroke-width="5"/>` : ''}
    <path d="M${CX + 60},${WAIST} c10,30 4,70 -6,100 M${CX + 70},${WAIST} c18,30 20,60 16,92" fill="none" stroke="${C.sash}" stroke-width="10" stroke-linecap="round"/>`;
    return SKIRT;
  }
  function feet(pz) {
    if (!pz.walkAmp) return '';
    const lift = (side) => Math.max(0, Math.sin(pz.walk + (side ? Math.PI : 0)));
    const shoe = (cx, l) => `<g transform="translate(0,${f(-l * 14 * pz.walkAmp)})"><path d="M${cx - 40},1846 C${cx - 44},1820 ${cx - 20},1806 ${cx + 4},1808 C${cx + 34},1810 ${cx + 46},1828 ${cx + 40},1848 Z" fill="#5a3a26" stroke="#2e1c10" stroke-width="2"/></g>`;
    return shoe(440, lift(0)) + shoe(560, lift(1));
  }
  const ARM = {
    shoulder: [342, 520], len1: 248, len2: 232, handOffset: -4,
    upper: { fill: `url(#${dr.g}Sleeve)`, stroke: dr.line, wfn: (t) => lerp(78, 70, t) },
    fore: { fill: `url(#${dr.g}Sleeve)`, stroke: dr.line, from: -0.04, to: 0.9, gathers: 4, wfn: (t) => lerp(70, 104, Math.pow(t, 1.4)) },
    cuff: { from: 0.84, to: 0.97, w: C.embroidery ? 92 : 84, fill: C.embroidery ? 'url(#goldGrad)' : dr.deep, stroke: C.embroidery ? P.goldDeep : dr.line },
  };
  const faceStyle = { ...sk, ...C.face };

  function draw(p, opt = {}) {
    const pz = R.pose(p);
    const sway = pz.skirtSway + (pz.walkAmp ? Math.sin(pz.walk) * 2.4 * pz.walkAmp : 0);
    const A = R.arms(ARM, pz, sk, C.skin, { R: opt.inHandR ? { inHand: opt.inHandR } : {}, L: opt.inHandL ? { inHand: opt.inHandL } : {} });
    if (opt.joints) { opt.joints.R = A.jR; opt.joints.L = A.jL; }
    const breathe = 1 + Math.sin(pz.breathe * 2 * Math.PI / 3.8) * 0.007;
    const fx = C.faceW || 1;
    const sxw = (inner) => fx === 1 ? inner : `<g transform="translate(500,0) scale(${fx},1) translate(-500,0)">${inner}</g>`;
    const tears = pz.tears ? `<g opacity="${clamp(pz.tears).toFixed(2)}"><path d="M454,318 C452,330 450,340 452,348 C454,354 460,354 461,348 C462,340 458,330 454,318 Z" fill="#dff3ff" stroke="#9cc6de" stroke-width="1"/><path d="M548,318 C546,328 545,336 547,342 C549,347 554,347 555,342 C556,336 552,328 548,318 Z" fill="#dff3ff" stroke="#9cc6de" stroke-width="1"/></g>` : '';
    const head = R.headGroup(pz, `
      <path d="${NECK}" fill="url(#${C.skin}LimbV)" stroke="${sk.skinLine}" stroke-width="1.4"/>
      ${sxw(`<path d="${FACE_SHAPE}" fill="url(#${C.skin}Face)"/>
      <clipPath id="${C.skin}FaceClip"><path d="${FACE_HOLE}"/></clipPath>
      <g clip-path="url(#${C.skin}FaceClip)"><path d="${FACE_HOLE}" fill="none" stroke="${sk.skinDeep}" stroke-width="12" opacity="0.45" filter="url(#blur4)"/>
        <path d="M575,250 C585,300 580,350 555,392" stroke="${sk.skinShade}" stroke-width="18" fill="none" opacity="${(0.45 + pz.turn * 0.2).toFixed(2)}" filter="url(#blur8)"/>
        ${C.face.cheeks ? `<ellipse cx="500" cy="372" rx="78" ry="34" fill="${sk.skinShade}" opacity="0.18" filter="url(#blur8)"/>` : ''}</g>`)}
      ${R.features(C.skin, faceStyle, pz)}
      ${tears}
      ${sxw(hairFront() + scarfFrame() + scarfWrap())}`);
    const body = `
    <path d="${SCARF_HEAD}" transform="translate(0,6)" fill="#1c120a" opacity="0.25" filter="url(#blur8)"/>
    ${opt.noLegs ? '' : R.groundShadow(270) + feet(pz) + `<g transform="translate(500,${WAIST}) skewX(${f(sway)}) translate(-500,-${WAIST})">${skirt()}</g>`}
    <g transform="translate(500,790) scale(1,${breathe.toFixed(4)}) translate(-500,-790)">${torso()}</g>
    ${A.R}${A.L}
    ${head}
    ${sxw(scarfTail(sway * 0.2 + Math.sin(pz.breathe * 1.3) * 0.15))}`;
    return R.place(pz, body, opt.tag || id);
  }
  return { draw, ARM, faceStyle };
}

const mother = make({
  id: 'mom', skin: 'mother', seed: 5,
  scarf: { g: 'mScarf', light: P.mScarfLight, deep: P.mScarfDeep, line: P.mScarfLine },
  dress: { g: 'mDress', base: P.mDress, shade: P.mDressShade, deep: P.mDressDeep, line: P.mDressLine },
  apron: 'mApron', sash: '#6d2735', embroidery: true, coins: true, fringe: true,
  face: { iris: 'irisWarm', irisR: 14.2, sx: 1.06, sy: 1.08, wing: 1, lashes: 5, brow: '#4a2c1b', arch: 1, thick: 0, lip: 'lipMother', lipDeep: '#b4605a', eyeGap: 44, eyeY: 299, mouthY: 377 },
});
const neighbor = make({
  id: 'nbr', skin: 'neighbor', seed: 9, faceW: 1.09, waistW: 136, hemW: 320, apronW: 168, apronLen: 1520,
  scarf: { g: 'nScarf', light: P.nScarfLight, deep: P.nScarfDeep, line: P.nScarfLine },
  dress: { g: 'nDress', base: P.nDress, shade: P.nDressShade, deep: P.nDressDeep, line: P.nDressLine },
  apron: 'nApron', sash: '#5a4630', embroidery: false, coins: false, pattern: true,
  face: { iris: 'irisDark', irisR: 13.4, sx: 1.0, sy: 1.0, wing: 0, lashes: 4, brow: '#33200f', arch: 0, thick: 2, lip: 'lipNeighbor', lipDeep: '#a25a50', eyeGap: 47, eyeY: 302, mouthY: 382, cheeks: true },
});
const passerby = make({
  id: 'pas', skin: 'grand', seed: 13, waistW: 124, hemW: 290,
  scarf: { g: 'nScarf', light: P.nScarfLight, deep: P.nScarfDeep, line: P.nScarfLine },
  dress: { g: 'pDress', base: '#B87048', shade: '#8a4e2e', deep: '#6a3a20', line: '#4a2814' },
  apron: 'nApron', sash: '#25364E', embroidery: false, coins: false, pattern: true,
  face: { iris: 'irisDark', irisR: 13, sx: 1.0, sy: 1.0, wing: 0, lashes: 4, brow: '#3a2414', arch: 0, thick: 1, lip: 'lipNeighbor', lipDeep: '#9a5248', eyeGap: 45, eyeY: 300, mouthY: 380 },
});
module.exports = { mother, neighbor, passerby, make };
