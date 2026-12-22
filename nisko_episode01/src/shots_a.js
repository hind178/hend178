// Shots: intro, scene 1 (lonely home), 2 (bread), 3 (the wish), 4 (mother leaves).
const K = require('./scenes/kit');
const { cam, bg, idle, lip, grade, dust, rays, fade, sparkles, text, reach, kf, lerp, clamp, ease, easeInOut, easeOut, prog, mkRng, f, L } = K;
const PR = require('./scenes/props');
const { mother, neighbor, passerby } = require('./characters/villager');
const kid = require('./characters/kid');
const R = require('./characters/rig');
const { K: KL, WIN } = require('./environments/backgrounds');

const MOM = { x: 740, y: 860, s: 0.37 }, NBR = { x: 1110, y: 860, s: 0.37 };
const live = (t, seed) => idle(t, seed);
const walkP = (t, sp = 0.9) => t * Math.PI * 2 * sp;

/** full kitchen composition */
function kitchen(t, o = {}) {
  let s = bg(o.blur ? 'kitchen_blur.jpg' : 'kitchen.jpg');
  s += PR.doorLight(o.door || 0) + PR.doorLeaf(o.door || 0) + PR.curtain(t) + PR.tannourGlow(t, o.fire ?? 0.8);
  if (o.broom !== false) s += o.broomSvg || PR.broom(KL.broom.x, KL.broom.y, -8, 0.95);
  s += o.behind || '';
  if (o.nbr) s += neighbor.draw(o.nbr, o.nbrOpt || {});
  if (o.mom) s += mother.draw(o.mom, o.momOpt || {});
  s += o.mid || '';
  s += PR.table(t, o.table || {});
  s += o.onTable || '';
  s += rays(t, KL.win.x + 120, KL.win.y + 60, o.rays ?? 0.14, 7, 24);
  return s;
}
function kidsOnTable(t, o = {}) {
  // tiny children standing where the dough balls were
  let s = '';
  PR.BALLS.forEach((b, i) => {
    if (o.skip && o.skip(i)) return;
    const st = PR.KID_STYLES[i], isN = i === PR.NISKO;
    const p = { x: b.x + (o.dx ? o.dx(i, t) : 0), y: b.y + 6, s: isN ? 0.055 : 0.1, blink: K.blink(t, i + 2), look: [Math.sin(t * 0.8 + i) * 0.8, 0], smile: 0.5, armL: [10 + Math.max(0, Math.sin(t * 3 + i)) * 40, -10], armR: [14, 0], bob: Math.sin(t * 5 + i) * 2, ...(o.pose ? o.pose(i, t) : {}) };
    s += kid.draw(p, st, 'T' + i);
  });
  return s;
}
const S = [];
const shot = (a, b, render) => S.push({ a, b, render });

