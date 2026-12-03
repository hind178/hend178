// Episode 03 — "Friendship is more important than adventure": shots locked to tools/script.json.
const K = require('./scenes/kit');
const { cam, bg, extra, chatter, blink, idle, lip, grade, dust, rays, fade, kf, clamp, lerp, ease, easeInOut } = K;
const P3 = require('./scenes/props3');
const hind = require('./characters/hind'), loreen = require('./characters/loreen'), lizette = require('./characters/lizette');
const DUR = 119.170563;

const live = (t, seed) => ({ ...idle(t, seed), blink: blink(t, seed) });
const H = (p, o) => hind.draw(p, o), LO = (p, o) => loreen.draw(p, { noBag: true, ...o }), LOB = (p, o) => loreen.draw(p, o), LI = (p, o) => lizette.draw(p, o);
const walkP = (t, sp = 0.95) => t * Math.PI * 2 * sp;
const faceY = (sy, s) => sy + 1540 * s;
const chatMouth = (t, ph) => Math.max(0, Math.sin(t * 9 + ph) * Math.sin(t * 2.3 + ph)) * 0.45;
const GRIP = { a: 4, e: -152, fs: 0.55, hand: 'grip' };
const LAP = { a: 2, e: -38, fs: 0.75 };
const HOLD = { a: -8, e: -138, fs: 0.6, hand: 'grip' };           // gripping the restraint bar at the chest
const shots = [];
const shot = (a, b, render, xf = 0) => shots.push({ a, b, render, xf });

/* the ride's motion programme (arm angle in degrees; 180 = gondola at the top, inverted) */
function rideAng(t) {
  if (t < 26.4) return 0;
  if (t < 36.0) return kf(t, [[26.4, 0], [29.2, 150], [30.8, 180], [33.3, 180], [35.0, 360]]) % 360;   // demo cycle (other riders)
  if (t < 59.17) return 0;
  return kf(t, [[59.17, 0], [62.4, 165], [63.4, 180], [65.8, 180], [69.5, 380], [73.5, 560], [76.4, 690], [77.6, 720]]) % 360;
}
const sky = (roll, shift = 0) => `<g transform="rotate(${roll.toFixed(2)} 540 960)"><g transform="translate(540,960) scale(1.9) translate(-540,${-560 + shift})">${bg('park')}</g></g>`;
const wind = (t, amt) => amt > 0.02 ? `<g opacity="${(amt * 0.5).toFixed(2)}" stroke="#ffffff" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => { const y = (i * 151 + t * 2400) % 2000 - 40, x = (i * 263) % 1080; return `<path d="M${x},${y.toFixed(0)} l0,${(90 + (i % 4) * 30)}" stroke-width="${2 + (i % 3)}"/>`; }).join('')}</g>` : '';

/** gondola close-up: three seated riders, restraints; roll = camera/gondola roll in degrees */
function gondola(t, roll, P, close = 1) {
  const seatY = 1560;
  const riders = LI({ x: 210, y: 2460, s: 0.9, sit: true, ...live(t, 4), ...P.liz })
    + H({ x: 540, y: 2470, s: 0.9, sit: true, ...live(t, 1), ...P.hind }, { noBag: true })
    + LO({ x: 870, y: 2475, s: 0.9, sit: true, ...live(t, 3), ...P.lor });
  return `<g transform="rotate(${roll.toFixed(2)} 540 1250)">${P3.seatsBack(540, seatY, 0.82)}${riders}${P3.restraints(540, 1760, 0.8, close)}${P3.gondolaFront(540, seatY, 1180)}</g>`;
}

/* 01 — flash-forward: Loreen screaming to be let down */
shot(0, 4.6, (t) => {
  if (t < 2.3) {
    const a = 180 + Math.sin(t * 2.2) * 12;
    return cam([540, 960, kf(t, [[0, 1.0], [2.3, 1.1]])], bg('park', { blur: 2 }) + P3.ride(540, 620, 0.78, a, 0, { t }), 1) + wind(t, 0.6) + grade({ warm: 0.06, vig: 0.6 }) + fade(1 - t / 0.4);
  }
  const roll = 165 + Math.sin(t * 2.4) * 10;
  return sky(roll, Math.sin(t * 3) * 60) + gondola(t, Math.sin(t * 2.2) * 10, {
    liz: { turn: 0.2, smile: 0.9, open: 0.5, smileEyes: 0.6, armR: HOLD, armL: HOLD },
    hind: { turn: 0.45, look: [1, 0], worry: 0.7, brow: 0.5, smile: -0.1, armR: HOLD, armL: HOLD },
    lor: { turn: -0.1, blink: 1, worry: 1, brow: 0.6, open: 0.75, mouthO: 0.5, smile: -0.3, armR: HOLD, armL: HOLD } }) + wind(t, 0.8) + grade({ warm: 0.04, vig: 0.65 });
});

