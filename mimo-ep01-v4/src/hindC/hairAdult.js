// Adult Hind without hijab — hair built from many tapered, wavy strands (head space of parts.js:
// face oval x 413..587, top y 200, chin 408; shoulders ≈ y 505). Three styles: 'waves' | 'side' | 'pony'.
import {HIND} from './parts.js';
const {C} = HIND;
export const HAIR_A = {base: '#4b2c1b', light: '#8a5634', mid: '#5e3822', dark: '#2a160c', line: '#1f1008', sheen: '#b07a52'};
export let HAIR_STYLE = 'waves';
export const setHairStyle = (s) => { HAIR_STYLE = s; };
export const hairDefs = () => `<defs>
  <linearGradient id="hA" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${HAIR_A.mid}"/><stop offset="0.5" stop-color="${HAIR_A.base}"/><stop offset="1" stop-color="${HAIR_A.dark}"/></linearGradient>
  <linearGradient id="hAl" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${HAIR_A.light}"/><stop offset="0.6" stop-color="${HAIR_A.mid}"/><stop offset="1" stop-color="${HAIR_A.base}"/></linearGradient>
  <linearGradient id="hAd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HAIR_A.base}"/><stop offset="1" stop-color="${HAIR_A.dark}"/></linearGradient>
  <radialGradient id="hAs" cx="0.45" cy="0.3" r="0.6"><stop offset="0" stop-color="${HAIR_A.sheen}" stop-opacity="0.75"/><stop offset="1" stop-color="${HAIR_A.sheen}" stop-opacity="0"/></radialGradient>
  <linearGradient id="hNeck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.skinShade}"/><stop offset="0.5" stop-color="${C.skin}"/><stop offset="1" stop-color="${C.skinShade}"/></linearGradient>
</defs>`;

