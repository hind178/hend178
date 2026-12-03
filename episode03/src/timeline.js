// Episode 03 (corrected 171.5 s narration). Lines 1–25 reuse the v1 shots, re-timed with an anchored time-warp;
// lines 26–36 (rest of the day, ride home, memories, the meaning of friendship) are new shots below.
const K = require('./scenes/kit');
const { cam, bg, extra, chatter, blink, idle, grade, dust, rays, fade, kf, clamp, lerp, ease, easeInOut } = K;
const V1 = require('./timeline_v1');
const PR = require('./scenes/props2');
const P3 = require('./scenes/props3');
const B = require('./environments/backgrounds');
const hind = require('./characters/hind'), loreen = require('./characters/loreen'), lizette = require('./characters/lizette');
const { toWorld } = require('./characters/rig');
V1.NO_END_FADE = true;
const DUR = 171.546063;

// [old v1 time, new time] anchors at sentence boundaries
const A = [[0, 0], [3.13, 3.08], [4.82, 3.54], [8.73, 9.49], [9.81, 10.75], [13.05, 14.8], [13.53, 15.57], [18.92, 19.18], [19.23, 19.65], [25.79, 23.58],
  [26.39, 24.32], [35.15, 31.86], [36.37, 32.48], [38.04, 33.88], [38.82, 34.18], [41.43, 35.77], [42.24, 36.78], [43.4, 38.03], [47.77, 40.47],
  [48.17, 41.25], [51.2, 45.45], [52.8, 47.0], [54.52, 47.48], [55.32, 47.78], [58.09, 48.8], [59.17, 50.02], [61.6, 52.02], [63.64, 54.39],
  [64.34, 54.68], [68.37, 57.21], [69.28, 57.73], [70.68, 59.64], [72.98, 62.93], [73.96, 63.65], [77.6, 67.19], [80.5, 68.42], [83.79, 73.13],
  [84.16, 73.81], [92.28, 79.85], [92.65, 80.7], [94.83, 81.87], [101.43, 87.2], [102.24, 87.76], [105.98, 92.84], [106.43, 93.37], [112.0, 96.42],
  [112.3, 97.0], [114.31, 99.34], [115.24, 99.69], [119.17, 103.7]];
const interp = (x, i, o) => { for (let k = 0; k < A.length - 1; k++) if (x <= A[k + 1][i]) { const u = (x - A[k][i]) / (A[k + 1][i] - A[k][i]); return A[k][o] + u * (A[k + 1][o] - A[k][o]); } return A[A.length - 1][o]; };
const toNew = (t) => interp(t, 0, 1), toOld = (t) => interp(t, 1, 0);
const SPLIT = 103.7;

const live = (t, seed) => ({ ...idle(t, seed), blink: blink(t, seed) });
const H = (p, o) => hind.draw(p, { noBag: true, ...o }), HB = (p, o) => hind.draw(p, o), LO = (p, o) => loreen.draw(p, { noBag: true, ...o }), LOB = (p, o) => loreen.draw(p, o), LI = (p, o) => lizette.draw(p, o);
const walkP = (t, sp = 0.95) => t * Math.PI * 2 * sp;
const faceY = (sy, s) => sy + 1540 * s;
const chatMouth = (t, ph) => Math.max(0, Math.sin(t * 9 + ph) * Math.sin(t * 2.3 + ph)) * 0.45;
const GRIP = { a: 4, e: -152, fs: 0.55, hand: 'grip' }, LAP = { a: 2, e: -38, fs: 0.75 };
const sunset = (extraWarm = 0) => grade({ warm: 0.18 + extraWarm, tint: '#ff9a50', leak: 0.4, vig: 0.6 });

