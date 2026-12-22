// EPISODE 02 — لم تكن صدفة  (narration 99.970 s; timings from word-level alignment of voice_A)
const K = require('./scenes/kit');
const { cam, f, lerp, clamp, kf, ease, easeInOut, easeOut, mkRng, idle, blink, walk, talk, grade, fade, rays, dust, arabic, memory } = K;
const S = require('./scenes/stage');
const N = require('./world/nature');
const V = require('./world/vehicles');
const G = require('./characters/goat');
const { layer } = require('./world/layers');
const { C } = require('./characters/cast');
const EP1 = require('./ep1');

const DUR = 99.970;
const TL = K.timeline();
const shot = TL.shot;
const D = (who, p, o) => C[who].draw(p, o);
const live = (t, seed, extra = {}) => ({ ...idle(t, seed), ...extra });
const byY = (arr) => arr.sort((a, b) => a[0] - b[0]).map((a) => a[1]).join('');
const titleCard = (t, a, b) => {
  const k = ease((t - a) / 0.7) * (1 - ease((t - (b - 0.7)) / 0.7));
  if (k <= 0) return '';
  return `<g opacity="${k.toFixed(3)}" filter="url(#textGlow)">${arabic('الحلقة الثانية', 540, 250, 52, { fill: '#fdf0d6' })}${arabic('لم تكن صدفة', 540, 360, 104, { fill: '#fffaf0' })}<path d="M400,400 L680,400" stroke="#f3d9a4" stroke-width="3" opacity="0.8"/></g>`;
};
// exact final state of EP01 (shot 34): goats, family positions, stopped convoy
const stopX = [140, 430, 720, 1010];
const roadCars = (t, o = {}) => S.CARS.map((c, i) => V.car(c.kind, { x: stopX[i] - 200 + (o.dx || 0) * (i + 1), y: 1230 - i * 8, s: 0.3, color: c.color, id: 'rc' + i, heads: [], cargo: i === 3 ? (o.cargo || '') : '', cargoFront: '', door: 0, t, dist: o.dist || 0, moving: !!o.dist })).join('');
const famEnd = (t, o = {}) => [
  D('mother', live(t, 4, { x: 170, y: 1470, s: 0.23, look: [0.3, 0.4], worry: o.worry ?? 0.6, smile: o.smile ?? 0, armR: { a: 20, e: -130, hand: 'open' } })),
  D('aunt1', live(t, 11, { x: 960, y: 1475, s: 0.23, look: [-0.4, 0.4], worry: o.worry ?? 0.6, smile: o.smile ?? 0 })),
  D('hind', live(t, 1, { x: 1040, y: 1520, s: 0.25, look: [-0.6, 0.4], worry: o.worryH ?? 0.75, smile: o.smile ?? 0, turn: -0.3 })),
].join('');

/* ============ 01 continuing exactly where EP01 ended: the goats are still stuck (0 – 4.58) */
shot(0, 4.58, (t, u) => {
  const z = kf(t, [[0, 1.22], [4.58, 1.3]]);
  const goats = S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'a1', mouth: t > 0.9 && t < 1.7 ? 0.8 : 0, head: 16 }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'a2', head: 20, struggle: 1.4 });
  const roll = clamp((t - 0.4) / 1.4);
  const fam = famEnd(t) + [
    D('father', live(t, 2, { x: lerp(290, 330, roll), y: 1500, s: 0.27, turn: 0.3, look: [0.4, 0.5], worry: 0.4, armR: { a: 22, e: -125, hand: 'grip' }, armL: { a: 25, e: -60, hand: 'open' }, walk: walk(t, 1), walkAmp: roll > 0 && roll < 1 ? 1 : 0 })),
    D('uncle1', live(t, 10, { x: 470, y: 1505, s: 0.27, look: [0.1, 0.6], worry: 0.4, armR: { a: 35, e: -25, hand: 'open' }, armL: { a: 35, e: -25, hand: 'open' } })),
    D('uncle2', live(t, 7, { x: lerp(800, 760, roll), y: 1500, s: 0.26, turn: -0.3, look: [-0.4, 0.5], worry: 0.4, armL: { a: 40, e: -20, hand: 'open' }, walk: walk(t, 1), walkAmp: roll > 0 && roll < 1 ? 1 : 0 })),
    D('brother', live(t, 5, { x: 910, y: 1505, s: 0.26, turn: -0.2, look: [-0.5, 0.5], worry: 0.5 })),
  ].join('');
  const s = S.mudSite(t, { z, cx: 560, cy: 1440, cars: roadCars(t), back: fam, goats });
  return s + titleCard(t, 1.0, 4.3) + grade({ warm: 0.12, vig: 0.6 }) + fade(1 - ease(t / 0.9));
});

