// Reusable staged environments for both episodes.
const K = require('./kit');
const { cam, f, lerp, clamp, ease, mkRng } = K;
const { layer } = require('../world/layers');
const N = require('../world/nature');
const V = require('../world/vehicles');
const G = require('../characters/goat');
const { C } = require('../characters/cast');

const CARS = [ // the family convoy (order on the road)
  { kind: 'suv', color: '#f1efe9', heads: [{ x: -80, col: '#3b302b', body: '#8ea4b5' }, { x: 150, col: '#f1e6cf', body: '#b9cfae' }] }, // father, Hind
  { kind: 'sedan', color: '#9da7b2', heads: [{ x: -60, col: '#1d1715', body: '#7d7160' }, { x: 120, col: '#2d6a6a', body: '#7a4b8c' }] }, // uncle 1
  { kind: 'hatch', color: '#b6463e', heads: [{ x: -60, col: '#5a4d45', body: '#ecebe4' }, { x: 100, col: '#b8434a', body: '#2f3b63' }] }, // uncle 2
  { kind: 'pickup', color: '#d9d2c1', heads: [{ x: 40, col: '#241812', body: '#d9774e' }] }, // brother drives the pickup
];

/** wide vista with parallax; px = camera pan (px), py = vertical offset */
function vista(t, o = {}) {
  const px = o.px || 0, py = o.py || 0, z = o.z || 1;
  let s = `<rect width="1080" height="1920" fill="#a3ae63"/>` + cam([540 + px * 0.04, 960 + py * 0.05, z], layer(o.sky || 'sky_day', -660, -300), 0.15);
  s += clouds(t, o);
  s += cam([540 + px * 0.12, 960 + py * 0.15, z], layer('mtn_far', -1500, 220 + (o.mtnY || 0)), 0.3);
  s += cam([540 + px * 0.25, 960 + py * 0.3, z], layer('mtn_mid', -1700, 430 + (o.mtnY || 0)), 0.5);
  if (o.village) s += cam([540 + px * 0.45, 960 + py * 0.5, z], layer('village_far', o.vx ?? -900, o.vy ?? 900, o.vk ?? 0.8), 0.7);
  s += cam([540 + px * 0.6, 960 + py * 0.7, z], `<rect x="-1600" y="${1500 + (o.hillY || 0)}" width="4400" height="2000" fill="#a9b467"/>` + layer('hills_fields', -1600, 1080 + (o.hillY || 0)), 0.85);
  return s;
}
function clouds(t, o) { return `<g opacity="0.7">${N.clouds(t, 1080, 120, 3, 5, 6, 0.5)}</g>`; }

