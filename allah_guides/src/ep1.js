// EPISODE 01 — السفرة اللي ما مشت مثل ما خططوا  (narration 84.114 s; timings from word-level alignment)
const K = require('./scenes/kit');
const { cam, f, lerp, clamp, kf, ease, easeInOut, easeOut, mkRng, prog, idle, blink, walk, talk, grade, fade, rays, dust, arabic } = K;
const S = require('./scenes/stage');
const N = require('./world/nature');
const V = require('./world/vehicles');
const G = require('./characters/goat');
const { layer } = require('./world/layers');
const { C } = require('./characters/cast');

const DUR = 84.114;
const TL = K.timeline();
const shot = TL.shot;
const D = (who, p, o) => C[who].draw(p, o);
const live = (t, seed, extra = {}) => ({ ...idle(t, seed), ...extra });
const titleCard = (t, a, b) => {
  const k = ease((t - a) / 0.8) * (1 - ease((t - (b - 0.8)) / 0.8));
  if (k <= 0) return '';
  return `<g opacity="${k.toFixed(3)}" filter="url(#textGlow)">${arabic('حين يسوقك الله', 540, 300, 96, { fill: '#fffaf0' })}${arabic('إلى المكان الصحيح', 540, 410, 96, { fill: '#fffaf0' })}
    <path d="M380,455 L700,455" stroke="#f3d9a4" stroke-width="3" opacity="0.8"/>${arabic('الحلقة الأولى · السفرة اللي ما مشت مثل ما خططوا', 540, 515, 44, { fill: '#fdf0d6' })}</g>`;
};

/* ============ 01 HOOK — thick mud, a glimpse of a struggling leg (0 – 2.9) */
shot(0, 2.9, (t) => {
  const z = kf(t, [[0, 1.0], [2.9, 1.12]]);
  // a muddy goat leg pulls up out of thick mud, sinks back; splashes and ripples
  const cyc = (t * 0.95) % 1, lift = Math.sin(Math.min(1, cyc / 0.55) * Math.PI) * (cyc < 0.55 ? 1 : 0);
  const lift2 = Math.max(0, Math.sin(((t * 0.95 + 0.45) % 1) / 0.55 * Math.PI)) * (((t * 0.95 + 0.45) % 1) < 0.55 ? 1 : 0);
  const leg = (x, y, up, ang, col, mud, id) => {
    const L = 330 + up * 190;
    const path = `M-26,0 C-30,-${f(L * 0.4)} -22,-${f(L * 0.75)} -34,-${f(L)} L34,-${f(L)} C24,-${f(L * 0.75)} 26,-${f(L * 0.4)} 22,0 C24,30 14,52 0,56 C-14,52 -26,30 -26,0 Z`;
    return `<g transform="translate(${x},${f(y - up * 150)}) rotate(${f(ang + Math.sin(t * 7) * up * 6)})"><clipPath id="${id}"><path d="${path}"/></clipPath>
      <path d="${path}" fill="${col}"/><g clip-path="url(#${id})"><rect x="-60" y="-${f(L * mud)}" width="120" height="${f(L * mud + 80)}" fill="#5a3d24"/>
      ${Array.from({ length: 4 }, (_, i) => `<path d="M${-18 + i * 12},-${f(L * mud)} q4,${f(30 + i * 9)} 0,${f(60 + i * 14)}" stroke="#5a3d24" stroke-width="10" stroke-linecap="round"/>`).join('')}
      <path d="M-30,30 L30,30 L30,70 L-30,70 Z" fill="#2c1f14"/></g><path d="M0,38 L0,58" stroke="#1b130c" stroke-width="4"/></g>`;
  };
  let w = `<rect x="-400" y="-400" width="1900" height="1300" fill="#1d2613"/>${N.reeds(60, 860, 2.6, t, 2)}${N.reeds(1010, 880, 2.8, t, 7)}${N.reeds(560, 820, 1.6, t, 5)}
    <rect x="-400" y="-400" width="1900" height="1300" fill="#0c1108" opacity="0.25"/>
    <rect x="-400" y="820" width="1900" height="1600" fill="#4a3220"/>${N.mudPatch(540, 1300, 1300, 700, t, { id: 'hk', seed: 3 })}`;
  w += `<g transform="translate(0,${f(-lift * 18)}) rotate(${f(Math.sin(t * 5.5) * 3 * (0.4 + lift))} 540 1180)">${S.stuckGoat('g2', 470, 1200, 1.45, t, { sink: 0.5, struggle: 1.8, head: 26 + lift * 14, mouth: lift * 0.8, tag: 'hkG', look: 0.3, pant: 1, ear: Math.sin(t * 6) })}</g>`;
  w += `<path d="M60,1175 C300,1150 800,1155 1020,1185 L1020,1260 L60,1260 Z" fill="#4e3521"/>`;
  // splashes when the leg comes up
  const sp = Math.max(lift, lift2);
  for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (i - 5.5) * 0.22, r = 40 + sp * 160 + (i % 3) * 20; const x0 = i < 6 ? 380 : 740; w += `<ellipse cx="${f(x0 + Math.cos(a) * r)}" cy="${f(1160 + Math.sin(a) * r * 0.9 + sp * sp * 40)}" rx="${f(5 + (i % 4) * 2)}" ry="${f(7 + (i % 3) * 3)}" fill="#5e4129" opacity="${f(sp * 0.95)}"/>`; }
  for (let i = 0; i < 4; i++) { const ph = (t * 0.8 + i * 0.25) % 1; w += `<ellipse cx="${i % 2 ? 740 : 380}" cy="1190" rx="${f(40 + ph * 260)}" ry="${f(10 + ph * 50)}" fill="none" stroke="#9c7a55" stroke-width="4" opacity="${f((1 - ph) * 0.7)}"/>`; }
  let s = `<rect width="1080" height="1920" fill="#2a1d12"/>` + cam([560, 1050, z], w, 1);
  return s + grade({ warm: 0.08, vig: 0.75 }) + fade(1 - ease(t / 0.5));
});

/* ============ 02 summer morning, tilt down from the rising sun (2.9 – 5.6) */
shot(2.9, 5.6, (t, u) => {
  const py = kf(t, [[2.9, -520], [5.6, -120]]);
  return S.vista(t, { sky: 'sky_morning', py, px: u * 60, z: 1.05 }) + `<circle cx="${f(860 - u * 10)}" cy="${f(560 - py * 0.15)}" r="120" fill="url(#sunGlow)" opacity="0.6"/>` + N.birds(t, 0, 330, 5, 3, 1.2) + rays(t, 900, 300 - py * 0.1, 0.2) + titleCard(t, 3.2, 9.3) + grade({ warm: 0.16, leak: 0.35, vig: 0.4 });
});
/* ============ 03 the village of Pasê at morning (5.6 – 8.9) */
shot(5.6, 8.9, (t, u) => {
  return S.vista(t, { sky: 'sky_morning', px: 60 + u * 260, py: kf(t, [[5.6, -120], [8.9, 80]]), z: kf(t, [[5.6, 1.05], [8.9, 1.18]]), village: true, vx: -760, vy: 860, vk: 0.85 }) + N.birds(t, 0, 420, 4, 9, 1) + dust(t, 14) + titleCard(t, 3.2, 9.3) + grade({ warm: 0.15, leak: 0.3 });
}, { xf: 0.6 });
/* ============ 04 Hind in the courtyard, morning light (8.9 – 11.88) */
shot(8.9, 11.88, (t, u) => {
  const z = kf(t, [[8.9, 1], [11.88, 1.06]]);
  const look = kf(t, [[8.9, [0.3, -0.6]], [10.2, [0.2, -0.7]], [11.2, [-0.1, 0]]]);
  return cam([540, 960, z], layer('yard', -300, -180, 1.2), 0.4).replace('<image', '<image filter="url(#blur8)"') + `<rect width="1080" height="1920" fill="#fff3d6" opacity="0.15"/>`
    + cam([540, 960, z], D('hind', live(t, 1, { x: 540, y: 3260, s: 1.7, look, smile: kf(t, [[8.9, 0.25], [10.6, 0.55]]), tilt: kf(t, [[8.9, -3], [11.8, 1]]), skirtSway: Math.sin(t * 1.3) * 0.6 })), 1)
    + rays(t, 980, -120, 0.22) + dust(t, 18, 6) + grade({ warm: 0.16, leak: 0.4 });
});