/** warm memory frame (soft-edged, sepia-gold) */
function memory(inner, t, a, b) {
  const k = ease((t - a) / 0.35) * (1 - ease((t - (b - 0.3)) / 0.3));
  return `<g opacity="${k.toFixed(3)}" transform="translate(540,900) scale(${(0.9 + (t - a) * 0.02).toFixed(3)}) translate(-540,-900)">
    <rect x="70" y="330" width="940" height="1180" rx="36" fill="#f6e7c8"/><clipPath id="memClip"><rect x="100" y="360" width="880" height="1120" rx="26"/></clipPath>
    <g clip-path="url(#memClip)" style="filter:sepia(0.55) saturate(1.1) contrast(0.95)"><g transform="translate(100,360) scale(0.815,0.583)">${inner}</g></g>
    <rect x="100" y="360" width="880" height="1120" rx="26" fill="none" stroke="#c9a66a" stroke-width="5"/></g>`;
}
/** bus window with moving sunset landscape (as in Episode 01) */
function busWindow(t, x = 760, w = 420) {
  return `${bg('bus_interior', { blur: 6 })}<rect width="1080" height="1920" fill="#ff9a50" opacity="0.12"/>
    <clipPath id="winClipE3"><rect x="${x}" y="560" width="${w}" height="560" rx="40"/></clipPath>
    <g clip-path="url(#winClipE3)"><image href="${K.BG('mountain_road')}" x="${-((t * 220) % 1350) + 300}" y="-160" width="1350" height="2400"/><image href="${K.BG('mountain_road')}" x="${-((t * 220) % 1350) + 1650}" y="-160" width="1350" height="2400"/>
      <rect x="${x}" y="560" width="${w}" height="560" fill="#ff8a3a" opacity="0.35"/></g>
    <rect x="${x}" y="560" width="${w}" height="560" rx="40" fill="none" stroke="#3a4250" stroke-width="22"/>
    <path d="M${x},560 C${x + 40},700 ${x + 30},900 ${x},1120 L${x - 20},1120 L${x - 20},560 Z" fill="#c9a26a"/>
    <path d="M${x},560 L${x - 600},1700" stroke="#ffd08a" stroke-width="160" opacity="0.18" filter="url(#blur14)"/>`;
}

const NEW = [];
const shot = (a, b, render, xf = 0) => NEW.push({ a, b, render, xf });

/* 26 — the rest of the day: only things all three enjoy (a happy selfie) */
shot(SPLIT, 114.9, (t) => {
  if (t < 109.0) {
    const mid = kf(t, [[SPLIT, 300], [109, 700]], (u) => u);
    const ph = walkP(t, 0.9);
    return cam([mid, 980, 1.05], bg('park'), 0.5)
      + cam([mid, 980, 1.05], LI({ x: mid - 250, y: 1840, s: 0.52, walk: ph + 1, walkAmp: 0.85, ...live(t, 4), turn: 0.4, smile: 0.95, open: chatMouth(t, 1), smileEyes: 0.4 })
        + HB({ x: mid, y: 1860, s: 0.53, walk: ph + 2, walkAmp: 0.85, ...live(t, 1), turn: kf(t, [[SPLIT, 0.4], [106, -0.4], [108, 0.4]]), smile: 0.9, smileEyes: 0.4, open: chatMouth(t, 3) * 0.6, armL: GRIP })
        + LOB({ x: mid + 250, y: 1866, s: 0.54, walk: ph, walkAmp: 0.85, ...live(t, 3), turn: -0.4, smile: 0.9, smileEyes: 0.3 }))
      + rays(t) + dust(t) + grade({ warm: 0.14, tint: '#ff9a50', leak: 0.35 });
  }
  const P = { x: 280, y: 2280, s: 0.95, ...live(t, 4), turn: 0.15, smile: 0.95, smileEyes: 0.5, armR: { a: 140, e: 25, hand: 'grip' }, armL: { a: 6, e: -6 } };
  const j = {};
  const liz = LI(P, { joints: j, noPack: true });
  const w = toWorld(P, j.R.W, 0.99);
  const flash = t > 112.6 && t < 113.0 ? (1 - (t - 112.6) / 0.4) * 0.7 : 0;
  return cam([540, 980, 1.0], bg('park', { blur: 6 }), 0.5)
    + HB({ x: 580, y: 2300, s: 0.95, ...live(t, 1), turn: -0.2, look: [-0.6, -0.6], tilt: -6, smile: 0.95, smileEyes: 0.6, armL: GRIP })
    + LOB({ x: 820, y: 2320, s: 0.98, ...live(t, 3), turn: -0.25, tilt: -4, smile: 0.95, smileEyes: 0.5 }) + liz
    + `<g transform="translate(${w[0].toFixed(1)},${(w[1] - 30).toFixed(1)}) rotate(-10)"><rect x="-34" y="-62" width="68" height="124" rx="12" fill="#1d1c22" stroke="#555" stroke-width="3"/><circle cx="0" cy="-44" r="7" fill="#4a5a7a"/></g>`
    + `<rect width="1080" height="1920" fill="#fff" opacity="${flash.toFixed(3)}"/>` + dust(t) + grade({ warm: 0.16, tint: '#ff9a50', leak: 0.4 });
}, 0.4);