/* ---------- geometry helpers ---------- */
const f = (n) => n.toFixed(1);
const crPoint = (p0, p1, p2, p3, t) => {
  const t2 = t * t, t3 = t2 * t;
  return [0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
};
export const sample = (cl, n) => { // Catmull-Rom through the control line
  const P = [cl[0], ...cl, cl[cl.length - 1]], out = [];
  const seg = cl.length - 1;
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * seg, s = Math.min(seg - 1, Math.floor(u)), t = u - s;
    out.push(crPoint(P[s], P[s + 1], P[s + 2], P[s + 3], t));
  }
  return out;
};
const smoothClosed = (pts) => { // closed Catmull-Rom → cubic Béziers
  const n = pts.length; let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + ' Z';
};
export const smoothOpen = (pts) => {
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
};
/** a tapered wavy strand along control line cl; w0 at root, w1 mid; waves grow toward the tip */
const strandPts = (cl, w0, w1, amp = 10, freq = 2.2, ph = 0, n = 26) => {
  const c = sample(cl, n), L = [], R = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = c[Math.max(0, i - 1)], b = c[Math.min(n, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
    const w = (w0 + (w1 - w0) * Math.min(1, t * 1.6)) * (t > 0.78 ? Math.max(0.08, (1 - t) / 0.22) : 1) * Math.min(1, 0.45 + t * 5);
    const wv = amp * Math.sin(freq * t * Math.PI * 2 + ph) * Math.min(1, t * 1.8);
    const x = c[i][0] + nx * wv, y = c[i][1] + ny * wv;
    L.push([x + nx * w / 2, y + ny * w / 2]); R.push([x - nx * w / 2, y - ny * w / 2]);
  }
  return {L, R, mid: c.map((p, i) => { const t = i / n; return [p[0] + amp * Math.sin(freq * t * Math.PI * 2 + ph) * Math.min(1, t * 1.8) * 0, p[1]]; })};
};
export const strand = (cl, w0, w1, opt = {}) => {
  const {amp = 10, freq = 2.2, ph = 0, fill = 'url(#hA)', line = true} = opt;
  const {L, R} = strandPts(cl, w0, w1, amp, freq, ph);
  const d = smoothClosed([...L, ...R.reverse()]);
  // a fine inner strand line and a soft sheen line follow the strand
  const S2 = strandPts(cl, w0 * 0.25, w1 * 0.25, amp, freq, ph + 0.15);
  const inner = smoothOpen(S2.L.slice(2, -3));
  const S3 = strandPts(cl, w0 * 0.55, w1 * 0.55, amp, freq, ph);
  const sheen = smoothOpen(S3.R.slice(3, Math.round(S3.R.length * 0.55)));
  return `<path d="${d}" fill="${fill}" ${line ? `stroke="${HAIR_A.line}" stroke-width="1.5" stroke-linejoin="round"` : ''}/>
    <path d="${inner}" fill="none" stroke="${HAIR_A.dark}" stroke-width="1.6" opacity="0.55" stroke-linecap="round"/>
    <path d="${sheen}" fill="none" stroke="${HAIR_A.sheen}" stroke-width="3.2" opacity="0.4" stroke-linecap="round"/>`;
};
const mirror = (cl) => cl.map(([x, y]) => [1000 - x, y]);

/* ---------- neck + collar ---------- */
export const neckA = () => `
  <path d="M466,388 L463,486 L537,486 L534,388 Z" fill="url(#hNeck)" stroke="${C.skinLine}" stroke-width="1.2"/>
  <path d="M470,402 C488,424 512,424 530,402" stroke="${C.skinShade}" stroke-width="12" fill="none" opacity="0.55" filter="url(#blur4)"/>
  <path d="M442,468 C468,460 486,474 500,500 C514,474 532,460 558,468 L570,492 C544,494 522,506 500,532 C478,506 456,494 430,492 Z" fill="#fbf5ea" stroke="#c4b08f" stroke-width="1.6"/>
  ${[0, 1].map((i) => `<g transform="${i ? 'translate(1000,0) scale(-1,1)' : ''}"><path d="M413,288 C398,280 388,296 392,318 C396,338 404,348 417,350" fill="${C.skin}" stroke="${C.skinLine}" stroke-width="1.4"/><path d="M406,300 C399,304 399,320 405,330" stroke="${C.skinShade}" stroke-width="3" fill="none"/></g>`).join('')}`;

/* ---------- skull dome (behind the face) and the hairline cap (over the forehead) ---------- */
const DOME = `M500,112 C420,110 368,160 362,240 C356,300 366,360 392,410 C430,450 570,450 608,410 C634,360 644,300 638,240 C632,160 580,110 500,112 Z`;
const DOME_TOP = `M392,410 C366,360 356,300 362,240 C368,160 420,110 500,112 C580,110 632,160 638,240 C644,300 634,360 608,410`;
const capMid = () => `M392,318 C380,236 404,150 470,124 C490,118 510,118 530,124 C596,150 620,236 608,318
  C600,286 592,262 578,242 C560,220 532,206 504,206 L500,212 L496,206 C468,206 440,220 422,242 C408,262 400,286 392,318 Z`;
const capSide = () => `M390,322 C378,236 404,150 472,122 C520,110 590,128 616,206 C626,246 622,290 610,326
  C604,286 594,252 574,230 C548,206 506,200 470,210 C450,218 436,232 424,252 C412,272 400,296 390,322 Z`;
const capPony = () => `M394,312 C384,232 410,150 470,126 C490,120 510,120 530,126 C590,150 616,232 606,312
  C598,282 588,258 572,240 C552,220 528,210 500,210 C472,210 448,220 428,240 C412,258 402,282 394,312 Z`;
const capLines = (style) => style === 'side'
  ? [[[470,212],[500,160],[560,130]], [[452,222],[470,170],[520,128]], [[500,206],[548,170],[600,180]], [[536,210],[580,196],[606,240]]]
  : [[[496,208],[474,160],[440,140]], [[504,208],[526,160],[560,140]], [[470,212],[436,200],[408,250]], [[530,212],[564,200],[592,250]]];

/* ---------- styles ---------- */
const BACKS = {
  waves: () => [
    [[[440,170],[392,300],[372,470],[360,640],[372,800]], 70, 84, {amp: 14, freq: 2.4, ph: 0.4, fill: 'url(#hAd)'}],
    [[[560,170],[608,300],[628,470],[640,640],[628,800]], 70, 84, {amp: 14, freq: 2.4, ph: 2.6, fill: 'url(#hAd)'}],
    [[[470,160],[420,320],[404,520],[400,700],[410,860]], 70, 90, {amp: 16, freq: 2.2, ph: 1.4, fill: 'url(#hA)'}],
    [[[530,160],[580,320],[596,520],[600,700],[590,860]], 70, 90, {amp: 16, freq: 2.2, ph: 4.0, fill: 'url(#hA)'}],
  ],
  side: () => [
    [[[440,170],[390,300],[368,470],[356,650],[366,820]], 76, 90, {amp: 15, freq: 2.3, ph: 0.2, fill: 'url(#hAd)'}],
    [[[560,170],[612,300],[634,470],[646,650],[636,820]], 76, 90, {amp: 15, freq: 2.3, ph: 2.9, fill: 'url(#hAd)'}],
    [[[480,160],[424,320],[406,520],[402,700],[414,870]], 72, 92, {amp: 17, freq: 2.1, ph: 1.2, fill: 'url(#hA)'}],
    [[[530,160],[582,320],[600,520],[604,700],[594,870]], 72, 92, {amp: 17, freq: 2.1, ph: 3.8, fill: 'url(#hA)'}],
  ],
  pony: () => [
    // the ponytail, seen hanging behind her near (viewer-left) shoulder
    [[[430,300],[392,400],[380,520],[386,640],[400,740]], 52, 74, {amp: 12, freq: 2, ph: 0.6, fill: 'url(#hA)'}],
    [[[440,300],[408,410],[402,540],[410,680]], 34, 50, {amp: 10, freq: 2.2, ph: 2.2, fill: 'url(#hAl)'}],
  ],
};
const FRONTS = {
  waves: () => {
    const L = [
      [[[420,240],[400,300],[394,380],[400,460],[392,560],[404,660]], 30, 46, {amp: 12, freq: 2.2, ph: 0.2, fill: 'url(#hA)'}],
      [[[430,226],[410,300],[408,380],[418,470],[412,570],[422,690]], 26, 42, {amp: 14, freq: 2.1, ph: 1.8, fill: 'url(#hAl)'}],
      [[[412,262],[392,330],[382,420],[380,520],[388,620]], 24, 34, {amp: 10, freq: 2.4, ph: 3.2, fill: 'url(#hAd)'}],
    ];
    return [...L, ...L.map(([cl, a, b, o]) => [mirror(cl), a, b, {...o, ph: o.ph + 2.3}])];
  },
  side: () => [
    [[[426,244],[404,310],[398,400],[404,490],[396,590],[408,700]], 32, 48, {amp: 13, freq: 2.2, ph: 0.4, fill: 'url(#hA)'}],
    [[[440,232],[418,310],[414,400],[424,490],[418,600],[430,720]], 26, 40, {amp: 15, freq: 2.0, ph: 2.0, fill: 'url(#hAl)'}],
    [[[414,270],[394,340],[386,430],[384,530],[394,630]], 24, 32, {amp: 10, freq: 2.4, ph: 3.4, fill: 'url(#hAd)'}],
    // her left side tucked behind the ear: a single slim lock
    [[[596,290],[608,360],[606,440],[612,520]], 22, 30, {amp: 8, freq: 1.8, ph: 1.0, fill: 'url(#hA)'}],
  ],
  pony: () => [
    // two soft face-framing wisps
    [[[424,250],[410,300],[406,350],[414,400]], 12, 14, {amp: 6, freq: 1.6, ph: 0.4, fill: 'url(#hAl)'}],
    [[[576,250],[590,300],[594,350],[586,400]], 12, 14, {amp: 6, freq: 1.6, ph: 2.4, fill: 'url(#hAl)'}],
  ],
};

export const hairBackA = (style = HAIR_STYLE) => {
  const sh = `<path d="${DOME}" transform="translate(0,10)" fill="#2e1c12" opacity="0.3" filter="url(#blur8)"/>`;
  const tf = style === 'pony' ? ' transform="translate(500,330) scale(0.9,0.92) translate(-500,-330)"' : '';
  const dome = `<g${tf}><path d="${DOME}" fill="url(#hAd)"/><path d="${DOME_TOP}" fill="none" stroke="${HAIR_A.line}" stroke-width="1.6"/></g>`;
  return sh + BACKS[style]().map(([cl, a, b, o]) => strand(cl, a, b, o)).join('') + dome;
};
export const hairFrontA = (style = HAIR_STYLE) => {
  const cap = style === 'side' ? capSide() : style === 'pony' ? capPony() : capMid();
  const lines = capLines(style).map((cl) => `<path d="${smoothOpen(sample(cl, 8))}" fill="none" stroke="${HAIR_A.dark}" stroke-width="1.8" opacity="0.5" stroke-linecap="round"/>`).join('');
  const bun = style === 'pony' ? `<ellipse cx="438" cy="286" rx="16" ry="12" fill="${HAIR_A.dark}" opacity="0.0"/>` : '';
  return FRONTS[style]().map(([cl, a, b, o]) => strand(cl, a, b, o)).join('') + `<g${style === 'pony' ? ' transform="translate(500,330) scale(0.93,0.95) translate(-500,-330)"' : ''}><path d="${cap}" fill="url(#hA)" stroke="${HAIR_A.line}" stroke-width="1.8"/>
    <path d="${cap}" fill="url(#hAs)"/>${lines}${bun}</g>` + (style === 'side' ? strand([[482,204],[456,222],[432,256],[416,300]], 26, 18, {amp: 3, freq: 1, ph: 0, fill: 'url(#hAl)'}) : '');
};
