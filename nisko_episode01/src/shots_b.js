// Shots: scene 5 (miracle), 6 (neighbour's panic), 7 (Nisko survives), 8 (mother returns), end cards.
const K = require('./scenes/kit');
const { cam, bg, idle, lip, grade, dust, rays, fade, sparkles, text, reach, kf, lerp, clamp, ease, easeInOut, easeOut, easeIn, prog, mkRng, f, L } = K;
const PR = require('./scenes/props');
const { mother, neighbor } = require('./characters/villager');
const kid = require('./characters/kid');
const { K: KL } = require('./environments/backgrounds');
const A = require('./shots_a');
const { kitchen, MOM, NBR, live, walkP, balls12 } = A;

const S = [];
const shot = (a, b, render, xf = 0) => S.push({ a, b, render, xf });
const B = PR.BALLS;

/* transformation progress for ball i at time t (each ball has its own moment) */
const T_FIRST = 55.6;
const tMorph = (i) => (i === 2 ? T_FIRST : 56.7 + ((B[i].x - 800) / 420) * 1.2 + (i >= 6 ? 0.15 : 0));
function tableState(t, o = {}) {
  // returns { balls, kids } for the table at time t
  const balls = [], kids = [];
  B.forEach((b, i) => {
    if (o.swept) return;
    const m = tMorph(i), k = prog(t, m - 0.35, m + 0.25);
    const glow = clamp(prog(t, m - 1.0, m - 0.1)) * (1 - prog(t, m + 0.1, m + 0.6));
    const pre = clamp(prog(t, 52.9, 54.3)) * 0.35;
    if (k < 1) balls.push({ ...b, op: 1 - k, squash: 1 + Math.sin(t * 22 + i) * 0.08 * clamp(prog(t, m - 0.9, m - 0.3)), glow: Math.max(glow, i === PR.NISKO ? pre : 0) });
    if (t > m - 0.05) {
      const e = prog(t, m - 0.05, m + 0.6);
      const sq = 1 + Math.sin(e * Math.PI * 3) * 0.25 * (1 - e);
      kids.push({ i, e, sq, glow });
    }
  });
  return { balls, kids };
}
function drawKids(t, list, o = {}) {
  let s = '';
  list.forEach(({ i, e, sq, glow }) => {
    const b = B[i], st = PR.KID_STYLES[i], isN = i === PR.NISKO;
    const base = { x: b.x + (o.dx ? o.dx(i, t) : 0), y: b.y + 6, s: (isN ? 0.055 : 0.1) * Math.min(1, e * 1.4 + 0.1), squash: sq, blink: K.blink(t, i + 2), look: [Math.sin(t * 0.9 + i * 1.3) * 0.9, -0.1], smile: 0.55, armL: [12 + Math.max(0, Math.sin(t * 3 + i)) * 35, -10], armR: [14, 0], bob: Math.sin(t * 5 + i) * 1.5 };
    if (glow > 0.02) s += `<circle cx="${b.x}" cy="${b.y - 6}" r="${f(16 + glow * 20)}" fill="url(#magic)" opacity="${f(glow)}"/>`;
    s += kid.draw({ ...base, ...(o.pose ? o.pose(i, t) : {}) }, st, 'T' + i);
  });
  return s;
}
const quote = (t, a, b) => lip(t, a, b) * 0.9;

