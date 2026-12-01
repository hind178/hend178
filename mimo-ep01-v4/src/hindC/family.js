// Family pieces drawn in Hind's head space (face centre x=500, eyes y=299, chin y=415), same technique:
// gradients, blurred form shading, fine warm lines. Uses Hind's own face() so the family resemblance is real.
import {HIND} from './parts.js';
const {C} = HIND;

const HAIR = {
  hind: {base: '#6b4329', light: '#9a6740', dark: '#3f2416'},
  sister: {base: '#8a5a36', light: '#b98457', dark: '#5a3620'},
  brother: {base: '#4a2c1c', light: '#7a4c30', dark: '#2a170d'},
  father: {base: '#33241c', light: '#5d473a', dark: '#1c120c'},
};

export const familyDefs = () => `
<defs>
  ${Object.entries(HAIR).map(([k, h]) => `<linearGradient id="hair_${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${h.light}"/><stop offset="0.5" stop-color="${h.base}"/><stop offset="1" stop-color="${h.dark}"/></linearGradient>`).join('')}
  <linearGradient id="fNeck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.skinShade}"/><stop offset="0.5" stop-color="${C.skin}"/><stop offset="1" stop-color="${C.skinShade}"/></linearGradient>
  <linearGradient id="fBeard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a362b"/><stop offset="1" stop-color="#2a1c15"/></linearGradient>
  <linearGradient id="fVestRed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e1f24"/><stop offset="0.5" stop-color="#9b3138"/><stop offset="1" stop-color="#6e1f24"/></linearGradient>
  <linearGradient id="fVestGrey" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4d52"/><stop offset="0.5" stop-color="#6d7178"/><stop offset="1" stop-color="#4a4d52"/></linearGradient>
  <linearGradient id="fBlouse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8dcc6"/><stop offset="0.5" stop-color="#fbf5ea"/><stop offset="1" stop-color="#e3d5bc"/></linearGradient>
  <linearGradient id="fShirtBlue" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c9d8"/><stop offset="0.5" stop-color="#dfe8f0"/><stop offset="1" stop-color="#b3c3d2"/></linearGradient>
  <pattern id="fFloral" width="34" height="34" patternUnits="userSpaceOnUse">
    <g fill="#e89a96" opacity="0.8"><circle cx="8" cy="8" r="3"/><circle cx="12" cy="6" r="2.4"/><circle cx="11" cy="11" r="2.4"/></g>
    <g fill="#9cb27a" opacity="0.7"><ellipse cx="25" cy="24" rx="3" ry="1.6" transform="rotate(30 25 24)"/></g>
    <g fill="#e6a7a0" opacity="0.7"><circle cx="26" cy="26" r="2"/></g>
  </pattern>
</defs>`;

