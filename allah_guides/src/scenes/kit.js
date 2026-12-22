// Scene toolkit: camera with parallax planes, shot helpers, grading, transitions, text, flashback frames.
const { f, lerp, clamp, kf, ease, easeInOut, easeOut, easeIn, mkRng, prog } = require('../lib/util');

/** VIEW: when rendering the 16:9 version, the visible window (world units) — overlays are sized to it */
const VIEW = { on: false, x: 0, y: 0, w: 1080, h: 1920 };
/** run fn with the portrait frame (for memories that embed another episode frame) */
function portrait(fn) { const was = VIEW.on; VIEW.on = false; try { return fn(); } finally { VIEW.on = was; } }
/** camera: (cx,cy) = world point at frame centre, z = zoom; d = depth factor for parallax (1 = subject plane) */
function cam(c, inner, d = 1) {
  const [cx, cy, z] = c;
  const zz = 1 + (z - 1) * d;
  const px = 540 + (cx - 540) * d, py = 960 + (cy - 960) * d;
  return `<g transform="translate(540,960) scale(${zz.toFixed(4)}) translate(${f(-px)},${f(-py)})">${inner}</g>`;
}
/** natural blink 0..1 */
function blink(t, seed = 0) {
  const period = 3.3 + (seed % 3) * 0.8;
  const p = ((t + seed * 1.37) % period + period) % period;
  if (p < 0.07) return p / 0.07;
  if (p < 0.16) return 1 - (p - 0.07) / 0.09;
  return 0;
}
const idle = (t, seed = 0) => ({ tilt: Math.sin(t * 0.7 + seed) * 1.2, breathe: t + seed, bob: Math.sin(t * 1.6 + seed) * 1.5, blink: blink(t, seed) });
const walk = (t, sp = 0.95) => t * Math.PI * 2 * sp;
/** talking mouth (no audio dialogue: gentle natural articulation) */
const talk = (t, ph = 0, k = 0.5) => Math.max(0, Math.sin(t * 10 + ph) * Math.sin(t * 2.7 + ph)) * k;