/* ===================================================== SCENE 5 — the miracle */
shot(52.4, 54.4, (t) => {
  const c = [kf(t, [[52.4, 900], [54.4, 960]]), 540, kf(t, [[52.4, 3.6], [54.4, 4.4]], easeInOut)];
  const st = tableState(t);
  let s = cam(c, kitchen(t, { blur: true, nbr: { ...NBR, ...live(t, 2), look: [-0.8, 0.3], smile: 0.2 }, table: { balls: st.balls, jug: false }, rays: 0.06 }));
  const nb = B[PR.NISKO];
  s += cam(c, sparkles(t, nb.x + 10, nb.y - 4, 26, 14, 3, clamp(prog(t, 52.9, 53.4)), 0.35), 1);
  return s + grade({ warm: 0.1, vig: 0.6 });
});
shot(54.4, 56.6, (t) => {
  // extreme close-up: the first ball glows, wobbles and becomes a child
  const b = B[2];
  const c = [b.x, b.y - 8, kf(t, [[54.4, 9], [56.6, 10.5]], easeInOut)];
  const st = tableState(t);
  let s = cam(c, kitchen(t, { blur: true, table: { balls: st.balls, jug: false }, onTable: drawKids(t, st.kids), rays: 0.05 }));
  const g = clamp(prog(t, 54.6, 55.5));
  s += cam(c, sparkles(t, b.x, b.y - 6, 22, 26, 7, g, 0.3), 1);
  const flash = Math.exp(-Math.pow((t - T_FIRST) / 0.12, 2));
  s += `<rect width="1920" height="1080" fill="#fff3c8" opacity="${f(flash * 0.55)}"/>`;
  return s + grade({ warm: 0.14, vig: 0.62 });
});
shot(56.6, 58.0, (t) => {
  // the camera glides across the table as ball after ball becomes a tiny child
  const c = [kf(t, [[56.6, 830], [58.0, 1120]], easeInOut), 544, 5.0];
  const st = tableState(t);
  let s = cam(c, kitchen(t, { blur: true, table: { balls: st.balls, jug: false }, onTable: drawKids(t, st.kids), rays: 0.05 }));
  B.forEach((b, i) => { const m = tMorph(i); if (t > m - 1 && t < m + 0.8) s += cam(c, sparkles(t, b.x, b.y - 6, 16, 10, 11 + i, Math.sin(prog(t, m - 1, m + 0.8) * Math.PI), 0.22), 1); });
  return s + grade({ warm: 0.14, vig: 0.55 });
});
shot(58.0, 59.3, (t) => {
  // macro reveal: Nisko — much smaller than the others — opens his big brown eyes
  const nb = B[PR.NISKO];
  const c = [nb.x, nb.y - 6, kf(t, [[58.0, 15], [59.3, 17]], easeInOut)];
  const st = tableState(t);
  const pose = (i, tt) => (i === PR.NISKO ? { blink: tt < 58.45 ? 1 : K.blink(tt, 3) * 0, look: kf(tt, [[58.5, [0, 0]], [58.8, [-0.8, -0.2]], [59.1, [0.8, -0.2]]]), smile: kf(tt, [[58.4, 0.1], [59.0, 0.6]]), armL: [20, -20], armR: [24, -10] } : {});
  let s = cam(c, kitchen(t, { blur: true, table: { balls: st.balls, jug: false }, onTable: drawKids(t, st.kids, { pose }), rays: 0.04 }));
  s += cam(c, sparkles(t, nb.x, nb.y - 8, 8, 14, 5, 0.8, 0.09), 1);
  return s + grade({ warm: 0.12, vig: 0.7 });
});
function kidCloseUp(t, idx, zoom, pose) {
  const b = B[idx];
  const c = [b.x + 4, b.y - 12, zoom];
  const st = tableState(t);
  return cam(c, kitchen(t, { blur: true, table: { balls: st.balls, jug: false }, onTable: drawKids(t, st.kids, { pose }), rays: 0.05 })) + grade({ warm: 0.12, vig: 0.6 });
}
shot(59.3, 61.6, (t) => kidCloseUp(t, 0, kf(t, [[59.3, 8.5], [61.6, 9.5]]), (i, tt) => (i === 0 ? { open: quote(tt, 60.2, 61.4), smile: 0.2, look: [-0.9, -0.3], armL: [70 + Math.sin(tt * 6) * 10, -30], armR: [40, -40], worry: 0.4 } : {})));
shot(61.6, 64.1, (t) => kidCloseUp(t, 1, kf(t, [[61.6, 8.5], [64.1, 9.5]]), (i, tt) => (i === 1 ? { open: quote(tt, 62.9, 64.0), smile: 0.1, look: [0.6, -0.4], armR: [-30, -90], armL: [40, -40], worry: 0.5 } : {})));
shot(64.1, 67.0, (t) => kidCloseUp(t, 4, kf(t, [[64.1, 8.5], [67.0, 10]]), (i, tt) => (i === 4 ? { cry: tt > 65.6 ? 1 : 0, tears: clamp(prog(tt, 64.6, 65.6)), open: quote(tt, 65.7, 66.95), worry: 1, look: [0, -0.8], armL: [150, 10], armR: [150, 10], headTilt: Math.sin(tt * 3) * 4 } : {})));