/** side tracking shot along a country road. dist = metres travelled (px at subject plane) */
function roadTrack(t, dist, o = {}) {
  const roadY = o.roadY || 1430;
  let s = layer(o.sky || 'sky_day', -500 - dist * 0.01, -360);
  s += `<g opacity="0.75">${N.clouds(t, 1080, 140, 3, 8, 4, 0.5)}</g>`;
  s += layer('mtn_far', -200 - (dist * 0.04) % 2000, 160 + (o.hz || 0));
  s += layer('mtn_mid', -300 - (dist * 0.09) % 2400, 330 + (o.hz || 0));
  s += layer('hills_fields', -200 - (dist * 0.22) % 2800, 880 + (o.hz || 0));
  // verge & road
  s += `<rect x="0" y="${roadY - 140}" width="1080" height="${1920 - roadY + 140}" fill="#b9ae6e"/>`;
  const r = mkRng(4);
  // roadside poplars / oaks scrolling past (mid speed)
  for (let i = 0; i < 9; i++) {
    const base = i * 520 + r() * 200, x = ((base - dist * 0.65) % 4680 + 4680) % 4680 - 400;
    if (x > -300 && x < 1400) s += i % 3 === 0 ? N.oak(x, roadY - 150, 0.7, Math.sin(t * 1.2 + i) * 1.5) : N.poplar(x, roadY - 150, 0.85, Math.sin(t * 1.4 + i) * 1.2);
  }
  s += N.grass(-100, 1180, roadY - 120, 50, t, 31, { h: 40, sway: 4 }).replace(/<path d="M/g, '<path transform="translate(0,0)" d="M');
  s += `<rect x="0" y="${roadY - 70}" width="1080" height="150" fill="#76726c"/><rect x="0" y="${roadY - 74}" width="1080" height="8" fill="#a8a294"/><rect x="0" y="${roadY + 76}" width="1080" height="8" fill="#a8a294"/>`;
  for (let i = 0; i < 8; i++) { const x = ((i * 220 - dist) % 1760 + 1760) % 1760 - 200; s += `<rect x="${f(x)}" y="${roadY - 2}" width="110" height="8" fill="#efe7cf" opacity="0.85"/>`; }
  s += o.cars || '';
  s += `<rect x="0" y="${roadY + 84}" width="1080" height="${1920 - roadY}" fill="#aaa064"/>`;
  // fast foreground grass & rocks (motion blur)
  let fg = '';
  for (let i = 0; i < 6; i++) { const x = ((i * 380 - dist * 1.6) % 2280 + 2280) % 2280 - 300; fg += N.rock(x, roadY + 260 + (i % 2) * 120, 0.5 + (i % 3) * 0.2, i); }
  s += `<g filter="url(#blur4)">${fg}${N.grass(-200, 1280, 1900, 60, t, 9, { h: 160, sway: 6 }).replace(/<path d="M(-?[\d.]+)/g, (m, x) => `<path d="M${f(((+x - dist * 2.2) % 1480 + 1480) % 1480 - 200)}`)}</g>`;
  return s;
}
/** draw the convoy for a side tracking shot; xs = screen x of each car, moving */
function convoySide(t, dist, xs, y, s, opt = {}) {
  return xs.map((x, i) => x == null ? '' : V.car(CARS[i].kind, { x, y: y + (opt.dy ? opt.dy[i] || 0 : 0), s, dir: opt.dir || 1, dist, t, moving: opt.moving ?? true, color: CARS[i].color, heads: opt.heads === false ? [] : CARS[i].heads, id: `cv${i}`, seed: i * 1.7, cargo: opt.cargo && i === 3 ? opt.cargo : '', cargoFront: opt.cargoFront && i === 3 ? opt.cargoFront : '', door: opt.doors ? opt.doors[i] : 0 })).join('');
}

/** high aerial-style view of the winding mountain road; u = progress along the road for the lead car */
function aerial(t, u, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#93a35a"/>`;
  s += cam([540, 960, 1], layer('mtn_mid', -1900, -260, 1.2), 1);
  s += `<rect x="0" y="760" width="1080" height="1160" fill="#a2ad62"/>`;
  const r = mkRng(12);
  for (let i = 0; i < 70; i++) s += `<path d="M${f(r() * 1080)},${f(780 + r() * 1100)} l${f(120 + r() * 200)},${f(-20 + r() * 40)} l${f(-40 + r() * 80)},${f(40 + r() * 60)} l${f(-140 - r() * 200)},${f(-10 + r() * 30)} Z" fill="${['#c9b86a', '#b5b05a', '#8e9e4c', '#d8c37c'][i % 4]}" opacity="0.6"/>`;
  // road as a bezier S-curve from the bottom-left up into the valley
  const P = [[-80, 1980], [380, 1620], [900, 1460], [700, 1180], [260, 1050], [520, 860], [900, 790]];
  const { smooth } = require('../lib/util');
  const d = smooth(P, false, 1);
  s += `<path d="${d}" stroke="#d8cfb4" stroke-width="64" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#7d7872" stroke-width="52" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#efe7cf" stroke-width="3" stroke-dasharray="18 22" fill="none"/>`;
  for (let i = 0; i < 40; i++) { const x = r() * 1080, y = 800 + r() * 1100; s += N.oak(x, y, 0.16 + r() * 0.12, 0); }
  // stream along the valley
  s += N.stream([[1100, 1900, 50], [800, 1700, 46], [980, 1360, 40], [620, 1120, 34], [820, 900, 26]], t, { id: 'aer', lines: 3, speed: 30 });
  // cars along the polyline (sampled)
  const samp = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 20; k++) { const q = k / 20; samp.push([lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q)]); }
  const at = (v) => { const i = clamp(v, 0, 0.999) * (samp.length - 1); const a = samp[Math.floor(i)], b = samp[Math.ceil(i)]; const q = i - Math.floor(i); return [lerp(a[0], b[0], q), lerp(a[1], b[1], q), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  CARS.forEach((c, i) => {
    const [x, y, ang] = at(u - i * 0.045); const k = lerp(0.9, 0.45, clamp((1980 - y) / 1200));
    s += `<g transform="translate(${f(x)},${f(y)}) rotate(${f(ang * 57.3)}) scale(${f(k)})"><rect x="-34" y="-17" width="68" height="34" rx="9" fill="#1e1810" opacity="0.3" transform="translate(4,6)"/><rect x="-34" y="-17" width="68" height="34" rx="9" fill="${c.color}"/><rect x="${c.kind === 'pickup' ? 2 : -12}" y="-13" width="${c.kind === 'pickup' ? 20 : 30}" height="26" rx="5" fill="#3c4a58"/>${c.kind === 'pickup' ? '<rect x="-30" y="-13" width="28" height="26" fill="#b0a690"/>' : ''}</g>`;
  });
  s += `<g opacity="0.55">${N.clouds(t, 1080, 380, 2, 13, 12, 0.35)}</g>`;
  return s;
}

/** car interior with Hind at the right-hand window; land = scrolling landscape speed; o.look/o.expr */
function interior(t, o = {}) {
  const sp = o.speed ?? 260;
  const d = t * sp;
  let land = layer(o.sky || 'sky_day', -500, -200) + layer('mtn_far', -200 - (d * 0.05) % 2000, 120) + layer('mtn_mid', -300 - (d * 0.1) % 2400, 300) + layer('hills_fields', -100 - (d * 0.35) % 2800, 760);
  if (o.extra) land += o.extra(d);
  for (let i = 0; i < 5; i++) { const x = ((i * 600 - d * 1.2) % 3000 + 3000) % 3000 - 400; land += N.poplar(x, 1120, 1.1, 0); }
  land += `<g filter="url(#blur4)"><rect x="0" y="1000" width="1080" height="200" fill="#a9a467"/>${N.grass(0, 1080, 1060, 40, t, 3, { h: 60 }).replace(/<path d="M(-?[\d.]+)/g, (m, x) => `<path d="M${f(((+x - d * 2) % 1280 + 1280) % 1280 - 100)}`)}</g>`;
  const I = V.interior(land, { wx: 360, wy: 330, ww: 760, wh: 760 });
  const bounce = Math.sin(t * 9) * 1.5 + Math.sin(t * 3.1) * 1.2;
  const hind = C.hind.draw({ x: 300 + (o.lean || 0), y: 2380 + bounce, s: o.s || 1.12, sit: true, turn: o.turn ?? 0.45, look: o.look || [0.8, -0.05], ...K.idle(t, 3), blink: o.blink ?? K.blink(t, 3), smile: o.smile ?? 0.35, brow: o.brow || 0, worry: o.worry || 0, open: o.open || 0, armR: o.armR || { a: 4, e: -30 }, armL: o.armL || { a: 10, e: -40 }, tilt: o.tilt ?? 0 });
  const seat = `<path d="M-60,560 C-40,470 60,440 120,470 L150,1300 L-60,1300 Z" fill="#4a4541"/><path d="M-30,600 C0,520 70,500 110,520" stroke="#615b55" stroke-width="10" fill="none"/>
    <rect x="-40" y="380" width="200" height="150" rx="40" fill="#544e49"/><path d="M0,1500 C200,1440 520,1440 700,1500 L740,1920 L-40,1920 Z" fill="#3a3633"/>
    <path d="M760,1200 L1080,1180 L1080,1300 L760,1330 Z" fill="#4f4a45"/><rect x="820" y="1220" width="140" height="26" rx="12" fill="#2f2c2a"/>`;
  return I.under + I.window + `<g transform="translate(0,${f(bounce * 0.4)})">${I.frame}</g>` + `<g transform="translate(0,${f(bounce * 0.6)})">${seat}</g>` + (o.behind || '') + hind + `<rect width="1080" height="1920" fill="url(#leak)" opacity="0.25"/>` + (o.front || '');
}

/** picnic spot (unsuitable): murky stream, blanket, food; phase 0..1 = hour passing */
function stream0(t, murky = true) { return N.stream([[-100, 900, 190], [300, 885, 210], [700, 910, 200], [1100, 880, 210], [1500, 900, 200], [1900, 875, 190]], t, { id: 'bad', murky, lines: 7, speed: 30 }); }
function picnicBase(t, o = {}) {
  const camX = o.camX ?? 0;
  let s = `<rect width="1080" height="1920" fill="#8f9a55"/>` + cam([540 + camX, 960, o.z || 1], `<rect x="-1200" y="1700" width="3600" height="1600" fill="#8f9a55"/>` + layer('badspot', -360, -40), 1);
  s += cam([540 + camX, 960, o.z || 1], `<g transform="translate(-360,-40)">${stream0(t, true)}${N.reeds(80, 880, 0.6, t, 1)}${N.reeds(1500, 880, 0.7, t, 2)}${N.reeds(1240, 890, 0.5, t, 4)}</g>`, 1);
  return s;
}
function blanket(x, y, k = 1, fold = 0, items = true) {
  const w = 560 * (1 - fold * 0.75), h = 220 * (1 - fold * 0.4);
  return `<g transform="translate(${f(x)},${f(y)}) scale(${k})"><path d="M${f(-w / 2)},0 L${f(w / 2)},0 L${f(w / 2 + 40)},${f(h)} L${f(-w / 2 - 40)},${f(h)} Z" fill="#b8433a"/>
    <g stroke="#f1e6cf" stroke-width="10" opacity="0.8"><path d="M${f(-w / 2 + 40)},0 L${f(-w / 2)},${f(h)}"/><path d="M${f(w / 2 - 40)},0 L${f(w / 2)},${f(h)}"/><path d="M${f(-w / 2 - 20)},${f(h * 0.5)} L${f(w / 2 + 20)},${f(h * 0.5)}"/></g>
    <g stroke="#2f4f6e" stroke-width="5" opacity="0.7"><path d="M${f(-w / 2 - 20)},${f(h * 0.3)} L${f(w / 2 + 20)},${f(h * 0.3)}"/><path d="M${f(-w / 2 - 20)},${f(h * 0.7)} L${f(w / 2 + 20)},${f(h * 0.7)}"/></g>
    ${items && fold < 0.2 ? food() : ''}</g>`;
}
function food() {
  return `<ellipse cx="-120" cy="90" rx="70" ry="26" fill="#d8d4cc" stroke="#9a948a" stroke-width="3"/><g fill="#5c7f3a">${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${-150 + (i % 5) * 14}" cy="${82 + Math.floor(i / 5) * 12}" rx="9" ry="5"/>`).join('')}</g>
    <path d="M40,60 A70,70 0 0 1 180,60 Z" fill="#3f8a3a"/><path d="M48,60 A62,62 0 0 1 172,60 Z" fill="#e8495e"/><g fill="#2a1a12"><circle cx="90" cy="40" r="3"/><circle cx="120" cy="32" r="3"/><circle cx="140" cy="46" r="3"/></g>
    <ellipse cx="-10" cy="150" rx="80" ry="20" fill="#e2c48a"/><ellipse cx="-10" cy="146" rx="70" ry="14" fill="#efd8a6"/>
    <rect x="200" y="110" width="40" height="60" rx="8" fill="#c94f3a"/><rect x="250" y="120" width="34" height="50" rx="8" fill="#e8e4d8"/>
    <path d="M-260,120 l70,0 l-8,50 l-54,0 Z" fill="#b08a5a" stroke="#7a5a36" stroke-width="3"/>`;
}
function basket(x, y, k = 1) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${k})"><path d="M-60,-60 C-60,-120 60,-120 60,-60" stroke="#8a6034" stroke-width="10" fill="none"/><path d="M-70,-60 L70,-60 L56,10 L-56,10 Z" fill="#c08a4c" stroke="#7a5430" stroke-width="3"/>
    <g stroke="#8a6034" stroke-width="3" opacity="0.8"><path d="M-66,-40 L66,-40 M-62,-20 L62,-20 M-58,0 L58,0"/></g><rect x="-50" y="-74" width="100" height="16" fill="#e8dcc0"/><path d="M-50,-74 l20,-10 l20,10 l20,-10 l20,10 l20,-10" stroke="#c94f3a" stroke-width="6" fill="none"/></g>`;
}
function cooler(x, y, k = 1) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${k})"><rect x="-70" y="-90" width="140" height="90" rx="10" fill="#2f7ab0" stroke="#1d4f78" stroke-width="3"/><rect x="-74" y="-104" width="148" height="22" rx="8" fill="#f1efe9" stroke="#9a948a" stroke-width="3"/><rect x="-24" y="-112" width="48" height="10" rx="5" fill="#1d4f78"/></g>`;
}