/* ---------- hair ---------- */
// scalloped curly outline: bumps along an elliptic arc, closed along the hairline
const curly = (cx, cy, rx, ry, a0, a1, n, bump, hairline) => {
  const pt = (a) => [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  let d = `M${pt(a0).map((v) => v.toFixed(1)).join(',')}`;
  for (let i = 1; i <= n; i++) { const p = pt(a0 + (a1 - a0) * i / n); d += ` A${bump},${bump} 0 0 1 ${p[0].toFixed(1)},${p[1].toFixed(1)}`; }
  return d + ' ' + hairline + ' Z';
};
const curlMarks = (k, cx, cy, rx, ry, n) => Array.from({length: n}, (_, i) => {
  const a = Math.PI * (1.08 + 0.84 * ((i * 0.618) % 1)), r = 0.35 + 0.55 * ((i * 0.37) % 1);
  const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
  return `<path d="M${(x - 7).toFixed(1)},${(y + 3).toFixed(1)} c 2,-8 12,-8 14,0" stroke="${i % 2 ? HAIR[k].light : HAIR[k].dark}" stroke-width="2.2" fill="none" opacity="0.6" stroke-linecap="round"/>`;
}).join('');
const strands = (k, paths) => `<g fill="none" stroke="${HAIR[k].dark}" stroke-width="1.6" opacity="0.55" stroke-linecap="round">${paths.map((d) => `<path d="${d}"/>`).join('')}</g>
  <g fill="none" stroke="${HAIR[k].light}" stroke-width="3" opacity="0.45" stroke-linecap="round" filter="url(#blur2)">${paths.slice(0, 3).map((d) => `<path d="${d}" transform="translate(6,-4)"/>`).join('')}</g>`;

export const hairBack = (k) => k === 'brother' || k === 'father' ? '' : `
  <path d="M500,120 C420,118 370,164 364,236 C358,306 368,372 382,430 L618,430 C632,372 642,306 636,236 C630,164 580,118 500,120 Z" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.6"/>`;

const braid = (k, side) => {
  const x0 = side < 0 ? 392 : 608, segs = [];
  for (let i = 0; i < 9; i++) {
    const y = 380 + i * 30, x = x0 + side * (i * 3 - i * i * 0.35);
    segs.push(`<ellipse cx="${x}" cy="${y}" rx="${21 - i * 0.9}" ry="21" transform="rotate(${(i % 2 ? 24 : -24)} ${x} ${y})" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.4"/>
      <path d="M${x - 10},${y - 8} C${x - 2},${y - 2} ${x + 4},${y + 4} ${x + 9},${y + 10}" stroke="${HAIR[k].light}" stroke-width="2" opacity="0.6" fill="none" transform="rotate(${(i % 2 ? 24 : -24)} ${x} ${y})"/>`);
  }
  const by = 380 + 9 * 30, bx = x0 + side * (27 - 28);
  const tip = `<path d="M${bx - 12},${by} C${bx - 16},${by + 22} ${bx - 6},${by + 36} ${bx},${by + 40} C${bx + 6},${by + 36} ${bx + 16},${by + 22} ${bx + 12},${by} Z" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.4"/>`;
  const bow = k === 'hind' ? `<g transform="translate(${bx},${by - 4})">
      <path d="M0,0 C-26,-20 -40,-6 -34,8 C-28,20 -10,10 0,0 Z" fill="#c8323a" stroke="#7c1a1f" stroke-width="1.4"/>
      <path d="M0,0 C26,-20 40,-6 34,8 C28,20 10,10 0,0 Z" fill="#c8323a" stroke="#7c1a1f" stroke-width="1.4"/>
      <path d="M-2,2 L-10,26 L-2,22 Z M2,2 L10,26 L2,22 Z" fill="#a8282f"/>
      <circle r="7" fill="#d8434b" stroke="#7c1a1f" stroke-width="1.2"/><path d="M-24,-6 C-18,-8 -12,-6 -8,-2" stroke="#f07a80" stroke-width="2" fill="none"/></g>`
    : `<rect x="${bx - 12}" y="${by - 8}" width="24" height="10" rx="4" fill="#c99a5c" stroke="#7a5528" stroke-width="1.2"/>`;
  return segs.join('') + tip + bow;
};

export const hairFront = (k) => {
  if (k === 'brother') return `
    <path d="${curly(500, 236, 112, 112, Math.PI * 1.02, Math.PI * 1.98, 13, 15, 'C594,262 584,240 566,236 C548,246 528,240 510,244 C490,238 470,246 452,240 C436,236 420,246 410,268')}" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.6"/>
    ${curlMarks(k, 500, 236, 100, 100, 22)}
    ${[438, 470, 502, 534, 564].map((x, i) => `<path d="M${x - 14},${236 + (i % 2) * 4} a 16,14 0 0 1 28,0 a 14,12 0 0 1 -28,0 Z" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.2"/>`).join('')}`;
  if (k === 'father') return `
    <path d="${curly(500, 240, 110, 118, Math.PI * 1.03, Math.PI * 1.97, 14, 14, 'C594,262 586,228 568,214 C540,222 506,216 478,220 C452,216 428,230 412,256')}" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.6"/>
    ${curlMarks(k, 500, 240, 98, 104, 24)}
    <g fill="none" stroke="#8d8279" stroke-width="2.2" opacity="0.7" stroke-linecap="round"><path d="M412,246 c 4,-10 10,-14 16,-14"/><path d="M588,242 c -4,-10 -10,-14 -16,-14"/><path d="M520,140 c 8,-2 16,0 22,6"/><path d="M450,156 c 6,-4 14,-4 20,0"/></g>
    <path d="M404,262 C400,290 402,310 406,330 L414,330 C410,306 410,284 414,262 Z M596,262 C600,290 598,310 594,330 L586,330 C590,306 590,284 586,262 Z" fill="url(#hair_${k})"/>`;
  // girls: centre part, soft fringe framing the face
  return `
    <path d="M404,262 C396,186 444,140 500,140 C556,140 604,186 596,262 C590,232 572,212 548,204 C530,200 514,206 500,214 C486,206 470,200 452,204 C428,212 410,232 404,262 Z" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.6"/>
    <path d="M404,262 C396,300 398,340 406,372 L392,380 C380,340 380,290 392,250 Z M596,262 C604,300 602,340 594,372 L608,380 C620,340 620,290 608,250 Z" fill="url(#hair_${k})" stroke="${HAIR[k].dark}" stroke-width="1.4"/>
    <path d="M500,144 L500,212" stroke="${HAIR[k].dark}" stroke-width="2"/>
    ${strands(k, ['M498,150 C470,160 440,190 426,236', 'M502,150 C530,160 560,190 574,236', 'M490,168 C468,182 450,206 440,240', 'M510,168 C532,182 550,206 560,240'])}
    ${k === 'sister' ? `<path d="M410,210 C440,160 560,160 590,210" stroke="#d98a8f" stroke-width="10" fill="none" stroke-linecap="round"/>` : ''}
    ${braid(k, -1)}${braid(k, 1)}`;
};

export const ears = () => [404, 596].map((x, i) => `
  <g transform="${i ? 'translate(1000,0) scale(-1,1)' : ''}">
    <path d="M410,284 C392,276 382,292 386,316 C390,338 400,350 414,350" fill="${C.skin}" stroke="${C.skinLine}" stroke-width="1.4"/>
    <path d="M404,298 C396,300 396,318 402,330" stroke="${C.skinShade}" stroke-width="3" fill="none"/>
  </g>`).join('');

export const neck = (w = 34) => `
  <path d="M${500 - w},388 L${500 - w - 2},490 L${500 + w + 2},490 L${500 + w},388 Z" fill="url(#fNeck)" stroke="${C.skinLine}" stroke-width="1.2"/>
  <path d="M${500 - w + 4},404 C${500 - 10},424 ${500 + 10},424 ${500 + w - 4},404" stroke="${C.skinShade}" stroke-width="10" fill="none" opacity="0.6" filter="url(#blur4)"/>`;

/* ---------- father's beard, moustache and thick brows (drawn over Hind's face code) ---------- */
export const beard = () => `
  <path fill-rule="evenodd" d="M404,292 C400,350 418,404 450,432 C474,452 526,452 550,432 C582,404 600,350 596,292 C588,326 576,346 556,354 C532,344 468,344 444,354 C424,346 412,326 404,292 Z
     M476,378 C484,370 516,370 524,378 C518,392 482,392 476,378 Z" fill="url(#fBeard)" stroke="#1c120c" stroke-width="1.4"/>
  <path d="M458,364 C474,352 492,354 500,360 C508,354 526,352 542,364 C530,372 512,370 500,368 C488,370 470,372 458,364 Z" fill="#2c1e17"/>
  <g stroke="#6e5a4e" stroke-width="1.4" opacity="0.55" stroke-linecap="round" fill="none">
    ${Array.from({length: 26}, (_, i) => { const a = Math.PI * (0.08 + i * 0.033); const x = 500 + Math.cos(a) * 88, y = 360 + Math.sin(a) * 74; return `<path d="M${x.toFixed(1)},${y.toFixed(1)} l ${(Math.cos(a) * 6).toFixed(1)},${(Math.sin(a) * 9).toFixed(1)}"/>`; }).join('')}
  </g>
  <path d="M470,430 C490,440 510,440 530,430" stroke="#8a7a6e" stroke-width="2" fill="none" opacity="0.5"/>
  ${[0, 1].map((m) => `<path transform="${m ? 'translate(1000,0) scale(-1,1)' : ''}" d="M492,270 C480,256 452,248 420,258 C432,256 452,258 470,264 C480,266 488,270 492,276 Z" fill="#2a1c15"/>`).join('')}`;

/* male face: Hind's face code without lashes, freckles or blush */
const LID_F = 'M-35,-8 C-30,-6 -27,-5 -25,-3 C-18,-17 -3,-23 10,-21 C19,-19 25,-10 26,3 C22,-5 16,-11 9,-12.5 C-4,-14.5 -15,-10 -23,0.5 C-26,-3 -30,-5.5 -35,-8 Z';
const LID_M = 'M-25,-2 C-18,-16 -3,-22 10,-20 C19,-18 25,-10 26,3 C22,-4 16,-10 9,-11.5 C-4,-13.5 -15,-9 -23,1 Z';
const boyEyes = (f) => f.split(LID_F).join(LID_M)
  .replace(/<!-- lashes: fine curved strands -->\s*<g fill="none" stroke="[^"]*" stroke-linecap="round">[\s\S]*?<\/g>/g, '')
  .replace(/<path d="M-20,7 L-23,10 M-14,10 L-16,13 M-7,12 L-8,15"[^>]*\/>/g, '')
  .split('#d98680').join('#cf9a8e').split('#bf6a68').join('#b88276').split('#9c4f4c').join('#9a6a62');
export const boyFace = (P) => boyEyes(HIND.face(P));
export const maleFace = (P) => boyEyes(HIND.face(P))
  .replace(/<!-- lashes: fine curved strands -->\s*<g fill="none" stroke="[^"]*" stroke-linecap="round">[\s\S]*?<\/g>/g, '')
  .replace(/<!-- freckles -->\s*<g[\s\S]*?<\/g>/, '')
  .replace(/<!-- cheeks -->[\s\S]*?<!-- forehead/, '<!-- forehead');

/* ---------- bust clothing (shoulders and chest, head space) ---------- */
const BODY = 'M318,780 C320,610 352,506 422,470 C452,456 476,452 500,452 C524,452 548,456 578,470 C648,506 680,610 682,780 Z';
export const bustClothes = (k) => {
  const base = `<path d="${BODY}" fill="url(#fBlouse)" stroke="${C.blLine}" stroke-width="1.6"/>`;
  const floral = `<clipPath id="bc_${k}"><path d="${BODY}"/></clipPath><rect x="300" y="440" width="400" height="360" fill="url(#fFloral)" clip-path="url(#bc_${k})"/>`;
  const collar = `<path d="M452,458 C440,490 456,512 498,504 L500,470 Z M548,458 C560,490 544,512 502,504 L500,470 Z" fill="#fdf8ef" stroke="${C.blLine}" stroke-width="1.4"/>`;
  const shade = `<path d="M330,600 C340,680 340,740 336,780 M670,600 C660,680 660,740 664,780" stroke="${C.blDeep}" stroke-width="18" opacity="0.35" filter="url(#blur8)" fill="none"/>`;
  if (k === 'brother') return `<path d="${BODY}" fill="url(#fShirtBlue)" stroke="#7d8fa2" stroke-width="1.6"/>
    <path d="M318,780 C320,610 352,506 422,470 L470,640 L470,780 Z M682,780 C680,610 648,506 578,470 L530,640 L530,780 Z" fill="url(#fVestGrey)" stroke="#33363a" stroke-width="1.4"/>
    <path d="M456,460 L500,520 L544,460 L560,476 L500,540 L440,476 Z" fill="#eef3f7" stroke="#7d8fa2" stroke-width="1.4"/>${shade}`;
  if (k === 'hind') return base + floral + `
    <path d="M318,780 C320,610 352,506 418,474 C432,560 448,680 460,780 Z M682,780 C680,610 648,506 582,474 C568,560 552,680 540,780 Z" fill="url(#fVestRed)" stroke="#4e1418" stroke-width="1.6"/>
    <g fill="#d9b06a" stroke="#7a5528" stroke-width="1"><circle cx="452" cy="660" r="5"/><circle cx="456" cy="720" r="5"/></g>` + collar + shade;
  return base + floral + collar + shade;
};

/* full bust (kids): returns an SVG fragment in head space */
export const bust = (k, P) => [hairBack(k), neck(30), bustClothes(k), k === 'brother' ? ears() : '', k === 'brother' ? boyFace(P) : HIND.face(P), hairFront(k)].join('\n');

/* the mother: an older woman's face built on the same drawing code, clearly not Hind */
export const motherFace = (P) => HIND.face({...P, open: Math.min(P.open == null ? 1 : P.open, 0.86)})
  .split(LID_F).join(LID_M)
  .replace(/<!-- freckles -->\s*<g[\s\S]*?<\/g>/, '')
  .replace(/scale\((-?)1\.06,([\d.]+)\)/g, (m, sg, y) => `scale(${sg}0.9,${(parseFloat(y) * 0.82).toFixed(3)})`)
  .replace(/<path d="M489,272 C489,267[^"]*"/g, '<path d="M490,270 C490,264 486,260 478,258 C466,255 450,254 436,256 C428,257 422,260 418,264 C428,264 440,265 452,266 C466,267 480,268 490,274 Z"')
  .replace('<g id="nose">', `<g id="ageLines" fill="none" stroke-linecap="round">
      <path d="M466,340 C459,356 460,370 470,382 M534,340 C541,356 540,370 530,382" stroke="#c4846a" stroke-width="2" opacity="0.38"/>
      <path d="M466,340 C459,356 460,370 470,382 M534,340 C541,356 540,370 530,382" stroke="#c4846a" stroke-width="7" opacity="0.12" filter="url(#blur2)"/>
      <path d="M436,316 C448,323 464,324 476,318 M524,318 C536,324 552,323 564,316" stroke="#c98a72" stroke-width="1.4" opacity="0.35"/>
      <path d="M420,300 L410,296 M580,300 L590,296" stroke="#c98a72" stroke-width="1.4" opacity="0.45"/>
    </g>
    <g id="nose">`);