/* ===================================================== SCENE 6 — the neighbour's panic */
const kidsAll = (t, extra = {}) => { const st = tableState(t); return drawKids(t, st.kids, extra); };
const calling = (i, tt) => ({ open: Math.max(0, Math.sin(tt * 7 + i * 1.7)) * 0.7, look: [0.3, -0.9], armL: [130 + Math.sin(tt * 6 + i) * 20, 10], armR: [40, -30], worry: 0.4 });
shot(67.0, 68.6, (t) => {
  const c = [kf(t, [[67, 1000], [68.6, 1010]]), 420, kf(t, [[67, 1.7], [68.6, 1.85]])];
  const n = { ...NBR, ...live(t, 2), turn: -0.2, look: [-0.5, 0.9], smile: 0, open: 0.55, brow: 1, worry: 0.6 };
  n.armR = { a: 30, e: -120, hand: 'open' }; n.armL = { a: 30, e: -120, hand: 'open' };
  return cam(c, kitchen(t, { nbr: n, table: { balls: [], jug: false }, onTable: kidsAll(t, { pose: calling }) })) + grade({ warm: 0.08, vig: 0.5 });
});
shot(68.6, 71.2, (t) => {
  // close-up: her eyes widen, she steps back
  const back = easeOut(prog(t, 69.2, 70.2));
  const n = { ...NBR, x: NBR.x + back * 30, y: NBR.y - back * 18, s: NBR.s * (1 - back * 0.06), ...live(t, 2), turn: -0.15, look: [kf(t, [[68.6, -0.4], [69.6, 0.3], [70.4, -0.6]]), 0.7], brow: kf(t, [[68.6, 0.5], [69.2, 1]]), worry: 0.7, open: kf(t, [[68.6, 0.3], [69.3, 0.6]]), smile: -0.1, tilt: back * -4 };
  n.armR = { a: kf(t, [[68.6, 20], [69.4, -14]]), e: kf(t, [[68.6, -60], [69.4, -150]]), hand: 'open' }; n.armL = { a: kf(t, [[68.6, 20], [69.4, -10]]), e: kf(t, [[68.6, -60], [69.4, -148]]), hand: 'open' };
  const c = [1120, kf(t, [[68.6, 300], [71.2, 290]]), kf(t, [[68.6, 3.0], [71.2, 3.4]], easeInOut)];
  return cam(c, kitchen(t, { blur: true, nbr: n, table: { balls: [], jug: false } })) + grade({ warm: 0.04, vig: 0.65, tint: '#9ab0c8' });
});
shot(71.2, 73.0, (t) => {
  // hands on her head: «يا ويلي! شنو أسوي بكل هذوله؟»
  const n = { ...NBR, x: NBR.x + 30, y: NBR.y - 18, s: NBR.s * 0.94, ...live(t, 2), turn: kf(t, [[71.2, -0.2], [72.2, 0.2], [73, -0.3]]), look: kf(t, [[71.2, [-0.4, 0.6]], [72.1, [0.4, 0.4]], [73, [-0.5, 0.7]]]), brow: 0.9, worry: 1, open: quote(t, 71.7, 74.7), smile: -0.2 };
  n.armR = { a: 52, e: -150, hand: 'open', hr: 10 }; n.armL = { a: 52, e: -150, hand: 'open', hr: 10 };
  const c = [1140, 300, kf(t, [[71.2, 3.0], [73, 3.2]])];
  return cam(c, kitchen(t, { blur: true, nbr: n, table: { balls: [], jug: false } })) + grade({ warm: 0.04, vig: 0.65, tint: '#9ab0c8' });
});
shot(73.0, 74.0, (t) => {
  const c = [kf(t, [[73, 900], [74, 1000]]), 540, 4.4];
  return cam(c, kitchen(t, { blur: true, table: { balls: [], jug: false }, onTable: kidsAll(t, { pose: calling }), rays: 0.04 })) + grade({ warm: 0.06, vig: 0.6 });
});
shot(74.0, 76.4, (t) => {
  // she looks around nervously… and notices the straw broom against the wall
  const n = { ...NBR, x: NBR.x + 30, y: NBR.y - 18, s: NBR.s * 0.94, ...live(t, 2), turn: kf(t, [[74, -0.3], [74.5, 0.3], [75, -0.2], [75.4, 0.5]]), look: kf(t, [[74, [-0.8, 0.2]], [74.5, [0.8, 0.1]], [75.0, [-0.6, 0.1]], [75.4, [1, 0.5]]]), brow: 0.8, worry: 0.9, open: 0.15 };
  n.armR = { a: 52, e: -150, hand: 'open' }; n.armL = { a: kf(t, [[74, 52], [75.2, 52], [75.8, 20]]), e: kf(t, [[74, -150], [75.2, -150], [75.8, -40]]), hand: 'open' };
  const c = [kf(t, [[74, 1140], [75.3, 1150], [76.4, 1320]], easeInOut), kf(t, [[74, 300], [75.3, 300], [76.4, 560]], easeInOut), kf(t, [[74, 3.1], [75.3, 3.1], [76.4, 2.6]], easeInOut)];
  return cam(c, kitchen(t, { blur: t < 75.3, nbr: n, table: { balls: [], jug: false } })) + grade({ warm: 0.04, vig: 0.7, tint: '#8a9ab8' });
});