/* ============ 05 household gathers in the courtyard (11.88 – 14.3) */
const yardBg = (t, camx = 0, z = 1) => `<rect width="1080" height="1920" fill="#cdbf98"/>` + cam([540 + camx, 960, z], layer('yard', -260, -140, 1.05), 1);
shot(11.88, 14.3, (t, u) => {
  const ph = walk(t);
  const hx = kf(t, [[11.88, 1180], [13.6, 820]], (x) => x);
  const sx = kf(t, [[11.88, -150], [14.3, 420]], (x) => x);
  let s = yardBg(t, -40 + u * 40);
  s += cam([500 + u * 40, 960, 1], V.car('suv', { x: 230, y: 1500, s: 0.55, color: S.CARS[0].color, id: 'ysuv' }) + V.car('pickup', { x: 900, y: 1470, s: 0.5, color: S.CARS[3].color, id: 'ypu' })
    + D('father', live(t, 2, { x: 430, y: 1760, s: 0.42, turn: 0.4, look: [0.6, 0], open: talk(t, 0, 0.4), armR: { a: 22, e: -50, hand: 'open' } }))
    + D('mother', live(t, 4, { x: 600, y: 1770, s: 0.42, turn: -0.4, look: [-0.6, 0], smile: 0.5, open: talk(t, 2, 0.25) }))
    + D('brother', live(t, 5, { x: 900, y: 1700, s: 0.4, turn: -0.2, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } }), { inHandR: '' }) + S.cooler(900, 1560, 0.42)
    + D('sister', live(t, 6, { x: sx, y: 1860, s: 0.42, walk: ph * 1.3, walkAmp: 1, turn: 0.5, smile: 0.7, smileEyes: 0.4 }))
    + D('hind', live(t, 1, { x: hx, y: 1830, s: 0.43, walk: ph, walkAmp: hx > 830 ? 1 : 0, turn: -0.5, look: [-0.5, 0], smile: 0.5 })), 1);
  return s + dust(t, 10) + grade({ warm: 0.13, leak: 0.25 });
});
/* ============ 06 the uncles' families arrive (14.3 – 16.1) */
shot(14.3, 16.1, (t, u) => {
  const ph = walk(t);
  const inX = (x0) => x0 + kf(t, [[14.3, -420], [15.9, 0]], easeOut);
  const w = u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15;
  let s = yardBg(t, -260 + u * 60);
  s += cam([300 + u * 60, 960, 1], D('uncle2', live(t, 7, { x: inX(-60), y: 1700, s: 0.4, walk: ph, walkAmp: w, turn: 0.5, smile: 0.5 })) + D('aunt2', live(t, 8, { x: inX(80), y: 1720, s: 0.39, walk: ph + 1, walkAmp: w, turn: 0.4, smile: 0.5 })) + D('cousinC', live(t, 9, { x: inX(170), y: 1740, s: 0.4, walk: ph * 1.2, walkAmp: w, turn: 0.5, smile: 0.7 }))
    + D('uncle1', live(t, 10, { x: inX(240), y: 1800, s: 0.43, walk: ph + 2, walkAmp: w, turn: 0.4, smile: 0.5, armR: u > 0.6 ? { a: 150, e: 25, hand: 'open' } : undefined }))
    + D('aunt1', live(t, 11, { x: inX(380), y: 1810, s: 0.41, walk: ph + 0.5, walkAmp: w, turn: 0.4, smile: 0.5 })) + D('cousinA', live(t, 12, { x: inX(470), y: 1850, s: 0.42, walk: ph * 1.3, walkAmp: w, turn: 0.5, smile: 0.8 })) + D('cousinB', live(t, 13, { x: inX(540), y: 1860, s: 0.42, walk: ph * 1.3 + 1, walkAmp: w, turn: 0.5, smile: 0.8 }))
    + D('father', live(t, 2, { x: 900, y: 1820, s: 0.44, turn: -0.5, look: [-0.7, 0], smile: 0.65, armR: { a: 20, e: -130, hand: 'open' } })), 1);
  return s + grade({ warm: 0.13, leak: 0.25 });
}, { xf: 0.3 });
/* ============ 07 "let's go to Pasê" — the decision (16.1 – 18.8) */
shot(16.1, 18.8, (t, u) => {
  const point = kf(t, [[16.1, 0], [16.7, 1]]);
  const jump = (seed) => -Math.abs(Math.sin(t * 6 + seed)) * 30 * clamp((t - 17) * 2);
  let s = yardBg(t, 40, 1.15);
  s += cam([560, 1000, 1.1], [
    D('uncle2', live(t, 7, { x: 120, y: 1690, s: 0.4, turn: 0.3, look: [0.6, -0.2], smile: 0.6 })), D('aunt2', live(t, 8, { x: 250, y: 1700, s: 0.38, look: [0.5, -0.2], smile: 0.6 })),
    D('mother', live(t, 4, { x: 820, y: 1700, s: 0.4, turn: -0.2, look: [0.8, -0.3], smile: 0.6 })), D('aunt1', live(t, 11, { x: 950, y: 1710, s: 0.39, look: [0.8, -0.3], smile: 0.55 })),
    D('uncle1', live(t, 10, { x: 380, y: 1760, s: 0.43, turn: 0.3, look: [0.7, -0.3], smile: 0.6 })),
    D('father', live(t, 2, { x: 640, y: 1790, s: 0.45, turn: -0.3, look: [-0.9, -0.4], smile: 0.7, open: talk(t, 1, 0.35), armL: { a: lerp(6, 138, point), e: lerp(-4, -8, point), hand: point > 0.5 ? 'point' : 'relaxed' }, armR: { a: 6, e: -4 } })),
    D('hind', live(t, 1, { x: 880, y: 1830, s: 0.43, turn: -0.2, look: [-0.6, -0.2], smile: 0.75, smileEyes: 0.3 })),
    D('cousinA', live(t, 12, { x: 300, y: 1880, s: 0.42, smile: 0.9, smileEyes: 0.5, bob: jump(0), armR: { a: 150, e: 20, hand: 'open' } })), D('cousinB', live(t, 13, { x: 440, y: 1900, s: 0.42, smile: 0.9, smileEyes: 0.6, bob: jump(1.3) })),
    D('sister', live(t, 6, { x: 1000, y: 1900, s: 0.42, smile: 0.9, smileEyes: 0.5, bob: jump(2.1), armL: { a: 150, e: 20, hand: 'open' } })), D('cousinC', live(t, 9, { x: 150, y: 1900, s: 0.42, smile: 0.9, bob: jump(0.7) })),
  ].join(''), 1);
  return s + grade({ warm: 0.14, leak: 0.3 });
});

