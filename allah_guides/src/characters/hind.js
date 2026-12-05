// HIND (summer picnic outfit) — identical face/proportions to the approved V5 rig; cream hijab,
// light sage linen tunic, blue trousers, comfortable sneakers. Same beads & gold watch.
const { f, lerp, ease, mkRng, smooth, clamp } = require('../lib/util');
const { P } = require('../lib/defs');
const R = require('./rig');
const sk = P.hind;
const HJ = { light: '#fffaf0', deep: '#b89c74', line: '#9c8260' };
const CX = 500;
const FACE_HOLE = `M500,200 C450,200 417,226 413,262 C409,300 415,336 429,364 C445,391 472,407 500,408 C528,407 555,391 571,364 C585,336 591,300 587,262 C583,226 550,200 500,200 Z`;
const HIJAB_HEAD = `M500,128 C432,126 384,158 368,212 C355,256 353,312 359,362 C365,404 377,436 392,458 C366,474 338,494 322,520 C326,540 352,552 386,556 C410,566 440,578 470,576 C500,584 540,580 568,568 C600,560 632,544 652,524 L670,510 C656,492 634,476 614,462 C626,436 638,404 643,360 C649,310 647,256 634,212 C618,158 568,126 500,128 Z`;
const FACE_SHAPE = `M408,230 C402,280 408,334 424,366 C442,396 470,414 500,415 C530,414 558,396 576,366 C592,334 598,280 592,230 C570,204 430,204 408,230 Z`;

const faceStyle = {
  ...sk, iris: 'irisBrown', irisR: 13.8, sx: 1.06, sy: 1.06, wing: 0, lashes: 6, brow: '#4b2c1d', arch: 0, thick: 0,
  lip: 'lipHind', lipDeep: '#bf6a68', freckles: true, eyeGap: 44, eyeY: 299, mouthY: 377,
};