/* rescuer arm (sleeve + hand) reaching in from a side, for close shots */
function helperArm(x0, y0, x1, y1, sleeve, skin, w = 70) {
  const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 60;
  return `<path d="M${x0},${y0} Q${f(mx)},${f(my)} ${f(x1)},${f(y1)}" stroke="${sleeve}" stroke-width="${w}" stroke-linecap="round" fill="none"/>
    <path d="M${f(x1 - (x1 - mx) * 0.18)},${f(y1 - (y1 - my) * 0.18)} L${f(x1)},${f(y1)}" stroke="${skin}" stroke-width="${w * 0.72}" stroke-linecap="round"/>
    <ellipse cx="${f(x1 + (x1 > mx ? 14 : -14))}" cy="${f(y1 + 10)}" rx="${f(w * 0.5)}" ry="${f(w * 0.36)}" fill="${skin}" stroke="#8a5f44" stroke-width="2"/>`;
}
/* ============ 02 the family carefully tries to free them (4.58 – 8.92) */
shot(4.58, 6.7, (t, u) => {
  // medium: father and uncle at the edge of the mud, reaching slowly and gently
  const z = kf(t, [[4.58, 1.32], [6.7, 1.4]]);
  const reach = easeInOut(clamp((t - 4.8) / 1.2));
  const back = [
    D('father', live(t, 2, { x: 300, y: 1530, s: 0.3, turn: 0.35, lean: reach * 6, tilt: reach * 6, look: [0.6, 0.8], worry: 0.35, armR: { a: lerp(10, 42, reach), e: lerp(-10, -22, reach), hand: 'open' }, armL: { a: lerp(6, 30, reach), e: -30, hand: 'open' } })),
    D('uncle1', live(t, 10, { x: 830, y: 1525, s: 0.3, turn: -0.35, tilt: -reach * 6, look: [-0.6, 0.8], worry: 0.35, armR: { a: lerp(10, 40, reach), e: -24, hand: 'open' }, armL: { a: lerp(6, 42, reach), e: -22, hand: 'open' } })),
  ].join('');
  const goats = S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'b1', look: -0.5, struggle: 0.8 }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'b2', head: 18, look: 0.5, struggle: 0.8 });
  return S.mudSite(t, { z, cx: 560, cy: 1420, back, goats, fg: false }) + grade({ warm: 0.1, vig: 0.55 });
});
shot(6.7, 8.92, (t, u) => {
  // close: two pairs of hands slide under the chest and belly and lift — slowly, no pulling by legs or horns
  const lift = easeInOut(clamp((t - 6.9) / 1.9));
  let s = `<rect width="1080" height="1920" fill="#8a9050"/>` + cam([540, 960, 1], layer('mudfield', -900, -500, 1.3), 1).replace('<image', '<image filter="url(#blur8)"');
  const gy = 1500 - lift * 160;
  let w = N.mudPatch(540, 1700, 1200, 520, t, { id: 'lf', seed: 5 });
  w += S.stuckGoat('g1', 520, gy, 1.35, t, { sink: lerp(0.62, 0.12, lift), struggle: lerp(1, 0.3, lift), head: 18 + lift * 8, tag: 'lg1', look: 0.2, pant: 1 });
  w += helperArm(-60, 1150, 360 + lift * 10, gy - 170, '#8ea4b5', '#d8a982') + helperArm(-80, 1300, 300, gy - 60, '#8ea4b5', '#d8a982');
  w += helperArm(1140, 1140, 690, gy - 200, '#7d7160', '#b98a62') + helperArm(1160, 1290, 760, gy - 90, '#7d7160', '#b98a62');
  for (let i = 0; i < 8; i++) { const ph = (t * 1.4 + i * 0.13) % 1; w += `<ellipse cx="${f(380 + i * 45)}" cy="${f(gy - 40 + ph * 220)}" rx="5" ry="${f(8 + ph * 6)}" fill="#5a3d26" opacity="${f((1 - ph) * lift)}"/>`; }
  s += cam([540, 960, kf(t, [[6.7, 1.0], [8.92, 1.06]])], w, 1);
  return s + grade({ warm: 0.08, vig: 0.55 });
});

/* ============ 03 rescued: two muddy goats on firm ground, shaking and breathing (8.92 – 12.26) */
function bank(t, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#b2a66c"/>` + cam([o.cx ?? 540, o.cy ?? 1100, o.z || 1], layer('sky_day', -700, -900) + layer('mudfield', -760, -20) + `<rect x="-1200" y="1890" width="3600" height="1600" fill="#b2a66c"/>`, 0.85);
  s += cam([o.cx ?? 540, o.cy ?? 1100, o.z || 1], `<path d="M-400,1160 L1500,1120 L1500,1270 L-400,1310 Z" fill="#7d7872"/><path d="M-400,1235 L1500,1196" stroke="#efe7cf" stroke-width="5" stroke-dasharray="70 60"/>${o.cars || ''}`, 0.92);
  s += cam([o.cx ?? 540, o.cy ?? 1100, o.z || 1], `${N.mudPatch(S.MUD.cx + 160, S.MUD.cy - 30, S.MUD.rx * 0.8, S.MUD.ry * 0.8, t, { id: 'mudB', seed: 6 })}<rect x="-1200" y="1700" width="3600" height="1400" fill="#ada266"/>${N.grass(-300, 1400, 1690, 160, t, 11, { h: 80, flowers: 0.14 })}${o.inner || ''}`, 1);
  return s;
}
shot(8.92, 12.26, (t, u) => {
  const shakeA = t > 9.6 && t < 10.5 ? Math.sin((t - 9.6) * 40) * 7 : 0, shakeB = t > 10.7 && t < 11.6 ? Math.sin((t - 10.7) * 42) * 7 : 0;
  const dropsA = shakeA ? Array.from({ length: 10 }, (_, i) => { const a = i * 0.63 + t * 3, r = 80 + ((t * 300 + i * 40) % 140); return `<circle cx="${f(390 + Math.cos(a) * r)}" cy="${f(1690 - 140 + Math.sin(a) * r * 0.5)}" r="5" fill="#6b4a2c" opacity="0.8"/>`; }).join('') : '';
  const dropsB = shakeB ? Array.from({ length: 10 }, (_, i) => { const a = i * 0.63 + t * 3, r = 80 + ((t * 300 + i * 40) % 140); return `<circle cx="${f(700 + Math.cos(a) * r)}" cy="${f(1700 - 140 + Math.sin(a) * r * 0.5)}" r="5" fill="#6b4a2c" opacity="0.8"/>`; }).join('') : '';
  const fam = byY([
    [1480, D('father', live(t, 2, { x: 170, y: 1480, s: 0.27, turn: 0.3, look: [0.5, 0.6], smile: 0.55, armR: { a: 8, e: -10 }, armL: { a: 8, e: -10 } }))],
    [1470, D('uncle1', live(t, 10, { x: 900, y: 1470, s: 0.27, turn: -0.3, look: [-0.5, 0.6], smile: 0.5 }))],
    [1450, D('mother', live(t, 4, { x: 330, y: 1450, s: 0.23, look: [0.3, 0.6], smile: 0.6, armR: { a: 20, e: -130, hand: 'open' } }))],
    [1455, D('hind', live(t, 1, { x: 560, y: 1455, s: 0.25, look: [0, 0.7], smile: kf(t, [[8.9, 0.2], [9.8, 0.75]]), smileEyes: 0.3 }))],
    [1452, D('brother', live(t, 5, { x: 760, y: 1452, s: 0.26, look: [-0.2, 0.7], smile: 0.6 }))],
    [1460, D('cousinA', live(t, 12, { x: 1010, y: 1460, s: 0.2, look: [-0.5, 0.7], smile: 0.7 }))],
  ]);
  const goats = `<g transform="rotate(${f(shakeA * 0.4)} 390 1690)">${G.draw('g1', { x: 390, y: 1690, s: 0.62, dirt: 0.85, breathe: t * 1.6, pant: 1, head: 12 + Math.sin(t * 1.5) * 5, look: 0.3, blink: blink(t, 3), tag: 'c1', tilt: shakeA })}</g>${dropsA}
    <g transform="rotate(${f(shakeB * 0.4)} 700 1700)">${G.draw('g2', { x: 700, y: 1700, s: 0.58, dir: -1, dirt: 0.85, breathe: t * 1.6 + 1, pant: 1, head: 16 + Math.sin(t * 1.3) * 5, look: -0.3, blink: blink(t, 5), tag: 'c2', tilt: shakeB })}</g>${dropsB}`;
  return bank(t, { z: kf(t, [[8.92, 1.25], [12.26, 1.15]]), cx: 540, cy: 1500, cars: roadCars(t), inner: fam + goats }) + rays(t, 950, -100, 0.1) + grade({ warm: 0.14, leak: 0.25 });
});

