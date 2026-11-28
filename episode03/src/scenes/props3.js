// Episode 03 props: the flip ride (wide + close-up gondola), safety restraints, park bench.
const { f, lerp, clamp } = require('../lib/util');

/** wide view of the ride: tower + rotating arm + gondola that flips. ang = arm angle (deg, 0 = gondola at bottom),
 *  flip = extra gondola rotation (deg). riders drawn as small coloured figures (Lizette, Hind, Loreen). */
function ride(x, y, s, ang, flip = 0, opt = {}) {
  const L = 520;
  const a = ang * Math.PI / 180;
  const gx = Math.sin(a) * L, gy = Math.cos(a) * L;
  const rider = (dx, col, head) => `<g transform="translate(${dx},0)"><rect x="-13" y="-10" width="26" height="40" rx="8" fill="${col}"/><circle cx="0" cy="-22" r="13" fill="#f4d0b9"/><path d="M-14,-24 C-14,-44 14,-44 14,-24 L14,-14 C8,-20 -8,-20 -14,-14 Z" fill="${head}"/></g>`;
  const lights = Array.from({ length: 12 }, (_, i) => `<circle cx="${f(Math.sin(a) * (40 + i * 40))}" cy="${f(Math.cos(a) * (40 + i * 40))}" r="6" fill="${opt.lightsOn !== false && (i + Math.floor((opt.t || 0) * 6)) % 3 === 0 ? '#ffe680' : '#9a8a5a'}"/>`).join('');
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">
    <ellipse cx="0" cy="1180" rx="420" ry="50" fill="#000" opacity="0.25"/>
    <!-- base platform & queue fence -->
    <rect x="-380" y="1100" width="760" height="80" rx="10" fill="#c9c2b6" stroke="#8a8378" stroke-width="5"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${-360 + i * 64}" y="1060" width="8" height="44" fill="#d0392f"/>`).join('')}
    <!-- A-frame tower -->
    <path d="M-260,1100 L-30,-40 L30,-40 L260,1100 L200,1100 L0,40 L-200,1100 Z" fill="#2f4fb8" stroke="#1a2c6c" stroke-width="6"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${-230 + i * 28},${1000 - i * 130} L${230 - i * 28},${1000 - i * 130}" stroke="#1a2c6c" stroke-width="7"/>`).join('')}
    <!-- arm -->
    <g>
      <path d="M${f(-Math.cos(a) * 26)},${f(Math.sin(a) * 26)} L${f(gx - Math.cos(a) * 20)},${f(gy + Math.sin(a) * 20)} L${f(gx + Math.cos(a) * 20)},${f(gy - Math.sin(a) * 20)} L${f(Math.cos(a) * 26)},${f(-Math.sin(a) * 26)} Z" fill="#f1c40f" stroke="#a6800a" stroke-width="5"/>
      <path d="M0,0 L${f(-Math.sin(a) * 200)},${f(-Math.cos(a) * 200)}" stroke="#e67e22" stroke-width="40" stroke-linecap="round"/>
      <circle cx="${f(-Math.sin(a) * 200)}" cy="${f(-Math.cos(a) * 200)}" r="46" fill="#c0392b" stroke="#7a1f16" stroke-width="5"/>
      ${lights}
    </g>
    <circle r="48" fill="#ecf0f1" stroke="#7f8c8d" stroke-width="8"/><circle r="16" fill="#7f8c8d"/>
    <!-- gondola -->
    <g transform="translate(${f(gx)},${f(gy)}) rotate(${f(-ang + flip)})">
      <rect x="-190" y="-30" width="380" height="20" fill="#7f8c8d"/>
      <path d="M-180,-10 L180,-10 L160,80 L-160,80 Z" fill="#e74c3c" stroke="#7a1f16" stroke-width="5"/>
      ${rider(-100, '#151418', '#1d1c22')}${rider(0, '#f6f1e8', '#2f4fb8')}${rider(100, '#f2a7b3', '#efe9dc')}
      ${[-100, 0, 100].map((dx) => `<path d="M${dx - 16},-34 C${dx - 16},6 ${dx + 16},6 ${dx + 16},-34" stroke="#f1c40f" stroke-width="7" fill="none"/>`).join('')}
      <path d="M-160,40 L160,40" stroke="#fff" stroke-width="4" opacity="0.6"/>
    </g>
  </g>`;
}

/** gondola seat-backs (drawn behind the seated riders), close-up framing in frame coords */
function seatsBack(cx, y, s, n = 3, gap = 330) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = cx + (i - (n - 1) / 2) * gap;
    o += `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-150,-620 C-150,-700 150,-700 150,-620 L160,200 L-160,200 Z" fill="#2b2b33" stroke="#0f0f14" stroke-width="6"/>
      <path d="M-120,-600 L120,-600 L130,160 L-130,160 Z" fill="#3a3a46"/><rect x="-60" y="-660" width="120" height="70" rx="20" fill="#e74c3c"/></g>`;
  }
  return o;
}
/** over-the-shoulder restraint bars; close = 0 (raised) .. 1 (locked) */
function restraints(cx, y, s, close, n = 3, gap = 330, grip = []) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = cx + (i - (n - 1) / 2) * gap;
    const lift = (1 - close) * 520;
    o += `<g transform="translate(${f(x)},${f(y - lift * s)}) scale(${s})">
      <path d="M-150,-600 C-160,-300 -170,-60 -110,60 L110,60 C170,-60 160,-300 150,-600" fill="none" stroke="#f1c40f" stroke-width="44" stroke-linejoin="round"/>
      <path d="M-150,-600 C-160,-300 -170,-60 -110,60 L110,60 C170,-60 160,-300 150,-600" fill="none" stroke="#a6800a" stroke-width="6" opacity="0.6"/>
      <path d="M-140,-590 C-150,-300 -160,-80 -112,40" fill="none" stroke="#fff6c0" stroke-width="10" opacity="0.6"/>
      <rect x="-60" y="30" width="120" height="60" rx="14" fill="#2b2b33"/></g>`;
  }
  return o;
}
/** gondola front panel (hides lower bodies) */
function gondolaFront(cx, y, w) {
  return `<path d="M${cx - w / 2},${y} L${cx + w / 2},${y} L${cx + w / 2 - 40},${y + 700} L${cx - w / 2 + 40},${y + 700} Z" fill="#e74c3c" stroke="#7a1f16" stroke-width="8"/>
    <path d="M${cx - w / 2 + 20},${y + 30} L${cx + w / 2 - 20},${y + 30}" stroke="#fff" stroke-width="8" opacity="0.5"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${cx - w / 2 + 60 + i * (w - 120) / 8}" cy="${y + 80}" r="10" fill="#ffe680"/>`).join('')}`;
}
/** wooden park bench; back part (behind riders) and front part (seat edge + legs) */
function benchBack(cx, y, w) {
  return `<g>${[0, 1, 2].map((i) => `<rect x="${cx - w / 2}" y="${y - 330 + i * 70}" width="${w}" height="48" rx="10" fill="#9a6a40" stroke="#5a3a20" stroke-width="4"/>`).join('')}
    <rect x="${cx - w / 2 + 30}" y="${y - 350}" width="26" height="360" fill="#3a3a40"/><rect x="${cx + w / 2 - 56}" y="${y - 350}" width="26" height="360" fill="#3a3a40"/></g>`;
}
function benchFront(cx, y, w) {
  return `<g><rect x="${cx - w / 2 - 20}" y="${y}" width="${w + 40}" height="56" rx="12" fill="#a8774a" stroke="#5a3a20" stroke-width="5"/>
    <rect x="${cx - w / 2 + 20}" y="${y + 56}" width="30" height="300" fill="#3a3a40"/><rect x="${cx + w / 2 - 50}" y="${y + 56}" width="30" height="300" fill="#3a3a40"/></g>`;
}
/** seated lower body (lap + legs + shoes) hanging from a bench edge, per character */
function seatedLegs(char, x, y, s) {
  const st = {
    hind: { fill: 'url(#pRoyalLattice)', stroke: '#0f1d55', shoe: '#5b3324', legs: false },
    loreen: { fill: '#1d1b20', stroke: '#000', shoe: '#1d1c22', sole: '#f4f4f2', legs: false },
    lizette: { fill: '#f7f7f5', stroke: '#b4b8c2', shoe: '#d8b98e', legs: true },
  }[char];
  const body = st.legs
    ? `<path d="M-110,-10 L110,-10 L100,120 L60,420 L18,420 L5,140 L-5,140 L-18,420 L-60,420 L-100,120 Z" fill="${st.fill}" stroke="${st.stroke}" stroke-width="4"/>`
    : `<path d="M-130,-10 L130,-10 C150,140 160,300 150,420 L-150,420 C-160,300 -150,140 -130,-10 Z" fill="${st.fill}" stroke="${st.stroke}" stroke-width="4"/>
       <path d="M-60,40 L-70,410 M0,40 L0,410 M60,40 L70,410" stroke="#000" stroke-width="5" opacity="0.18"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${s})">${body}
    <ellipse cx="-42" cy="438" rx="44" ry="22" fill="${st.shoe}"/><ellipse cx="42" cy="438" rx="44" ry="22" fill="${st.shoe}"/>
    ${st.sole ? `<path d="M-86,448 L2,448 M-2,448 L86,448" stroke="${st.sole}" stroke-width="8"/>` : ''}</g>`;
}
/** old-photo frame for the childhood memory */
function photoFrame(inner) {
  return `<g><rect x="90" y="380" width="900" height="1160" rx="20" fill="#f3e6cc" stroke="#b49a6a" stroke-width="10"/>
    <clipPath id="photoClip"><rect x="130" y="420" width="820" height="1020" rx="8"/></clipPath>
    <g clip-path="url(#photoClip)" style="filter:sepia(0.75) contrast(0.95)">${inner}</g>
    <rect x="130" y="420" width="820" height="1020" rx="8" fill="none" stroke="#8a6a40" stroke-width="4"/></g>`;
}
module.exports = { ride, seatsBack, restraints, gondolaFront, benchBack, benchFront, seatedLegs, photoFrame };