/* 27 — on the way back, Hind looks out of the window and thinks… */
shot(114.9, 120.1, (t) => {
  const c = [560, 960, kf(t, [[114.9, 1.0], [120.1, 1.1]])];
  return busWindow(t) + cam(c, LO({ x: 330, y: 2490, s: 0.9, sit: true, ...live(t, 3), blink: 1, turn: 0.2, tilt: 8, smile: 0.35, armL: LAP, armR: LAP })
    + H({ x: 680, y: 2490, s: 0.9, sit: true, ...live(t, 1), turn: 0.5, look: [1, -0.05], smile: kf(t, [[114.9, 0.2], [119, 0.35]]), armL: LAP, armR: LAP }))
    + cam(c, K.seatBack(300, 1650, 1.25) + K.seatBack(730, 1650, 1.25), 1.1) + sunset(0.04);
}, 0.45);

/* 28 — five days ago she was afraid of being alone (memory of the trip morning) */
shot(120.1, 124.0, (t) => {
  const inner = bg('uni_bus') + chatter('e1', 'R', 700, 1500, 0.32, t, 0) + chatter('e2', 'L', 790, 1506, 0.32, t, 1.4) + chatter('e3', 'R', 110, 1560, 0.36, t, 0.7) + chatter('e4', 'L', 210, 1566, 0.36, t, 2.2)
    + HB({ x: 450, y: 1850, s: 0.56, ...live(t, 1), turn: -0.4, look: [-0.6, 0.1], smile: 0.05, worry: 0.4, armL: GRIP });
  return `<rect width="1080" height="1920" fill="#2a1d14"/>` + memory(inner, t, 120.1, 124.0) + dust(t, 14, 5, '#ffe6b8') + grade({ warm: 0.12, vig: 0.7 });
}, 0.4);

/* 29 — today she returns with beautiful memories, with two girls she never expected to be so close */
shot(124.0, 132.5, (t) => {
  const c = kf(t, [[124, [540, 960, 1.0]], [132.5, [560, 940, 1.12]]]);
  const look = kf(t, [[124, 0.5], [125.5, 0.5], [126.6, -0.4], [129.2, -0.4], [130.2, -0.1]]);
  return busWindow(t) + cam(c, LI({ x: 330, y: 2180, s: 0.72, sit: true, ...live(t, 4), turn: 0.45, look: [1, 0], smile: 0.9, smileEyes: 0.4, open: chatMouth(t, 2) * 0.6, armL: LAP, armR: LAP }), 0.95)
    + cam(c, K.seatBack(330, 1500, 0.9), 1.0)
    + cam(c, LO({ x: 300, y: 2490, s: 0.9, sit: true, ...live(t, 3), turn: 0.45, look: [1, 0], smile: kf(t, [[126, 0.4], [127.2, 0.85]]), smileEyes: kf(t, [[126.5, 0], [127.4, 0.4]]), armL: LAP, armR: LAP })
      + H({ x: 680, y: 2490, s: 0.9, sit: true, ...live(t, 1), turn: look, look: [look * 2, 0], smile: kf(t, [[124, 0.35], [127, 0.8]]), smileEyes: kf(t, [[126.5, 0], [128, 0.35]]), armL: LAP, armR: LAP }))
    + cam(c, K.seatBack(300, 1650, 1.25) + K.seatBack(730, 1650, 1.25), 1.1) + sunset();
}, 0.4);