/* ===================================================== SCENE 7 — Nisko survives */
function heldBroom(hand, ang, sweep = 0) {
  // broom held at the hand: handle passes through the hand point
  const len = 330, r = (ang * Math.PI) / 180;
  const tip = [hand[0] - Math.sin(r) * len * -1, hand[1] + Math.cos(r) * len];
  return PR.broom(tip[0], tip[1], ang, 0.95, { sweep });
}
shot(76.4, 78.0, (t) => {
  const grab = easeInOut(prog(t, 76.6, 77.2)), lift = easeInOut(prog(t, 77.2, 77.9));
  const n = { ...NBR, x: lerp(NBR.x + 30, 1220, easeInOut(prog(t, 76.4, 77.0))), y: NBR.y - 18, s: NBR.s * 0.94, ...live(t, 2), turn: 0.45, look: [0.9, 0.5], brow: 0.8, worry: 1, open: 0.2 };
  const handle = [lerp(1300, 1240, lift), lerp(480, 470, lift)];
  n.armL = { ...reach(n, 'L', lerp(1270, handle[0], grab), lerp(520, handle[1], grab)), hand: 'grip' };
  n.armR = { ...reach(n, 'R', lerp(1100, handle[0] - 20, lift), lerp(560, handle[1] + 60, lift)), hand: lift > 0.4 ? 'grip' : 'open' };
  const broomSvg = t < 77.2 ? PR.broom(KL.broom.x, KL.broom.y, -8, 0.95) : heldBroom(handle, lerp(-8, 38, lift));
  const c = [1260, 470, 2.0];
  return cam(c, kitchen(t, { nbr: n, broom: t < 77.2, broomSvg: t < 77.2 ? undefined : '', mid: t >= 77.2 ? broomSvg : '', table: { balls: [], jug: false }, onTable: kidsAll(t, { pose: calling }) })) + grade({ warm: 0.04, vig: 0.65, tint: '#8a9ab8' });
});
shot(78.0, 80.2, (t) => {
  // symbolic shadows on the wall: the broom sweeps, tiny shadows slide away towards the glowing oven
  const c = [1380, 520, 1.5];
  const sw = Math.sin((t - 78) * 4.2);
  let sh = `<g filter="url(#blur8)" opacity="0.55" fill="#1e0e06">`;
  sh += `<g transform="translate(${f(1180 + (t - 78) * 60)},300) rotate(${f(20 + sw * 28)})"><rect x="-10" y="0" width="20" height="420"/><path d="M-26,400 C-40,460 -90,560 -100,640 L100,640 C90,560 40,460 26,400 Z"/></g>`;
  for (let i = 0; i < 6; i++) { const x = 900 + i * 70 + (t - 78) * 220 * (1 + i * 0.05), y = 650 - Math.abs(Math.sin(t * 6 + i)) * 10; sh += `<g transform="translate(${f(x)},${f(y)}) scale(0.5)"><circle cx="0" cy="-222" r="64"/><rect x="-40" y="-170" width="80" height="110" rx="30"/><rect x="-30" y="-70" width="22" height="70" rx="10"/><rect x="8" y="-70" width="22" height="70" rx="10"/></g>`; }
  sh += `<g transform="translate(${f(900 + sw * 40)},140) scale(2.3)"><path d="M0,0 C-60,0 -90,50 -90,120 C-90,180 -70,220 -60,260 L-110,620 L110,620 L60,260 C70,220 90,180 90,120 C90,50 60,0 0,0 Z"/></g></g>`;
  let s = cam(c, kitchen(t, { broom: false, table: { balls: [], jug: false }, fire: 1.3, rays: 0 }) + `<rect width="1920" height="1080" fill="#1a0a04" opacity="0.35"/>` + sh + PR.tannourGlow(t, 1.4));
  return s + `<rect width="1920" height="1080" fill="#ff8a30" opacity="0.08" style="mix-blend-mode:screen"/>` + grade({ warm: 0.06, vig: 0.75, tint: '#a07050' });
});
shot(80.2, 81.9, (t) => {
  // the clay oven, seen from a distance; only its glow and smoke — then stillness
  const c = [kf(t, [[80.2, 1500], [81.9, 1560]]), 700, kf(t, [[80.2, 1.6], [81.9, 1.75]])];
  return cam(c, kitchen(t, { table: { balls: [], jug: false }, fire: 1.2, rays: 0.03 }) + `<rect width="1920" height="1080" fill="#1a0a04" opacity="0.3"/>` + PR.tannourGlow(t, 1.2)) + grade({ warm: 0.06, vig: 0.75 });
});