/* ===================================================== INTRO: grandmother opens the storybook */
function grandHand(x, y, ang, sc, type = 'open', mirror = false) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${mirror ? -sc : sc},${sc}) rotate(${f(ang)})">
    <path d="M-34,-260 L34,-260 L30,-10 L-30,-10 Z" fill="#3a4a3e" stroke="#1e2a22" stroke-width="3"/>
    <path d="M-30,-40 L30,-40 L30,-8 L-30,-8 Z" fill="#D9B66B" opacity="0.8"/>
    ${R.hand(type, { skinLine: '#85573b', skinShade: '#c29170', skinLight: '#ecc6a8', skin: '#dcae8c' }, 'grand')}
    <path d="M-12,30 C-6,34 4,34 10,30 M-14,48 C-6,52 6,52 12,48" stroke="#a77656" stroke-width="1.4" fill="none" opacity="0.7"/>
  </g>`;
}
function book(open, t, pageImg = true) {
  // spine at (960,700); page 440×320; cover swings from right page to left
  const cx = 960, cy = 700, pw = 440, ph = 320;
  let s = `<ellipse cx="${cx}" cy="${cy + ph / 2 + 14}" rx="${pw + 40}" ry="34" fill="#000" opacity="0.45" filter="url(#blur8)"/>`;
  // pages block
  s += `<path d="M${cx - pw},${cy - ph / 2 + 8} L${cx},${cy - ph / 2} L${cx + pw},${cy - ph / 2 + 8} L${cx + pw},${cy + ph / 2 + 6} L${cx},${cy + ph / 2} L${cx - pw},${cy + ph / 2 + 6} Z" fill="#7a2c36"/>`;
  const page = (side) => `M${cx},${cy - ph / 2} C${cx + side * pw * 0.3},${cy - ph / 2 - 14} ${cx + side * pw * 0.7},${cy - ph / 2 - 6} ${cx + side * pw},${cy - ph / 2 + 4} L${cx + side * pw},${cy + ph / 2} C${cx + side * pw * 0.7},${cy + ph / 2 - 8} ${cx + side * pw * 0.3},${cy + ph / 2 - 12} ${cx},${cy + ph / 2 - 4} Z`;
  if (open > 0.45) {
    s += `<path d="${page(-1)}" fill="#f3e4c4" stroke="#b8a074" stroke-width="2"/><path d="${page(1)}" fill="#f3e4c4" stroke="#b8a074" stroke-width="2"/>`;
    s += `<path d="M${cx},${cy - ph / 2} L${cx},${cy + ph / 2 - 4}" stroke="#a88a5a" stroke-width="3"/>`;
    s += `<rect x="${cx - 30}" y="${cy - ph / 2}" width="30" height="${ph}" fill="url(#leak)" opacity="0.0"/>`;
    // left page: decorative text lines + ornament; right page: the illustrated village
    s += text('حكايات جدتي', cx - pw / 2, cy - 60, 38, { fill: '#8F3A48' });
    s += `<g stroke="#b89a6a" stroke-width="3" opacity="0.6">${[0, 1, 2, 3, 4].map((i) => `<path d="M${cx - pw + 70},${cy - 10 + i * 26} L${cx - 50},${cy - 10 + i * 26}"/>`).join('')}</g>`;
    s += `<g fill="#D9B66B"><path d="M${cx - pw / 2},${cy + 128} l10,-10 l10,10 l-10,10 Z"/><circle cx="${cx - pw / 2 - 30}" cy="${cy + 128}" r="4"/><circle cx="${cx - pw / 2 + 50}" cy="${cy + 128}" r="4"/></g>`;
    if (pageImg) s += `<clipPath id="pageClip"><rect x="${cx + 34}" y="${cy - ph / 2 + 26}" width="${pw - 68}" height="${ph - 60}" rx="6"/></clipPath><image href="${K.BG('village.jpg')}" x="${cx + 34}" y="${cy - ph / 2 + 26}" width="${pw - 68}" height="${ph - 60}" preserveAspectRatio="xMidYMid slice" clip-path="url(#pageClip)"/><rect x="${cx + 34}" y="${cy - ph / 2 + 26}" width="${pw - 68}" height="${ph - 60}" rx="6" fill="none" stroke="#8a6a3a" stroke-width="4"/>`;
  }
  // cover
  const k = Math.cos(clamp(open) * Math.PI); // 1 closed (over right page) .. -1 open (over left page)
  if (open < 0.999) {
    const w = pw * Math.abs(k) + 8, dir = k >= 0 ? 1 : -1;
    s += `<path d="M${cx},${cy - ph / 2 - 4} L${cx + dir * w},${cy - ph / 2 + 4 - (1 - Math.abs(k)) * 40} L${cx + dir * w},${cy + ph / 2 + 8 - (1 - Math.abs(k)) * 30} L${cx},${cy + ph / 2 + 4} Z" fill="${k >= 0 ? '#8F3A48' : '#6e2735'}" stroke="#4a1520" stroke-width="3"/>`;
    if (k > 0.3) s += `<g transform="translate(${cx + dir * w / 2},${cy}) scale(${f(Math.abs(k))},1)"><rect x="-150" y="-110" width="300" height="220" rx="10" fill="none" stroke="#D9B66B" stroke-width="5"/>${text('حكايات جدتي', 0, 12, 44, { fill: '#D9B66B' })}<path d="M-60,50 L60,50" stroke="#D9B66B" stroke-width="3"/></g>`;
  }
  return s;
}
shot(0, 5.2, (t) => {
  const open = easeInOut(prog(t, 0.5, 1.9));
  const zoom = kf(t, [[0, 1.0], [3.9, 1.12], [5.2, 3.6]], easeInOut);
  const c = [kf(t, [[0, 960], [3.9, 960], [5.2, 1180]]), kf(t, [[0, 600], [3.9, 640], [5.2, 690]]), zoom];
  const flame = 0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 5.3);
  let s = cam(c, bg('intro.jpg') + `<path d="M1500,${520} c-14,-22 -6,-44 0,-60 c6,16 16,36 0,60 Z" fill="#ffd060" opacity="${f(flame)}" filter="url(#glow)"/><circle cx="1500" cy="500" r="${f(130 * flame)}" fill="url(#lanternGlow)" opacity="0.6" style="mix-blend-mode:screen"/>`
    + book(open, t)
    + grandHand(kf(t, [[0, 1340], [0.5, 1320], [1.9, 560], [2.6, 520]]), kf(t, [[0, 720], [1.0, 600], [1.9, 700], [2.6, 760]]), kf(t, [[0, 100], [1.9, 60]]), 0.9, 'relaxed')
    + grandHand(560, kf(t, [[0, 780], [2.8, 790], [3.4, 900]]), 70, 0.9, 'relaxed', true), 1);
  s += cam(c, sparkles(t, 1180, 660, 200, 34, 9, clamp(prog(t, 1.6, 2.4)) * (1 - prog(t, 4.6, 5.2)), 1.2), 1);
  const ttl = clamp(prog(t, 1.0, 1.7)) * (1 - prog(t, 3.9, 4.4));
  s += text('حكايات جدتي', 960, 210, 112, { fill: '#D9B66B', op: ttl, stroke: '#3a1a0a', sw: 6, font: 'Reem Kufi' });
  s += text('نيسكو الصغير — أمنية الأم', 960, 310, 56, { fill: '#F5E5CA', op: clamp(prog(t, 1.6, 2.2)) * (1 - prog(t, 3.9, 4.4)), stroke: '#3a1a0a', sw: 4 });
  s += text('الحلقة الأولى', 960, 372, 34, { fill: '#e8c88a', op: clamp(prog(t, 2.0, 2.5)) * (1 - prog(t, 3.9, 4.4)), stroke: '#3a1a0a', sw: 3 });
  s += grade({ warm: 0.12, vig: 0.75, paper: 0.3 }) + fade(1 - t / 0.6) + fade(prog(t, 4.75, 5.2), '#fff6e0');
  return s;
});

/* ===================================================== SCENE 1 — the woman's lonely home */
shot(5.2, 11.0, (t) => {
  const lt = t - 5.2;
  const c = [kf(t, [[5.2, 960], [11, 1150]], easeInOut), kf(t, [[5.2, 540], [11, 760]], easeInOut), kf(t, [[5.2, 1.0], [11, 1.75]], easeInOut)];
  let w = bg('village.jpg');
  [[300, 610], [690, 560], [1010, 520], [1420, 520], [1640, 560], [1370, 790]].forEach(([x, y], i) => { w += PR.smoke(t, x, y, 0.45, i + 4, 0.6); });
  // children playing in the lane
  const kids = [[0, 'k1', 0], [1, 'k2', 1.6], [2, 'k6', 3.1]].map(([i, st, ph]) => {
    const a = t * 1.1 + ph, x = 960 + Math.cos(a) * 110, y = 1000 + Math.sin(a) * 26;
    return { y, svg: kid.draw({ x, y, s: 0.22, walk: walkP(t, 1.6) + ph, walkAmp: 1, smile: 0.8, open: Math.max(0, Math.sin(t * 4 + ph)) * 0.6, look: [-Math.sin(a), 0], armL: [30, -20], armR: [40 + Math.sin(t * 8 + ph) * 20, -10] }, st, 'V' + i) };
  });
  kids.sort((a, b) => a.y - b.y).forEach((k) => { w += k.svg; });
  w += `<circle cx="${f(960 + Math.cos(t * 1.1 + 0.8) * 130)}" cy="${f(1000 - Math.abs(Math.sin(t * 4)) * 40)}" r="7" fill="#8F3A48" stroke="#4a1520" stroke-width="1.5"/>`;
  let s = cam(c, w, 1) + cam([c[0], c[1], 1 + (c[2] - 1) * 0.3], PR.birds(t, 7, 3), 0.3);
  s += rays(t, 1520, 170, 0.12, 9, 100) + dust(t, 20, 6) + grade({ warm: 0.1, leak: 0.25, vig: 0.4 }) + fade(1 - prog(t, 5.2, 5.8), '#fff6e0');
  return s;
});

function streetScene(t, c) {
  // interior seen through the window: the mother sits by the window
  const lookOut = kf(t, [[11, [-0.7, 0.1]], [13.4, [-0.9, 0.15]], [15.2, [-0.5, 0.2]], [16.4, [-0.2, 0.35]]]);
  const momP = { x: 1300, y: 1135, s: 0.42, ...live(t, 1), turn: -0.32, look: lookOut, smile: kf(t, [[11, 0.3], [14, 0.32], [16, 0.12]]), worry: kf(t, [[11, 0.1], [15, 0.45]]), brow: 0, armR: { a: 8, e: -10 }, armL: { a: 8, e: -10 } };
  let inside = `<g transform="translate(${WIN.x - 300},${WIN.y - 120}) scale(0.62)">${bg('kitchen_blur.jpg')}</g><rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" fill="#2a1a10" opacity="0.35"/>`;
  inside += mother.draw(momP, { noLegs: true });
  inside += `<rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" fill="url(#leak)" opacity="0.35"/>`;
  let s = `<clipPath id="winC"><rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}"/></clipPath><g clip-path="url(#winC)">${inside}</g>`;
  s += bg('street.png');
  // kids playing in the street
  const lt = t - 11;
  const kidA = { x: 300 + Math.sin(lt * 1.3) * 160, y: 900 + Math.cos(lt * 1.3) * 30 }, kidB = { x: 420 + Math.sin(lt * 1.3 + 2.2) * 170, y: 880 + Math.cos(lt * 1.3 + 2.2) * 30 };
  [[kidA, 'k3', 0], [kidB, 'k4', 2.2]].sort((a, b) => a[0].y - b[0].y).forEach(([k, st, ph], i) => { s += kid.draw({ x: k.x, y: k.y, s: 0.55, walk: walkP(t, 1.7) + ph, walkAmp: 1, smile: 0.85, open: Math.max(0, Math.sin(t * 5 + ph)) * 0.7, look: [Math.cos(lt * 1.3 + ph), 0], armL: [40, -30], armR: [50 + Math.sin(t * 9 + ph) * 20, -20], blink: K.blink(t, i + 5) }, st, 'S' + i); });
  // a village mother walks past holding her child's hand
  const px = kf(t, [[11, -260], [16.8, 760]], (x) => x), pz = { x: px, y: 1010, s: 0.34, walk: walkP(t, 0.85), walkAmp: 1, turn: 0.35, look: [0.6, 0.3], smile: 0.6, ...live(t, 3) };
  const childX = px + 150, childY = 1012;
  const hand = [childX - 34 * 0.62, childY - 150 * 0.62 - 10];
  pz.armL = { ...reach(pz, 'L', hand[0], hand[1]), hand: 'grip' };
  s += kid.draw({ x: childX, y: childY, s: 0.62, walk: walkP(t, 0.85) + 1.2, walkAmp: 1, smile: 0.7, look: [-0.8, -0.6], armL: [150, 15], armR: [12, 0], blink: K.blink(t, 9) }, 'k5', 'P');
  s += passerby.draw(pz);
  return s;
}
shot(11.0, 17.4, (t) => {
  const c = [kf(t, [[11, 960], [12.6, 960], [16.4, 1290], [17.4, 1300]], easeInOut), kf(t, [[11, 540], [12.6, 540], [16.4, 450], [17.4, 440]], easeInOut), kf(t, [[11, 1.0], [12.6, 1.02], [16.4, 2.6], [17.4, 2.75]], easeInOut)];
  return cam(c, streetScene(t, c)) + dust(t, 16, 8) + grade({ warm: 0.1, leak: 0.2, vig: 0.45 });
});
shot(17.4, 19.6, (t) => {
  // her empty hands; she looks down at them
  const raise = easeInOut(prog(t, 17.5, 18.3)) * (1 - easeInOut(prog(t, 19.1, 19.6)) * 0.4);
  const p = { x: 960, y: 2330, s: 1.25, ...live(t, 1), turn: -0.05, look: [0, kf(t, [[17.4, 0.2], [18.0, 1]])], smile: kf(t, [[17.4, 0.15], [18.6, 0]]), worry: kf(t, [[17.4, 0.3], [18.6, 0.75]]), tilt: kf(t, [[17.4, 0], [18.4, 6]]) };
  p.armR = { a: lerp(6, 12, raise), e: lerp(-8, -104, raise), hand: 'open', hr: lerp(0, -30, raise) };
  p.armL = { a: lerp(6, 12, raise), e: lerp(-8, -104, raise), hand: 'open', hr: lerp(0, -30, raise) };
  let s = `<g transform="translate(-300,-120) scale(1.3)">${bg('kitchen_blur.jpg')}</g>`;
  s += mother.draw(p, { noLegs: true });
  return s + rays(t, 300, -50, 0.18, 8, 40) + dust(t, 18, 3) + grade({ warm: 0.12, vig: 0.6 });
});