/* 30 — Loreen didn't have to share her seat… her room… her outings */
shot(132.5, 138.4, (t) => {
  let inner, a, b;
  if (t < 135.8) {       // the seat (Episode 01 bus)
    a = 132.5; b = 135.8;
    inner = bg('bus_interior', { blur: 2 }) + LO({ x: 380, y: 2480, s: 0.9, sit: true, turn: 0.45, look: [1, 0], smile: 0.85, armL: LAP, armR: { a: 40, e: -60, hand: 'open', hr: -40 } })
      + H({ x: 700, y: 2480, s: 0.9, sit: true, turn: -0.4, look: [-1, 0], smile: 0.6, armL: LAP, armR: LAP }) + K.seatBack(330, 1640, 1.25) + K.seatBack(760, 1640, 1.25);
  } else if (t < 137.1) { // the room (Episode 02 mattress)
    a = 135.8; b = 137.1;
    inner = bg('room_day') + PR.bed(380, 1780, 0.62, { noPillow: true }) + PR.bed(700, 1780, 0.62, { noPillow: true }) + PR.mattress(540, 1610, 0.82, 0, 1000, 120)
      + LI({ x: 270, y: 1880, s: 0.5, turn: 0.5, smile: 0.95, smileEyes: 0.6 }) + HB({ x: 540, y: 1900, s: 0.5, smile: 0.8, armL: GRIP }) + LO({ x: 820, y: 1905, s: 0.51, turn: -0.45, smile: 0.9 });
  } else {               // the outings (pizza)
    a = 137.1; b = 138.4;
    inner = bg('restaurant') + LI({ x: 230, y: 2380, s: 0.86, sit: true, turn: 0.45, smile: 0.95, open: 0.4, smileEyes: 0.7, armR: LAP, armL: LAP })
      + H({ x: 540, y: 2400, s: 0.86, sit: true, turn: 0.3, smile: 0.9, smileEyes: 0.5, armR: LAP, armL: LAP }) + LO({ x: 850, y: 2410, s: 0.88, sit: true, turn: -0.45, smile: 0.95, smileEyes: 0.5, armR: LAP, armL: LAP }) + PR.pizzaTable(540, 1560, 1.05, 3);
  }
  return `<rect width="1080" height="1920" fill="#2a1d14"/>` + memory(inner, t, a, b) + dust(t, 12, 6, '#ffe6b8') + grade({ warm: 0.12, vig: 0.7 });
}, 0.3);

/* 31 — and Lizette didn't have to share her time with her dearest friend */
shot(138.4, 143.6, (t) => {
  const inner = bg('uni_plain') + LI({ x: 360, y: 2330, s: 0.95, turn: 0.45, look: [0.9, 0], smile: 0.9, open: 0.45, smileEyes: 0.7, armR: { a: -10, e: -70 } })
    + LO({ x: 730, y: 2350, s: 0.95, turn: -0.45, look: [-0.9, 0], smile: 0.85, open: 0.3, smileEyes: 0.6 });
  if (t < 140.9) return `<rect width="1080" height="1920" fill="#2a1d14"/>` + memory(inner, t, 138.4, 140.9) + grade({ warm: 0.12, vig: 0.7 });
  const laugh = 0.5 + 0.5 * Math.sin((t - 140.9) * 3);
  return busWindow(t, 60, 380) + cam([540, 960, 1.04], LI({ x: 760, y: 2470, s: 0.9, sit: true, ...live(t, 4), turn: -0.5, look: [-1, 0], smile: 0.95, open: 0.2 + laugh * 0.35, smileEyes: 0.3 + laugh * 0.5, tilt: -4 * laugh, armL: LAP, armR: LAP })
    + H({ x: 400, y: 2480, s: 0.9, sit: true, ...live(t, 1), turn: 0.5, look: [1, 0], smile: 0.9, smileEyes: 0.4, open: laugh * 0.3, armL: LAP, armR: LAP }))
    + cam([540, 960, 1.04], K.seatBack(380, 1650, 1.25) + K.seatBack(800, 1650, 1.25), 1.1) + sunset();
}, 0.35);