/* 02 — Hind wishes she could turn back time five minutes */
shot(4.6, 9.6, (t) => {
  const s = lerp(2.5, 2.75, (t - 4.6) / 5);
  const clock = `<g transform="translate(540,620) rotate(${(-(t - 4.6) * 140).toFixed(1)})" opacity="${(0.18 * Math.sin(Math.PI * clamp((t - 5.2) / 4))).toFixed(3)}"><circle r="330" fill="none" stroke="#fff" stroke-width="10"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0,-300 L0,-270" stroke="#fff" stroke-width="10" transform="rotate(${i * 30})"/>`).join('')}<path d="M0,0 L0,-220" stroke="#fff" stroke-width="12"/><path d="M0,0 L140,0" stroke="#fff" stroke-width="12"/></g>`;
  return sky(170 + Math.sin(t * 2) * 8, Math.sin(t * 2.6) * 40) + `<g filter="url(#blur4)">${LO({ x: 1080, y: faceY(1000, 2.3), s: 2.3, blink: 1, worry: 1, open: 0.6, mouthO: 0.4, turn: -0.3 })}</g>`
    + H({ x: 470, y: faceY(860, s), s, ...live(t, 1), turn: 0.4, look: [1, 0], worry: kf(t, [[4.6, 0.6], [6.5, 0.95]]), brow: 0.4, smile: -0.15, tilt: Math.sin(t * 2) * 3 }, { noBag: true })
    + clock + wind(t, 0.5) + grade({ warm: 0.03, tint: '#7f8fc0', vig: 0.7 });
}, 0.25);

/* 03 — the last day: the university takes everyone to the amusement park */
shot(9.6, 13.4, (t) => {
  const u = (t - 9.6) / 3.8;
  const c = [540, lerp(820, 1000, u), lerp(1.0, 1.08, u)];
  const ph = walkP(t, 0.95);
  return cam(c, bg('park'), 0.6) + cam(c, P3.ride(980, 470, 0.42, 0, 0, { t }), 0.65)
    + cam(c, chatter('e1', 'R', 110, 1560, 0.3, t, 0) + chatter('e5', 'L', 190, 1566, 0.3, t, 1) + chatter('e6', 'R', 960, 1570, 0.3, t, 2), 0.85)
    + cam(c, LI({ x: 330, y: lerp(1650, 1860, u), s: lerp(0.4, 0.52, u), walk: ph + 1, walkAmp: 0.9, ...live(t, 4), turn: 0.3, smile: 0.9, look: [0.5, -0.4] })
      + H({ x: 540, y: lerp(1660, 1875, u), s: lerp(0.4, 0.53, u), walk: ph + 2, walkAmp: 0.9, ...live(t, 1), turn: 0, smile: 0.8, look: [0, -0.5], armL: GRIP })
      + LOB({ x: 750, y: lerp(1665, 1880, u), s: lerp(0.41, 0.54, u), walk: ph, walkAmp: 0.9, ...live(t, 3), turn: -0.3, smile: 0.8, look: [-0.4, -0.3] }))
    + rays(t, 300, -100, 0.25) + dust(t) + grade({ warm: 0.1, leak: 0.35 });
}, 0.35);

/* 04 — as a little girl, Hind was afraid of many things (memory photo) */
shot(13.4, 19.1, (t) => {
  const inner = bg('bokeh_warm') + H({ x: 540, y: faceY(980, 2.4), s: 2.4, ...live(t, 1), turn: -0.25, look: [-0.8, 0.15], worry: 0.85, brow: 0.6, smile: -0.2, tilt: -4 }, { noBag: true });
  const k = ease((t - 13.4) / 0.6);
  return `<rect width="1080" height="1920" fill="#2a2018"/>` + `<g opacity="${k.toFixed(3)}" transform="translate(540,960) rotate(${(-2 + (t - 13.4) * 0.3).toFixed(2)}) scale(${(0.96 + (t - 13.4) * 0.008).toFixed(3)}) translate(-540,-960)">${P3.photoFrame(inner)}</g>`
    + dust(t, 14, 5, '#ffe6b8') + grade({ warm: 0.2, tint: '#d9a66a', vig: 0.75 });
}, 0.35);

/* 05 — grown up, she loves adventures and trying everything new */
shot(19.1, 26.2, (t) => {
  const mid = kf(t, [[19.1, 280], [26.2, 700]], (u) => u);
  const ph = walkP(t, 0.9);
  const c = [mid, 980, 1.05];
  return cam(c, bg('park'), 0.5) + cam(c, P3.ride(1100, 470, 0.42, 0, 0, { t }), 0.55)
    + cam(c, chatter('e3', 'L', 60, 1560, 0.3, t, 0) + chatter('e4', 'R', 1180, 1556, 0.3, t, 1), 0.8)
    + cam(c, LI({ x: mid - 250, y: 1840, s: 0.52, walk: ph + 1, walkAmp: 0.85, ...live(t, 4), turn: 0.4, smile: 0.9, open: chatMouth(t, 1) })
      + H({ x: mid, y: 1860, s: 0.53, walk: ph + 2, walkAmp: 0.85, ...live(t, 1), turn: kf(t, [[19.2, 0.2], [21, 0.5], [23, -0.3], [25, 0.5]]), look: [kf(t, [[21, 1], [23, -1], [25, 1]]), -0.5], smile: kf(t, [[19.2, 0.5], [21.5, 0.95]]), smileEyes: kf(t, [[21, 0], [22, 0.4]]), brow: 0.4, armL: GRIP })
      + LOB({ x: mid + 250, y: 1866, s: 0.54, walk: ph, walkAmp: 0.85, ...live(t, 3), turn: -0.3, smile: 0.75, look: [-0.4, 0] }))
    + rays(t) + dust(t) + grade({ warm: 0.1, leak: 0.35 });
}, 0.3);

/* 06 — the giant ride: rises, flips riders upside down, holds them in the air, then drops */
shot(26.2, 36.2, (t) => {
  if (t < 35.0) {
    const c = kf(t, [[26.2, [540, 1500, 1.25]], [28.5, [540, 1050, 1.0]], [35, [540, 900, 1.06]]]);
    return cam(c, `<g transform="translate(540,1400) scale(1.25,1) translate(-540,-1400)">${bg('park')}</g>`, 0.5)
      + cam(c, P3.ride(540, 620, 0.78, rideAng(t), 0, { t }))
      + cam(c, extra('e2_A_L', 140, 1880, 0.5, { t, bob: true }) + extra('e6_A_R', 950, 1890, 0.5, { t, bob: true, ph: 1 }), 1.15)
      + rays(t, 900, -100, 0.22) + grade({ warm: 0.08, vig: 0.55 });
  }
  return cam([540, 980, 1.0], bg('park', { blur: 4 }), 0.5)
    + LI({ x: 260, y: 2300, s: 1.0, ...live(t, 4), turn: 0.4, look: [1, 0], smile: 0.95, smileEyes: 0.4, brow: 0.5 })
    + H({ x: 540, y: 2310, s: 1.0, ...live(t, 1), turn: -0.4, look: [-1, 0], smile: 0.95, brow: 0.5, smileEyes: 0.3, armL: GRIP })
    + LOB({ x: 830, y: 2330, s: 1.03, ...live(t, 3), turn: 0.1, look: [0.2, -0.9], worry: 0.7, smile: 0, brow: 0.4 })
    + grade({ warm: 0.1 });
}, 0.3);

/* 07 — «لورين! يلا نجربها!» */
shot(36.2, 42.0, (t) => {
  const pt = ease((t - 39.2) / 0.4);
  const s = lerp(1.25, 1.33, (t - 36.2) / 5.8);
  return bg('park', { blur: 6, x: -235 })
    + `<g filter="url(#blur8)">${LOB({ x: 1080, y: faceY(1080, 1.3), s: 1.3, turn: -0.4, worry: 0.6, smile: 0.05 })}</g>`
    + H({ x: 520, y: faceY(820, s), s, ...live(t, 1), turn: kf(t, [[36.2, 0.2], [38.4, 0.45]]), look: [kf(t, [[36.2, 0.2], [38.6, 1]]), kf(t, [[36.2, -0.6], [38.6, 0]])], smile: 0.95, brow: 0.55, smileEyes: 0.2, open: lip(t, 38.82, 41.43) * 0.85,
      armR: { a: 6 + pt * 150, e: -6 + pt * 6, hand: pt > 0.3 ? 'point' : 'relaxed' }, armL: GRIP })
    + dust(t, 14) + grade({ warm: 0.1, leak: 0.3 });
}, 0.3);

/* 08 — Loreen: «والله آني أخاف من هالألعاب، ما أگدر!» */
shot(42.0, 48.0, (t) => {
  const s = lerp(1.3, 1.38, (t - 42) / 6);
  const shake = Math.sin((t - 46.3) * 10) * 0.2 * clamp((t - 46.3) / 0.2) * (1 - ease((t - 47.6) / 0.3));
  return bg('park', { blur: 6, x: -60 })
    + LO({ x: 560, y: faceY(820, s), s, ...live(t, 3), turn: -0.2 + shake, look: [kf(t, [[42, 0.2], [43, -0.6]]), kf(t, [[42, -0.8], [43.2, 0.1]])], worry: kf(t, [[42, 0.4], [43.5, 0.95]]), brow: 0.35, smile: kf(t, [[42, 0.1], [44, -0.2], [46.5, 0.05]]), open: lip(t, 43.4, 47.77) * 0.75,
      armL: { a: -12, e: -150, fs: 0.55, hand: 'open', hr: 30 }, armR: { a: 6 + ease((t - 46) / 0.4) * 30, e: -6 - ease((t - 46) / 0.4) * 40, hand: 'open', hr: -30 } })
    + grade({ warm: 0.08 });
}, 0.3);

/* 09 — Hind & Lizette encourage her; after some attempts, Loreen agrees */
shot(48.0, 54.6, (t) => {
  const enc = Math.sin(t * 5) * 0.5 + 0.5;
  const agree = ease((t - 51.2) / 0.8);
  const nod = t > 51.3 && t < 52.6 ? Math.sin((t - 51.3) * 9) * 3 : 0;
  const go = clamp((t - 52.9) / 1.7);
  const c = [540, 980, kf(t, [[48, 1.0], [54.6, 1.08]])];
  const ph = walkP(t);
  return cam(c, bg('park', { blur: 3 }), 0.5) + cam(c, P3.ride(560, 330, 0.62, 0, 0, { t }), 0.7)
    + cam(c, LI({ x: 240 + go * 120, y: 1880, s: 0.6, ...live(t, 4), walk: ph + 1, walkAmp: go > 0 && go < 1 ? 0.8 : 0, turn: 0.45, look: [1, 0], smile: 0.95, brow: 0.5, open: t < 52.8 ? chatMouth(t, 1) : 0,
        armR: { a: 20 + enc * 10, e: 40, hand: 'open' }, armL: { a: 20 + enc * 10, e: 40, hand: 'open' } })
      + H({ x: 520 + go * 100, y: 1890, s: 0.6, ...live(t, 1), walk: ph + 2, walkAmp: go > 0 && go < 1 ? 0.8 : 0, turn: 0.45, look: [1, 0], smile: 0.9, brow: 0.4, open: t < 52.8 ? chatMouth(t, 3) : 0,
        armR: { a: 6, e: -6 }, armL: t < 52.8 ? { a: 40, e: -50 + enc * 20, hand: 'open', hr: -30 } : GRIP })
      + LOB({ x: 820 + go * 60, y: 1900, s: 0.62, ...live(t, 3), walk: ph, walkAmp: go > 0 && go < 1 ? 0.7 : 0, turn: kf(t, [[48, -0.4], [50.5, -0.2], [51, 0.1], [51.6, -0.45]]), look: [kf(t, [[50.5, -1], [51, 0.2], [51.6, -1]]), kf(t, [[50.5, 0], [51, -0.8], [51.6, 0]])],
        worry: lerp(0.75, 0.4, agree), smile: lerp(-0.1, 0.35, agree), tilt: nod }))
    + grade({ warm: 0.1, leak: 0.25 });
}, 0.3);

/* 10 — she sits beside Hind; the restraints lock */
shot(54.6, 58.6, (t) => {
  const close = easeInOut(clamp((t - 55.6) / 1.0));
  return sky(0, 0) + gondola(t, 0, {
    liz: { turn: 0.3, smile: 0.95, smileEyes: 0.4, brow: 0.4, armR: close > 0.8 ? HOLD : LAP, armL: close > 0.8 ? HOLD : LAP },
    hind: { turn: kf(t, [[54.6, 0.1], [56.9, 0.45]]), look: [kf(t, [[56.9, 0], [57.2, 1]]), 0], smile: kf(t, [[54.6, 0.7], [57.3, 0.85]]), brow: 0.3, armR: close > 0.8 ? HOLD : LAP, armL: close > 0.8 ? HOLD : LAP },
    lor: { turn: -0.25, look: [-0.4, kf(t, [[54.6, -0.4], [56.2, 0.6]])], worry: 0.8, brow: 0.3, smile: -0.05, armR: close > 0.6 ? HOLD : LAP, armL: close > 0.6 ? HOLD : LAP } }, close)
    + grade({ warm: 0.08, vig: 0.55 });
}, 0.3);

/* 11 — the ride starts; Loreen begins to scream */
shot(58.6, 64.2, (t) => {
  if (t < 61.3) {
    const c = kf(t, [[58.6, [540, 1150, 1.15]], [61.3, [540, 800, 1.0]]]);
    return cam(c, bg('park'), 0.5) + cam(c, P3.ride(540, 620, 0.78, rideAng(t), 0, { t })) + wind(t, 0.2) + grade({ warm: 0.08, vig: 0.55 });
  }
  const a = rideAng(t), roll = a * 0.5;
  const scream = ease((t - 61.6) / 0.4);
  return sky(-a, Math.sin(t) * 80) + gondola(t, Math.sin(t * 3) * 4, {
    liz: { turn: 0.15, smile: 0.95, open: 0.5, smileEyes: 0.7, brow: 0.5, armR: HOLD, armL: HOLD },
    hind: { turn: 0.1, smile: 0.85, open: 0.35, brow: 0.6, smileEyes: 0.3, armR: HOLD, armL: HOLD },
    lor: { turn: -0.1, blink: scream > 0.5 ? 1 : 0, worry: 1, brow: 0.6, open: 0.75 * scream, mouthO: 0.5 * scream, smile: -0.3, armR: HOLD, armL: HOLD } }) + wind(t, 0.7) + grade({ warm: 0.05, vig: 0.65 });
}, 0.2);

/* 12 — «نزّلوني! نزّلوني!» (inverted, held in the air) */
shot(64.2, 69.0, (t) => {
  const a = rideAng(t);
  if (t > 66.2 && t < 67.6) {
    const c = [540, 900, 1.0];
    return cam(c, bg('park'), 0.5) + cam(c, P3.ride(540, 620, 0.78, a, 0, { t })) + wind(t, 0.5) + grade({ warm: 0.05, vig: 0.6 });
  }
  const s = 2.3;
  return sky(-a + Math.sin(t * 2) * 6, Math.sin(t * 2) * 60)
    + `<g transform="rotate(${(Math.sin(t * 2.4) * 6).toFixed(2)} 540 960)">
      ${LO({ x: 540, y: faceY(860, s), s, ...live(t, 3), blink: 1, worry: 1, brow: 0.7, smile: -0.35, open: Math.max(0.35, lip(t, 64.34, 68.37)), mouthO: 0.3, armR: HOLD, armL: HOLD })}
      ${P3.restraints(540, 2470, 2.2, 1, 1)}</g>`
    + wind(t, 0.9) + grade({ warm: 0.03, tint: '#7f8fc0', vig: 0.7 });
}, 0.15);

/* 13 — Hind: «لورين حبيبتي، لا تخافين، هسه تخلص!» — but Loreen can't hear */
shot(69.0, 74.0, (t) => {
  const a = rideAng(t);
  const reach = ease((t - 70.9) / 0.5);
  return sky(-a * 0.6, Math.sin(t) * 70) + gondola(t, Math.sin(t * 2.6) * 6, {
    liz: { turn: 0.25, smile: 0.4, worry: 0.3, brow: 0.3, armR: HOLD, armL: HOLD, look: [1, 0] },
    hind: { turn: 0.5, look: [1, 0], worry: 0.6, brow: 0.45, smile: 0.25, open: lip(t, 70.68, 72.98) * 0.8, armR: HOLD, armL: { a: 30 + reach * 30, e: -60 - reach * 30, hand: 'open', hr: -20 } },
    lor: { turn: -0.1, blink: 1, worry: 1, brow: 0.6, open: 0.55 + Math.sin(t * 7) * 0.15, mouthO: 0.4, smile: -0.3, armR: HOLD, armL: HOLD } }) + wind(t, 0.8) + grade({ warm: 0.04, vig: 0.65 });
}, 0.2);

/* 14 — so frightened she couldn't hear anything; the ride slows and stops */
shot(74.0, 79.6, (t) => {
  if (t < 77.8) {
    const c = kf(t, [[74, [540, 820, 1.05]], [77.8, [540, 1000, 1.0]]]);
    return cam(c, bg('park'), 0.5) + cam(c, P3.ride(540, 620, 0.78, rideAng(t), 0, { t })) + wind(t, clamp((77 - t) / 3) * 0.6) + grade({ warm: 0.08, vig: 0.55 });
  }
  const open = easeInOut(clamp((t - 78.2) / 0.9));
  return sky(0, 0) + gondola(t, 0, {
    liz: { turn: 0.4, look: [1, 0], worry: 0.4, smile: 0.1, armR: LAP, armL: LAP },
    hind: { turn: 0.5, look: [1, 0], worry: 0.8, brow: 0.5, smile: -0.05, armR: LAP, armL: LAP },
    lor: { turn: -0.1, look: [0, 0.6], blink: open > 0.5 ? 0 : 1, worry: 0.9, brow: 0.4, smile: -0.25, open: 0.15, bob: Math.sin(t * 9) * 4, armR: HOLD, armL: HOLD } }, 1 - open)
    + grade({ warm: 0.06, vig: 0.6 });
}, 0.25);

/* bench set-up shared by the remaining scenes */
function bench(t, P, opt = {}) {
  const by = 1520, cx = 540;
  return P3.benchBack(cx, by, 980)
    + P3.seatedLegs('lizette', 270, by, 0.56) + P3.seatedLegs('hind', 540, by, 0.58) + P3.seatedLegs('loreen', 810, by, 0.6)
    + LI({ x: 270, y: 2180, s: 0.62, sit: true, ...live(t, 4), ...P.liz })
    + H({ x: 540, y: 2185, s: 0.62, sit: true, ...live(t, 1), ...P.hind }, { noBag: true })
    + LO({ x: 810, y: 2195, s: 0.64, sit: true, ...live(t, 3), ...P.lor })
    + P3.benchFront(cx, by, 980);
}

/* 15 — they sat on a bench for almost half an hour until she calmed down (time passing) */
shot(79.6, 84.2, (t) => {
  const u = clamp((t - 79.6) / 4.6);
  const calm = ease(u);
  const breath = Math.sin(t * lerp(9, 3, calm)) * lerp(9, 2, calm);
  const c = [540, 1000, lerp(1.08, 1.0, u)];
  const sunTint = `<rect width="1080" height="1920" fill="#ff9a40" opacity="${(0.05 + u * 0.15).toFixed(3)}" style="mix-blend-mode:soft-light"/>`;
  const shadow = `<g opacity="0.25"><path d="M${lerp(200, 520, u)},1900 L${lerp(900, 1180, u)},1900 L${lerp(1080, 1400, u)},2000 L${lerp(100, 380, u)},2000 Z" fill="#2a1a10" filter="url(#blur14)"/></g>`;
  return cam(c, bg('park', { blur: 5, x: -135 - u * 40 }), 0.5) + cam(c, shadow + bench(t, {
    liz: { turn: 0.45, look: [1, 0], worry: lerp(0.45, 0.1, calm), smile: lerp(0, 0.35, calm), armR: LAP, armL: LAP },
    hind: { turn: 0.5, look: [1, 0.1], worry: lerp(0.8, 0.5, calm), smile: -0.05, armR: LAP, armL: { a: 30, e: -40, hand: 'open', hr: -30 } },
    lor: { turn: -0.15, look: [0, kf(t, [[79.6, 0.7], [83, 0.2]])], blink: u < 0.25 ? 1 : blink(t, 3), worry: lerp(0.95, 0.35, calm), smile: lerp(-0.25, 0.05, calm), open: lerp(0.25, 0, calm), bob: breath, armR: { a: -12, e: -150, fs: 0.55, hand: 'open', hr: 30 }, armL: LAP } }))
    + `<rect width="1080" height="1920" fill="#fff" opacity="${(0.25 * Math.max(0, Math.sin(Math.PI * ((t - 79.6) / 1.5 % 1)) - 0.8) * 4).toFixed(3)}"/>`
    + sunTint + grade({ warm: 0.1, vig: 0.55 });
}, 0.4);

/* 16 — Hind is deeply upset: she never knew Loreen feared heights this much */
shot(84.2, 92.5, (t) => {
  const s = lerp(2.6, 2.95, (t - 84.2) / 8.3);
  return bg('park', { blur: 14, x: -300 })
    + `<g filter="url(#blur8)">${LO({ x: 1060, y: faceY(1000, 1.8), s: 1.8, turn: -0.3, worry: 0.4, look: [0, 0.6] })}</g>`
    + H({ x: 480, y: faceY(880, s), s, ...live(t, 1), turn: kf(t, [[84.2, 0.1], [88.5, 0.1], [89.5, 0.45]]), look: [kf(t, [[84.2, 0.1], [88.5, 0.1], [89.5, 1]]), kf(t, [[84.2, 0.8], [88.5, 0.8], [89.5, 0]])],
      worry: 0.95, brow: 0.25, smile: -0.25 }, { noBag: true })
    + grade({ warm: 0.12, tint: '#ff9a50', vig: 0.65 });
}, 0.4);

/* 17 — «لورين، سامحيني، والله لو أعرف شگد تخافين، مستحيل ألح عليچ» */
shot(92.5, 101.6, (t) => {
  const heart = ease((t - 95.6) / 0.6) * (1 - ease((t - 100.4) / 0.6));
  const c = kf(t, [[92.5, [620, 1100, 1.35]], [101.6, [660, 1080, 1.55]]]);
  return cam(c, bg('park', { blur: 6, x: -235 }), 0.5) + cam(c, bench(t, {
    liz: { turn: 0.5, look: [1, 0], worry: 0.3, smile: 0.25, armR: LAP, armL: LAP },
    hind: { turn: 0.5, look: [1, 0], worry: kf(t, [[92.5, 0.8], [100, 0.65]]), brow: 0.3, smile: 0.05, open: lip(t, 94.83, 101.43) * 0.75,
      armR: { a: -8 - heart * 6, e: -148, fs: 0.5, hand: heart > 0.3 ? 'open' : 'relaxed', hr: 40 * heart }, armL: { a: 30 + heart * 10, e: -40, hand: 'open', hr: -30 } },
    lor: { turn: kf(t, [[92.5, -0.1], [94.5, -0.45]]), look: [kf(t, [[92.5, 0], [94.5, -1]]), kf(t, [[92.5, 0.4], [94.5, 0]])], worry: kf(t, [[92.5, 0.5], [101, 0.2]]), smile: kf(t, [[92.5, 0], [101, 0.3]]), armR: LAP, armL: LAP } }))
    + grade({ warm: 0.14, tint: '#ff9a50', leak: 0.3, vig: 0.6 });
}, 0.35);

/* 18 — despite all her fear, Loreen apologises too */
shot(101.6, 106.2, (t) => {
  const s = lerp(2.5, 2.7, (t - 101.6) / 4.6);
  return bg('park', { blur: 14, x: 0 })
    + `<g filter="url(#blur8)">${H({ x: 40, y: faceY(1000, 1.8), s: 1.8, turn: 0.45, worry: 0.5 }, { noBag: true })}</g>`
    + LO({ x: 590, y: faceY(880, s), s, ...live(t, 3), turn: kf(t, [[101.6, -0.1], [104.2, -0.1], [105, -0.4]]), look: [kf(t, [[101.6, 0], [104.2, 0], [105, -1]]), kf(t, [[101.6, 0.7], [104.2, 0.7], [105, 0.1]])], worry: 0.55, smile: 0.15, brow: 0.2 })
    + grade({ warm: 0.14, tint: '#ff9a50', vig: 0.62 });
}, 0.35);

/* 19 — Loreen: «آني آسفة، ما خليتكن تستمتعن باللعبة» */
shot(106.2, 112.3, (t) => {
  const pat = ease((t - 109.0) / 0.6);
  const c = kf(t, [[106.2, [700, 1080, 1.5]], [112.3, [680, 1090, 1.42]]]);
  return cam(c, bg('park', { blur: 6, x: -235 }), 0.5) + cam(c, bench(t, {
    liz: { turn: 0.5, look: [1, 0], smile: kf(t, [[106, 0.2], [109, 0.5]]), worry: 0.2, armR: LAP, armL: { a: 6 + pat * 40, e: -6 + pat * 20, hand: 'open', hr: -40 } },
    hind: { turn: 0.5, look: [1, 0], worry: 0.55, brow: 0.35, smile: 0.1, armR: LAP, armL: LAP },
    lor: { turn: -0.45, look: [-1, 0.15], worry: 0.5, smile: kf(t, [[106.4, 0.15], [111, 0.3]]), brow: 0.15, open: lip(t, 106.43, 112.0) * 0.75, armR: LAP, armL: LAP } }))
    + grade({ warm: 0.15, tint: '#ff9a50', leak: 0.3, vig: 0.6 });
}, 0.35);

/* 20 — Hind looks at her… «لورين… اللعبة تتعوض، بس إنتِ ما تتعوضين» — final composition, fade to black */
shot(112.3, DUR, (t) => {
  if (t < 117.4) {
    const s = lerp(2.55, 2.8, (t - 112.3) / 5.1);
    return bg('park', { blur: 14, x: -300 })
      + `<g filter="url(#blur8)">${LO({ x: 1080, y: faceY(1000, 1.8), s: 1.8, turn: -0.35, smile: 0.3 })}</g>`
      + H({ x: 470, y: faceY(880, s), s, ...live(t, 1), turn: 0.45, look: [1, 0], worry: kf(t, [[112.3, 0.4], [116, 0.1]]), smile: kf(t, [[112.3, 0.2], [116.5, 0.65]]), smileEyes: kf(t, [[116, 0], [117, 0.25]]), brow: 0.3, open: lip(t, 115.24, 119.17) * 0.8 }, { noBag: true })
      + dust(t, 16, 6, '#ffdca0') + grade({ warm: 0.16, tint: '#ff9a50', leak: 0.35, vig: 0.6 });
  }
  const u = clamp((t - 117.4) / 1.77);
  const c = [540, lerp(1150, 1080, u), lerp(1.35, 1.12, u)];
  return cam(c, bg('park', { blur: 5 }), 0.5) + cam(c, bench(t, {
    liz: { turn: 0.4, look: [1, 0], smile: 0.9, smileEyes: 0.5, armR: LAP, armL: { a: 46, e: -20, hand: 'open', hr: -40 } },
    hind: { turn: 0.45, look: [1, 0], smile: 0.8, smileEyes: 0.35, open: lip(t, 115.24, 119.17) * 0.6, armR: LAP, armL: LAP },
    lor: { turn: -0.45, look: [-1, 0], smile: 0.85, smileEyes: 0.4, brow: 0.2, armR: LAP, armL: LAP } }))
    + rays(t, 900, -100, 0.28) + dust(t, 18, 7, '#ffdca0') + grade({ warm: 0.18, tint: '#ff9a50', leak: 0.45, vig: 0.6 })
    + (module.exports.NO_END_FADE ? '' : fade(ease((t - 118.3) / 0.85)));
}, 0.4);

function frame(t) {
  let i = shots.findIndex((s) => t >= s.a && t < s.b);
  if (i < 0) i = shots.length - 1;
  const s = shots[i];
  let out = s.render(t);
  if (s.xf && i > 0 && t < s.a + s.xf) out = shots[i - 1].render(t) + `<g opacity="${ease((t - s.a) / s.xf).toFixed(3)}">${out}</g>`;
  return out;
}
module.exports = { frame, shots, DUR };