/* ============ 08 preparing food (18.8 – 20.2) */
function table(x, y, k, t) {
  return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-420" y="0" width="840" height="34" rx="6" fill="#a8774a" stroke="#5e3f24" stroke-width="4"/><rect x="-400" y="34" width="20" height="300" fill="#7a5434"/><rect x="380" y="34" width="20" height="300" fill="#7a5434"/>
    <ellipse cx="-230" cy="-10" rx="110" ry="26" fill="#c9ccd3" stroke="#8d929c" stroke-width="3"/><path d="M-330,-10 C-330,-90 -130,-90 -130,-10" fill="#b9bcc4" stroke="#8d929c" stroke-width="3"/>
    <g fill="#5c7f3a">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${-60 + (i % 6) * 22}" cy="${-14 - Math.floor(i / 6) * 12}" rx="12" ry="6"/>`).join('')}</g><ellipse cx="-10" cy="-4" rx="90" ry="14" fill="#e8e4d8" opacity="0.8"/>
    <path d="M140,-6 A80,80 0 0 1 300,-6 Z" fill="#3f8a3a"/><path d="M150,-6 A70,70 0 0 1 290,-6 Z" fill="#e8495e"/>
    <g>${Array.from({ length: 5 }, (_, i) => `<ellipse cx="${-300 + i * 10}" cy="${-36 - i * 9}" rx="70" ry="10" fill="#e2c48a" stroke="#b8945a" stroke-width="2"/>`).join('')}</g>
    <circle cx="330" cy="-14" r="16" fill="#d83a2a"/><circle cx="360" cy="-12" r="14" fill="#e04a32"/><circle cx="345" cy="-30" r="14" fill="#c83222"/></g>`;
}
shot(18.8, 20.2, (t, u) => {
  const slice = Math.sin(t * 9) * 10;
  let s = `<rect width="1080" height="1920" fill="#cdbf98"/>` + cam([540, 960, 1.35], layer('yard', -260, -140, 1.05), 0.6);
  s += cam([540, 1000, 1.25], D('mother', live(t, 4, { x: 360, y: 1940, s: 0.62, turn: 0.2, look: [0.1, 0.6], smile: 0.55, armR: { a: 18, e: -62 + Math.sin(t * 3) * 8, hand: 'grip' }, armL: { a: 14, e: -50, hand: 'open' } }))
    + D('aunt1', live(t, 11, { x: 760, y: 1950, s: 0.6, turn: -0.2, look: [0, 0.7], smile: 0.5, armR: { a: 12, e: -58 + slice, hand: 'grip' }, armL: { a: 16, e: -66, hand: 'grip' } })) + table(540, 1390, 1.05, t), 1);
  return s + dust(t, 12) + grade({ warm: 0.14, leak: 0.3 });
});
/* ============ 09 Hind packs clothes & towels (20.2 – 21.6) */
const towel = (col) => `<g transform="translate(-10,60)"><rect x="-40" y="0" width="80" height="60" rx="8" fill="${col}"/><path d="M-40,20 L40,20 M-40,40 L40,40" stroke="#fff" stroke-width="4" opacity="0.6"/></g>`;
function duffel(x, y, k) { return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-220,-160 C-220,-220 220,-220 220,-160 L230,0 L-230,0 Z" fill="#2f6a8a" stroke="#1d4258" stroke-width="5"/><path d="M-200,-150 L200,-150" stroke="#e8c770" stroke-width="10"/><path d="M-120,-200 C-120,-280 120,-280 120,-200" stroke="#1d4258" stroke-width="16" fill="none"/><rect x="-180" y="-150" width="360" height="40" fill="#f1e6cf"/><rect x="-160" y="-176" width="120" height="40" rx="8" fill="#e8495e"/><rect x="0" y="-180" width="140" height="44" rx="8" fill="#f4d35e"/></g>`; }
shot(20.2, 21.6, (t, u) => {
  const put = kf(t, [[20.2, 0], [20.9, 1], [21.6, 0.3]]);
  let s = `<rect width="1080" height="1920" fill="#cdbf98"/>` + cam([540, 960, 1.4], layer('yard', -400, -300, 1.1), 0.5).replace('<image', '<image filter="url(#blur6)"');
  s += D('hind', live(t, 1, { x: 470, y: 3000, s: 1.15, turn: 0.25, look: [0.4, 0.8], smile: 0.55, armR: { a: lerp(24, 36, put), e: lerp(-90, -50, put), hand: 'grip' }, armL: { a: 20, e: -70, hand: 'grip' } }), { inHandR: towel('#e8495e') })
    + duffel(800, 1920, 1.3);
  return s + grade({ warm: 0.14, leak: 0.3 });
});
/* ============ 10 loading the cars (21.6 – 23.0) */
shot(21.6, 23.0, (t, u) => {
  const lift = kf(t, [[21.6, 0], [22.3, 1], [23, 1]]);
  const ph = walk(t, 1.2);
  let s = yardBg(t, 120, 1.05);
  const basketCargo = `${S.basket(-360, -210 - lift * 20, 0.9)}${S.cooler(-200, -210, 1)}${lift > 0.8 ? S.basket(-120, -210, 0.8) : ''}`;
  s += cam([640, 960, 1.05], V.car('pickup', { x: 420, y: 1560, s: 0.62, color: S.CARS[3].color, id: 'ldpu', cargo: basketCargo })
    + D('father', live(t, 2, { x: 700, y: 1740, s: 0.45, turn: -0.4, look: [-0.6, 0.2], armR: { a: lerp(30, 52, lift), e: lerp(-70, -66, lift), hand: 'grip' }, armL: { a: lerp(30, 52, lift), e: lerp(-70, -66, lift), hand: 'grip' } }))
    + (lift < 0.8 ? S.basket(lerp(560, 480, lift), lerp(1500, 1300, lift), 0.4) : '')
    + D('brother', live(t, 5, { x: 940, y: 1780, s: 0.43, turn: -0.3, smile: 0.5, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } })) + S.cooler(940, 1640, 0.4)
    + D('cousinA', live(t, 12, { x: kf(t, [[21.6, 1200], [23, 860]], (x) => x), y: 1880, s: 0.42, walk: ph, walkAmp: 1, turn: -0.5, smile: 0.9, armR: { a: 20, e: -60, hand: 'grip' } }), { inHandR: `<rect x="-30" y="30" width="60" height="70" rx="10" fill="#f4d35e" stroke="#b8943a" stroke-width="3"/>` })
    + D('cousinB', live(t, 13, { x: kf(t, [[21.6, 1320], [23, 1000]], (x) => x), y: 1900, s: 0.42, walk: ph + 1, walkAmp: 1, turn: -0.5, smile: 0.9 })), 1);
  return s + grade({ warm: 0.14, leak: 0.25 });
});
/* ============ 11 the convoy leaves, everyone excited (23.0 – 24.98) */
shot(23.0, 24.98, (t, u) => {
  const d = (t - 23) * 520;
  let s = cam([540, 960, 1], layer('lane', -800, -60), 1);
  const xs = [1300 - d + 0, 1300 - d + 560, 1300 - d + 1100, 1300 - d + 1640].map((x) => x - 700);
  s += S.convoySide(t, d, xs, 1300, 0.5, { dir: -1 });
  // children's waving hands from the windows
  [1, 2].forEach((i) => { const x = xs[i] - 10; s += `<g transform="translate(${f(x)},${f(1300 - 120)}) rotate(${f(Math.sin(t * 9 + i) * 25)})"><rect x="-8" y="-60" width="16" height="50" rx="8" fill="#eec3a4"/><circle cx="0" cy="-64" r="12" fill="#eec3a4"/></g>`; });
  s += N.grass(-100, 1180, 1900, 80, t, 3, { h: 120, flowers: 0.15 });
  return s + dust(t, 10) + grade({ warm: 0.13, leak: 0.25 });
});

