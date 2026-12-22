// Animated props drawn per frame in world space (kitchen / village / street).
const { f, lerp, clamp, mkRng, kf, easeInOut } = require('../lib/util');
const { P } = require('../lib/defs');
const { K } = require('../environments/backgrounds');

/* dough ball positions on the floured cloth (12 balls, two rows) */
const BALLS = [];
for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) BALLS.push({ x: 806 + i * 62 + row * 22, y: K.table.yBack + 38 + row * 22, r: 11 });
const BOWL = { x: 700, y: K.table.yBack + 20 };
const NISKO = 7; // index of the ball that becomes Nisko
const KID_STYLES = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'nisko', 'k3', 'k2', 'k6', 'k4'];

function doughBall(x, y, r, opt = {}) {
  const sq = opt.squash || 1;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(1 / Math.sqrt(sq))},${f(sq)})" opacity="${opt.op ?? 1}">
    <ellipse cx="0" cy="${f(r * 0.55)}" rx="${f(r * 1.05)}" ry="${f(r * 0.32)}" fill="#6b4a2a" opacity="0.35"/>
    <path d="M${-r},${f(r * 0.45)} C${-r},${-r * 1.05} ${r},${-r * 1.05} ${r},${f(r * 0.45)} C${r * 0.6},${f(r * 0.7)} ${-r * 0.6},${f(r * 0.7)} ${-r},${f(r * 0.45)} Z" fill="url(#doughGrad)" stroke="#c9a876" stroke-width="${f(Math.max(0.5, r * 0.06))}"/>
    <ellipse cx="${f(-r * 0.35)}" cy="${f(-r * 0.4)}" rx="${f(r * 0.28)}" ry="${f(r * 0.16)}" fill="#fffaf0" opacity="0.75"/>
    ${opt.flour ? `<g fill="#fffaf2" opacity="0.8"><circle cx="${f(r * 0.2)}" cy="${f(-r * 0.6)}" r="${f(r * 0.06)}"/><circle cx="${f(-r * 0.1)}" cy="${f(-r * 0.2)}" r="${f(r * 0.05)}"/><circle cx="${f(r * 0.5)}" cy="${f(-r * 0.1)}" r="${f(r * 0.05)}"/></g>` : ''}
  </g>`;
}

/* the wooden table with cloth, bowl and dough; opt.balls = array of {x,y,r,op,squash,glow} or null */
function table(t, opt = {}) {
  const { x0, x1, yBack, yFront, legY } = K.table;
  let s = '';
  // legs
  s += `<rect x="${x0 - 10}" y="${yFront + 30}" width="26" height="${legY - yFront - 30}" fill="${P.woodDeep}"/><rect x="${x1 - 16}" y="${yFront + 30}" width="26" height="${legY - yFront - 30}" fill="${P.woodDeep}"/>`;
  s += `<ellipse cx="${(x0 + x1) / 2}" cy="${legY + 4}" rx="${(x1 - x0) / 2 + 60}" ry="18" fill="#2a1a0c" opacity="0.35" filter="url(#blur8)"/>`;
  // top surface
  const top = `M${x0},${yBack} L${x1},${yBack} L${x1 + 40},${yFront} L${x0 - 40},${yFront} Z`;
  s += `<path d="${top}" fill="url(#woodGrain)"/><path d="${top}" fill="#3a2010" opacity="0.12"/>`;
  s += `<path d="M${x0},${yBack} L${x1},${yBack}" stroke="#2e1a0a" stroke-width="2"/>`;
  // front board
  s += `<path d="M${x0 - 40},${yFront} L${x1 + 40},${yFront} L${x1 + 40},${yFront + 34} L${x0 - 40},${yFront + 34} Z" fill="${P.wood}" stroke="${P.woodLine}" stroke-width="2"/><path d="M${x0 - 40},${yFront + 2} L${x1 + 40},${yFront + 2}" stroke="${P.woodLight}" stroke-width="2" opacity="0.7"/>`;
  // floured cloth
  s += `<path d="M770,${yBack + 22} L1210,${yBack + 22} L1240,${yFront - 6} L746,${yFront - 6} Z" fill="#efe3c8" stroke="#cdb890" stroke-width="1.5"/>`;
  const r = mkRng(5);
  let fl = ''; for (let i = 0; i < 90; i++) fl += `<circle cx="${f(760 + r() * 480)}" cy="${f(yBack + 22 + r() * 44)}" r="${f(0.6 + r() * 1.6)}"/>`;
  s += `<g fill="#fffaf0" opacity="0.8">${fl}</g>`;
  // wooden bowl (back-left) with dough inside
  if (opt.bowl !== false) {
    const bx = BOWL.x, by = BOWL.y;
    s += `<path d="M${bx - 66},${by - 6} C${bx - 62},${by + 34} ${bx + 62},${by + 34} ${bx + 66},${by - 6} Z" fill="${P.woodLight}" stroke="${P.woodLine}" stroke-width="2"/>`;
    s += `<ellipse cx="${bx}" cy="${by - 6}" rx="66" ry="14" fill="${P.wood}" stroke="${P.woodLine}" stroke-width="2"/>`;
    if (opt.bowlDough) s += `<ellipse cx="${bx}" cy="${f(by - 8 - opt.bowlDough * 6)}" rx="${f(48 * (opt.bowlSquash || 1))}" ry="${f(10 + opt.bowlDough * 4)}" fill="url(#doughGrad)" stroke="#c9a876" stroke-width="1"/>`;
    if (opt.bowlFlour) s += `<ellipse cx="${bx}" cy="${by - 7}" rx="${f(40 * opt.bowlFlour)}" ry="${f(8 * opt.bowlFlour)}" fill="#fbf4e4"/>`;
    if (opt.bowlWater) s += `<ellipse cx="${bx + 6}" cy="${by - 8}" rx="${f(26 * opt.bowlWater)}" ry="${f(5 * opt.bowlWater)}" fill="#bcd8e0" opacity="0.8"/>`;
  }
  // flour sack & water jug on the table
  if (opt.sack !== false) s += `<path d="M1270,${yBack + 4} C1258,${yBack - 40} 1262,${yBack - 70} 1280,${yBack - 78} L1320,${yBack - 78} C1338,${yBack - 70} 1342,${yBack - 40} 1330,${yBack + 4} Z" fill="#e2d3b0" stroke="#9a8660" stroke-width="2"/><path d="M1280,${yBack - 70} l40,0" stroke="#7a5a32" stroke-width="4"/>`;
  if (opt.jug !== false) s += `<path d="M590,${yBack + 2} C574,${yBack - 30} 580,${yBack - 56} 596,${yBack - 62} L596,${yBack - 80} L616,${yBack - 80} L616,${yBack - 62} C632,${yBack - 56} 638,${yBack - 30} 622,${yBack + 2} Z" fill="#B87048" stroke="#7a4426" stroke-width="2"/>`;
  // dough balls / dough blob
  if (opt.blob) s += `<ellipse cx="${opt.blob.x}" cy="${opt.blob.y}" rx="${f(opt.blob.r * 1.6)}" ry="${f(opt.blob.r * 0.7)}" fill="url(#doughGrad)" stroke="#c9a876" stroke-width="1.2"/>`;
  if (opt.balls) opt.balls.forEach((b) => { if (b && (b.op ?? 1) > 0.01) s += (b.glow ? `<circle cx="${b.x}" cy="${b.y - b.r * 0.2}" r="${f(b.r * (2 + b.glow * 2.5))}" fill="url(#magic)" opacity="${f(clamp(b.glow))}"/>` : '') + doughBall(b.x, b.y, b.r * (b.scale || 1), { op: b.op, squash: b.squash, flour: true }); });
  return s;
}

/* straw broom: (x,y) = straw tip on the floor, ang = degrees from vertical (positive leans right) */
function broom(x, y, ang = -12, s = 1, opt = {}) {
  const r = mkRng(17);
  let straw = '';
  for (let i = 0; i < 46; i++) {
    const u = (i / 45 - 0.5);
    const x0 = u * 26, x1 = u * 78 + (r() - 0.5) * 8 + (opt.sweep || 0) * (1 - Math.abs(u)) * 10;
    straw += `<path d="M${f(x0)},-150 C${f(x0 + (x1 - x0) * 0.3)},-90 ${f(x1 * 0.9)},-40 ${f(x1)},0" stroke="${['#d9b66b', '#c9a052', '#e6c77e', '#b88a40'][i % 4]}" stroke-width="${f(2.2 + r() * 1.6)}" fill="none" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(ang)}) scale(${s})">
    <rect x="-6" y="-430" width="12" height="300" rx="5" fill="#8a5a32" stroke="#4a2c14" stroke-width="2"/>
    <path d="M-15,-160 C-14,-120 -40,-60 -40,0 L40,0 C40,-60 14,-120 15,-160 Z" fill="#b88a40"/>
    ${straw}
    <rect x="-17" y="-168" width="34" height="12" rx="3" fill="#7a3a2a"/><rect x="-21" y="-128" width="42" height="9" rx="3" fill="#7a3a2a"/>
  </g>`;
}

/* door leaf: open 0 (closed) .. 1 (fully open, swung into the room) */
function doorLeaf(open) {
  const { door } = K;
  const k = Math.cos(open * Math.PI * 0.5 * 0.92);
  const w = door.w * k;
  const leaf = `M0,${door.h} L0,90 Q${door.w / 2},-36 ${door.w},90 L${door.w},${door.h} Z`;
  return `<g transform="translate(${door.x},${door.y}) scale(${f(Math.max(0.05, k))},1)">
    ${open > 0.02 ? `<path d="M${door.w},0 L${door.w},${door.h}" stroke="#000" stroke-width="0"/>` : ''}
    <path d="${leaf}" fill="#7a4a28" stroke="#3e2412" stroke-width="${f(4 / Math.max(0.2, k))}"/>
    ${[0.25, 0.5, 0.75].map((u) => `<path d="M${door.w * u},70 L${door.w * u},${door.h - 10}" stroke="#5a341a" stroke-width="${f(5 / Math.max(0.3, k))}"/>`).join('')}
    <rect x="10" y="230" width="${door.w - 20}" height="16" fill="#4a2c14"/><rect x="10" y="470" width="${door.w - 20}" height="16" fill="#4a2c14"/>
    <circle cx="${door.w - 30}" cy="${door.h / 2 + 20}" r="9" fill="#c9a052" stroke="#6a4a1a" stroke-width="2"/>
  </g>
  ${open > 0.02 ? `<path d="M${door.x + w},${door.y + door.h} L${door.x + w},${door.y + 90} L${door.x + door.w},${door.y + 90} L${door.x + door.w},${door.y + door.h} Z" fill="#f6dca6" opacity="${f(0.55 * open)}"/>` : ''}`;
}
/* daylight seen through the open doorway */
function doorLight(open) {
  const { door } = K;
  if (open < 0.02) return '';
  return `<path d="M${door.x},${door.y + door.h} L${door.x},${door.y + 90} Q${door.x + door.w / 2},${door.y - 36} ${door.x + door.w},${door.y + 90} L${door.x + door.w},${door.y + door.h} Z" fill="#f8e4b4" opacity="${f(open)}"/>
    <path d="M${door.x + 20},${door.y + door.h} L${door.x + door.w - 10},${door.y + door.h} L${door.x + door.w + 260},1080 L${door.x - 40},1080 Z" fill="#fff0c8" opacity="${f(0.35 * open)}" filter="url(#blur8)"/>`;
}

/* window curtain gently moving */
function curtain(t) {
  const { win } = K;
  const sway = Math.sin(t * 0.9) * 10 + Math.sin(t * 2.1) * 4;
  const x = win.x + win.w - 40;
  return `<path d="M${x},${win.y - 10} L${x + 90},${win.y - 10} C${x + 96 + sway * 0.4},${win.y + 120} ${x + 110 + sway},${win.y + 220} ${x + 100 + sway * 1.3},${win.y + win.h + 10} C${x + 60 + sway},${win.y + win.h + 4} ${x + 30 + sway * 0.6},${win.y + win.h + 12} ${x + 10 + sway * 0.8},${win.y + win.h} C${x + 20},${win.y + 200} ${x + 4},${win.y + 100} ${x},${win.y - 10} Z" fill="#f1e2c4" opacity="0.92" stroke="#c9b08a" stroke-width="2"/>
    <path d="M${x + 30},${win.y} C${x + 34},${win.y + 120} ${x + 44 + sway * 0.6},${win.y + 220} ${x + 40 + sway},${win.y + win.h}" stroke="#8F3A48" stroke-width="6" fill="none" opacity="0.6"/>
    <path d="M${x + 60},${win.y} C${x + 66},${win.y + 120} ${x + 76 + sway * 0.8},${win.y + 220} ${x + 74 + sway * 1.1},${win.y + win.h}" stroke="#8F3A48" stroke-width="6" fill="none" opacity="0.6"/>
    <rect x="${x - 10}" y="${win.y - 20}" width="120" height="12" rx="4" fill="#6a4226"/>`;
}

/* tannour: glowing opening, embers, rising heat and smoke */
function tannourGlow(t, k = 1) {
  const { tannour: T } = K;
  const fl = 0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 7.3 + 1);
  return `<path d="M${T.x - 52},${T.y} L${T.x - 52},${T.y - 64} Q${T.x},${T.y - 100} ${T.x + 52},${T.y - 64} L${T.x + 52},${T.y} Z" fill="#ff9a40" opacity="${f(0.55 * fl * k)}" filter="url(#blur4)"/>
    <ellipse cx="${T.x}" cy="${T.y - 30}" rx="${f(150 * k)}" ry="${f(90 * k)}" fill="url(#fireGlow)" opacity="${f(0.55 * fl * k)}" style="mix-blend-mode:screen"/>
    <ellipse cx="${T.x}" cy="${T.y - T.r * 1.08}" rx="54" ry="14" fill="#ff8a30" opacity="${f(0.45 * fl * k)}" filter="url(#blur4)"/>
    ${smoke(t, T.x, T.y - T.r * 1.1, 0.5 * k, 3)}`;
}
function smoke(t, x, y, op = 0.5, seed = 1, scale = 1) {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < 7; i++) {
    const ph = r() * 4, life = ((t * 0.22 + i / 7 + ph) % 1);
    const px = x + Math.sin(life * 5 + ph) * 18 * scale + life * 40 * scale, py = y - life * 260 * scale, rr = (14 + life * 50) * scale;
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(rr)}" fill="#e8e2d8" opacity="${f(op * Math.sin(life * Math.PI) * 0.6)}"/>`;
  }
  return `<g filter="url(#blur8)">${s}</g>`;
}
function birds(t, n = 6, seed = 3, reg = [0, 60, 1920, 360], size = 1) {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const sp = 40 + r() * 50, y0 = reg[1] + r() * (reg[3] - reg[1]), x = ((r() * 2400 + t * sp) % 2400) - 240, flap = Math.sin(t * 9 + i * 1.7);
    const y = y0 + Math.sin(t * 0.8 + i) * 12, w = (11 + r() * 6) * size;
    s += `<path d="M${f(x - w)},${f(y - flap * 6 * size)} Q${f(x - w / 2)},${f(y - 5 * size)} ${f(x)},${f(y)} Q${f(x + w / 2)},${f(y - 5 * size)} ${f(x + w)},${f(y - flap * 6 * size)}" stroke="#3a3430" stroke-width="${f(2.2 * size)}" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
/* flour/water stream from (x0,y0) to (x1,y1) */
function stream(t, x0, y0, x1, y1, color, amt = 1, wide = 6) {
  if (amt < 0.02) return '';
  const r = mkRng(Math.floor(t * 30)); let s = `<path d="M${x0},${y0} Q${f((x0 + x1) / 2 + 6)},${f((y0 + y1) / 2)} ${x1},${y1}" stroke="${color}" stroke-width="${f(wide * amt)}" fill="none" stroke-linecap="round" opacity="0.85"/>`;
  for (let i = 0; i < 10; i++) { const u = r(); s += `<circle cx="${f(lerp(x0, x1, u) + (r() - 0.5) * 8)}" cy="${f(lerp(y0, y1, u))}" r="${f(1 + r() * 1.6)}" fill="${color}" opacity="0.8"/>`; }
  return s;
}

module.exports = { BOWL, BALLS, NISKO, KID_STYLES, doughBall, table, broom, doorLeaf, doorLight, curtain, tannourGlow, smoke, birds, stream };