/* ===================================================== SCENE 2 — making the bread */
shot(19.6, 24.4, (t) => {
  const c = [kf(t, [[19.6, 930], [24.4, 900]]), kf(t, [[19.6, 470], [24.4, 480]]), kf(t, [[19.6, 1.5], [24.4, 1.62]])];
  const bowl = [PR.BOWL.x, PR.BOWL.y];
  const m = { ...MOM, ...live(t, 1), turn: 0.1, look: [-0.3, 0.7], smile: 0.4 };
  const n = { ...NBR, ...live(t, 2), turn: -0.35, look: [-0.8, 0.5], smile: 0.35 };
  // mother pours flour from a small sack (19.9–21.8), neighbour pours water (21.7–23.1), mother kneads (23.0+)
  const pour = prog(t, 19.9, 21.8), water = prog(t, 21.7, 23.1), knead = prog(t, 23.0, 24.4);
  const sackPos = [kf(t, [[19.6, 760], [20.1, 730], [21.8, 730], [22.2, 790]]), kf(t, [[19.6, 510], [20.1, 440], [21.8, 440], [22.2, 500]])];
  let mid = '';
  if (t < 22.4) {
    m.armR = { ...reach(m, 'R', sackPos[0] - 8, sackPos[1] + 10), hand: 'grip' };
    m.armL = { ...reach(m, 'L', sackPos[0] + 34, sackPos[1] - 4), hand: 'grip' };
    const tilt = pour > 0 && pour < 1 ? 70 : kf(t, [[19.6, 0], [20.1, 40], [21.8, 40], [22.2, 0]]);
    mid += `<g transform="translate(${f(sackPos[0] + 14)},${f(sackPos[1])}) rotate(${f(-tilt)})"><path d="M-22,30 C-30,0 -24,-24 -14,-32 L14,-32 C24,-24 30,0 22,30 Z" fill="#e2d3b0" stroke="#9a8660" stroke-width="2"/><path d="M-14,-26 l28,0" stroke="#7a5a32" stroke-width="4"/></g>`;
    mid += PR.stream(t, sackPos[0] - 2, sackPos[1] - 12, bowl[0] + 4, bowl[1] - 6, '#fbf4e4', pour > 0.05 && pour < 0.95 ? 1 : 0, 7);
  } else {
    const ph = Math.sin(t * 7);
    m.armR = { ...reach(m, 'R', bowl[0] - 22, bowl[1] - 6 + Math.max(0, ph) * 8), hand: 'open' };
    m.armL = { ...reach(m, 'L', bowl[0] + 22, bowl[1] - 6 + Math.max(0, -ph) * 8), hand: 'open' };
    m.look = [-0.2, 0.9];
  }
  const jugPos = [kf(t, [[19.6, 990], [21.6, 980], [22.0, 860], [23.1, 860], [23.6, 990]]), kf(t, [[19.6, 540], [21.6, 540], [22.0, 450], [23.1, 450], [23.6, 540]])];
  n.armR = { ...reach(n, 'R', jugPos[0], jugPos[1]), hand: 'grip' };
  if (t > 21.7 && t < 23.4) n.armL = { ...reach(n, 'L', jugPos[0] + 50, jugPos[1] + 26), hand: 'open' };
  const jt = kf(t, [[19.6, 0], [21.9, 0], [22.2, -55], [23.0, -55], [23.3, 0]]);
  mid += `<g transform="translate(${f(jugPos[0] - 10)},${f(jugPos[1] - 10)}) rotate(${f(jt)})"><path d="M-14,30 C-26,8 -22,-12 -10,-18 L-10,-30 L6,-30 L6,-18 C18,-12 22,8 10,30 Z" fill="#B87048" stroke="#7a4426" stroke-width="2"/></g>`;
  mid += PR.stream(t, jugPos[0] - 36, jugPos[1] - 34, bowl[0] + 8, bowl[1] - 8, '#cfe4ec', water > 0.1 && water < 0.9 ? 1 : 0, 5);
  const tb = { bowlFlour: clamp(pour * 1.2), bowlWater: water > 0.2 && knead < 0.2 ? 1 : 0, bowlDough: knead > 0 ? 1 : 0, bowlSquash: 1 + Math.sin(t * 7) * 0.08, sack: t > 22.3, jug: false };
  let s = cam(c, kitchen(t, { mom: m, nbr: n, mid, table: tb }));
  s += cam(c, dust(t, 40, 11, '#fffaf0', [600, 320, 900, 540], 0.5), 1);
  return s + grade({ warm: 0.1, vig: 0.45, leak: 0.15 });
});
shot(24.4, 26.4, (t) => {
  // close-up: hands kneading, flour floating in the sunlight
  const c = [700, 470, kf(t, [[24.4, 3.4], [26.4, 3.8]])];
  const bowl = [PR.BOWL.x, PR.BOWL.y];
  const m = { ...MOM, ...live(t, 1), look: [-0.2, 0.9] };
  const ph = Math.sin(t * 6.5);
  m.armR = { ...reach(m, 'R', bowl[0] - 20 + ph * 3, bowl[1] - 8 + Math.max(0, ph) * 9), hand: 'open', hr: -20 };
  m.armL = { ...reach(m, 'L', bowl[0] + 22 - ph * 3, bowl[1] - 8 + Math.max(0, -ph) * 9), hand: 'open', hr: -20 };
  let s = cam(c, kitchen(t, { blur: true, mom: m, table: { bowlDough: 1, bowlSquash: 1 + ph * 0.12, jug: false, sack: false } }));
  s += cam(c, dust(t, 70, 13, '#fffaf0', [600, 400, 820, 530], 0.35), 1);
  return s + rays(t, 300, -60, 0.2, 7, 45) + grade({ warm: 0.12, vig: 0.55 });
});
// balls appear one by one
const ballAt = (i, t0, t1) => t0 + (t1 - t0) * (i / 12);
shot(26.4, 28.6, (t) => {
  const c = [kf(t, [[26.4, 860], [28.6, 960]]), 520, 3.0];
  const m = { ...MOM, ...live(t, 1), look: [0.3, 0.9] };
  const n = { ...NBR, ...live(t, 2), look: [-0.6, 0.7], smile: 0.4 };
  const k = Math.min(11, Math.floor(prog(t, 26.4, 28.4) * 12));
  const tgt = PR.BALLS[k];
  const roll = Math.sin(t * 12) * 4;
  m.armR = { ...reach(m, 'R', tgt.x - 10 + roll, tgt.y - 20), hand: 'grip' };
  m.armL = { ...reach(m, 'L', tgt.x + 12 - roll, tgt.y - 24), hand: 'open', hr: -30 };
  const balls = PR.BALLS.map((b, i) => (i < k ? { ...b } : i === k ? { ...b, scale: 0.7 + 0.3 * (prog(t, 26.4, 28.4) * 12 - k) } : null));
  return cam(c, kitchen(t, { blur: true, mom: m, nbr: n, table: { balls, blob: { x: 1150, y: 550, r: lerp(26, 6, prog(t, 26.4, 28.4)) }, bowlDough: 0, jug: false } })) + grade({ warm: 0.1, vig: 0.5 });
});
shot(28.6, 30.4, (t) => {
  // overhead: the twelve dough balls on the floured cloth
  const rot = kf(t, [[28.6, -3], [30.4, 2]]), z = kf(t, [[28.6, 1.0], [30.4, 1.08]]);
  let s = `<g transform="translate(960,540) rotate(${f(rot)}) scale(${f(z)}) translate(-960,-540)">`;
  s += `<rect x="-200" y="-200" width="2320" height="1480" fill="url(#woodGrain)"/><rect x="-200" y="-200" width="2320" height="1480" fill="#2a1408" opacity="0.15"/>`;
  s += `<rect x="460" y="220" width="1000" height="640" rx="14" fill="#efe3c8" stroke="#cdb890" stroke-width="3"/>`;
  const r = mkRng(8); let fl = ''; for (let i = 0; i < 400; i++) fl += `<circle cx="${f(440 + r() * 1040)}" cy="${f(200 + r() * 680)}" r="${f(0.8 + r() * 2.6)}"/>`;
  s += `<g fill="#fffaf0" opacity="0.85">${fl}</g>`;
  for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
    const x = 620 + i * 228, y = 340 + row * 200;
    s += `<ellipse cx="${x + 10}" cy="${y + 14}" rx="74" ry="70" fill="#6b4a2a" opacity="0.25" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="70" fill="url(#doughGrad)" stroke="#c9a876" stroke-width="2"/><ellipse cx="${x - 24}" cy="${y - 26}" rx="20" ry="12" fill="#fffaf0" opacity="0.7"/>`;
  }
  s += `<ellipse cx="260" cy="900" rx="200" ry="200" fill="${'#8a5a36'}" stroke="#3e2513" stroke-width="6"/><ellipse cx="260" cy="900" rx="160" ry="160" fill="#b07a4c"/>`;
  s += `</g>`;
  return s + rays(t, 100, -100, 0.18, 8, 40) + dust(t, 30, 21) + grade({ warm: 0.12, vig: 0.55 });
});