/* ============ 04 a new problem: whose goats are these? (12.26 – 17.02) */
shot(12.26, 15.2, (t, u) => {
  // the family looks around: empty fields, no shepherd, no flock
  const pan = easeInOut(u);
  let s = S.vista(t, { px: lerp(-260, 260, pan), py: -40, z: 1.08 });
  s += cam([540 + lerp(-200, 200, pan) * 0.9, 960, 1], `<g opacity="0.95">${N.grass(-600, 1700, 1720, 220, t, 21, { h: 110, flowers: 0.1 })}</g>`, 1);
  const turnL = Math.sin(t * 1.1) * 0.5;
  s += `<rect x="0" y="1560" width="1080" height="360" fill="#a9a467"/>${N.grass(-100, 1180, 1580, 60, t, 7, { h: 70 })}`;
  s += D('father', live(t, 2, { x: 330, y: 2600, s: 0.9, turn: turnL, look: [turnL * 1.6, -0.1], worry: 0.45, brow: 0.3, smile: 0.05, armR: { a: 48, e: -150, hand: 'open' } }));
  s += D('mother', live(t, 4, { x: 800, y: 2620, s: 0.82, turn: -0.3 - turnL * 0.3, look: [-0.5, 0], worry: 0.45, smile: 0 }));
  return s + grade({ warm: 0.12 });
});
shot(15.2, 17.02, (t, u) => {
  // Hind asks the question; the two goats look up at them
  let s = `<rect width="1080" height="1920" fill="#a9a467"/>` + cam([540, 960, 1.15], layer('mudfield', -1300, -260, 1.3), 1).replace('<image', '<image filter="url(#blur8)"');
  s += D('hind', live(t, 1, { x: 600, y: 3150, s: 1.6, turn: -0.15, look: [-0.2, 0.55], worry: 0.35, brow: 0.45, smile: 0.1, open: talk(t, 0.4, 0.5) * (t < 16.6 ? 1 : 0), armR: { a: 40, e: -20, hand: 'open' } }));
  s += `<g>${G.draw('g1', { x: 220, y: 1960, s: 1.0, dirt: 0.8, head: 30, look: 0.6, breathe: t * 1.4, blink: blink(t, 4), tag: 'q1', ear: Math.sin(t * 2) * 0.5 })}</g>`;
  return s + grade({ warm: 0.12, leak: 0.25 });
});