/* ============ 12 aerial: the convoy on the mountain road (24.98 – 27.4) */
shot(24.98, 27.4, (t, u) => cam([540, 960, kf(t, [[24.98, 1.12], [27.4, 1.0]])], S.aerial(t, lerp(0.2, 0.52, u)), 1) + grade({ warm: 0.12, leak: 0.2 }), { xf: 0.4 });
/* ============ 13 Hind at the window, dreaming of clean water (27.4 – 30.44) */
shot(27.4, 30.44, (t, u) => {
  const cleanStream = (d) => N.stream([[-200, 900, 120], [300, 930, 110], [800, 900, 120], [1300, 940, 110], [1800, 900, 120]].map((p) => [p[0] - (d * 0.35) % 600, p[1], p[2]]), t, { id: 'wst', lines: 5, speed: 90 });
  return S.interior(t, { extra: cleanStream, smile: kf(t, [[27.4, 0.35], [29, 0.7]]), smileEyes: 0.2, look: [0.9, -0.1] }) + `<g opacity="0.25">${dust(t, 10)}</g>` + grade({ warm: 0.12, leak: 0.35 });
});

/* ============ 14 Friday: every place is crowded (30.44 – 32.9) */
function crowd(t, seed, n, y0, y1, x0 = -200, x1 = 2200) {
  const r = mkRng(seed); let s = '';
  const people = [];
  for (let i = 0; i < n; i++) people.push({ x: lerp(x0, x1, r()), y: lerp(y0, y1, r()), sit: r() < 0.6, hij: r() < 0.5, kid: r() < 0.3, top: ['#d9774e', '#3d7fc4', '#7a4b8c', '#5c9a5a', '#f2c14e', '#e8e6e1', '#b8434a'][Math.floor(r() * 7)], ph: r() * 6 });
  people.sort((a, b) => a.y - b.y);
  for (const p of people) {
    const k = lerp(0.35, 0.8, (p.y - y0) / (y1 - y0 || 1)) * (p.kid ? 0.7 : 1);
    if (p.sit && r() < 0.5) s += `<path d="M${f(p.x - 90 * k)},${f(p.y)} l${f(180 * k)},0 l${f(20 * k)},${f(50 * k)} l${f(-220 * k)},0 Z" fill="${['#c94f3a', '#2f6a8a', '#e8c770', '#6a8a3a'][Math.floor(r() * 4)]}"/>`;
    s += C.father ? require('./characters/people').tiny(p.x, p.y + (p.sit ? 30 * k : 0), k, { t, ph: p.ph, sit: p.sit, hijab: p.hij ? ['#6b3d5c', '#2d6a6a', '#2c2a30', '#e8e4d8'][Math.floor(r() * 4)] : null, top: p.top, bot: p.hij ? p.top : '#3b3f4a', dress: p.hij, kid: p.kid, wave: p.kid && Math.sin(t + p.ph) > 0.6 }) : '';
  }
  return s;
}
shot(30.44, 32.9, (t, u) => {
  const pan = u * 340;
  let s = cam([540 + pan * 0.4, 960, 1], layer('picnic_valley', -600, 300, 1), 1);
  s += layer('sky_day', -500, -900);
  s = layer('sky_day', -500, -800) + s;
  s += cam([540 + pan * 0.4, 960, 1], `${N.stream([[-700, 1260, 200], [0, 1220, 220], [700, 1270, 210], [1400, 1220, 220], [2100, 1250, 200]], t, { id: 'crw', lines: 6, speed: 70 })}
    ${crowd(t, 3, 34, 1000, 1180)}${crowd(t, 8, 20, 1300, 1500)}
    ${[[-300, 980, '#e8e6e1', 'sedan'], [200, 960, '#3d5a80', 'suv'], [1300, 970, '#c9a55a', 'hatch'], [1700, 960, '#e8e6e1', 'sedan']].map(([x, y, c, k], i) => V.car(k, { x, y, s: 0.28, color: c, id: 'pk' + i })).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<circle cx="${f(200 + i * 260 + Math.sin(t * 3 + i) * 20)}" cy="${f(1240 + Math.sin(t * 5 + i * 2) * 8)}" r="${f(8 + Math.abs(Math.sin(t * 6 + i)) * 10)}" fill="#fff" opacity="0.5"/>`).join('')}`, 1);
  // our SUV passing in the foreground, slowly
  s += `<g filter="url(#blur2)">${V.car('suv', { x: kf(t, [[30.44, -500], [32.9, 1500]], (x) => x), y: 1880, s: 1.2, color: S.CARS[0].color, dist: t * 400, t, moving: true, heads: S.CARS[0].heads, id: 'fgsuv' })}</g>`;
  return s + grade({ warm: 0.1, leak: 0.2 });
});
/* ============ 15 another spot, also full — the convoy keeps searching (32.9 – 34.86) */
shot(32.9, 34.86, (t, u) => {
  let s = S.vista(t, { px: 200, py: 160, mtnY: 120 });
  s += `<rect x="0" y="1100" width="1080" height="820" fill="#a9a964"/>`;
  s += N.roadPersp(540, 1100, 1300, 1920, t, 0.4);
  s += crowd(t, 21, 16, 1130, 1350, -100, 380) + crowd(t, 22, 16, 1130, 1350, 700, 1180);
  const k = (i) => lerp(0.62, 0.25, clamp(u * 0.9 + i * 0.2));
  [3, 2, 1, 0].forEach((i) => { const y = lerp(1820, 1180, clamp(u * 0.7 + i * 0.15)); s += V.carRear(S.CARS[i].kind, { x: 540 + (i % 2 ? -40 : 40) * k(i), y, s: k(i), color: S.CARS[i].color, t, moving: true, seed: i }); });
  return s + grade({ warm: 0.1 });
});

/* ============ 16 they find a place and stop (34.86 – 36.6) */
shot(34.86, 36.6, (t, u) => {
  const arrive = (i) => clamp((t - 34.86 - i * 0.25) / 1.1);
  let s = layer('sky_day', -400, -900) + S.picnicBase(t, { camX: 80 });
  const cars = S.CARS.map((c, i) => { const p = easeOut(arrive(i)); const x = lerp(-700, 160 + i * 260, p); return V.car(c.kind, { x, y: 960 + i * 18, s: 0.34, color: c.color, dist: x * 2, t, moving: p < 0.99, heads: c.heads, id: 'ar' + i, door: t > 36 && i < 2 ? ease((t - 36) / 0.4) : 0 }); }).reverse().join('');
  s += cam([620, 960, 1], cars, 1);
  return s + grade({ warm: 0.12, leak: 0.2 });
});
/* ============ 17 unloading & spreading the blanket (36.6 – 38.44) */
shot(36.6, 38.44, (t, u) => {
  const ph = walk(t);
  const unfold = 1 - ease(u * 1.4);
  let s = layer('sky_day', -400, -900) + S.picnicBase(t, { camX: 0 });
  s += cam([540, 960, 1], S.CARS.map((c, i) => V.car(c.kind, { x: 160 + i * 260, y: 960 + i * 18, s: 0.34, color: c.color, id: 'pc' + i })).reverse().join(''), 1);
  s += S.blanket(520, 1500, 1, unfold, unfold < 0.2);
  s += D('mother', live(t, 4, { x: 260, y: 1600, s: 0.4, turn: 0.4, look: [0.5, 0.6], smile: 0.6, armR: { a: 40, e: -40, hand: 'grip' }, armL: { a: 40, e: -40, hand: 'grip' } }));
  s += D('aunt2', live(t, 8, { x: 800, y: 1600, s: 0.39, turn: -0.4, look: [-0.5, 0.6], smile: 0.6, armR: { a: 40, e: -40, hand: 'grip' }, armL: { a: 40, e: -40, hand: 'grip' } }));
  s += D('father', live(t, 2, { x: kf(t, [[36.6, 1180], [38.44, 980]], (x) => x), y: 1330, s: 0.33, walk: ph, walkAmp: 1, turn: -0.4, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } })) + S.basket(kf(t, [[36.6, 1180], [38.44, 980]], (x) => x), 1220, 0.32);
  s += D('cousinA', live(t, 12, { x: kf(t, [[36.6, 60], [38.44, 330]], (x) => x), y: 1290, s: 0.3, walk: ph * 1.3, walkAmp: 1, turn: 0.5, smile: 0.9 })) + D('cousinB', live(t, 13, { x: kf(t, [[36.6, -40], [38.44, 230]], (x) => x), y: 1300, s: 0.3, walk: ph * 1.3 + 1, walkAmp: 1, turn: 0.5, smile: 0.9 }));
  s += D('hind', live(t, 1, { x: 640, y: 1880, s: 0.46, turn: -0.2, smile: 0.6, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } })) + S.cooler(640, 1720, 0.44);
  s += N.grass(-100, 1180, 1910, 70, t, 13, { h: 120, flowers: 0.15 });
  return s + grade({ warm: 0.12, leak: 0.2 });
});

/* ============ 18 an hour passes (38.44 – 41.0) — time-lapse of light & shadow */
function picnicSeated(t, mood, o = {}) {
  const sm = lerp(0.65, -0.05, mood), wr = lerp(0, 0.6, mood);
  const swat = (seed) => mood > 0.5 ? { a: 50 + Math.sin(t * 7 + seed) * 18, e: -150, hand: 'open' } : undefined;
  return [
    D('uncle2', live(t, 7, { x: 180, y: 1430, s: 0.34, sit: 'ground', turn: 0.3, smile: sm, worry: wr, armR: swat(1) })),
    D('aunt2', live(t, 8, { x: 330, y: 1440, s: 0.33, sit: 'ground', turn: 0.2, smile: sm, worry: wr })),
    D('uncle1', live(t, 10, { x: 860, y: 1430, s: 0.34, sit: 'ground', turn: -0.3, smile: sm, worry: wr })),
    D('aunt1', live(t, 11, { x: 720, y: 1440, s: 0.33, sit: 'ground', turn: -0.2, smile: sm, worry: wr, armL: swat(2) })),
    D('father', live(t, 2, { x: 300, y: 1640, s: 0.38, sit: 'ground', turn: 0.4, smile: sm, worry: wr, armR: swat(3) })),
    D('mother', live(t, 4, { x: 470, y: 1660, s: 0.37, sit: 'ground', turn: 0.1, smile: sm, worry: wr })),
    D('hind', live(t, 1, { x: 660, y: 1670, s: 0.38, sit: 'ground', turn: -0.2, smile: sm, worry: wr, armR: mood > 0.6 ? { a: 44, e: -156 + Math.sin(t * 6) * 10, hand: 'open' } : undefined })),
    D('brother', live(t, 5, { x: 840, y: 1650, s: 0.38, sit: 'ground', turn: -0.4, smile: sm, worry: wr })),
    D('sister', live(t, 6, { x: 980, y: 1700, s: 0.38, sit: 'ground', turn: -0.4, smile: sm, worry: wr })),
    D('cousinC', live(t, 9, { x: 80, y: 1700, s: 0.38, sit: 'ground', turn: 0.4, smile: sm, worry: wr })),
  ].join('');
}
shot(38.44, 41.0, (t, u) => {
  const sunA = lerp(-0.6, 0.7, u);
  let s = layer('sky_day', -400 - u * 200, -900) + S.picnicBase(t, { camX: 0 });
  s += cam([540, 960, 1], S.CARS.map((c, i) => V.car(c.kind, { x: 160 + i * 260, y: 960 + i * 18, s: 0.34, color: c.color, id: 'pt' + i })).reverse().join(''), 1);
  s += S.blanket(540, 1380, 1.05, 0) + S.blanket(520, 1560, 1.15, 0);
  // moving shadows of the trees across the ground (the hour passing)
  s += `<g opacity="0.25">${Array.from({ length: 5 }, (_, i) => `<ellipse cx="${f(i * 260 + sunA * 300)}" cy="${1250 + (i % 2) * 120}" rx="200" ry="40" fill="#2a2014" filter="url(#blur14)"/>`).join('')}</g>`;
  s += picnicSeated(t, clamp((u - 0.55) * 1.2));
  s += N.insects(t, 540, 1350, Math.floor(u * 10), 300, 4, 1.2);
  // cloud shadows racing (time-lapse)
  s += `<g opacity="0.18">${Array.from({ length: 3 }, (_, i) => `<ellipse cx="${f(((i * 700 + u * 2400) % 2400) - 600)}" cy="${1300 + i * 140}" rx="420" ry="120" fill="#1a1410" filter="url(#blur30)"/>`).join('')}</g>`;
  return s + `<rect width="1080" height="1920" fill="#fff2c8" opacity="${f(0.15 * Math.sin(u * Math.PI))}"/>` + grade({ warm: lerp(0.12, 0.2, u), leak: 0.15 });
});
/* ============ 19 smiles fade: the place is not right (41.0 – 43.22) */
shot(41.0, 43.22, (t, u) => {
  const m = ease(u * 1.3);
  let s = cam([540, 960, 1.9], layer('badspot', -360, -40), 0.7).replace('<image', '<image filter="url(#blur6)"');
  s += D('mother', live(t, 4, { x: 300, y: 2600, s: 0.95, turn: 0.3, look: [0.7, -0.1], smile: lerp(0.5, -0.1, m), worry: lerp(0, 0.6, m), armR: m > 0.6 ? { a: 50 + Math.sin(t * 7) * 15, e: -150, hand: 'open' } : undefined }));
  s += D('hind', live(t, 1, { x: 760, y: 2700, s: 1.05, turn: -0.3, look: kf(t, [[41, [-0.3, 0]], [42, [0.4, -0.4]], [43, [-0.5, 0.1]]]), smile: lerp(0.45, -0.15, m), worry: lerp(0, 0.75, m), brow: m * 0.3 }));
  s += N.insects(t, 540, 900, 10, 380, 9, 1.8);
  return s + grade({ warm: 0.16 });
});
/* ============ 20 insects everywhere (43.22 – 45.0) */
shot(43.22, 45.0, (t, u) => {
  let s = cam([540, 960, 1.5], layer('badspot', -360, -40), 0.7).replace('<image', '<image filter="url(#blur6)"');
  s += D('father', live(t, 2, { x: 270, y: 2500, s: 0.85, turn: 0.3, look: [0.5, -0.5], smile: -0.15, worry: 0.6, armR: { a: 48 + Math.sin(t * 8) * 14, e: -150 + Math.sin(t * 8) * 10, hand: 'open' } }));
  s += D('hind', live(t, 1, { x: 760, y: 2460, s: 0.9, turn: -0.3, look: [-0.2, -0.3], smile: -0.25, worry: 0.8, blink: Math.max(blink(t, 1), Math.sin(t * 6) > 0.85 ? 1 : 0), armL: { a: 52 + Math.sin(t * 9) * 12, e: -158, hand: 'open' } }));
  s += N.insects(t, 540, 900, 26, 420, 3, 2.2) + `<g filter="url(#blur4)">${N.insects(t * 0.8, 540, 1100, 6, 500, 11, 6)}</g>`;
  return s + grade({ warm: 0.16 });
});
/* ============ 21 the water is not clean (45.0 – 46.96) */
shot(45.0, 46.96, (t, u) => {
  const z = kf(t, [[45, 1.08], [46.96, 1.0]]);
  let s = `<rect width="1080" height="1920" fill="#a3a462"/>` + cam([540, 960, z], layer('badspot', -560, -420, 1.15), 0.6);
  let w = `<defs><linearGradient id="pondG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b9468"/><stop offset="0.35" stop-color="#6b7146"/><stop offset="1" stop-color="#4a4f2e"/></linearGradient></defs>
    <rect x="-200" y="1180" width="1480" height="120" fill="#7d6a44"/>
    <path d="M-200,1270 C200,1240 700,1290 1300,1250 L1300,2200 L-200,2200 Z" fill="url(#pondG)"/>`;
  // dull sky reflection + slow ripples
  for (let i = 0; i < 9; i++) { const y = 1330 + i * 62, ph = (t * 0.35 + i * 0.13) % 1; w += `<path d="M${f(-100 + ((i * 230 + t * 18) % 1400))},${y} q60,-6 120,0 t120,0" stroke="#b9c09a" stroke-width="${f(3 + i * 0.4)}" fill="none" opacity="${f(0.28 + 0.2 * Math.sin(t * 2 + i))}"/>`; w += `<ellipse cx="${f(150 + i * 110)}" cy="${f(y + 20)}" rx="${f(20 + ph * 80)}" ry="${f(4 + ph * 14)}" fill="none" stroke="#a4aa80" stroke-width="2" opacity="${f((1 - ph) * 0.45)}"/>`; }
  const r = mkRng(4);
  // floating scum, algae and debris drifting
  for (let i = 0; i < 22; i++) { const x = ((r() * 1300 + t * (6 + i % 4)) % 1300) - 110, y = 1300 + r() * 600; w += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(22 + r() * 60)}" ry="${f(6 + r() * 12)}" fill="${['#6f7a34', '#9a9450', '#5e5628', '#b3ab6a'][i % 4]}" opacity="0.75"/>`; }
  for (let i = 0; i < 7; i++) { const x = 100 + i * 150, y = 1420 + (i % 3) * 150; w += `<path d="M${x},${y} q16,-12 32,0 q-16,12 -32,0" fill="#8a6a2a" opacity="0.85" transform="rotate(${f(Math.sin(t + i) * 20)} ${x + 16} ${y})"/>`; }
  for (let i = 0; i < 5; i++) { const x = 160 + i * 200; w += `<g opacity="0.8"><circle cx="${x}" cy="${1600 + (i % 2) * 120}" r="9" fill="#e8e2c8"/><circle cx="${x + 14}" cy="${1606 + (i % 2) * 120}" r="6" fill="#e8e2c8"/><circle cx="${x - 10}" cy="${1610 + (i % 2) * 120}" r="5" fill="#d8d2b0"/></g>`; }
  w += `<path d="M-200,1250 C200,1225 700,1275 1300,1240 L1300,1290 C800,1310 300,1270 -200,1300 Z" fill="#5e4a2c" opacity="0.85"/>`;
  s += cam([540, 960, z], w, 1);
  s += cam([540, 960, z], D('cousinA', live(t, 12, { x: 300, y: 1210, s: 0.42, turn: 0.1, look: [0.1, 0.9], smile: -0.3, worry: 0.6 })) + D('sister', live(t, 6, { x: 560, y: 1200, s: 0.42, look: [0, 0.9], smile: -0.35, worry: 0.7, armR: { a: 20, e: -130, hand: 'open' } })) + D('cousinB', live(t, 13, { x: 800, y: 1215, s: 0.42, turn: -0.2, look: [-0.2, 0.9], smile: -0.4, worry: 0.7 })), 1);
  s += N.insects(t, 540, 1350, 14, 380, 6, 1.6) + `<g filter="url(#blur6)">${N.reeds(40, 1960, 2.2, t, 3)}${N.reeds(1050, 1980, 2.4, t, 9)}</g>`;
  return s + grade({ warm: 0.08, tint: '#a09060' });
});
/* ============ 22 packing everything up again (46.96 – 50.6) */
shot(46.96, 50.6, (t, u) => {
  const fold = ease(u * 1.6);
  const ph = walk(t);
  let s = layer('sky_day', -400, -900) + S.picnicBase(t, { camX: 0 });
  s += cam([540, 960, 1], S.CARS.map((c, i) => V.car(c.kind, { x: 160 + i * 260, y: 960 + i * 18, s: 0.34, color: c.color, id: 'pk' + i, door: i < 2 ? 1 : 0 })).reverse().join(''), 1);
  const bx = 540;
  s += S.blanket(bx, 1520, 1.1, fold, false);
  s += D('aunt1', live(t, 11, { x: lerp(250, 400, fold), y: 1640, s: 0.42, turn: 0.4, look: [0.6, 0.4], smile: 0.05, worry: 0.35, armR: { a: lerp(60, 25, fold), e: lerp(-20, -80, fold), hand: 'grip' }, armL: { a: 30, e: -50, hand: 'grip' } }));
  s += D('mother', live(t, 4, { x: lerp(830, 680, fold), y: 1640, s: 0.41, turn: -0.4, look: [-0.6, 0.4], smile: 0.05, worry: 0.35, armR: { a: 30, e: -50, hand: 'grip' }, armL: { a: lerp(60, 25, fold), e: lerp(-20, -80, fold), hand: 'grip' } }));
  const fx = kf(t, [[46.96, 1140], [50.6, 900]], (x) => x);
  s += D('father', live(t, 2, { x: fx, y: 1310, s: 0.32, walk: ph, walkAmp: 1, turn: -0.4, smile: 0, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } })) + S.basket(fx, 1202, 0.3);
  s += D('uncle2', live(t, 7, { x: kf(t, [[46.96, 60], [50.6, 140]], (x) => x), y: 1290, s: 0.31, walk: ph + 1, walkAmp: 1, turn: -0.4, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } })) + S.cooler(kf(t, [[46.96, 60], [50.6, 140]], (x) => x), 1180, 0.28);
  s += D('cousinC', live(t, 9, { x: 1000, y: 1880, s: 0.4, turn: -0.3, look: [-0.4, 0.3], smile: -0.3, worry: 0.5 }));
  s += N.insects(t, 540, 1380, 10, 320, 5, 1.2) + N.grass(-100, 1180, 1910, 70, t, 13, { h: 120 });
  return s + grade({ warm: 0.12 });
});
/* ============ 23 Hind carries the basket back, a quiet sigh (50.6 – 52.78) */
shot(50.6, 52.78, (t, u) => {
  const sigh = kf(t, [[50.6, 0], [51.4, 1], [52.2, 0.2]]);
  let s = cam([540 - u * 60, 960, 1.6], layer('badspot', -360, -40), 0.6).replace('<image', '<image filter="url(#blur6)"');
  s += cam([540, 960, 1.6], S.CARS.map((c, i) => V.car(c.kind, { x: 160 + i * 260, y: 960 + i * 18, s: 0.34, color: c.color, id: 'ps' + i })).reverse().join(''), 0.6).replace('<g transform', '<g filter="url(#blur6)" transform');
  s += D('hind', live(t, 1, { x: 540 + u * 40, y: 2900, s: 1.1, walk: walk(t, 0.7), walkAmp: 0.6, turn: 0.15, look: [0.1, 0.2 + sigh * 0.3], blink: Math.max(blink(t, 1), sigh > 0.85 ? (sigh - 0.85) / 0.15 : 0), smile: -0.05, worry: 0.3 + sigh * 0.2, tilt: -sigh * 3, armR: { a: 25, e: -80, hand: 'grip' }, armL: { a: 25, e: -80, hand: 'grip' } }));
  s += S.basket(560 + u * 40, 2050, 1.0);
  return s + grade({ warm: 0.12 });
});
/* ============ 24 the men decide: let's find a better place (52.78 – 54.96) */
shot(52.78, 54.96, (t, u) => {
  const g = kf(t, [[52.78, 0], [53.4, 1], [54.4, 1], [54.9, 0.3]]);
  const nod = Math.sin(clamp((t - 53.8) * 3) * Math.PI * 2) * 4;
  let s = layer('sky_day', -400, -700) + cam([540, 960, 1.35], layer('badspot', -360, -40), 0.8);
  s += cam([540, 1050, 1.35], S.CARS.map((c, i) => V.car(c.kind, { x: 160 + i * 260, y: 960 + i * 18, s: 0.34, color: c.color, id: 'dc' + i })).reverse().join(''), 0.8);
  s += D('uncle1', live(t, 10, { x: 210, y: 2150, s: 0.66, turn: 0.4, look: [0.7, -0.1], smile: 0.1, tilt: nod }));
  s += D('uncle2', live(t, 7, { x: 900, y: 2140, s: 0.62, turn: -0.4, look: [-0.7, -0.1], smile: 0.2, tilt: -nod, armR: { a: 18, e: -40 } }));
  s += D('father', live(t, 2, { x: 530, y: 2250, s: 0.7, turn: 0.3, look: [0.4, 0], smile: lerp(0, 0.35, u), open: talk(t, 0, 0.35) * (t < 54.3 ? 1 : 0), armL: { a: lerp(6, 80, g), e: lerp(-4, -20, g), hand: g > 0.5 ? 'open' : 'relaxed' } }));
  return s + grade({ warm: 0.13 });
});

