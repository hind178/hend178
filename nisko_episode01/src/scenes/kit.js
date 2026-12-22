// Scene toolkit (1920×1080): camera with parallax, backdrops, grading, particles, lip-sync, text, IK.
const path = require('path');
const fs = require('fs');
const { f, lerp, clamp, mkRng, kf, ease, easeInOut, easeOut, easeIn, prog, rad } = require('../lib/util');
const ROOT = path.join(__dirname, '..', '..');
const BG = (n) => 'file://' + path.join(ROOT, 'assets', 'backgrounds', n);
const ENV = JSON.parse(fs.readFileSync(path.join(ROOT, 'build', 'envelope.json'), 'utf8'));
const TIM = JSON.parse(fs.readFileSync(path.join(ROOT, 'build', 'timing.json'), 'utf8'));
const OFF = TIM.OFF;
const L = TIM.lines.map(([a, b]) => [a + OFF, b + OFF]); // absolute narration line times
const FPS = 30, W = 1920, H = 1080;

/** camera: world point (cx,cy) brought to frame centre with zoom z; d = parallax depth (1 = subject plane) */
function cam(c, inner, d = 1) {
  const [cx, cy, z] = c;
  const zz = 1 + (z - 1) * d;
  let px = 960 + (cx - 960) * d, py = 540 + (cy - 540) * d;
  if (zz >= 1) { const hx = 960 / zz, hy = 540 / zz; px = Math.min(1920 - hx, Math.max(hx, px)); py = Math.min(1080 - hy, Math.max(hy, py)); }
  return `<g transform="translate(960,540) scale(${zz.toFixed(4)}) translate(${f(-px)},${f(-py)})">${inner}</g>`;
}
const bg = (name, opt = {}) => `<image href="${BG(name)}" x="${opt.x ?? 0}" y="${opt.y ?? 0}" width="${opt.w ?? 1920}" height="${opt.h ?? 1080}" preserveAspectRatio="none" ${opt.op != null ? `opacity="${opt.op}"` : ''} ${opt.blur ? `filter="url(#blur${opt.blur})"` : ''}/>`;