/* ===================================================== SCENE 3 — the mother's wish */
const balls12 = () => PR.BALLS.map((b) => ({ ...b }));
shot(30.4, 33.3, (t) => {
  const c = [kf(t, [[30.4, 780], [33.3, 760]]), kf(t, [[30.4, 430], [33.3, 400]]), kf(t, [[30.4, 2.0], [33.3, 2.4]], easeInOut)];
  const sigh = Math.exp(-Math.pow((t - 32.6) / 0.5, 2));
  const m = { ...MOM, ...live(t, 1), turn: 0.15, look: [0.4, 0.95], smile: kf(t, [[30.4, 0.3], [33.3, 0.12]]), worry: kf(t, [[30.4, 0.1], [33.3, 0.5]]), tilt: 4, breathe: t + sigh * 1.5 };
  m.armR = { ...reach(m, 'R', 800, 540), hand: 'relaxed' }; m.armL = { ...reach(m, 'L', 860, 546), hand: 'relaxed' };
  const n = { ...NBR, ...live(t, 2), look: [-0.7, 0.6], smile: 0.2 };
  return cam(c, kitchen(t, { mom: m, nbr: n, table: { balls: balls12(), bowlDough: 0, jug: false } })) + grade({ warm: 0.12, vig: 0.55, leak: 0.2 });
});
shot(33.3, 35.7, (t) => {
  // dream: little children around the table, laughing (imagined)
  const a = clamp(prog(t, 33.3, 33.9)) * (1 - prog(t, 35.2, 35.7));
  const c = [960, 520, kf(t, [[33.3, 1.35], [35.7, 1.45]])];
  const m = { ...MOM, x: 560, ...live(t, 1), turn: 0.4, look: [0.9, 0.3], smile: kf(t, [[33.3, 0.2], [34.2, 0.75]]), smileEyes: kf(t, [[33.3, 0], [34.4, 0.4]]) };
  let dream = '';
  const seats = [[700, 'k2'], [830, 'k1'], [960, 'k4'], [1090, 'k6'], [1220, 'k5']];
  seats.forEach(([x, st], i) => { dream += kid.draw({ x, y: 800, s: 1.6, smile: 0.9, open: Math.max(0, Math.sin(t * 5 + i)) * 0.6, look: [Math.sin(t + i), -0.2], blink: K.blink(t, i), armL: [20 + Math.max(0, Math.sin(t * 4 + i)) * 50, -30], armR: [16, 0], headTilt: Math.sin(t * 3 + i) * 6 }, st, 'D' + i); });
  const s = cam(c, kitchen(t, { blur: true, mom: m, behind: `<clipPath id="dreamClip"><rect x="0" y="0" width="1920" height="${KL.table.yBack + 30}"/></clipPath><g opacity="${f(a)}" clip-path="url(#dreamClip)">${dream}</g>`, table: { balls: balls12(), jug: false } }));
  return s + `<rect width="1920" height="1080" fill="#fff4d8" opacity="${f(a * 0.28)}"/>` + sparkles(t, 960, 500, 520, 50, 4, a, 1.4)
    + `<rect width="1920" height="1080" fill="url(#vig)" opacity="${f(0.4 + a * 0.4)}"/>` + grade({ warm: 0.16, vig: 0.3, leak: 0.35 });
});
shot(35.7, 37.3, (t) => {
  // extreme close-up: her fingertip touches one dough ball
  const b = PR.BALLS[0];
  const c = [b.x - 6, b.y - 14, kf(t, [[35.7, 7.0], [37.3, 7.8]])];
  const m = { ...MOM, ...live(t, 1), look: [0.3, 0.9] };
  const touch = easeInOut(prog(t, 35.8, 36.6));
  m.armR = { ...reach(m, 'R', lerp(b.x - 60, b.x - 38, touch), lerp(b.y - 80, b.y - 48, touch)), hand: 'point', hr: -40 };
  return cam(c, kitchen(t, { blur: true, mom: m, table: { balls: balls12(), jug: false } })) + rays(t, 200, -80, 0.22, 7, 40) + grade({ warm: 0.14, vig: 0.65 });
});
shot(37.3, 41.0, (t) => {
  // push-in on her face; she looks up and whispers her wish (lip-sync with the narration)
  const s0 = kf(t, [[37.3, 1.15], [41.0, 1.5]], easeInOut);
  const p = { x: 960, y: 540 + (1850 - 330) * s0, s: s0, ...live(t, 1), turn: -0.08, look: [0.05, kf(t, [[37.3, 0.2], [37.9, -0.85]])], tilt: kf(t, [[37.3, 0], [38.4, -4]]),
    open: lip(t, L[5][0] + 1.0, L[5][1]) * 0.7, smile: kf(t, [[37.3, 0.1], [40.2, 0.22]]), worry: 0.55, brow: 0.25, tears: kf(t, [[38.2, 0], [39.6, 0.85]]) };
  p.armR = { a: -20, e: -125, hand: 'relaxed' }; p.armL = { a: -18, e: -122, hand: 'relaxed' };
  let s = `<g transform="translate(-200,-200) scale(1.25)">${bg('kitchen_blur.jpg')}</g>`;
  s += mother.draw(p, { noLegs: true });
  s += rays(t, 200, -100, 0.24, 7, 38) + `<ellipse cx="900" cy="300" rx="420" ry="260" fill="#fff0c8" opacity="0.14" filter="url(#blur30)"/>`;
  return s + dust(t, 26, 5) + grade({ warm: 0.14, vig: 0.62, leak: 0.25 });
});