/* ---------- macro world (Nisko's scale) ---------- */
function macroBg(t, o = {}) {
  let s = `<g transform="translate(-900,-700) scale(2.6)">${bg('kitchen_blur.jpg')}</g>`;
  s += `<rect width="1920" height="1080" fill="#3a2010" opacity="0.15"/>`;
  // table surface plane (perspective)
  const hz = o.horizon ?? 620;
  s += `<path d="M-200,${hz} L2120,${hz} L2120,1200 L-200,1200 Z" fill="url(#woodGrain)" transform="translate(0,0)"/>`;
  s += `<path d="M-200,${hz} L2120,${hz} L2120,1200 L-200,1200 Z" fill="#efe3c8" opacity="0.88"/>`;
  s += `<rect x="-200" y="${hz - 30}" width="2320" height="60" fill="#efe3c8" opacity="0.6" filter="url(#blur14)"/>`;
  // flour grains (big at this scale)
  const r = mkRng(o.seed || 3); let g = '';
  for (let i = 0; i < 60; i++) { const y = hz + 20 + r() * 460, k = (y - hz) / 460, x = r() * 1920; g += `<path d="M${f(x)},${f(y)} l${f(6 + k * 14)},${f(-4 - k * 6)} l${f(8 + k * 10)},${f(6 + k * 6)} l${f(-6 - k * 8)},${f(6 + k * 8)} Z" fill="#fffdf6" stroke="#e0d2b4" stroke-width="1" opacity="${f(0.6 + k * 0.4)}"/>`; }
  s += g;
  return s;
}
function straw(x0, y0, x1, y1, w, tone = 0, bend = 0) {
  const cols = [['#e6c77e', '#b88a40', '#fff0b8'], ['#d9b66b', '#a87a34', '#f6e0a0'], ['#cfa858', '#9a6e2c', '#f0d896']][tone % 3];
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2;
  return `<path d="M${f(x0)},${f(y0)} Q${f(mx)},${f(my)} ${f(x1)},${f(y1)}" stroke="${cols[1]}" stroke-width="${f(w + 4)}" fill="none" stroke-linecap="round"/>
    <path d="M${f(x0)},${f(y0)} Q${f(mx)},${f(my)} ${f(x1)},${f(y1)}" stroke="${cols[0]}" stroke-width="${f(w)}" fill="none" stroke-linecap="round"/>
    <path d="M${f(x0 - w * 0.22)},${f(y0)} Q${f(mx - w * 0.22)},${f(my)} ${f(x1 - w * 0.22)},${f(y1)}" stroke="${cols[2]}" stroke-width="${f(w * 0.2)}" fill="none" stroke-linecap="round" opacity="0.8"/>
    ${[0.2, 0.45, 0.7, 0.9].map((u) => { const px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1; return `<path d="M${f(px - w / 2)},${f(py)} l${f(w)},2" stroke="${cols[1]}" stroke-width="2" opacity="0.6"/>`; }).join('')}`;
}
function lentil(x, y, w) {
  return `<ellipse cx="${x}" cy="${y + w * 0.16}" rx="${w * 0.52}" ry="${w * 0.1}" fill="#3a2010" opacity="0.3" filter="url(#blur4)"/>
    <path d="M${x - w / 2},${y} C${x - w * 0.35},${y - w * 0.22} ${x + w * 0.35},${y - w * 0.22} ${x + w / 2},${y} C${x + w * 0.35},${y + w * 0.16} ${x - w * 0.35},${y + w * 0.16} ${x - w / 2},${y} Z" fill="#c8743a" stroke="#8a4a1e" stroke-width="3"/>
    <path d="M${x - w * 0.3},${y - w * 0.08} C${x - w * 0.1},${y - w * 0.15} ${x + w * 0.15},${y - w * 0.14} ${x + w * 0.3},${y - w * 0.07}" stroke="#f0a868" stroke-width="${w * 0.04}" fill="none" opacity="0.8"/>`;
}
const nisko = (p) => kid.draw(p, 'nisko', 'M');