function hijabFrame(turn) {
  const frame = `${HIJAB_HEAD} ${FACE_HOLE}`;
  return `
    <clipPath id="hindHijabClip"><path d="${frame}" clip-rule="evenodd"/></clipPath>
    <path d="${frame}" fill-rule="evenodd" fill="url(#hijCreamGrad)"/>
    <g clip-path="url(#hindHijabClip)" fill="none" stroke-linecap="round">
      <path d="M380,190 C420,140 520,124 600,150" stroke="${HJ.light}" stroke-width="7" opacity="0.55" filter="url(#blur4)"/>
      <path d="M372,232 C420,170 540,156 630,200" stroke="${HJ.deep}" stroke-width="3" opacity="0.45" filter="url(#blur2)"/>
      <path d="M370,270 C384,215 430,184 480,176" stroke="${HJ.deep}" stroke-width="2.4" opacity="0.45" filter="url(#blur2)"/>
      <path d="M612,180 C640,220 650,280 646,340" stroke="${HJ.deep}" stroke-width="10" opacity="0.4" filter="url(#blur8)"/>
      <path d="M366,300 C362,350 368,400 384,440" stroke="${HJ.light}" stroke-width="6" opacity="0.45" filter="url(#blur4)"/>
      <path d="M394,262 C392,320 404,380 430,420" stroke="${HJ.deep}" stroke-width="2.4" opacity="0.5" filter="url(#blur2)"/>
      <path d="${FACE_HOLE}" stroke="${HJ.deep}" stroke-width="10" opacity="0.55" filter="url(#blur4)"/>
    </g>
    <path d="${frame}" fill-rule="evenodd" fill="none" stroke="${HJ.line}" stroke-width="2.2" stroke-linejoin="round"/>`;
}
function hijabWrap() {
  const wrap = `M587,296 C592,352 572,396 534,412 C512,420 488,420 466,414 C440,430 410,460 384,488 C366,506 346,520 326,528 C352,546 392,552 430,542 C480,530 540,508 590,474 C616,452 632,420 640,380 C645,350 647,320 646,300 C628,288 604,288 587,296 Z`;
  return `
    <path d="${wrap}" transform="translate(0,8)" fill="#6b5236" opacity="0.35" filter="url(#blur4)"/>
    <path d="${wrap}" fill="url(#hijCreamGrad)"/>
    <clipPath id="hindWrapClip"><path d="${wrap}"/></clipPath>
    <g clip-path="url(#hindWrapClip)" fill="none" stroke-linecap="round">
      <path d="M612,320 C606,390 560,440 470,470 C420,488 380,505 340,526" stroke="${HJ.light}" stroke-width="8" opacity="0.5" filter="url(#blur4)"/>
      <path d="M630,360 C618,420 566,470 480,500 C430,516 390,530 350,536" stroke="${HJ.deep}" stroke-width="2.4" opacity="0.6" filter="url(#blur2)"/>
      <path d="M596,300 C600,360 570,402 520,420" stroke="${HJ.deep}" stroke-width="6" opacity="0.5" filter="url(#blur4)"/>
      <path d="M470,416 C440,440 410,470 380,494" stroke="${HJ.deep}" stroke-width="3" opacity="0.5" filter="url(#blur2)"/>
    </g>
    <path d="${wrap}" fill="none" stroke="${HJ.line}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M466,414 C440,430 410,460 384,488 C366,506 346,520 326,528" fill="none" stroke="${HJ.light}" stroke-width="1.4" opacity="0.8"/>`;
}
function hijabTail(sway) {
  const s = sway * 14;
  const tail = `M606,462 C630,478 650,500 660,528 C${f(672 + s * 0.3)},590 ${f(676 + s * 0.6)},670 ${f(672 + s * 0.8)},750 C${f(670 + s)},784 ${f(668 + s)},808 ${f(666 + s)},830 C${f(652 + s)},840 ${f(630 + s)},842 ${f(612 + s)},834 C${f(616 + s * 0.8)},790 ${f(616 + s * 0.6)},740 ${f(612 + s * 0.4)},690 C606,624 598,566 584,526 C592,504 598,484 606,462 Z`;
  return `
    <path d="${tail}" transform="translate(6,6)" fill="#6b5236" opacity="0.22" filter="url(#blur4)"/>
    <path d="${tail}" fill="url(#hijCreamTail)"/>
    <clipPath id="hindTailClip"><path d="${tail}"/></clipPath>
    <g clip-path="url(#hindTailClip)" fill="none" stroke-linecap="round">
      <path d="M622,520 C636,590 642,690 ${f(638 + s)},836" stroke="${HJ.deep}" stroke-width="3" opacity="0.6" filter="url(#blur2)"/>
      <path d="M634,515 C650,590 656,690 ${f(652 + s)},836" stroke="${HJ.light}" stroke-width="7" opacity="0.5" filter="url(#blur4)"/>
      <path d="M662,560 C668,640 668,740 ${f(662 + s)},830" stroke="${HJ.deep}" stroke-width="6" opacity="0.5" filter="url(#blur4)"/>
    </g>
    <path d="${tail}" fill="none" stroke="${HJ.line}" stroke-width="2" stroke-linejoin="round"/>`;
}
function underCap() {
  const band = `M412,272 C412,226 450,202 500,202 C550,202 588,226 588,272 C580,246 550,229 500,229 C450,229 420,246 412,272 Z`;
  return `<path d="M416,266 C420,246 454,231 500,231 C546,231 580,246 584,266" fill="none" stroke="${sk.skinShade}" stroke-width="6" opacity="0.6" filter="url(#blur2)"/>
    <path d="${band}" fill="url(#capGrad)" stroke="${P.capShade}" stroke-width="1.2"/>
    <path d="M440,214 C470,204 530,204 560,214" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.8" filter="url(#blur2)"/>`;
}
/* ---------- summer tunic (light sage linen, embroidered yoke & hem) ---------- */
const HEM = 1262;
function tunicHalfW(y) { if (y <= 780) return 168; return lerp(168, 214, Math.pow((y - 780) / (HEM - 780), 1.1)); }
function tunicPath() {
  const L = [], Rr = [];
  for (let y = 780; y <= HEM; y += 40) { L.push([500 - tunicHalfW(y), y]); Rr.unshift([500 + tunicHalfW(y), y]); }
  return `M330,505 C318,545 322,605 330,660 C334,710 334,750 332,780 ${L.map((p) => `L${f(p[0])},${f(p[1])}`).join(' ')} C420,${HEM + 10} 580,${HEM + 10} ${f(500 + tunicHalfW(HEM))},${HEM} ${Rr.map((p) => `L${f(p[0])},${f(p[1])}`).join(' ')} L668,780 C666,750 666,710 670,660 C678,605 682,545 670,505 C600,478 400,478 330,505 Z`;
}
let TUNIC = null;
function tunic(sway = 0, back = false) {
  if (!TUNIC) {
    const t = tunicPath();
    const emb = (y, w) => { let s = ''; for (let x = 500 - w; x <= 500 + w; x += 18) s += `<path d="M${x},${y} l6,-7 l6,7 l-6,7 Z" fill="#fdf8ec"/><circle cx="${x + 15}" cy="${y}" r="2" fill="#c98a5a"/>`; return s; };
    TUNIC = (bk) => `<clipPath id="hindTunicClip${bk ? 'B' : ''}"><path d="${t}"/></clipPath>
    <path d="${t}" fill="url(#tunicGrad)"/>
    <g clip-path="url(#hindTunicClip${bk ? 'B' : ''})">
      <rect x="300" y="480" width="400" height="900" fill="url(#pLinen)" opacity="0.5"/>
      ${bk ? '' : `<path d="M440,545 C460,600 540,600 560,545" fill="none" stroke="#7f9a78" stroke-width="3"/>
      <path d="M500,560 L500,720" stroke="#7f9a78" stroke-width="2"/>${emb(560, 60).replace(/(<path d="M)(\d+),560/g, (m, a, x) => m)}
      <g transform="translate(0,0)">${(() => { let s = ''; for (let i = 0; i < 7; i++) { const y = 575 + i * 22; s += `<circle cx="${486 - i * 2}" cy="${y}" r="2.4" fill="#fdf8ec"/><circle cx="${514 + i * 2}" cy="${y}" r="2.4" fill="#fdf8ec"/>`; } return s; })()}</g>`}
      <rect x="280" y="${HEM - 46}" width="440" height="22" fill="#8fae86"/>${emb(HEM - 35, 210)}
      <path d="M380,610 C410,650 460,660 490,640" stroke="#6f8c68" stroke-width="10" fill="none" opacity="0.45" filter="url(#blur4)"/>
      <path d="M640,520 C660,600 660,760 700,${HEM} L720,${HEM} L720,500 Z" fill="#4e6a49" opacity="0.28" filter="url(#blur8)"/>
      <path d="M300,520 C330,640 320,900 300,${HEM} L280,${HEM} L280,500 Z" fill="#4e6a49" opacity="0.18" filter="url(#blur8)"/>
      <g fill="none" stroke="#6f8c68" stroke-width="2.2" opacity="0.55"><path d="M420,800 C410,950 390,1100 370,${HEM}"/><path d="M500,820 C502,980 502,1120 500,${HEM}"/><path d="M585,800 C596,950 612,1100 630,${HEM}"/></g>
      <path d="M${f(500 - tunicHalfW(HEM - 120))},${HEM - 120} L${f(500 - tunicHalfW(HEM))},${HEM}" stroke="#56724f" stroke-width="3"/>
      <path d="M${f(500 + tunicHalfW(HEM - 120))},${HEM - 120} L${f(500 + tunicHalfW(HEM))},${HEM}" stroke="#56724f" stroke-width="3"/>
    </g>
    <path d="${t}" fill="none" stroke="#56724f" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  return `<g transform="translate(500,780) skewX(${f(sway)}) translate(-500,-780)">${TUNIC(back)}</g>`;
}
/* ---------- blue trousers + sneakers (front view, walk lift) ---------- */
function sneaker(cx, rot) {
  return `<g transform="rotate(${rot} ${cx} 1800)">
    <path d="M${cx - 44},1818 C${cx - 46},1842 ${cx - 28},1854 ${cx},1854 C${cx + 28},1854 ${cx + 46},1842 ${cx + 44},1818 Z" fill="#b9b2a6"/>
    <path d="M${cx - 21},1766 C${cx - 34},1776 ${cx - 42},1794 ${cx - 43},1816 C${cx - 44},1836 ${cx - 26},1847 ${cx},1847 C${cx + 26},1847 ${cx + 44},1836 ${cx + 43},1816 C${cx + 42},1794 ${cx + 34},1776 ${cx + 21},1766 Z" fill="url(#sneakerGrad)" stroke="#8d8578" stroke-width="2"/>
    <path d="M${cx - 30},1808 C${cx - 22},1822 ${cx + 22},1822 ${cx + 30},1808" fill="none" stroke="#3f63a8" stroke-width="5"/>
    <g stroke="#9a9184" stroke-width="2" stroke-linecap="round"><path d="M${cx - 10},1782 L${cx + 10},1782"/><path d="M${cx - 12},1792 L${cx + 12},1792"/></g>
    <ellipse cx="${cx - 12}" cy="1826" rx="12" ry="5" fill="#fff" opacity="0.5" filter="url(#blur2)"/></g>`;
}
function legs(pz) {
  const lift = (side) => pz.walkAmp ? Math.max(0, Math.sin(pz.walk + (side ? Math.PI : 0))) * 24 * pz.walkAmp : 0;
  const leg = (cx, side) => {
    const o = side ? 1 : -1;
    return `<path d="M${cx - 50},1180 C${cx - 52},1400 ${cx - 46},1600 ${cx - 38},1782 L${cx + 38},1782 C${cx + 44},1600 ${cx + 48},1400 ${cx + 50},1180 Z" fill="url(#trouserGrad)" stroke="#223f78" stroke-width="2"/>
      <path d="M${cx + o * 22},1220 C${cx + o * 24},1420 ${cx + o * 20},1620 ${cx + o * 16},1776" stroke="#2c4c8c" stroke-width="2" fill="none" opacity="0.7"/>
      <path d="M${cx - 30},1500 C${cx - 10},1508 ${cx + 10},1508 ${cx + 30},1500" stroke="#2c4c8c" stroke-width="2" fill="none" opacity="0.4"/>
      <path d="M${cx - 38},1770 L${cx + 38},1770 L${cx + 39},1786 L${cx - 39},1786 Z" fill="#35579a"/>`;
  };
  const l1 = lift(0), l2 = lift(1);
  return `<g transform="translate(0,${f(-l1)})">${leg(452, 0)}${sneaker(450, 4)}</g><g transform="translate(0,${f(-l2)})">${leg(548, 1)}${sneaker(550, -4)}</g>`;
}
/** cross-legged on a picnic blanket (local lap ~ y 1000..1090) */
function groundLegs() {
  return `<ellipse cx="500" cy="1088" rx="250" ry="26" fill="#3c2a22" opacity="0.25" filter="url(#blur8)"/>
    <path d="M300,1000 C292,1040 310,1080 360,1086 C420,1092 470,1074 500,1060 C530,1074 580,1092 640,1086 C690,1080 708,1040 700,1000 C640,960 360,960 300,1000 Z" fill="url(#trouserGrad)" stroke="#223f78" stroke-width="2"/>
    <path d="M500,1060 C490,1030 470,1010 430,1000 M500,1060 C510,1030 530,1010 570,1000" stroke="#2c4c8c" stroke-width="2" fill="none"/>
    <g transform="translate(420,1060) rotate(-80) scale(0.62)"><path d="M-42,-10 C-46,20 -28,34 0,34 C28,34 46,20 42,-10 C30,-30 -30,-30 -42,-10 Z" fill="url(#sneakerGrad)" stroke="#8d8578" stroke-width="3"/></g>
    <g transform="translate(580,1060) rotate(80) scale(0.62)"><path d="M-42,-10 C-46,20 -28,34 0,34 C28,34 46,20 42,-10 C30,-30 -30,-30 -42,-10 Z" fill="url(#sneakerGrad)" stroke="#8d8578" stroke-width="3"/></g>`;
}
function torsoTop() {
  return `<path d="M440,545 C470,560 530,560 560,545" fill="none" stroke="#6f8c68" stroke-width="2"/>`;
}
function necklace() {
  const P0 = [408, 540], P1 = [500, 770], P2 = [592, 540];
  const q = (t) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
  let b = `<path d="M${P0} Q${P1} ${P2}" fill="none" stroke="#8c7a55" stroke-width="1" opacity="0.6"/>`;
  for (let i = 0; i <= 34; i++) {
    const [x, y] = q(i / 34);
    b += i % 2 === 0 ? `<circle cx="${f(x)}" cy="${f(y)}" r="6.8" fill="url(#beadGrad)" stroke="${P.beadDeep}" stroke-width="0.8"/><circle cx="${f(x - 2)}" cy="${f(y - 2.4)}" r="1.8" fill="#fff" opacity="0.85"/>`
      : `<circle cx="${f(x)}" cy="${f(y)}" r="2.8" fill="url(#goldGrad)"/>`;
  }
  return b;
}
function bag(sway) {
  const body = `M664,826 C662,880 664,930 670,968 C700,980 770,980 806,968 C812,930 814,880 812,826 C790,814 690,814 664,826 Z`;
  const flap = `M662,822 C690,808 788,808 814,822 L814,868 C808,904 790,918 738,920 C688,918 668,904 662,868 Z`;
  return `<g transform="rotate(${f(sway * 3)} 680 500)">
    <path d="M793,814 C788,788 764,768 724,758" fill="none" stroke="${P.bagShade}" stroke-width="12" stroke-linecap="round"/>
    <path d="${body}" transform="translate(5,8)" fill="#3b2116" opacity="0.3" filter="url(#blur8)"/>
    <rect x="667" y="804" width="14" height="18" rx="5" fill="none" stroke="url(#goldGrad)" stroke-width="3.5"/>
    <rect x="786" y="804" width="14" height="18" rx="5" fill="none" stroke="url(#goldGrad)" stroke-width="3.5"/>
    <path d="${body}" fill="url(#bagGrad)" stroke="${P.bagDeep}" stroke-width="2"/>
    <path d="${flap}" fill="url(#flapGrad)" stroke="${P.bagDeep}" stroke-width="2"/>
    <path d="M668,828 C694,816 784,816 808,828 L808,866 C803,898 786,910 738,912 C690,910 673,898 668,866 Z" fill="none" stroke="${P.bagLight}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.85"/>
    <path d="M728,872 L748,872 L748,950 L728,950 Z" fill="${P.bagShade}" stroke="${P.bagDeep}" stroke-width="1.6"/>
    <rect x="723" y="895" width="30" height="26" rx="4" fill="none" stroke="url(#goldGrad)" stroke-width="4"/>
    <rect x="736" y="895" width="4" height="26" fill="url(#goldGrad)"/>
  </g>`;
}
function strap() {
  const s = `M638,488 C652,500 662,540 666,600 C670,680 672,760 674,808 L688,808 C686,760 684,680 680,600 C676,535 666,496 652,480 Z`;
  return `<path d="${s}" fill="url(#strapGrad)" stroke="${P.bagDeep}" stroke-width="1.6"/>
    <path d="M647,492 C660,520 668,570 671,620 C674,700 676,760 678,806" fill="none" stroke="#ffd2a3" stroke-width="1" stroke-dasharray="3 3" opacity="0.75"/>`;
}
function watch() {
  return `<g transform="translate(0,-14)"><path d="M-22,-6 C-10,0 10,0 22,-6 L22,6 C10,12 -10,12 -22,6 Z" fill="url(#goldGrad)" stroke="${P.goldDeep}" stroke-width="1"/>
    <circle cx="-4" cy="3" r="11" fill="url(#goldGrad)" stroke="${P.goldDeep}" stroke-width="1.2"/><circle cx="-4" cy="3" r="8.2" fill="url(#watchFace)"/>
    <path d="M-4,3 L-4,-3 M-4,3 L0,5" stroke="#6d5a3a" stroke-width="1.2" stroke-linecap="round"/></g>`;
}
const ARM = {
  shoulder: [342, 520], len1: 250, len2: 238, handOffset: -4,
  upper: { fill: 'url(#tunicSleeve)', stroke: '#56724f', wfn: (t) => lerp(74, 64, t) },
  fore: { fill: 'url(#tunicSleeve)', stroke: '#56724f', from: -0.04, to: 0.93, gathers: 3, wfn: (t) => lerp(64, 58, t) },
  cuff: { from: 0.86, to: 0.96, w: 60, fill: '#8fae86', stroke: '#56724f' },
};
const HIJAB_BACK = `M500,128 C432,126 384,158 368,212 C355,256 353,312 359,362 C365,404 377,436 392,458 C366,474 330,500 318,540 C330,580 400,600 500,604 C600,600 670,580 682,540 C670,500 634,474 608,458 C623,436 635,404 641,362 C647,312 645,256 632,212 C616,158 568,126 500,128 Z`;

/** draw Hind. pose.sit: true (upper body only, e.g. in a car seat) | 'ground' (cross-legged). opt: { back, bag, noShadow } */
function draw(p, opt = {}) {
  const pz = R.pose(p);
  const sway = pz.skirtSway + (pz.walkAmp ? Math.sin(pz.walk) * 1.6 * pz.walkAmp : 0);
  const A = R.arms(ARM, pz, sk, 'hind', { L: { wrist: watch() }, R: { inHand: opt.inHandR || '' }, ...(opt.inHandL ? { L: { wrist: watch(), inHand: opt.inHandL } } : {}) });
  if (opt.joints) { opt.joints.R = A.jR; opt.joints.L = A.jL; opt.joints.k = 1; }
  const breathe = 1 + Math.sin(pz.breathe * 2 * Math.PI / 3.6) * 0.007;
  const ground = pz.sit === 'ground';
  let body;
  if (opt.back) {
    body = `${pz.sit ? '' : (opt.noShadow ? '' : R.groundShadow(240)) + legs(pz)}${ground ? groundLegs() : ''}
      <g transform="translate(500,780) scale(1,${breathe.toFixed(4)}) translate(-500,-780)">${ground || pz.sit ? `<g clip-path="url(#hindSitClip)">${tunic(0, true)}</g>` : tunic(sway, true)}</g>
      ${A.R}${A.L}
      <g transform="rotate(${f(pz.tilt)} 500 450) translate(${f(pz.turn * 10)},0)"><path d="${HIJAB_BACK}" fill="url(#hijCreamGrad)" stroke="${HJ.line}" stroke-width="2"/>
      <path d="M420,200 C460,170 560,170 590,220" stroke="${HJ.light}" stroke-width="10" fill="none" opacity="0.7" filter="url(#blur4)"/>
      <path d="M500,140 C505,300 498,450 500,600" stroke="${HJ.deep}" stroke-width="6" fill="none" opacity="0.35" filter="url(#blur4)"/>
      <path d="M380,460 C420,520 470,560 500,600 M620,460 C580,520 530,560 500,600" stroke="${HJ.deep}" stroke-width="3" fill="none" opacity="0.45"/></g>`;
  } else {
    const head = R.headGroup(pz, `
      <path d="${FACE_SHAPE}" fill="url(#hindFace)"/>
      <clipPath id="hindFaceClip"><path d="${FACE_HOLE}"/></clipPath>
      <g clip-path="url(#hindFaceClip)"><path d="${FACE_HOLE}" fill="none" stroke="${sk.skinDeep}" stroke-width="12" opacity="0.5" filter="url(#blur4)"/>
        <path d="M575,250 C585,300 580,350 555,392" stroke="${sk.skinShade}" stroke-width="18" fill="none" opacity="${(0.5 + pz.turn * 0.2).toFixed(2)}" filter="url(#blur8)"/></g>
      ${R.features('hind', faceStyle, pz)}
      ${underCap()}
      ${hijabFrame(pz.turn)}
      ${hijabWrap()}`);
    body = `
    <path d="${HIJAB_HEAD}" transform="translate(0,6)" fill="#6b5236" opacity="0.22" filter="url(#blur8)"/>
    ${pz.sit ? '' : (opt.noShadow ? '' : R.groundShadow(240)) + legs(pz)}
    ${ground ? groundLegs() : ''}
    <g transform="translate(500,780) scale(1,${breathe.toFixed(4)}) translate(-500,-780)">${ground || pz.sit ? `<g clip-path="url(#hindSitClip)">${tunic(0)}</g>` : tunic(sway)}${torsoTop()}${necklace()}</g>
    ${opt.bag ? bag(sway * 0.2) : ''}
    ${A.R}${A.L}
    ${head}
    ${hijabTail(sway * 0.2 + Math.sin(pz.breathe * 1.3) * 0.15)}
    ${opt.bag ? strap() : ''}`;
  }
  const inner = `<clipPath id="hindSitClip"><rect x="200" y="400" width="600" height="${ground ? 640 : 2000}"/></clipPath>${body}`;
  return R.place(ground ? { ...pz, bob: (pz.bob || 0) + 760 } : pz, inner, opt.tag || 'hind');
}
module.exports = { draw, faceStyle, ARM };