/* ===================================================== SCENE 4 — the mother leaves */
shot(41.0, 45.9, (t) => {
  const c = [kf(t, [[41, 900], [45.9, 920]]), 470, kf(t, [[41, 1.55], [45.9, 1.6]])];
  const m = { ...MOM, ...live(t, 1), turn: kf(t, [[41, 0.1], [44.6, 0.1], [45.5, 0.55]]), look: kf(t, [[41, [0.2, 0.8]], [41.6, [-0.4, -0.6]], [42.4, [0, 0.9]], [44.6, [0, 0.6]], [45.5, [1, 0.2]]]),
    brow: kf(t, [[41.4, 0], [41.8, 0.8], [43, 0.3]]), smile: kf(t, [[41, 0.15], [42, 0.3]]), open: kf(t, [[41.5, 0], [41.7, 0.3], [42.0, 0]]) };
  // wipes her hands on the apron
  const wipe = t > 42.2 && t < 44.4 ? Math.sin(t * 9) : 0;
  if (t > 42.1 && t < 44.6) { m.armR = { ...reach(m, 'R', 715 + wipe * 10, 560), hand: 'open', hr: 40 }; m.armL = { ...reach(m, 'L', 765 - wipe * 10, 566), hand: 'open', hr: 40 }; }
  else if (t < 42.1) { m.armR = { ...reach(m, 'R', 800, 540), hand: 'relaxed' }; m.armL = { ...reach(m, 'L', 850, 546), hand: 'relaxed' }; }
  const n = { ...NBR, ...live(t, 2), turn: -0.35, look: kf(t, [[41, [-0.6, 0.6]], [45.3, [-0.6, 0.6]], [45.6, [-0.9, 0.1]]]), smile: 0.35 };
  return cam(c, kitchen(t, { mom: m, nbr: n, table: { balls: balls12(), jug: false } })) + grade({ warm: 0.1, vig: 0.45, leak: 0.15 });
});
shot(45.9, 49.4, (t) => {
  // she asks the neighbour to watch the dough (lip-sync); the neighbour nods with a smile
  const c = [kf(t, [[45.9, 920], [49.4, 930]]), 330, kf(t, [[45.9, 2.2], [49.4, 2.3]])];
  const m = { ...MOM, ...live(t, 1), turn: 0.55, look: [1, 0.1], smile: 0.4, open: lip(t, L[7][0], L[7][1]) * 0.75, brow: 0.15 };
  m.armL = { a: 30, e: -70, hand: 'open', hr: -20 };
  const nod = t > 47.6 && t < 48.8 ? Math.sin((t - 47.6) * 9) * 5 : 0;
  const n = { ...NBR, ...live(t, 2), turn: -0.45, look: [-1, 0.1], smile: kf(t, [[45.9, 0.3], [47.5, 0.6]]), tilt: nod, bob: Math.abs(nod) * 2 };
  return cam(c, kitchen(t, { blur: true, mom: m, nbr: n, table: { balls: balls12(), jug: false } })) + grade({ warm: 0.1, vig: 0.5 });
});
shot(49.4, 52.4, (t) => {
  // she walks to the wooden door, opens it, leaves; the door closes
  const c = [kf(t, [[49.4, 800], [52.4, 700]]), 520, 1.12];
  const x = kf(t, [[49.4, 740], [49.8, 700], [51.2, 220], [51.8, 170]], (u) => u);
  const walking = t > 49.6 && t < 51.6;
  const door = kf(t, [[50.8, 0], [51.2, 1], [51.9, 1], [52.35, 0]], easeInOut);
  const exit = prog(t, 51.45, 51.9);
  const m = { x, y: 860, s: 0.37, ...live(t, 1), turn: -0.45, look: [-1, 0], walk: walkP(t, 0.95), walkAmp: walking ? 1 : 0, smile: 0.35, opacity: 1 - exit };
  if (t > 50.7 && t < 51.3) m.armR = { ...reach(m, 'R', 270, 600), hand: 'grip' };
  const n = { ...NBR, ...live(t, 2), turn: -0.4, look: [-1, 0.2], smile: 0.3 };
  const behindTable = x > 560;
  return cam(c, kitchen(t, { door, nbr: n, mom: behindTable ? m : null, mid: '', onTable: behindTable ? '' : mother.draw(m), table: { balls: balls12(), jug: false } })) + grade({ warm: 0.1, vig: 0.45 });
});

module.exports = { S, kitchen, kidsOnTable, MOM, NBR, live, walkP, balls12 };