shot(81.9, 85.3, (t) => {
  // macro: one child, smaller than the rest, alone on the table; a giant broom shadow passes
  const z = kf(t, [[81.9, 1.0], [85.3, 1.12]], easeInOut);
  let s = `<g transform="translate(960,540) scale(${f(z)}) translate(-960,-540)">` + macroBg(t, { seed: 4 });
  s += nisko({ x: 960, y: 860, s: 1.25, blink: K.blink(t, 1), look: kf(t, [[81.9, [-0.9, -0.2]], [83.0, [0.9, -0.3]], [84.0, [0, -0.9]], [85.3, [0.6, -0.5]]]), worry: 0.9, smile: -0.3, open: 0.15, armL: [30, -60], armR: [30, -60], bob: Math.sin(t * 11) * 1.5 });
  s += `<path d="M1500,700 l20,-14 l26,10 l-14,18 Z" fill="#fffdf6" stroke="#e0d2b4" stroke-width="2"/>`;
  s += `</g>`;
  const shadowX = kf(t, [[81.9, 2400], [83.4, -800]]);
  s += `<ellipse cx="${f(shadowX)}" cy="760" rx="700" ry="260" fill="#1a0a04" opacity="0.35" filter="url(#blur30)"/>`;
  return s + dust(t, 20, 9, '#fffaf0', [0, 300, 1920, 1080], 2) + grade({ warm: 0.08, vig: 0.7 });
});
shot(85.3, 87.6, (t) => {
  // «بحجم حبة العدس» — Nisko next to a lentil of the same size; straw tips creep in from the right
  const z = kf(t, [[85.3, 1.08], [87.6, 0.98]], easeInOut);
  let s = `<g transform="translate(960,540) scale(${f(z)}) translate(-960,-540)">` + macroBg(t, { seed: 6 });
  s += lentil(1230, 840, 330);
  s += nisko({ x: 860, y: 870, s: 1.2, blink: K.blink(t, 4), look: kf(t, [[85.3, [1, 0.2]], [86.6, [1, 0.2]], [87.0, [1, -0.6]]]), worry: kf(t, [[85.3, 0.4], [86.8, 1]]), smile: kf(t, [[85.3, 0.2], [86.6, -0.2]]), open: kf(t, [[86.6, 0], [87.0, 0.5]]), armL: [16, -10], armR: [30, -40] });
  const tips = prog(t, 86.4, 87.6);
  for (let i = 0; i < 6; i++) s += straw(2100 - tips * 500 + i * 60, -100, 2000 - tips * 520 + i * 70, 900 + i * 12, 54, i);
  s += `</g>`;
  return s + grade({ warm: 0.08, vig: 0.7 });
});
shot(87.6, 88.9, (t) => {
  // the broom arrives — he leaps and grabs one straw fibre with both hands
  const sweepX = kf(t, [[87.6, 600], [88.9, -220]], easeIn);
  let s = macroBg(t, { seed: 8 });
  const jump = easeOut(prog(t, 87.75, 88.2));
  const nx = 940 + Math.min(0, sweepX - 380) * 1.0;
  for (let i = 0; i < 9; i++) s += straw(sweepX + 200 + i * 130, -200, sweepX + 120 + i * 140, 980, 64, i, 60);
  const p = { x: nx, y: 870 - jump * 70, s: 1.2, look: [0.5, -0.9], worry: 1, open: 0.6, smile: -0.4, grip: jump > 0.4, armL: jump > 0.4 ? [165, 5] : [40, -30], armR: jump > 0.4 ? [165, 5] : [40, -30], rot: -jump * 6 };
  s += nisko(p);
  if (jump > 0.4) s += straw(nx + 6, -200, nx - 40, 980, 64, 1, 40);
  // speed streaks
  let st = ''; for (let i = 0; i < 18; i++) { const y = 80 + i * 55; st += `<path d="M${f((t * 3000 + i * 337) % 2400 - 200)},${y} l-260,0" stroke="#fff6e0" stroke-width="3" opacity="0.4"/>`; }
  return s + `<g filter="url(#blur2)">${st}</g>` + grade({ warm: 0.08, vig: 0.72 });
});
shot(88.9, 89.9, (t) => {
  // macro of his tiny fingers gripping the straw as the broom swings through the air
  let s = `<g filter="url(#blur14)"><g transform="translate(${f(-((t - 88.9) * 1600) % 400)},0) translate(-900,-700) scale(2.6)">${bg('kitchen_blur.jpg')}</g></g>`;
  s += straw(1010, -200, 930, 1300, 230, 1, 30);
  const sk = '#f0c9a8', ln = '#a46b4c';
  const hand = (x, y, flip) => `<g transform="translate(${x},${y}) scale(${flip ? -1 : 1},1)"><path d="M-120,40 C-60,20 -20,10 10,6 L10,74 C-30,70 -70,70 -120,80 Z" fill="#f3e7cf" stroke="#d9c7a4" stroke-width="4"/>
    <ellipse cx="40" cy="40" rx="62" ry="50" fill="${sk}" stroke="${ln}" stroke-width="4"/>${[0, 1, 2, 3].map((i) => `<path d="M${70 + i * 2},${6 + i * 22} C130,${0 + i * 22} 150,${30 + i * 22} 120,${44 + i * 22}" stroke="${ln}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M${70 + i * 2},${6 + i * 22} C130,${0 + i * 22} 150,${30 + i * 22} 120,${44 + i * 22}" stroke="${sk}" stroke-width="15" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  const shake = Math.sin(t * 40) * 4;
  s += `<g transform="translate(0,${f(shake)})">${hand(820, 380, false)}${hand(1120, 540, true)}</g>`;
  let st = ''; for (let i = 0; i < 20; i++) { const y = 40 + i * 52; st += `<path d="M${f((t * 3400 + i * 291) % 2400 - 200)},${y} l-340,0" stroke="#fff6e0" stroke-width="4" opacity="0.35"/>`; }
  return s + `<g filter="url(#blur2)">${st}</g>` + grade({ warm: 0.1, vig: 0.75 });
});
function broomHide(t, o = {}) {
  // the broom back against the wall: vertical straw fibres; Nisko hidden between them
  let s = `<g transform="translate(-1500,-900) scale(2.9)">${bg('kitchen_blur.jpg')}</g><rect width="1920" height="1080" fill="#1a0a04" opacity="${o.dark ?? 0.25}"/>`;
  for (let i = 0; i < 7; i++) s += straw(80 + i * 140, -200, 40 + i * 150, 1300, 70, i, 20);
  s += nisko({ x: 930, y: 1000, s: 1.45, blink: o.blink ?? K.blink(t, 2), look: o.look || [0, 0], worry: o.worry ?? 1, open: o.open ?? 0, smile: o.smile ?? -0.3, grip: true, armL: o.armL || [160, 8], armR: o.armR || [160, 8], bob: Math.sin(t * 30) * (o.tremble ?? 1.6) });
  for (let i = 0; i < 6; i++) s += straw(820 + i * 160, -200, 800 + i * 170, 1300, 76, i + 1, -10);
  return s;
}
shot(89.9, 91.9, (t) => {
  const z = kf(t, [[89.9, 1.0], [91.9, 1.12]], easeInOut);
  const s = `<g transform="translate(960,560) scale(${f(z)}) translate(-960,-560)">` + broomHide(t, { look: kf(t, [[89.9, [-0.8, 0]], [90.6, [0.8, 0]], [91.3, [0, 0.2]]]), open: 0.1 }) + `</g>`;
  return s + grade({ warm: 0.06, vig: 0.78 }) + fade(prog(t, 91.6, 91.9) * 0.6);
});