/* 32 — but they chose to do all of this */
shot(143.6, 147.4, (t) => {
  const c = [540, 980, kf(t, [[143.6, 1.0], [147.4, 1.06]])];
  return busWindow(t) + cam(c, LI({ x: 540, y: 2190, s: 0.72, sit: true, ...live(t, 4), turn: 0.05, look: [0.2, 0.1], smile: 0.95, smileEyes: 0.45, armL: { a: 30, e: 110, hand: 'open' }, armR: LAP }), 0.95)
    + cam(c, K.seatBack(540, 1520, 0.9), 1.0)
    + cam(c, LO({ x: 330, y: 2490, s: 0.9, sit: true, ...live(t, 3), turn: 0.45, look: [1, 0], smile: 0.9, smileEyes: 0.4, armL: LAP, armR: LAP })
      + H({ x: 690, y: 2490, s: 0.9, sit: true, ...live(t, 1), turn: kf(t, [[143.6, -0.4], [145.3, -0.4], [146, 0.05]]), look: [kf(t, [[145.3, -1], [146, 0]]), kf(t, [[145.3, 0], [146, -0.6]])], smile: 0.85, smileEyes: 0.4, armL: LAP, armR: LAP }))
    + cam(c, K.seatBack(300, 1650, 1.25) + K.seatBack(730, 1650, 1.25), 1.1) + sunset();
}, 0.35);

/* 33 — Hind understood: true friendship isn't only finding someone who loves you… */
shot(147.4, 153.5, (t) => {
  const s = lerp(2.6, 2.95, (t - 147.4) / 6.1);
  return busWindow(t, 620, 460) + H({ x: 430, y: faceY(900, s), s, ...live(t, 1), turn: kf(t, [[147.4, 0.45], [150.5, 0.45], [151.6, 0.1]]), look: [kf(t, [[147.4, 1], [150.5, 1], [151.6, 0]]), kf(t, [[150.5, 0], [151.6, -0.25]])],
    smile: kf(t, [[147.5, 0.35], [152, 0.75]]), smileEyes: kf(t, [[151, 0], [152.5, 0.3]]) }) + dust(t, 16, 9, '#ffdca0') + sunset(0.03);
}, 0.4);

/* 34 — …it's finding someone who has a place in their life, and makes room for you beside them, without you asking */
shot(153.5, 162.4, (t) => {
  const slide = easeInOut(clamp((t - 157.4) / 1.4));
  const pat = t > 158.6 && t < 160.4 ? Math.max(0, Math.sin((t - 158.6) * 9)) : 0;
  const sit = easeInOut(clamp((t - 160.2) / 1.2));
  const c = kf(t, [[153.5, [540, 1000, 1.0]], [162.4, [540, 980, 1.08]]]);
  const bag = `<g transform="translate(${lerp(600, 400, slide).toFixed(1)},1510)"><path d="M-74,40 C-78,80 -76,110 -70,130 C-30,140 30,140 70,130 C76,110 78,80 74,40 C30,32 -30,32 -74,40 Z" fill="url(#pPlaid)" stroke="#141215" stroke-width="3"/><path d="M-40,40 C-40,0 40,0 40,40" stroke="#141215" stroke-width="6" fill="none"/></g>`;
  return busWindow(t) + cam(c, LO({ x: lerp(560, 330, slide), y: 2490, s: 0.9, sit: true, ...live(t, 3), turn: kf(t, [[153.5, 0.1], [156.5, 0.5]]), look: [kf(t, [[153.5, 0], [156.5, 1]]), 0], smile: kf(t, [[153.5, 0.5], [157, 0.9]]), smileEyes: 0.3,
      armL: { a: 30 + pat * 10, e: -60 - pat * 20, hand: 'open', hr: -60 }, armR: LAP })
    + bag + (t > 159 ? H({ x: lerp(1100, 700, sit), y: lerp(2380, 2490, sit), s: 0.9, sit: sit > 0.5, ...live(t, 1), walk: walkP(t), walkAmp: sit < 0.9 ? 0.6 : 0, turn: -0.45, look: [-1, 0], smile: 0.85, smileEyes: 0.3, armL: LAP, armR: LAP }) : ''))
    + cam(c, K.seatBack(300, 1650, 1.25) + K.seatBack(730, 1650, 1.25), 1.1) + sunset();
}, 0.4);