const vr = () => VIEW.on ? `x="${f(VIEW.x)}" y="${f(VIEW.y)}" width="${f(VIEW.w)}" height="${f(VIEW.h)}"` : 'x="0" y="0" width="1080" height="1920"';
function grade(opt = {}) {
  const warm = opt.warm ?? 0.1;
  return `<rect ${vr()} fill="${opt.tint || '#ffb46a'}" opacity="${warm}" style="mix-blend-mode:soft-light"/>
    ${opt.leak ? `<rect ${vr()} fill="url(#leak)" opacity="${opt.leak}"/>` : ''}
    <rect ${vr()} fill="url(#vig)" opacity="${opt.vig ?? 0.45}"/>`;
}
const fade = (a, col = '#000') => a > 0.001 ? `<rect ${vr()} fill="${col}" opacity="${clamp(a).toFixed(3)}"/>` : '';
/** sun rays */
function rays(t, x = 900, y = -100, op = 0.16) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = 108 + i * 9 + Math.sin(t * 0.3 + i) * 1.5;
    s += `<path d="M${x},${y} L${f(x + Math.cos(a * Math.PI / 180) * 2600 - 60)},${f(y + Math.sin(a * Math.PI / 180) * 2600)} L${f(x + Math.cos(a * Math.PI / 180) * 2600 + 60)},${f(y + Math.sin(a * Math.PI / 180) * 2600)} Z" fill="#fff3d0" opacity="${f(op * (0.6 + 0.4 * Math.sin(t * 0.5 + i)))}"/>`;
  }
  return `<g filter="url(#blur14)" style="mix-blend-mode:screen">${s}</g>`;
}
/** floating pollen / dust in sunlight */
function dust(t, n = 22, seed = 4, color = '#fff6dc') {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const VW = VIEW.on ? VIEW.w : 1080, VH = VIEW.on ? VIEW.h : 1920, VX = VIEW.on ? VIEW.x : 0, VY = VIEW.on ? VIEW.y : 0;
    const x0 = r() * VW, y0 = r() * VH, sp = 8 + r() * 18, sz = 1.5 + r() * 3, ph = r() * 6;
    const x = VX + (x0 + Math.sin(t * 0.4 + ph) * 30 + t * sp * 0.6) % (VW + 20), y = VY + (y0 - t * sp + VH * 4) % VH;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(sz)}" fill="${color}" opacity="${f(0.2 + 0.3 * Math.abs(Math.sin(t + ph)))}"/>`;
  }
  return `<g filter="url(#blur1)">${s}</g>`;
}
/** Arabic text line (RTL, connected letters via shaping in Chromium) */
function arabic(text, x, y, size, opt = {}) {
  return `<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" unicode-bidi="plaintext" font-family="${opt.font || 'Amiri'}" font-weight="700" font-size="${size}" fill="${opt.fill || '#fff'}" opacity="${opt.op ?? 1}" ${opt.stroke ? `stroke="${opt.stroke}" stroke-width="${opt.sw || 6}" paint-order="stroke" stroke-linejoin="round"` : ''} ${opt.filter ? `filter="url(#${opt.filter})"` : ''}>${text}</text>`;
}
/** soft-edged memory/flashback vignette panel (warm sepia) */
function memory(inner, k, opt = {}) {
  const x = opt.x ?? 90, y = opt.y ?? 330, w = opt.w ?? 900, h = opt.h ?? 1260, sc = opt.scale ?? 1;
  const id = opt.id || 'mem';
  return `<g opacity="${clamp(k).toFixed(3)}" transform="translate(${x + w / 2},${y + h / 2}) scale(${sc}) translate(${-(x + w / 2)},${-(y + h / 2)})">
    <mask id="${id}M"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="40" fill="url(#memFeather)"/></mask>
    <g mask="url(#${id}M)"><g style="filter:sepia(${opt.sepia ?? 0.45}) saturate(${opt.sat ?? 1.05}) brightness(1.04)">${opt.raw ? inner : `<g transform="translate(${x},${y}) scale(${w / 1080},${h / 1920})">${inner}</g>`}</g></g></g>`;
}
const sceneDefs = `
  <filter id="blur6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
  <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0d05" stop-opacity="0.85"/></radialGradient>
  <linearGradient id="leak" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf8a" stop-opacity="0.8"/><stop offset="0.45" stop-color="#ffcf8a" stop-opacity="0"/></linearGradient>
  <radialGradient id="memFeather" cx="0.5" cy="0.5" r="0.62"><stop offset="0.7" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="hazeGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef0" stop-opacity="0"/><stop offset="1" stop-color="#e8eef0" stop-opacity="0.8"/></linearGradient>
  <filter id="textGlow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur in="SourceAlpha" stdDeviation="10" result="b"/><feFlood flood-color="#3a2410" flood-opacity="0.55"/><feComposite in2="b" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

/** shot list helper */
function timeline() {
  const shots = [];
  return {
    shots,
    shot(a, b, render, opt = {}) { shots.push({ a, b, render, ...opt }); },
    frame(t) {
      let s = shots.find((x) => t >= x.a && t < x.b) || shots[shots.length - 1];
      let out = s.render(t, (t - s.a) / (s.b - s.a));
      // cross-dissolve into the next shot when requested
      const i = shots.indexOf(s);
      const nx = shots[i + 1];
      if (nx && nx.xf && t > s.b - nx.xf) out += `<g opacity="${ease((t - (s.b - nx.xf)) / nx.xf).toFixed(3)}">${nx.render(t, (t - nx.a) / (nx.b - nx.a))}</g>`;
      return out;
    },
  };
}
module.exports = { VIEW, portrait, cam, blink, idle, walk, talk, grade, fade, rays, dust, arabic, memory, sceneDefs, timeline, f, lerp, clamp, kf, ease, easeInOut, easeOut, easeIn, mkRng, prog };