/* ============ 25 the cars move off, one behind the other (54.96 – 58.02) */
shot(54.96, 58.02, (t, u) => {
  const d = (t - 54.96) * 420 + 300;
  const cars = S.convoySide(t, d, [880, 330, -220, -770].map((x) => x + u * 120), 1500, 0.52);
  return roadTrackSafe(t, d, cars) + grade({ warm: 0.12, leak: 0.2 });
});
function roadTrackSafe(t, d, cars) { return S.roadTrack(t, d, { cars }); }
/* ============ 26 Hind at the window — then something catches her eye (58.02 – 59.9) */
shot(58.02, 59.9, (t, u) => {
  const n = clamp((t - 59.0) / 0.5);
  return S.interior(t, { smile: lerp(0.3, 0.05, n), look: [lerp(0.6, 1, n), lerp(0, 0.2, n)], brow: n * 0.6, lean: n * 30, turn: lerp(0.35, 0.6, n) }) + grade({ warm: 0.1, leak: 0.2 });
});
/* ============ 27 POV: far away, in the field, something … (59.9 – 61.86) */
function mudFar(d, t, k = 1) {
  const x = 1180 - (d + 1200) * 0.9;
  return `<g transform="translate(${f(x)},985) scale(${k})">${N.mudPatch(0, 0, 170, 40, t, { id: 'mfar' })}<g transform="translate(-50,-4)">${G.draw('g1', { s: 0.12, dirt: 1, struggle: 1, breathe: t, head: 10, noShadow: true, tag: 'fg1' })}</g><g transform="translate(60,-6)">${G.draw('g2', { s: 0.11, dirt: 1, struggle: 1, breathe: t + 1, dir: -1, head: 14, noShadow: true, tag: 'fg2' })}</g><ellipse cx="0" cy="-2" rx="150" ry="12" fill="#5e4029"/></g>`;
}
shot(59.9, 61.86, (t, u) => S.interior(t, { speed: lerp(240, 150, u), extra: (d) => mudFar((t - 59.9) * 200 - 1200, t, 1.35), look: [1, 0.25], brow: 0.7, lean: 34, turn: 0.62, smile: 0 }) + grade({ warm: 0.1 }));
/* ============ 28 Hind's curious close-up, then the camera approaches (61.86 – 64.40) */
shot(61.86, 64.4, (t, u) => {
  if (t < 62.9) {
    const z = kf(t, [[61.86, 1], [62.9, 1.05]]);
    return cam([540, 960, z], `<rect width="1080" height="1920" fill="#6b6560"/>` + layer('mudfield', -900, -300, 1.2).replace('<image', '<image filter="url(#blur8)"') + D('hind', live(t, 1, { x: 520, y: 3200, s: 1.65, turn: 0.55, look: [1, 0.25], brow: 0.85, smile: -0.05, open: 0.15, tilt: 2 })), 1) + grade({ warm: 0.1 });
  }
  const z = kf(t, [[62.9, 1.0], [64.4, 1.9]], easeInOut);
  return S.mudSite(t, { z, cx: 560, cy: 1420, goats: S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'pg1' }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'pg2' }) }) + grade({ warm: 0.1 });
});
/* ============ 29 muddy legs, close and low (64.4 – 66.0) */
shot(64.4, 66.0, (t, u) => {
  let s = `<rect width="1080" height="1920" fill="#7a8a4a"/>` + cam([540, 960, 1], layer('mudfield', -900, -700, 1.4), 1).replace('<image', '<image filter="url(#blur8)"');
  s += cam([540, 960, kf(t, [[64.4, 1], [66, 1.08]])], `${N.mudPatch(540, 1500, 1200, 600, t, { id: 'cl', seed: 8 })}${S.stuckGoat('g1', 460, 1380, 1.9, t, { sink: 0.5, struggle: 1.5, tag: 'clg', head: 20 })}
    ${Array.from({ length: 5 }, (_, i) => { const ph = (t * 1.1 + i * 0.21) % 1; return `<ellipse cx="${f(380 + i * 50)}" cy="${f(1000 + ph * 360)}" rx="6" ry="${f(9 + ph * 6)}" fill="#5a3d26" opacity="${f(1 - ph)}"/>`; }).join('')}`, 1);
  return s + grade({ warm: 0.06, vig: 0.6 });
});
/* ============ 30 the reveal: two goats stuck in the mud (66.0 – 69.14) */
shot(66.0, 69.14, (t, u) => {
  const z = kf(t, [[66, 1.55], [69.14, 1.32]]);
  return S.mudSite(t, { z, cx: 560, cy: 1460, goats: S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'rg1', mouth: Math.max(0, Math.sin(t * 2.2)) > 0.92 ? 0.8 : 0 }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'rg2', head: 22 }) }) + grade({ warm: 0.1 });
});
/* ============ 31 they cannot get out alone (69.14 – 70.98) */
shot(69.14, 70.98, (t, u) => {
  let s = `<rect width="1080" height="1920" fill="#8a9050"/>` + cam([540, 960, 1], layer('mudfield', -900, -500, 1.3), 1).replace('<image', '<image filter="url(#blur8)"');
  const bleat = clamp(Math.sin((t - 69.3) * 3.2)) * (t > 69.3 && t < 70.3 ? 1 : 0);
  s += `${N.mudPatch(540, 1700, 1100, 500, t, { id: 'cg', seed: 2 })}${S.stuckGoat('g2', 420, 1560, 1.6, t, { dir: 1, sink: 0.6, struggle: 1.1, head: 18 + bleat * 18, mouth: bleat, tag: 'cgg', look: 0.5 })}`;
  return cam([540, 960, kf(t, [[69.14, 1.0], [70.98, 1.06]])], s, 1) + grade({ warm: 0.08, vig: 0.55 });
});