/** natural blink 0..1 */
function blink(t, seed = 0) {
  const period = 3.3 + (seed % 3) * 0.8;
  const p = ((t + seed * 1.37) % period + period) % period;
  if (p < 0.07) return p / 0.07;
  if (p < 0.16) return 1 - (p - 0.07) / 0.09;
  return 0;
}
const idle = (t, seed = 0) => ({ tilt: Math.sin(t * 0.7 + seed) * 1.2, breathe: t + seed, bob: Math.sin(t * 1.6 + seed) * 1.5, blink: blink(t, seed) });
/** mouth openness from the narration loudness, inside [a,b] */
function lip(t, a, b) {
  if (t < a || t > b) return 0;
  const i = Math.min(ENV.length - 1, Math.max(0, Math.round(t * FPS)));
  return clamp(ENV[i] * (0.75 + 0.25 * Math.sin(t * 37)) * 1.05);
}
function grade(opt = {}) {
  const warm = opt.warm ?? 0.08;
  return `<rect width="1920" height="1080" fill="${opt.tint || '#ffb46a'}" opacity="${warm}" style="mix-blend-mode:soft-light"/>
    ${opt.leak ? `<rect width="1920" height="1080" fill="url(#leak)" opacity="${opt.leak}"/>` : ''}
    <rect width="1920" height="1080" fill="url(#vig)" opacity="${opt.vig ?? 0.5}"/>
    <image href="${BG('paper.png')}" width="1920" height="1080" opacity="${opt.paper ?? 0.35}" style="mix-blend-mode:multiply"/>`;
}
/** floating motes; region [x0,y0,x1,y1] in frame space */
function dust(t, n = 30, seed = 4, color = '#fff6dc', reg = [0, 0, 1920, 1080], size = 1) {
  const r = mkRng(seed); let s = '';
  const [x0, y0, x1, y1] = reg, w = x1 - x0, h = y1 - y0;
  for (let i = 0; i < n; i++) {
    const bx = r() * w, by = r() * h, sp = 6 + r() * 16, sz = (1.4 + r() * 3.2) * size, ph = r() * 6;
    const x = x0 + ((bx + Math.sin(t * 0.4 + ph) * 30 + t * sp * 0.5) % w + w) % w, y = y0 + ((by - t * sp) % h + h) % h;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(sz)}" fill="${color}" opacity="${f(0.25 + 0.4 * Math.abs(Math.sin(t * 0.8 + ph)))}"/>`;
  }
  return `<g filter="url(#blur1)">${s}</g>`;
}
function rays(t, x = 520, y = 200, op = 0.16, spread = 8, a0 = 28) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = rad(a0 + i * spread + Math.sin(t * 0.3 + i) * 1.2);
    s += `<path d="M${x},${y} L${f(x + Math.cos(a) * 2600 - 70)},${f(y + Math.sin(a) * 2600)} L${f(x + Math.cos(a) * 2600 + 70)},${f(y + Math.sin(a) * 2600)} Z" fill="#fff1c8" opacity="${f(op * (0.6 + 0.4 * Math.sin(t * 0.5 + i * 1.3)))}"/>`;
  }
  return `<g filter="url(#blur14)" style="mix-blend-mode:screen">${s}</g>`;
}
const fade = (a, col = '#000') => a > 0.001 ? `<rect x="-10" y="-10" width="1940" height="1100" fill="${col}" opacity="${clamp(a).toFixed(3)}"/>` : '';
/** golden magic sparkles around (x,y) */
function sparkles(t, x, y, rad0, n, seed, amt = 1, size = 1) {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, rr = rad0 * (0.3 + r() * 0.9), sp = 0.5 + r() * 1.2, ph = r() * 7;
    const life = ((t * sp + ph) % 2.2) / 2.2;
    const px = x + Math.cos(a + t * 0.6) * rr * (0.6 + life * 0.6), py = y + Math.sin(a + t * 0.6) * rr * 0.5 - life * rad0 * 1.4;
    const o = Math.sin(life * Math.PI) * amt;
    const sz = (2 + r() * 4) * size * (0.6 + 0.4 * Math.sin(t * 9 + ph));
    s += `<g transform="translate(${f(px)},${f(py)})" opacity="${f(o)}"><path d="M0,${f(-sz * 2.2)} L${f(sz * 0.45)},0 L0,${f(sz * 2.2)} L${f(-sz * 0.45)},0 Z M${f(-sz * 2.2)},0 L0,${f(sz * 0.45)} L${f(sz * 2.2)},0 L0,${f(-sz * 0.45)} Z" fill="#fff4c0"/><circle r="${f(sz * 0.8)}" fill="#ffe28a"/></g>`;
  }
  return `<g filter="url(#glow)">${s}</g>`;
}
/** Arabic text line (RTL) */
function text(str, x, y, size, opt = {}) {
  return `<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" font-family="${opt.font || 'Amiri'}" font-weight="700" font-size="${size}" fill="${opt.fill || '#F5E5CA'}" opacity="${opt.op ?? 1}" ${opt.stroke ? `stroke="${opt.stroke}" stroke-width="${opt.sw || 2}" paint-order="stroke"` : ''} ${opt.filter ? `filter="url(#${opt.filter})"` : ''} letter-spacing="${opt.ls || 0}">${str}</text>`;
}
/** two-bone IK for the villager rig. Returns {a,e} for armR (side='R') or armL (side='L'). */
function reach(pz, side, wx, wy, L1 = 248, L2 = 232) {
  const lx = 500 + (wx - pz.x) / pz.s, ly = 1850 + (wy - pz.y) / pz.s;
  const tx = side === 'R' ? lx : 1000 - lx, ty = ly;
  const S = [342, 520];
  let dx = tx - S[0], dy = ty - S[1]; let D = Math.hypot(dx, dy);
  const Dc = clamp(D, 40, (L1 + L2) * 0.985);
  const base = Math.atan2(-dx, dy) * 180 / Math.PI;
  const al = Math.acos(clamp((L1 * L1 + Dc * Dc - L2 * L2) / (2 * L1 * Dc), -1, 1)) * 180 / Math.PI;
  const be = Math.acos(clamp((L2 * L2 + Dc * Dc - L1 * L1) / (2 * L2 * Dc), -1, 1)) * 180 / Math.PI;
  return { a: base + al, e: -(al + be) };
}
/** shot-local time helpers */
const within = (t, a, b) => t >= a && t < b;

module.exports = { cam, bg, blink, idle, lip, grade, dust, rays, fade, sparkles, text, reach, within, L, OFF, FPS, W, H, BG, ROOT, kf, lerp, clamp, ease, easeInOut, easeOut, easeIn, prog, mkRng, f };