/* ============ 05 the goats travel in the pickup bed; the convoy continues (17.02 – 20.74) */
const goatsInBed = (t, tag) => `<g>${G.draw('g1', { x: -370, y: -120, s: 0.36, dirt: 0.75, head: 14 + Math.sin(t * 1.3) * 6, look: 0.3, breathe: t * 1.4, blink: blink(t, 4), tag: tag + 'a', noShadow: true })}${G.draw('g2', { x: -210, y: -118, s: 0.34, dir: -1, dirt: 0.75, head: 18 + Math.sin(t * 1.1 + 1) * 6, look: -0.3, breathe: t * 1.4 + 1, blink: blink(t, 6), tag: tag + 'b', noShadow: true })}</g>`;
shot(17.02, 18.9, (t, u) => {
  // brother and father lift the goats gently into the pickup
  let s = `<rect width="1080" height="1920" fill="#b2a66c"/>` + cam([540, 960, 1], layer('sky_day', -700, -700) + layer('hills_fields', -600, 640), 0.6);
  s += `<rect x="0" y="1180" width="1080" height="740" fill="#8a8478"/><rect x="0" y="1560" width="1080" height="360" fill="#ada266"/>${N.grass(-100, 1180, 1580, 60, t, 7, { h: 60 })}`;
  const k = clamp((t - 17.2) / 1.2);
  s += V.car('pickup', { x: 620, y: 1500, s: 0.62, color: S.CARS[3].color, id: 'pk', heads: [], cargo: goatsInBed(t, 'pb'), t, dist: 0, moving: false });
  s += D('brother', live(t, 5, { x: 180, y: 1620, s: 0.42, turn: 0.4, look: [0.7, 0.2], smile: 0.5, armR: { a: lerp(25, 60, k), e: lerp(-80, -40, k), hand: 'grip' }, armL: { a: lerp(25, 55, k), e: lerp(-80, -40, k), hand: 'grip' } }));
  s += D('father', live(t, 2, { x: 1000, y: 1630, s: 0.43, turn: -0.4, look: [-0.7, 0.2], smile: 0.45, armR: { a: 40, e: -20, hand: 'open' } }));
  return s + grade({ warm: 0.12, leak: 0.2 });
});
shot(18.9, 20.74, (t, u) => {
  const d = (t - 18.9) * 420 + 600;
  const cars = S.convoySide(t, d, [lerp(1080, 1180, u), null, lerp(-260, -160, u), null], 1500, 0.52) + V.car('pickup', { x: lerp(420, 540, u), y: 1500, s: 0.52, color: S.CARS[3].color, id: 'cvP', heads: S.CARS[3].heads, cargo: goatsInBed(t, 'pr'), t, dist: d, moving: true });
  return S.roadTrack(t, d, { cars }) + grade({ warm: 0.12, leak: 0.2 });
});

/* ============ 06 asking everyone they meet (20.74 – 25.08) */
shot(20.74, 22.9, (t, u) => {
  const cx = lerp(820, 900, u);
  let s = `<rect width="1080" height="1920" fill="#c9b78f"/>` + cam([cx, 960, 1.05], layer('sky_day', -700, -500) + layer('lane', -400, 0), 0.9);
  s += cam([cx, 960, 1.05], V.car('pickup', { x: 1250, y: 1390, s: 0.5, dir: -1, color: S.CARS[3].color, id: 'lp', heads: [], cargo: goatsInBed(t, 'lv'), t, moving: false }), 1);
  const shake = t > 21.7 ? Math.sin((t - 21.7) * 9) * 0.35 * clamp((22.7 - t) / 0.5) : 0;
  s += cam([cx, 960, 1.05], D('father', live(t, 2, { x: 700, y: 1560, s: 0.42, turn: 0.35, look: [0.6, 0], smile: 0.3, open: t < 21.6 ? talk(t, 1) : 0, armR: { a: 100, e: -10, hand: 'point' } })) + D('villagerA', live(t, 8, { x: 1010, y: 1555, s: 0.42, turn: -0.35 + shake, look: [-0.6 + shake, 0], smile: 0.15, brow: 0.3 })), 1);
  return s + grade({ warm: 0.12 });
});
shot(22.9, 25.08, (t, u) => {
  const cx = lerp(1660, 1600, u);
  let s = `<rect width="1080" height="1920" fill="#c9b78f"/>` + cam([cx, 960, 1.05], layer('sky_day', -700, -500) + layer('lane', -400, 0), 0.9);
  const p = clamp((t - 23.8) / 0.5);
  s += cam([cx, 960, 1.05], D('villagerB', live(t, 9, { x: 1430, y: 1560, s: 0.4, turn: 0.3, look: [0.5, 0], smile: 0.35, open: t < 23.8 ? talk(t, 2) * 0.6 : 0, armR: { a: lerp(6, 100, p), e: lerp(-4, -10, p), hand: 'point' } })) + D('mother', live(t, 4, { x: 1780, y: 1565, s: 0.4, turn: -0.3, look: [-0.5, 0], smile: 0.3, worry: 0.2, armR: { a: 20, e: -130, hand: 'open' } })) + D('hind', live(t, 1, { x: 1950, y: 1575, s: 0.41, turn: -0.35, look: [-0.6, 0], smile: 0.25, brow: 0.3 })), 1);
  return s + grade({ warm: 0.12 });
});