/* ===================================================== SCENE 8 — the mother returns */
const emptyTable = { balls: [], jug: false, bowl: true };
shot(91.9, 94.4, (t) => {
  const door = kf(t, [[91.9, 0], [92.4, 1], [93.5, 1], [94.0, 0.0]], easeInOut);
  const x = kf(t, [[92.2, 170], [92.5, 200], [94.4, 640]], (u) => u);
  const walking = t > 92.4 && t < 94.3;
  const m = { x, y: 860, s: 0.37, ...live(t, 1), turn: 0.45, look: [1, 0.2], walk: walkP(t, 0.95), walkAmp: walking ? 1 : 0, smile: 0.5, opacity: clamp(prog(t, 92.15, 92.5)) };
  const n = { ...NBR, x: 1180, ...live(t, 2), turn: -0.2, look: [-0.6, 0.6], smile: -0.1, worry: 0.6, brow: 0.2 };
  const c = [kf(t, [[91.9, 760], [94.4, 860]]), 520, 1.12];
  const behindTable = x > 560;
  return cam(c, kitchen(t, { door, nbr: n, mom: behindTable ? m : null, onTable: behindTable ? '' : mother.draw(m), table: emptyTable })) + grade({ warm: 0.1, vig: 0.45 }) + fade(1 - prog(t, 91.9, 92.2) * 1, '#000') ;
});
shot(94.4, 95.1, (t) => {
  // her point of view: the empty, floured cloth
  const c = [990, 540, kf(t, [[94.4, 3.4], [95.1, 3.7]])];
  return cam(c, kitchen(t, { blur: true, table: emptyTable })) + grade({ warm: 0.06, vig: 0.6 });
});
shot(95.1, 95.85, (t) => {
  const m = { ...MOM, x: 700, ...live(t, 1), turn: 0.2, look: kf(t, [[95.1, [0.3, 0.9]], [95.6, [1, 0.2]]]), smile: kf(t, [[95.1, 0.45], [95.8, 0.0]]), brow: kf(t, [[95.1, 0], [95.8, 0.6]]), worry: kf(t, [[95.1, 0], [95.8, 0.5]]) };
  const c = [720, 300, 3.0];
  return cam(c, kitchen(t, { blur: true, mom: m, table: emptyTable })) + grade({ warm: 0.08, vig: 0.6 });
});
shot(95.85, 97.6, (t) => {
  // «وين العجين؟»
  const s0 = kf(t, [[95.85, 1.2], [97.6, 1.35]], easeInOut);
  const p = { x: 960, y: 540 + (1850 - 330) * s0, s: s0, ...live(t, 1), turn: 0.25, look: kf(t, [[95.85, [0.5, 0.3]], [96.9, [-0.6, 0.4]], [97.6, [0.8, 0]]]), open: lip(t, L[19][0] - 0.05, L[19][1] + 0.1) * 0.8, brow: 0.7, worry: 0.6, smile: -0.05 };
  p.armR = { a: 20, e: -90, hand: 'open' }; p.armL = { a: 10, e: -20 };
  let s = `<g transform="translate(-200,-200) scale(1.25)">${bg('kitchen_blur.jpg')}</g>` + mother.draw(p, { noLegs: true });
  return s + grade({ warm: 0.08, vig: 0.62 });
});
shot(97.6, 99.2, (t) => {
  // the neighbour: silent, frightened, guilty
  const s0 = kf(t, [[97.6, 1.25], [99.2, 1.38]], easeInOut);
  const p = { x: 960, y: 540 + (1850 - 330) * s0, s: s0, ...live(t, 2), turn: -0.2, look: kf(t, [[97.6, [-0.9, 0.2]], [98.2, [0.2, 1]], [99.2, [0.3, 1]]]), brow: 0.3, worry: 0.9, smile: -0.35, tilt: kf(t, [[97.6, 0], [98.6, 5]]) };
  p.armR = { a: -6, e: -100, hand: 'grip' }; p.armL = { a: -6, e: -104, hand: 'relaxed' };
  let s = `<g transform="translate(-480,-220) scale(1.25)">${bg('kitchen_blur.jpg')}</g>` + neighbor.draw(p, { noLegs: true });
  return s + grade({ warm: 0.02, vig: 0.68, tint: '#8a9ab8' });
});
shot(99.2, 102.0, (t) => {
  // Nisko, hidden in the broom, hears his mother's voice: his eyes widen; he slowly raises one little hand
  const z = kf(t, [[99.2, 1.05], [102, 1.32]], easeInOut);
  const raise = easeInOut(prog(t, 100.0, 101.0));
  const s = `<g transform="translate(930,600) scale(${f(z)}) translate(-930,-600)">` + broomHide(t, { dark: 0.2, look: kf(t, [[99.2, [0, 0.1]], [99.7, [-0.9, -0.3]]]), worry: kf(t, [[99.2, 1], [100.2, 0.2]]), smile: kf(t, [[99.2, -0.3], [100.6, 0.1]]), open: kf(t, [[99.6, 0], [99.9, 0.45], [100.6, 0.2]]), blink: 0, tremble: 0.4, armR: [lerp(160, 120, raise), lerp(8, -60, raise)] }) + `</g>`;
  return s + `<ellipse cx="930" cy="600" rx="520" ry="380" fill="#ffe8b0" opacity="${f(0.1 * raise)}" filter="url(#blur30)"/>` + grade({ warm: 0.1, vig: 0.8 }) + fade(prog(t, 101.3, 102.0));
});

