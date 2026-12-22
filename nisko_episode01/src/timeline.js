// Episode timeline: picks the shot for time t (with short cross-dissolves where marked).
const A = require('./shots_a');
let B = { S: [] }; try { B = require('./shots_b'); } catch (e) { if (!/Cannot find module '.\/shots_b'/.test(e.message)) throw e; }
const shots = [...A.S, ...B.S].sort((a, b) => a.a - b.a);
const DUR = shots.length ? shots[shots.length - 1].b : 0;
function frame(t) {
  const i = shots.findIndex((s) => t >= s.a && t < s.b);
  const sh = shots[i >= 0 ? i : shots.length - 1];
  let svg = sh.render(Math.min(t, sh.b - 1e-3));
  // optional dissolve from the previous shot
  if (sh.xf && i > 0 && t < sh.a + sh.xf) {
    const prev = shots[i - 1], k = (t - sh.a) / sh.xf;
    svg = `<g>${prev.render(prev.b - 1e-3)}</g><g opacity="${k.toFixed(3)}">${svg}</g>`;
  }
  return svg;
}
module.exports = { frame, DUR, shots };
