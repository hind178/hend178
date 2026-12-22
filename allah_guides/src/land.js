// 16:9 version: every shot is re-framed with a landscape camera window into the same animated scene.
// view = [cx, cy, w] (world units; h = w*9/16). A shot may give a start and an end view (eased camera move).
const K = require('./scenes/kit');
const FR = { ep1: require('./frames16x9/ep1'), ep2: require('./frames16x9/ep2') };

function viewAt(ep, TL, t) {
  const i = Math.max(0, TL.shots.findIndex((s) => t >= s.a && t < s.b) === -1 ? TL.shots.length - 1 : TL.shots.findIndex((s) => t >= s.a && t < s.b));
  const s = TL.shots[i];
  const spec = FR[ep][i] || { v: [540, 960, 1440] };
  const a = spec.v, b = spec.v2 || spec.v;
  const u = K.easeInOut(K.clamp((t - s.a) / (s.b - s.a)));
  const [cx, cy, w] = a.map((x, k) => K.lerp(x, b[k], u));
  return { i, x: cx - w / 2, y: cy - w * 9 / 32, w, h: w * 9 / 16 };
}
/** extend full-frame base rects and ground bands sideways so the wider window has no empty edges */
function extend(svg) {
  return svg
    .replace(/<rect width="1080" height="1920"/g, '<rect x="-3000" y="-3000" width="7080" height="7920"')
    .replace(/<rect x="0" y="(-?[\d.]+)" width="1080"/g, '<rect x="-3000" y="$1" width="7080"');
}
function frame16(ep, TL, t) {
  const v = viewAt(ep, TL, t);
  Object.assign(K.VIEW, { on: true, x: v.x, y: v.y, w: v.w, h: v.h });
  let inner;
  try { inner = extend(TL.frame(t)); } finally { K.VIEW.on = false; }
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${v.x.toFixed(1)} ${v.y.toFixed(1)} ${v.w.toFixed(1)} ${v.h.toFixed(1)}" width="1920" height="1080" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
}
/** another episode's frame, in its own 16:9 framing, placed into a panel (used by flashbacks in the 16:9 version) */
function embed(ep, TL, t, x, y, w, h) {
  const saved = { ...K.VIEW };
  const v = viewAt(ep, TL, t);
  Object.assign(K.VIEW, { on: true, x: v.x, y: v.y, w: v.w, h: v.h });
  let inner;
  try { inner = extend(TL.frame(t)); } finally { Object.assign(K.VIEW, saved); }
  return `<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="${v.x.toFixed(1)} ${v.y.toFixed(1)} ${v.w.toFixed(1)} ${v.h.toFixed(1)}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
}
module.exports = { frame16, viewAt, embed, extend };