/* ===================================================== END CARDS */
shot(102.0, 109.5, (t) => {
  let s = `<rect width="1920" height="1080" fill="#120a06"/><circle cx="960" cy="540" r="700" fill="url(#lanternGlow)" opacity="${f(0.25 * clamp(prog(t, 102, 103.5)))}"/>`;
  const a1 = clamp(prog(t, 102.0, 102.6)) * (1 - prog(t, 103.3, 103.8));
  s += text('يتبع…', 960, 560, 90, { fill: '#D9B66B', op: a1 });
  const a2 = clamp(prog(t, 103.9, 104.6)) * (1 - prog(t, 106.0, 106.5));
  s += text('وين اختفت كرات العجين؟', 960, 560, 84, { fill: '#F5E5CA', op: a2 });
  const a3 = clamp(prog(t, 106.6, 107.3)) * (1 - prog(t, 109.0, 109.5));
  s += text('يتبع — الحلقة الثانية', 960, 470, 64, { fill: '#D9B66B', op: a3 });
  s += text('نيسكو، الطفل المعجزة', 960, 590, 96, { fill: '#F5E5CA', op: a3, font: 'Reem Kufi' });
  s += text('حكايات جدتي', 960, 720, 40, { fill: '#b89a6a', op: a3 });
  s += sparkles(t, 960, 640, 420, 30, 12, Math.max(a2, a3) * 0.7, 1.1);
  return s + grade({ warm: 0.1, vig: 0.7, paper: 0.25 });
});

module.exports = { S };