/** muddy depression beside the road (same layout in EP01 end and EP02 start) */
const MUD = { cx: 560, cy: 1580, rx: 470, ry: 150 };
function mudSite(t, o = {}) {
  const z = o.z || 1, cx = o.cx ?? 540, cy = o.cy ?? 960;
  let s = `<rect width="1080" height="1920" fill="#b7aa70"/>` + cam([cx, cy, z], layer('sky_day', -700, -900) + layer('mudfield', -760, -20) + `<rect x="-1200" y="1890" width="3600" height="1600" fill="#b2a66c"/>`, 0.85);
  // road behind (horizon side) with the stopped convoy
  s += cam([cx, cy, z], `<path d="M-400,1160 L1500,1120 L1500,1270 L-400,1310 Z" fill="#7d7872"/><path d="M-400,1235 L1500,1196" stroke="#efe7cf" stroke-width="5" stroke-dasharray="70 60"/>${o.cars || ''}`, 0.92);
  s += cam([cx, cy, z], `${N.reeds(90, 1500, 0.9, t, 3)}${N.reeds(1040, 1520, 1, t, 5)}
    ${N.mudPatch(MUD.cx, MUD.cy, MUD.rx, MUD.ry, t, { id: 'mudA', seed: 6 })}${o.back || ''}
    ${o.goats || ''}
    <path d="M${MUD.cx - MUD.rx * 0.92},${MUD.cy + 18} C${MUD.cx - 200},${MUD.cy + 46} ${MUD.cx + 200},${MUD.cy + 46} ${MUD.cx + MUD.rx * 0.92},${MUD.cy + 10} C${MUD.cx + MUD.rx * 0.7},${MUD.cy + 110} ${MUD.cx - MUD.rx * 0.7},${MUD.cy + 120} ${MUD.cx - MUD.rx * 0.92},${MUD.cy + 18} Z" fill="url(#mudGrad)"/>
    ${Array.from({ length: 5 }, (_, i) => { const ph = (t * 0.4 + i * 0.23) % 1; return `<circle cx="${MUD.cx - 300 + i * 150}" cy="${MUD.cy + 50 + (i % 2) * 20}" r="${f(3 + ph * 9)}" fill="none" stroke="#a88660" stroke-width="2" opacity="${f((1 - ph) * 0.5)}"/>`; }).join('')}
    ${o.front || ''}<rect x="-1200" y="1760" width="3600" height="1400" fill="#ada266"/>${N.grass(-300, 1400, 1770, 140, t, 11, { h: 90, flowers: 0.12 })}`, 1);
  if (o.fg !== false) s += `<g filter="url(#blur4)">${N.grass(-100, 1180, 1990, 60, t, 17, { h: 240, sway: 10 })}</g>`;
  return s;
}
/** a goat stuck in the mud: legs buried to `sink` (0..1 of leg length) */
function stuckGoat(kind, x, y, s, t, o = {}) {
  const sink = o.sink ?? 0.85;
  const g = G.draw(kind, { x, y: y + 250 * sink * s, s, dir: o.dir || 1, dirt: o.dirt ?? 1, struggle: o.struggle ?? 1, breathe: t + (o.ph || 0), head: o.head ?? 14, mouth: o.mouth || 0, blink: K.blink(t, o.seed || 2), ear: o.ear || 0, tag: o.tag || kind, noShadow: true, pant: o.pant || 0, look: o.look || 0 });
  // mud surface lip in front of the legs (clip lower part)
  const id = (o.tag || kind) + 'Sink';
  return `<clipPath id="${id}"><rect x="${x - 600 * s}" y="${y - 900 * s}" width="${1200 * s}" height="${900 * s + 6}"/></clipPath><g clip-path="url(#${id})">${g}</g>
    <ellipse cx="${x}" cy="${y + 2}" rx="${f(330 * s)}" ry="${f(26 * s)}" fill="#4e3522" opacity="0.9"/>
    <path d="M${f(x - 300 * s)},${y} C${f(x - 150 * s)},${f(y - 14 * s - Math.sin(t * 3) * 4 * s)} ${f(x + 150 * s)},${f(y - 14 * s + Math.sin(t * 3) * 4 * s)} ${f(x + 300 * s)},${y}" stroke="#8a6644" stroke-width="${f(6 * s)}" fill="none" opacity="0.7"/>`;
}

module.exports = { CARS, vista, roadTrack, convoySide, aerial, interior, picnicBase, blanket, basket, cooler, food, MUD, mudSite, stuckGoat, stream0 };