/* ============ 07 they found the owner (25.08 – 29.9) */
function home(t, z, cx, cy, inner) {
  return `<rect width="1080" height="1920" fill="#c4b48c"/>` + cam([cx, cy, z], layer('sky_day', -700, -500) + layer('owner_home', -360, 0) + inner, 1);
}
shot(25.08, 27.6, (t, u) => {
  // the old man turns from his gate — surprise, then recognition
  const turn = easeInOut(clamp((t - 25.3) / 0.8));
  const surprise = clamp((t - 25.9) / 0.4) * (1 - clamp((t - 26.9) / 0.5));
  const recog = clamp((t - 26.8) / 0.6);
  let s = home(t, kf(t, [[25.08, 1.0], [27.6, 1.18]]), 700, 1200,
    D('owner', live(t, 14, { x: 700, y: 1560, s: 0.5, turn: lerp(0.6, -0.1, turn), look: [lerp(0.8, -0.3, turn), 0], brow: surprise * 0.9, open: surprise * 0.5, smile: lerp(0.1, 0.6, recog), worry: 0 })));
  s += cam([700, 1200, kf(t, [[25.08, 1.0], [27.6, 1.18]])], V.car('pickup', { x: 220, y: 1600, s: 0.5, color: S.CARS[3].color, id: 'oh', heads: [], cargo: goatsInBed(t, 'oh'), t, moving: false }), 1);
  return s + grade({ warm: 0.14, leak: 0.25 });
});
shot(27.6, 29.9, (t, u) => {
  // the goats hurry to him; he bends and strokes them, overjoyed
  const p = easeOut(clamp((t - 27.7) / 1.3));
  let s = home(t, 1.32, 760, 1300, '');
  const owner = D('owner', live(t, 14, { x: 860, y: 1640, s: 0.6, turn: -0.3, tilt: -6 * p, look: [-0.6, 0.7], smile: 0.9, smileEyes: 0.7, open: 0.25, armR: { a: lerp(10, 38, p), e: -30, hand: 'open' }, armL: { a: lerp(10, 30, p), e: -40, hand: 'open' } }));
  const g1 = G.draw('g1', { x: lerp(300, 640, p), y: 1660, s: 0.5, dirt: 0.6, walk: walk(t, 1.6), walkAmp: p < 1 ? 1 : 0, head: 20, look: 0.5, tail: Math.sin(t * 9), breathe: t, blink: blink(t, 4), tag: 'd1' });
  const g2 = G.draw('g2', { x: lerp(180, 520, p), y: 1690, s: 0.48, dirt: 0.6, walk: walk(t, 1.6) + 1.4, walkAmp: p < 1 ? 1 : 0, head: 22, look: 0.5, tail: Math.sin(t * 8 + 1), breathe: t + 1, blink: blink(t, 6), tag: 'd2' });
  s += cam([760, 1300, 1.32], owner + g1 + g2, 1);
  return s + grade({ warm: 0.16, leak: 0.3 });
});

/* ============ 08 thanks and an invitation home; they politely decline (29.9 – 35.04) */
shot(29.9, 32.32, (t, u) => {
  // close on the owner: hand on heart, then an open hand towards his house
  const inv = clamp((t - 31.1) / 0.5);
  let s = home(t, 1.0, 540, 960, '').replace('<image', '<image filter="url(#blur4)"');
  s += D('owner', live(t, 14, { x: 560, y: 3050, s: 1.45, turn: 0.1, look: [-0.2, 0.1], smile: 0.85, smileEyes: 0.6, open: talk(t, 3, 0.45), armR: inv < 1 ? { a: 20, e: -130, hand: 'open' } : { a: 20, e: -130, hand: 'open' }, armL: { a: lerp(8, 70, inv), e: lerp(-6, -30, inv), hand: 'open' } }));
  return s + grade({ warm: 0.16, leak: 0.25 });
});
shot(32.32, 35.04, (t, u) => {
  // the whole family is many — father smiles, hand on chest, thanks him and declines
  let s = home(t, 1.0, 900, 1150, '');
  const people = byY([
    [1600, D('owner', live(t, 14, { x: 1220, y: 1600, s: 0.42, turn: -0.4, look: [-0.6, 0], smile: 0.7, armL: { a: 70, e: -30, hand: 'open' } }))],
    [1610, D('father', live(t, 2, { x: 930, y: 1610, s: 0.43, turn: 0.4, look: [0.6, 0], smile: 0.75, smileEyes: 0.4, open: t < 34 ? talk(t, 2, 0.4) : 0, tilt: Math.sin(t * 3) * 2, armR: { a: 20, e: -130, hand: 'open' } }))],
    [1560, D('uncle1', live(t, 10, { x: 760, y: 1560, s: 0.38, turn: 0.3, look: [0.6, 0], smile: 0.6 }))],
    [1550, D('mother', live(t, 4, { x: 620, y: 1550, s: 0.35, turn: 0.3, look: [0.6, 0], smile: 0.6 }))],
    [1545, D('aunt1', live(t, 11, { x: 500, y: 1545, s: 0.34, look: [0.5, 0], smile: 0.55 }))],
    [1540, D('uncle2', live(t, 7, { x: 390, y: 1540, s: 0.37, look: [0.5, 0], smile: 0.55 }))],
    [1538, D('aunt2', live(t, 13, { x: 280, y: 1538, s: 0.33, look: [0.5, 0], smile: 0.5 }))],
    [1580, D('hind', live(t, 1, { x: 820, y: 1580, s: 0.37, turn: 0.3, look: [0.7, 0], smile: 0.7 }))],
    [1590, D('sister', live(t, 6, { x: 700, y: 1590, s: 0.3, look: [0.6, -0.1], smile: 0.75 }))],
    [1595, D('cousinA', live(t, 12, { x: 560, y: 1595, s: 0.28, look: [0.6, -0.1], smile: 0.7 }))],
    [1592, D('cousinB', live(t, 13, { x: 440, y: 1592, s: 0.27, look: [0.6, -0.1], smile: 0.7 }))],
    [1598, D('cousinC', live(t, 15, { x: 330, y: 1598, s: 0.29, look: [0.6, -0.1], smile: 0.7 }))],
    [1605, G.draw('g1', { x: 1360, y: 1650, s: 0.3, dir: -1, dirt: 0.5, head: 8, breathe: t, tag: 'e1' })],
  ]);
  s += cam([900, 1150, 1.0], people, 1);
  return s + grade({ warm: 0.15, leak: 0.25 });
});
/* ============ 09 goodbye — the convoy continues; he waves, goats beside him (35.04 – 36.46) */
shot(35.04, 36.46, (t, u) => {
  const d = (t - 35.04) * 360;
  let s = home(t, 1.05, 600, 1200, '');
  s += cam([600, 1200, 1.05], D('owner', live(t, 14, { x: 430, y: 1500, s: 0.36, turn: 0.2, look: [0.6, 0], smile: 0.85, armL: { a: 160, e: 20 + Math.sin(t * 8) * 18, hand: 'open' } })) + G.draw('g1', { x: 300, y: 1520, s: 0.24, dirt: 0.5, head: 10, breathe: t, tag: 'w1' }) + G.draw('g2', { x: 560, y: 1525, s: 0.23, dir: -1, dirt: 0.5, head: 12, breathe: t + 1, tag: 'w2' }), 1);
  s += cam([600, 1200, 1.05], S.CARS.map((c, i) => V.car(c.kind, { x: 720 + i * 330 - d - 0, y: 1720, s: 0.42, color: c.color, id: 'gb' + i, heads: c.heads, t, dist: d, moving: true })).join(''), 1);
  return s + grade({ warm: 0.16, leak: 0.3 });
});