/* ============ 32 the cars stop, everyone gets out quickly (70.98 – 73.78) */
const stopX = [140, 430, 720, 1010];
const roadCars = (t, doorT) => S.CARS.map((c, i) => V.car(c.kind, { x: stopX[i] - 200, y: 1230 - i * 8, s: 0.3, color: c.color, id: 'rc' + i, heads: [], door: doorT != null ? clamp((t - doorT - i * 0.15) / 0.4) : 0 })).join('');
function approach(t, t0, list) { // members walking from the road down to the mud edge
  return list.map(([who, x0, x1, seed, s0, s1]) => {
    const p = clamp((t - t0 - seed * 0.12) / 2.2);
    const pe = easeOut(p);
    return { y: lerp(1290, 1470 + (seed % 3) * 14, pe), svg: D(who, live(t, seed, { x: lerp(x0, x1, pe), y: lerp(1290, 1470 + (seed % 3) * 14, pe), s: lerp(s0, s1, pe), walk: walk(t, 1.25) + seed, walkAmp: p > 0 && p < 1 ? 1 : 0, turn: 0, look: [0, 0.3], worry: 0.5, smile: -0.05 })) };
  }).sort((a, b) => a.y - b.y).map((o) => o.svg).join('');
}
const RESCUERS = [['father', 330, 250, 2, 0.17, 0.28], ['uncle1', 520, 470, 10, 0.17, 0.27], ['uncle2', 760, 830, 7, 0.16, 0.27], ['brother', 900, 980, 5, 0.16, 0.26], ['mother', 200, 90, 4, 0.15, 0.24], ['aunt1', 620, 640, 11, 0.15, 0.22]];
shot(70.98, 73.78, (t, u) => {
  const goats = S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'sg1' }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'sg2', head: 20 });
  return S.mudSite(t, { z: kf(t, [[70.98, 1.0], [73.78, 1.05]]), cx: 560, cy: 1180, cars: roadCars(t, 71.3), back: approach(t, 71.8, RESCUERS), goats }) + grade({ warm: 0.1 });
});
/* ============ 33 over Hind's shoulder; her concern (73.78 – 77.84) */
shot(73.78, 77.84, (t, u) => {
  if (t < 75.9) {
    const goats = S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'og1' }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'og2', head: 20 });
    const fam = RESCUERS.map(([who, x0, x1, seed, s0, s1]) => D(who, live(t, seed, { x: x1, y: 1470 + (seed % 3) * 14, s: s1, look: [x1 < 540 ? 0.4 : -0.4, 0.6], worry: 0.6, tilt: x1 < 540 ? 3 : -3 }))).join('');
    let s = S.mudSite(t, { z: 1.25, cx: 600, cy: 1400, cars: roadCars(t, 0), back: fam, goats, fg: false });
    s += `<g filter="url(#blur2)">${D('hind', live(t, 1, { x: 190, y: 3150, s: 1.45, turn: 0.4, tilt: -3 }), { back: true })}</g>`;
    return s + grade({ warm: 0.1 });
  }
  let s = `<rect width="1080" height="1920" fill="#a9a467"/>` + cam([540, 960, 1.2], layer('mudfield', -1300, -260, 1.3), 1).replace('<image', '<image filter="url(#blur8)"');
  s += D('hind', live(t, 1, { x: 560, y: 3300, s: 1.75, turn: -0.2, look: [-0.3, 0.45], worry: kf(t, [[75.9, 0.5], [77.5, 0.85]]), smile: -0.2, brow: 0.2, tilt: kf(t, [[75.9, 0], [77.8, -3]]), skirtSway: Math.sin(t * 1.5) * 0.8 }));
  return s + grade({ warm: 0.12, leak: 0.2 });
});
/* ============ 34 preparing to help — fade to black (77.84 – 82.8) */
shot(77.84, 82.8, (t, u) => {
  const roll = clamp((t - 78.2) / 1.2);
  const z = kf(t, [[77.84, 1.15], [80.2, 1.38], [82.8, 1.22]]);
  const goats = S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'fg1x' }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'fg2x', head: 20 });
  const fam = [
    D('mother', live(t, 4, { x: 170, y: 1470, s: 0.23, look: [0.3, 0.4], worry: 0.6, armR: { a: 20, e: -130, hand: 'open' } })),
    D('aunt1', live(t, 11, { x: 960, y: 1475, s: 0.23, look: [-0.4, 0.4], worry: 0.6 })),
    D('hind', live(t, 1, { x: 1040, y: 1520, s: 0.25, look: [-0.6, 0.4], worry: 0.75, turn: -0.3 })),
    D('father', live(t, 2, { x: 290, y: 1500, s: 0.27, turn: 0.3, look: [0.4, 0.5], worry: 0.4, armR: { a: lerp(10, 22, roll), e: lerp(-10, -125 + Math.sin(t * 6) * 10 * (roll < 1 ? 1 : 0), roll), hand: 'grip' }, armL: { a: lerp(6, 25, roll), e: lerp(-4, -60, roll), hand: 'open' } })),
    D('uncle1', live(t, 10, { x: 470, y: 1505, s: 0.27, look: [0.1, 0.6], worry: 0.4, armR: { a: 35, e: -25, hand: 'open' }, armL: { a: 35, e: -25, hand: 'open' } })),
    D('uncle2', live(t, 7, { x: 800, y: 1500, s: 0.26, turn: -0.3, look: [-0.4, 0.5], worry: 0.4, armL: { a: lerp(6, 40, roll), e: -20, hand: 'open' } })),
    D('brother', live(t, 5, { x: 910, y: 1505, s: 0.26, turn: -0.2, look: [-0.5, 0.5], worry: 0.5 })),
  ].join('');
  const s = S.mudSite(t, { z, cx: 560, cy: 1440, cars: roadCars(t, 0), back: fam, goats });
  return s + grade({ warm: 0.12, vig: 0.6 }) + fade(ease((t - 80.9) / 1.6));
});
/* ============ 35 يتبع… (82.8 – end) */
shot(82.8, DUR + 0.5, (t) => {
  const k = ease((t - 82.85) / 0.6);
  return `<rect width="1080" height="1920" fill="#000"/><g opacity="${k.toFixed(3)}" filter="url(#textGlow)">${arabic('يتبع…', 540, 980, 120, { fill: '#f3e2c0' })}<path d="M420,1040 L660,1040" stroke="#c9a66a" stroke-width="3" opacity="0.7"/></g>`;
});

module.exports = { frame: TL.frame, shots: TL.shots, DUR, name: 'EP01' };