/* 35 — that trip was five days on the calendar… */
shot(162.4, 166.6, (t) => {
  const u = (t - 162.4) / 4.2;
  const c = [lerp(520, 660, u), 980, 1.05];
  return cam(c, bg('mountain_road'), 0.6) + cam(c, B.bus(lerp(-200, 500, u), lerp(1350, 1225, u), lerp(0.36, 0.27, u)), 0.8)
    + `<rect width="1080" height="1920" fill="#ff7a30" opacity="0.18" style="mix-blend-mode:multiply"/>` + rays(t, 900, 200, 0.3) + sunset(0.08);
}, 0.45);

/* 36 — …but its memories were bigger than five days, and too beautiful to forget */
shot(166.6, DUR, (t) => {
  const u = clamp((t - 166.6) / 4.9);
  const c = [540, lerp(1060, 1000, u), lerp(1.18, 1.0, u)];
  const hug = ease((t - 167.2) / 0.8);
  return cam(c, bg('park', { blur: 6 }), 0.5)
    + cam(c, LI({ x: 300, y: 2250, s: 0.95, ...live(t, 4), turn: 0.35, tilt: 5 * hug, smile: 0.95, smileEyes: 0.6, armL: { a: 6, e: -6 } })
      + LOB({ x: 790, y: 2270, s: 0.98, ...live(t, 3), turn: -0.35, tilt: -5 * hug, smile: 0.95, smileEyes: 0.55, armR: { a: 6, e: -6 } })
      + HB({ x: 545, y: 2290, s: 0.97, ...live(t, 1), turn: 0, smile: 0.95, smileEyes: 0.55, tilt: Math.sin(t * 0.8) * 2, armL: GRIP }))
    + rays(t, 900, -100, 0.32) + dust(t, 22, 7, '#ffdca0') + sunset(0.04)
    + fade(ease((t - 170.3) / 1.2));
}, 0.5);

/* ------------------------------------------------ assembly */
const shots = [
  ...V1.shots.map((s) => ({ a: toNew(s.a), b: Math.min(SPLIT, toNew(s.b)), render: (tn) => V1.frame(toOld(tn)), xf: 0, v1: true })),
  ...NEW,
];
function frame(t) {
  if (t < SPLIT) { K.setTimeMap(toNew); const o = V1.frame(toOld(t)); K.setTimeMap(null); return o; }
  const i = NEW.findIndex((s) => t >= s.a && t < s.b);
  const s = NEW[i < 0 ? NEW.length - 1 : i];
  let out = s.render(t);
  if (s.xf && t < s.a + s.xf) {
    const prev = i > 0 ? NEW[i - 1].render(t) : (K.setTimeMap(toNew), V1.frame(toOld(SPLIT - 0.01)) + (K.setTimeMap(null), ''));
    out = prev + `<g opacity="${ease((t - s.a) / s.xf).toFixed(3)}">${out}</g>`;
  }
  return out;
}
module.exports = { frame, shots, DUR, toNew, toOld };