/* ============ 10 Hind in the car, thinking (36.46 – 40.78) */
shot(36.46, 40.78, (t, u) => S.interior(t, { sky: 'sky_gold', smile: kf(t, [[36.5, 0.5], [38.5, 0.3]]), look: [0.85, -0.1], brow: 0.15, turn: 0.5, tilt: kf(t, [[36.5, 0], [40.7, 3]]) }) + `<g opacity="0.3">${dust(t, 10)}</g>` + grade({ warm: 0.2, leak: 0.45, tint: '#ffa050' }));

/* ---- flashbacks: reuse the actual EP01 frames inside a soft sepia memory frame over Hind's reflection */
function flash(t, t0, t1, ep1t, label, o = {}) {
  const k = ease((t - t0) / 0.35) * (1 - ease((t - (t1 - 0.3)) / 0.3));
  if (K.VIEW.on) { // 16:9: the EP01 moment fills a wide soft-edged panel over the dimmed car interior
    const V = { ...K.VIEW }, pw = V.w * 0.9, ph = V.h * 0.8, px = V.x + (V.w - pw) / 2, py = V.y + V.h * 0.04;
    const inner = require('./land').embed('ep1', EP1, ep1t + (t - t0) * (o.rate ?? 0.6), px, py, pw, ph);
    const base = S.interior(t, { sky: 'sky_gold', smile: 0.15, look: [0.85, -0.15], brow: 0.35, turn: 0.5, tilt: 3 });
    return `<rect width="1080" height="1920" fill="#120b05"/><g opacity="0.55">${base}</g><rect width="1080" height="1920" fill="#1d1208" opacity="0.35"/>` + memory(inner, k, { x: px, y: py, w: pw, h: ph, raw: true, sepia: 0.55, id: 'fb' + Math.round(t0 * 10) })
      + (label ? `<g opacity="${(k * 0.95).toFixed(3)}">${arabic(label, V.x + V.w / 2, V.y + V.h - 40, 58, { fill: '#fff6e0', filter: 'textGlow' })}</g>` : '');
  }
  const inner = K.portrait(() => EP1.frame(ep1t + (t - t0) * (o.rate ?? 0.6)));
  const base = S.interior(t, { sky: 'sky_gold', smile: 0.15, look: [0.85, -0.15], brow: 0.35, turn: 0.5, tilt: 3 });
  return `<g opacity="0.55">${base}</g><rect width="1080" height="1920" fill="#1d1208" opacity="0.35"/>` + memory(inner, k, { x: 60, y: 230, w: 960, h: 1380, scale: lerp(1.04, 1.0, clamp((t - t0) / (t1 - t0))), sepia: 0.55, id: 'fb' + Math.round(t0 * 10) })
    + (label ? `<g opacity="${(k * 0.95).toFixed(3)}">${arabic(label, 540, 1740, 64, { fill: '#fff6e0', filter: 'textGlow' })}</g>` : '');
}
/* ============ 11 «لو لقوا مكان حلو» — crowded spots (40.78 – 43.1) */
shot(40.78, 43.1, (t) => flash(t, 40.78, 43.1, 31.0, 'لو لقوا مكان حلو…') + grade({ warm: 0.14, vig: 0.6 }));
/* ============ 12 «لو المي نظيف» (43.1 – 44.92) */
shot(43.1, 44.92, (t) => flash(t, 43.1, 44.92, 45.2, 'لو المي نظيف…') + grade({ warm: 0.14, vig: 0.6 }));
/* ============ 13 «لو ما كانت حشرات» (44.92 – 46.92) */
shot(44.92, 46.92, (t) => flash(t, 44.92, 46.92, 43.4, 'لو ما كانت حشرات…') + grade({ warm: 0.14, vig: 0.6 }));
/* ============ 14 …they would never have taken this road (46.92 – 50.4) */
shot(46.92, 50.4, (t, u) => {
  // the winding road seen from above; the convoy's route bends towards the field
  const s = cam([540, 960, kf(t, [[46.92, 1.25], [50.4, 1.0]])], S.aerial(t, lerp(0.45, 0.85, u)), 1);
  return `<g style="filter:sepia(0.35)">${s}</g>` + grade({ warm: 0.16, leak: 0.3, vig: 0.55 });
});
/* ============ 15 …and the goats would still be stuck (50.4 – 53.86) */
shot(50.4, 53.86, (t, u) => {
  // the field without anyone passing: alone in the mud as the sun goes down
  const goats = S.stuckGoat('g1', 400, 1585, 0.55, t, { tag: 'h1', head: 6, struggle: 0.4, look: -0.3 }) + S.stuckGoat('g2', 740, 1570, 0.52, t, { dir: -1, ph: 1, tag: 'h2', head: 8, struggle: 0.4 });
  const s = S.mudSite(t, { z: kf(t, [[50.4, 1.0], [53.86, 1.2]]), cx: 560, cy: 1400, goats });
  return `<g style="filter:sepia(0.45) saturate(0.8) brightness(0.98)">${s}</g>` + `<rect width="1080" height="1920" fill="#2a1a40" opacity="0.18"/>` + grade({ warm: 0.05, vig: 0.85 }) + fade(0.05 + 0.2 * ease((t - 52.8) / 1.0));
});
/* ============ 16 «سبحان الله» — Hind's soft smile (53.86 – 55.14) */
shot(53.86, 55.14, (t, u) => {
  let s = `<rect width="1080" height="1920" fill="#7a6650"/>` + cam([540, 960, 1.2], layer('sky_gold', -400, -300, 1.4), 1).replace('<image', '<image filter="url(#blur8)"');
  s += D('hind', live(t, 1, { x: 520, y: 3250, s: 1.75, turn: 0.25, look: [0.35, -0.2], smile: kf(t, [[53.86, 0.3], [54.8, 0.8]]), smileEyes: kf(t, [[53.86, 0.1], [54.8, 0.6]]), tilt: 3, blink: t > 54.3 && t < 54.7 ? 0.6 : blink(t, 3) }));
  return s + rays(t, 980, -60, 0.18) + grade({ warm: 0.22, leak: 0.5, tint: '#ffa050' });
});
/* ============ 17 small things were the cause — the chain of moments (55.14 – 59.9) */
shot(55.14, 59.9, (t, u) => {
  let s = `<rect width="1080" height="1920" fill="#2a1d14"/><rect width="1080" height="1920" fill="url(#leak)" opacity="0.5"/>`;
  const items = [[31.0, 'الزحمة'], [43.6, 'الحشرات'], [45.6, 'المي'], [56.0, 'الطريق'], [67.0, 'المعزايتين']];
  const L16 = K.VIEW.on, V = { ...K.VIEW };
  // portrait: a zig-zag down the frame; 16:9: a wave across the frame (read right-to-left, like the story)
  const pos = L16 ? [0.86, 0.66, 0.5, 0.33, 0.13].map((fx, i) => [V.x + V.w * fx, V.y + V.h * (i % 2 ? 0.62 : 0.34)]) : [[250, 330], [770, 560], [260, 860], [780, 1150], [520, 1520]];
  // golden thread linking each moment to the next
  let path = `M${pos[0][0]},${pos[0][1]}`;
  for (let i = 1; i < pos.length; i++) path += L16 ? ` C${pos[i - 1][0] - 120},${pos[i - 1][1]} ${pos[i][0] + 120},${pos[i][1]} ${pos[i][0]},${pos[i][1]}` : ` C${pos[i - 1][0]},${pos[i - 1][1] + 160} ${pos[i][0]},${pos[i][1] - 160} ${pos[i][0]},${pos[i][1]}`;
  const prog = clamp((t - 55.4) / 3.4);
  s += `<path d="${path}" stroke="#f2cf86" stroke-width="5" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1 - prog).toFixed(4)}" opacity="0.85" filter="url(#textGlow)"/>`;
  items.forEach(([et, label], i) => {
    const k = ease((t - 55.3 - i * 0.7) / 0.4);
    if (k <= 0) return;
    const [x, y] = pos[i], w = L16 ? V.w * (i === 4 ? 0.24 : 0.2) : (i === 4 ? 560 : 420), h = L16 ? w * 9 / 16 : w * 0.62;
    const inner = L16 ? require('./land').embed('ep1', EP1, et + (t - 55.14) * 0.4, x - w / 2, y - h / 2, w, h) : K.portrait(() => EP1.frame(et + (t - 55.14) * 0.4));
    s += memory(inner, k, { x: x - w / 2, y: y - h / 2, w, h, raw: L16, sepia: i === 4 ? 0.15 : 0.5, id: 'ch' + i, scale: lerp(0.9, 1, k) });
    s += `<g opacity="${k.toFixed(3)}">${arabic(label, x, y + h / 2 + (L16 ? 46 : 52), L16 ? 36 : 40, { fill: '#fbe6bd', filter: 'textGlow' })}</g>`;
  });
  return s + grade({ warm: 0.12, vig: 0.5 });
});
/* ============ 18 a whole family guided to save two of His creatures (59.9 – 68.3) */
shot(59.9, 63.8, (t, u) => {
  const s = cam([540, 960, kf(t, [[59.9, 1.0], [63.8, 1.2]])], S.aerial(t, lerp(0.2, 0.7, u), { sky: 'gold' }), 1);
  return s + rays(t, 900, -80, 0.2) + grade({ warm: 0.22, leak: 0.45, tint: '#ffa050' });
});
shot(63.8, 68.3, (t, u) => {
  // at the owner's home: the two goats, clean again, grazing beside him in the evening light
  let s = `<rect width="1080" height="1920" fill="#c4b48c"/>` + cam([700, 1200, kf(t, [[63.8, 1.1], [68.3, 1.25]])], layer('sky_gold', -700, -500) + layer('owner_home', -360, 0) +
    D('owner', live(t, 14, { x: 860, y: 1560, s: 0.48, turn: -0.3, look: [-0.6, 0.6], smile: 0.85, smileEyes: 0.5, armR: { a: 38, e: -30, hand: 'open' } })) +
    G.draw('g1', { x: 620, y: 1600, s: 0.42, dirt: 0.1, head: lerp(-30, -10, (Math.sin(t * 0.8) + 1) / 2), breathe: t, blink: blink(t, 4), tail: Math.sin(t * 5), tag: 'i1' }) +
    G.draw('g2', { x: 420, y: 1640, s: 0.4, dir: 1, dirt: 0.1, head: -25, mouth: (Math.sin(t * 4) + 1) * 0.2, breathe: t + 1, blink: blink(t, 6), tag: 'i2', walk: walk(t, 0.5), walkAmp: 0.3 }), 1);
  return s + rays(t, 950, -80, 0.18) + grade({ warm: 0.24, leak: 0.45, tint: '#ffa050' });
});
/* ============ 19 since that day, Hind sees changed plans differently (68.3 – 73.16) */
shot(68.3, 73.16, (t, u) => S.interior(t, { sky: 'sky_gold', speed: 160, smile: kf(t, [[68.3, 0.4], [71, 0.65]]), smileEyes: 0.3, look: [0.6, -0.25], turn: 0.42, tilt: 2, brow: 0 }) + rays(t, 1000, 200, 0.14) + grade({ warm: 0.24, leak: 0.5, tint: '#ffa050' }));
/* ============ 20 «يمكن مرات الله يغير طريقك…» — the convoy at a bend of the road (73.16 – 80.4) */
shot(73.16, 80.4, (t, u) => {
  const d = (t - 73.16) * 300 + 2000;
  const cars = S.convoySide(t, d, [lerp(820, 940, u), lerp(300, 420, u), lerp(-220, -100, u), lerp(-760, -640, u)], 1500, 0.46);
  return S.roadTrack(t, d, { cars, sky: 'sky_gold' }) + `<rect width="1080" height="1920" fill="#ff9a40" opacity="0.12" style="mix-blend-mode:multiply"/>` + rays(t, 950, -60, 0.2) + N.birds(t, 0, 300, 6, 3, 1.1) + grade({ warm: 0.26, leak: 0.5, tint: '#ffa050' });
});
/* ============ 21 not every delay is bad (80.4 – 84.38) */
shot(80.4, 84.38, (t, u) => S.interior(t, { sky: 'sky_gold', speed: 140, smile: 0.7, smileEyes: 0.45, look: [0.75, -0.2], turn: 0.48, tilt: 3 }) + rays(t, 1000, 200, 0.16) + grade({ warm: 0.26, leak: 0.55, tint: '#ffa050' }));
/* ============ 22 we see a small part — God knows the whole story (84.38 – 89.9): pull back from a detail to the whole valley */
shot(84.38, 89.9, (t, u) => {
  const z = kf(t, [[84.38, 3.2], [89.9, 1.0]], easeInOut);
  const cx = lerp(610, 540, easeInOut(u)), cy = lerp(1500, 960, easeInOut(u));
  let s = cam([cx, cy, z], S.vista(t, { sky: 'sky_gold', village: true, vx: -600, vy: 960, vk: 0.7 }) + `<path d="M-200,1650 C200,1560 500,1600 800,1540 C1000,1500 1200,1520 1400,1470" stroke="#8a8478" stroke-width="22" fill="none"/>` + S.CARS.map((c, i) => V.car(c.kind, { x: 540 + i * 34 + (t - 84) * 6, y: 1572 - i * 4, s: 0.03, color: c.color, id: 'tv' + i, heads: [], t, dist: t * 30, moving: true })).join(''), 1);
  return s + rays(t, 900, -60, 0.18) + N.birds(t, 0, 380, 5, 3, 1.0) + grade({ warm: 0.26, leak: 0.5, tint: '#ffa050' });
});
/* ============ 23 how beautiful are God's arrangements — golden valley (89.9 – 93.6) */
shot(89.9, 93.6, (t, u) => {
  return S.vista(t, { sky: 'sky_gold', px: lerp(0, 160, u), py: -60, z: 1.04, village: true, vx: -600, vy: 960, vk: 0.7 }) + `<circle cx="880" cy="520" r="160" fill="url(#sunGlow)" opacity="0.7"/>` + rays(t, 880, 420, 0.24) + N.birds(t, 0, 420, 5, 3, 1.0) + `<g opacity="0.35">${dust(t, 14)}</g>` + grade({ warm: 0.28, leak: 0.55, tint: '#ffa050' });
}, { xf: 0.5 });
/* ============ 24 the closing message (93.6 – end) */
shot(93.6, DUR + 0.5, (t, u) => {
  const k = ease((t - 93.6) / 0.9);
  let s = `<g style="filter:blur(${f(6 * k)}px) brightness(${f(1 - 0.35 * k)})">${S.vista(t, { sky: 'sky_gold', px: 160 + (t - 93.6) * 20, py: -60, z: 1.04, village: true, vx: -600, vy: 960, vk: 0.7 })}<circle cx="880" cy="520" r="160" fill="url(#sunGlow)" opacity="0.7"/></g>`;
  s += grade({ warm: 0.28, leak: 0.4, tint: '#ffa050' }) + `<rect width="1080" height="1920" fill="#1f1308" opacity="${f(0.35 * k)}"/>`;
  const l = (i) => ease((t - 93.75 - i * 0.55) / 0.7);
  s += `<g filter="url(#textGlow)">${arabic('قد يغيّر الله طريقك،', 540, 820, 92, { fill: '#fffaf0', op: l(0) })}${arabic('لا لينقذك أنت،', 540, 960, 92, { fill: '#fffaf0', op: l(1) })}${arabic('بل ليجعلك سبباً', 540, 1100, 92, { fill: '#ffe7b0', op: l(2) })}${arabic('في نجاة غيرك.', 540, 1230, 92, { fill: '#ffe7b0', op: l(3) })}</g>`;
  s += `<path d="M400,1300 L680,1300" stroke="#f3d9a4" stroke-width="3" opacity="${f(0.8 * l(3))}"/>`;
  return s + fade(ease((t - 99.55) / 0.42) * 0.85);
});

module.exports = { frame: TL.frame, shots: TL.shots, DUR, name: 'EP02' };
