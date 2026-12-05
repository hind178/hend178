// Procedural Kurdish-countryside elements (summer): sky, Zagros ridges dotted with oak, golden fields, poplars,
// walnut trees, flat-roofed village houses, streams, rocks, roads, grass & flowers, mud.  Everything is plain SVG;
// static layers are rasterised once through the watercolor filter (see layers.js), live elements are drawn per frame.
const { f, lerp, clamp, mkRng, smooth } = require('../lib/util');

const lin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const radi = (id, stops, cx = 0.5, cy = 0.5, r = 0.6) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;

/** filters & gradients used by nature elements (injected once) */
function natureDefs() {
  return `
  <filter id="wc" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="3" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="12" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="3" seed="11" result="blot"/>
    <feColorMatrix in="blot" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" result="g"/>
    <feComposite in="d" in2="g" operator="arithmetic" k1="0.32" k2="0.86" k3="0" k4="0" result="gran"/>
    <feComposite in="gran" in2="d" operator="in" result="gi"/>
    <feGaussianBlur in="gi" stdDeviation="2.2" result="b"/>
    <feComposite in="gi" in2="b" operator="arithmetic" k2="1.45" k3="-0.45"/>
  </filter>
  <filter id="wcSoft" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="7" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  ${lin('skyDay', [[0, '#7fb4dc'], [0.45, '#b4d6ea'], [0.8, '#e9efe4'], [1, '#f6efd8']])}
  ${lin('skyMorning', [[0, '#8fbfe0'], [0.5, '#cfe2ea'], [0.85, '#f6e6c8'], [1, '#fbd9a8']])}
  ${lin('skyGold', [[0, '#7fa6cf'], [0.4, '#e9c9a0'], [0.75, '#f7b878'], [1, '#f39a5a']])}
  ${lin('waterClean', [[0, '#5fa7bf'], [0.5, '#7fc1cf'], [1, '#a7d8d8']], 0, 0, 1, 0)}
  ${lin('waterMurky', [[0, '#6f7a4a'], [0.5, '#8a8a58'], [1, '#7a7046']], 0, 0, 1, 0)}
  ${radi('mudGrad', [[0, '#7a5638'], [0.6, '#5e4029'], [1, '#4a321f']], 0.45, 0.4, 0.7)}
  ${radi('sunGlow', [[0, '#fff6d8'], [0.25, '#fff0c0', 0.8], [1, '#ffe4a0', 0]])}
  ${lin('roadGrad', [[0, '#6d6a66'], [1, '#8a8681']])}
  <radialGradient id="softShadow"><stop offset="0" stop-color="#2a2014" stop-opacity="0.45"/><stop offset="1" stop-color="#2a2014" stop-opacity="0"/></radialGradient>`;
}

/* ---------------------------------------------------------------- sky */
function sky(w, h, kind = 'skyDay', sun = null, clouds = 4, seed = 2) {
  const r = mkRng(seed);
  let s = `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#${kind})"/>`;
  if (sun) s += `<circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2] || 260}" fill="url(#sunGlow)"/><circle cx="${sun[0]}" cy="${sun[1]}" r="${(sun[2] || 260) * 0.22}" fill="#fffaf0"/>`;
  for (let i = 0; i < clouds; i++) {
    const cx = r() * w, cy = h * (0.08 + r() * 0.3), cw = 180 + r() * 260;
    let c = '';
    for (let k = 0; k < 6; k++) c += `<ellipse cx="${f(cx + (k - 2.5) * cw * 0.18 + r() * 20)}" cy="${f(cy - Math.sin(k / 5 * Math.PI) * 30 * (0.6 + r()))}" rx="${f(cw * (0.18 + r() * 0.1))}" ry="${f(34 + r() * 26)}"/>`;
    s += `<g fill="#ffffff" opacity="${f(0.55 + r() * 0.3)}">${c}</g><g fill="#c9d6e4" opacity="0.35" transform="translate(0,18)">${c}</g>`;
  }
  return s;
}
/** moving clouds (live) */
function clouds(t, w, y0, n = 3, seed = 5, speed = 6, op = 0.7) {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const cw = 160 + r() * 220, x = ((r() * (w + 600) + t * speed * (0.6 + r())) % (w + 600)) - 300, y = y0 + r() * 220;
    let c = '';
    for (let k = 0; k < 5; k++) c += `<ellipse cx="${f(x + (k - 2) * cw * 0.2)}" cy="${f(y - Math.sin(k / 4 * Math.PI) * 26)}" rx="${f(cw * 0.22)}" ry="${f(30 + (k % 2) * 12)}"/>`;
    s += `<g fill="#fff" opacity="${op}" filter="url(#blur4)">${c}</g>`;
  }
  return s;
}

/* ---------------------------------------------------------------- mountains */
function ridgePoints(seed, x0, x1, yBase, hMax, n = 14, jag = 0.5) {
  const r = mkRng(seed); const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = lerp(x0, x1, u);
    const env = 0.45 + 0.55 * Math.sin(u * Math.PI * (1 + r() * 0.3) + r() * 0.6);
    pts.push([x + (r() - 0.5) * 30, yBase - hMax * env * (1 - jag * 0.5 + r() * jag)]);
  }
  return pts;
}
/** mountain range with light/shadow facets and scattered oak dots (Zagros woodland) */
function mountains(seed, x0, x1, yBase, hMax, col, opt = {}) {
  const r = mkRng(seed + 100);
  const pts = ridgePoints(seed, x0, x1, yBase, hMax, opt.n || 12, opt.jag ?? 0.5);
  const top = smooth(pts, false, 0.8);
  const body = `${top} L${x1 + 40},${yBase + (opt.depth || 600)} L${x0 - 40},${yBase + (opt.depth || 600)} Z`;
  const id = `mt${seed}`;
  let s = `<clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="${col[0]}"/>`;
  s += `<g clip-path="url(#${id})">`;
  // facets: shadow sides of each peak
  for (let i = 1; i < pts.length - 1; i++) {
    if (pts[i][1] < pts[i - 1][1] && pts[i][1] < pts[i + 1][1]) {
      const P = pts[i];
      s += `<path d="M${f(P[0])},${f(P[1])} C${f(P[0] + 30)},${f(P[1] + 120)} ${f(P[0] + 10)},${f(P[1] + 260)} ${f(P[0] + 60)},${f(yBase + 200)} L${f(P[0] + 260)},${f(yBase + 200)} L${f(pts[i + 1][0])},${f(pts[i + 1][1])} Z" fill="${col[1]}" opacity="0.55"/>`;
      // gullies
      for (let k = 0; k < 3; k++) { const gx = P[0] - 80 + k * 70 + r() * 30; s += `<path d="M${f(gx)},${f(P[1] + 40 + r() * 60)} C${f(gx + 10)},${f(P[1] + 160)} ${f(gx - 10)},${f(P[1] + 260)} ${f(gx + 20)},${f(yBase + 100)}" stroke="${col[1]}" stroke-width="${f(3 + r() * 5)}" fill="none" opacity="0.35"/>`; }
    }
  }
  if (col[2]) s += `<path d="${top} L${x1 + 40},${yBase + 40} L${x0 - 40},${yBase + 40} Z" fill="${col[2]}" opacity="0.0"/>`;
  // haze at the base
  s += `<rect x="${x0 - 40}" y="${f(yBase - hMax * 0.4)}" width="${x1 - x0 + 80}" height="${f(hMax * 0.6 + 600)}" fill="url(#hazeGrad${opt.hazeId || ''})" opacity="${opt.haze ?? 0.0}"/>`;
  // oak dots
  if (opt.oaks) {
    const n = opt.oaks;
    for (let i = 0; i < n; i++) {
      const x = lerp(x0, x1, r()), y = yBase - r() * hMax * 0.9;
      const sz = (opt.oakSize || 7) * (0.6 + r() * 0.8);
      s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sz * 1.3)}" ry="${f(sz)}" fill="${col[3] || '#5e7a3a'}" opacity="${f(0.55 + r() * 0.35)}"/>`;
    }
  }
  s += `</g>`;
  s += `<path d="${top}" fill="none" stroke="${col[1]}" stroke-width="2" opacity="0.35"/>`;
  return s;
}
/** rolling hills band with golden summer fields & hedgerows */
function hills(seed, x0, x1, yBase, h, col, opt = {}) {
  const r = mkRng(seed);
  const pts = []; const n = opt.n || 8;
  for (let i = 0; i <= n; i++) pts.push([lerp(x0, x1, i / n), yBase - h * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.3 + seed)))]);
  const top = smooth(pts, false, 0.9);
  const body = `${top} L${x1 + 40},${yBase + (opt.depth || 900)} L${x0 - 40},${yBase + (opt.depth || 900)} Z`;
  const id = `hl${seed}`;
  let s = `<clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="${col[0]}"/><g clip-path="url(#${id})">`;
  if (opt.fields) for (let i = 0; i < opt.fields; i++) {
    const x = lerp(x0, x1, r()), y = yBase - h * 0.3 + r() * (opt.fieldDepth || 300), w = 120 + r() * 260, hh = 30 + r() * 60;
    const c = [col[2] || '#d9c27a', col[3] || '#b9b35e', col[1]][Math.floor(r() * 3)];
    s += `<path d="M${f(x)},${f(y)} l${f(w)},${f(-hh * 0.3)} l${f(w * 0.2)},${f(hh)} l${f(-w)},${f(hh * 0.3)} Z" fill="${c}" opacity="0.75"/>`;
  }
  s += `<path d="${top} L${x1 + 40},${yBase + 60} L${x0 - 40},${yBase + 60} Z" fill="${col[1]}" opacity="0.25" transform="translate(0,40)"/>`;
  s += `</g><path d="${top}" fill="none" stroke="${col[1]}" stroke-width="2" opacity="0.4"/>`;
  return s;
}

/* ---------------------------------------------------------------- trees */
function oak(x, y, s, sway = 0, col = ['#5f7f3a', '#7f9e4a', '#3f5a28']) { // round Zagros oak / walnut
  const k = s;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})">
    <ellipse cx="0" cy="0" rx="120" ry="18" fill="#2a2014" opacity="0.25"/>
    <path d="M-10,0 C-8,-60 -14,-110 -30,-150 M10,0 C12,-60 18,-110 30,-160 M0,-80 C0,-120 0,-150 4,-190" stroke="#5a4130" stroke-width="16" fill="none" stroke-linecap="round"/>
    <g transform="rotate(${f(sway)} 0 -60)">
      <ellipse cx="0" cy="-230" rx="150" ry="110" fill="${col[2]}"/>
      <ellipse cx="-60" cy="-250" rx="90" ry="80" fill="${col[0]}"/><ellipse cx="60" cy="-240" rx="96" ry="84" fill="${col[0]}"/>
      <ellipse cx="0" cy="-300" rx="100" ry="70" fill="${col[1]}"/><ellipse cx="-40" cy="-320" rx="50" ry="34" fill="#a9c06a" opacity="0.6"/>
      <ellipse cx="40" cy="-180" rx="110" ry="40" fill="${col[2]}" opacity="0.45"/>
    </g></g>`;
}
function poplar(x, y, s, sway = 0, col = ['#6f8f3e', '#93b356', '#4a6a2a']) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">
    <ellipse cx="0" cy="0" rx="40" ry="8" fill="#2a2014" opacity="0.25"/>
    <path d="M0,0 L0,-120" stroke="#8a7a66" stroke-width="12"/>
    <g transform="rotate(${f(sway)} 0 -40)">
      <path d="M0,-560 C40,-480 52,-320 46,-200 C40,-120 20,-90 0,-86 C-20,-90 -40,-120 -46,-200 C-52,-320 -40,-480 0,-560 Z" fill="${col[0]}"/>
      <path d="M0,-560 C30,-470 40,-320 34,-200 C30,-140 16,-100 0,-90 Z" fill="${col[2]}" opacity="0.5"/>
      <path d="M-6,-520 C-26,-440 -32,-320 -28,-220" stroke="${col[1]}" stroke-width="14" fill="none" opacity="0.6" stroke-linecap="round"/>
    </g></g>`;
}
function bush(x, y, s, col = ['#6a8a3a', '#8aaa4e', '#4a6828'], sway = 0) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)}) rotate(${f(sway * 0.4)} 0 0)">
    <ellipse cx="0" cy="-30" rx="80" ry="44" fill="${col[2]}"/><ellipse cx="-30" cy="-46" rx="48" ry="36" fill="${col[0]}"/><ellipse cx="30" cy="-44" rx="50" ry="38" fill="${col[0]}"/><ellipse cx="0" cy="-64" rx="44" ry="28" fill="${col[1]}"/></g>`;
}

/* ---------------------------------------------------------------- village */
function house(x, y, s, seed = 1, opt = {}) {
  const r = mkRng(seed);
  const w = opt.w || 260 + r() * 120, h = opt.h || 150 + r() * 50, d = opt.d || 70 + r() * 30;
  const wall = opt.wall || ['#e3d2b4', '#d8c3a0', '#cdb894', '#e8dcc4'][Math.floor(r() * 4)];
  const side = opt.side || '#b9a07c', roof = '#9a8466';
  let win = '';
  const nw = Math.max(1, Math.floor(w / 110));
  for (let i = 0; i < nw; i++) {
    const wx = 30 + i * (w - 60) / nw + 10;
    win += `<rect x="${f(wx)}" y="${f(-h + 50)}" width="46" height="56" fill="#4a5a66"/><rect x="${f(wx)}" y="${f(-h + 50)}" width="46" height="56" fill="none" stroke="#7a5a3a" stroke-width="5"/><path d="M${f(wx + 23)},${f(-h + 50)} L${f(wx + 23)},${f(-h + 106)}" stroke="#7a5a3a" stroke-width="3"/>`;
  }
  const door = opt.door !== false ? `<rect x="${f(w * 0.62)}" y="${f(-96)}" width="54" height="96" fill="${opt.doorCol || '#4f6f8a'}" stroke="#3a3026" stroke-width="3"/><circle cx="${f(w * 0.62 + 44)}" cy="-48" r="3" fill="#d9b35b"/>` : '';
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">
    <ellipse cx="${f(w / 2 + d / 2)}" cy="4" rx="${f(w * 0.7)}" ry="16" fill="#2a2014" opacity="0.22"/>
    <path d="M${f(w)},0 L${f(w + d)},${f(-d * 0.45)} L${f(w + d)},${f(-h - d * 0.45)} L${f(w)},${f(-h)} Z" fill="${side}"/>
    <rect x="0" y="${f(-h)}" width="${f(w)}" height="${f(h)}" fill="${wall}"/>
    <path d="M0,${f(-h)} L${f(d)},${f(-h - d * 0.45)} L${f(w + d)},${f(-h - d * 0.45)} L${f(w)},${f(-h)} Z" fill="${roof}"/>
    <rect x="-6" y="${f(-h - 12)}" width="${f(w + 12)}" height="14" fill="#a89070"/>
    ${Array.from({ length: Math.floor(w / 40) }, (_, i) => `<rect x="${12 + i * 40}" y="${f(-h + 4)}" width="10" height="10" fill="#6a4a30"/>`).join('')}
    ${win}${door}
    <path d="M0,${f(-h * 0.35)} L${f(w)},${f(-h * 0.35)}" stroke="#b9a07c" stroke-width="2" opacity="0.4"/>
    ${opt.stairs ? `<path d="M${f(w + d * 0.2)},0 l40,-${f(h * 0.3)} l0,${f(h * 0.3)} Z" fill="#b9a07c"/>` : ''}
  </g>`;
}

/* ---------------------------------------------------------------- water, ground, road */
/** stream band following centreline pts [[x,y,width],...]; t animates the flow */
function stream(pts, t, opt = {}) {
  const L = [], Rr = [];
  for (let i = 0; i < pts.length; i++) {
    const [x, y, w] = pts[i];
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], ln = Math.hypot(dx, dy) || 1, nx = -dy / ln, ny = dx / ln;
    L.push([x + nx * w / 2, y + ny * w / 2]); Rr.unshift([x - nx * w / 2, y - ny * w / 2]);
  }
  const outline = smooth([...L, ...Rr], true, 0.8);
  const center = smooth(pts.map((p) => [p[0], p[1]]), false, 0.9);
  const murky = opt.murky;
  const id = opt.id || 'st';
  let s = `<clipPath id="${id}Clip"><path d="${outline}"/></clipPath>
    <path d="${outline}" fill="${murky ? '#7d7a4e' : '#6fb2c4'}"/>
    <g clip-path="url(#${id}Clip)">
      <path d="${center}" stroke="${murky ? '#9a9460' : '#a3d6dc'}" stroke-width="${f(pts[0][2] * 0.45)}" fill="none" opacity="0.65"/>`;
  // flowing glints
  for (let k = 0; k < (opt.lines || 6); k++) {
    const off = (k - 2.5) * pts[0][2] * 0.12;
    s += `<path d="${center}" transform="translate(${f(off)},${f(off * 0.3)})" stroke="${murky ? '#b8ae76' : '#ffffff'}" stroke-width="${3 + (k % 3)}" fill="none" stroke-dasharray="${30 + k * 9} ${90 + k * 23}" stroke-dashoffset="${f(-t * (opt.speed || 60) * (1 + k * 0.13))}" opacity="${murky ? 0.35 : 0.55}" stroke-linecap="round"/>`;
  }
  if (murky) { // scum, leaves and algae patches
    const r = mkRng(9);
    for (let i = 0; i < 24; i++) { const p = pts[Math.floor(r() * pts.length)]; s += `<ellipse cx="${f(p[0] + (r() - 0.5) * p[2] * 0.8)}" cy="${f(p[1] + (r() - 0.5) * 30 + Math.sin(t * 0.8 + i) * 2)}" rx="${f(8 + r() * 26)}" ry="${f(3 + r() * 8)}" fill="${['#5f6a34', '#8a8a4a', '#a09a5a'][i % 3]}" opacity="0.6"/>`; }
  }
  s += `</g><path d="${outline}" fill="none" stroke="${murky ? '#5a5634' : '#4f8fa3'}" stroke-width="3" opacity="0.5"/>`;
  return s;
}
function rock(x, y, s, seed = 1, col = ['#a8a396', '#8a8578', '#c9c4b6']) {
  const r = mkRng(seed);
  const pts = []; const n = 7;
  for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI; const rr = 60 * (0.75 + r() * 0.4); pts.push([Math.cos(a) * rr * 1.4, Math.sin(a) * rr * (0.7 + r() * 0.2)]); }
  const d = smooth([[-84, 0], ...pts, [84, 0]], true, 0.6);
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})"><ellipse cx="6" cy="2" rx="90" ry="14" fill="#2a2014" opacity="0.28"/><path d="${d}" fill="${col[0]}"/>
    <path d="M10,-60 C40,-50 70,-30 84,0 L20,0 Z" fill="${col[1]}" opacity="0.7"/><path d="M-50,-40 C-30,-56 0,-62 20,-58" stroke="${col[2]}" stroke-width="8" fill="none" opacity="0.7" stroke-linecap="round"/></g>`;
}
/** grass tufts swaying (live) */
function grass(x0, x1, y, n, t, seed = 3, opt = {}) {
  const r = mkRng(seed); let s = '';
  const cols = opt.cols || ['#6f8f3a', '#8aa84a', '#a9b85a', '#5a7a30'];
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, r()), yy = y + (r() - 0.5) * (opt.spread || 30), h = (opt.h || 60) * (0.6 + r() * 0.8), sway = Math.sin(t * (1.4 + r() * 0.6) + x * 0.02) * (opt.sway ?? 8);
    const c = cols[Math.floor(r() * cols.length)];
    s += `<path d="M${f(x - 6)},${f(yy)} Q${f(x - 4 + sway * 0.5)},${f(yy - h * 0.6)} ${f(x + sway)},${f(yy - h)} Q${f(x + 2 + sway * 0.4)},${f(yy - h * 0.5)} ${f(x + 6)},${f(yy)} Z" fill="${c}"/>`;
    if (opt.flowers && r() < opt.flowers) s += `<circle cx="${f(x + sway)}" cy="${f(yy - h)}" r="${f(4 + r() * 3)}" fill="${['#f4d35e', '#ffffff', '#e8798a', '#b48ae0'][Math.floor(r() * 4)]}"/>`;
  }
  return s;
}
/** perspective road: from vanishing point (vx,vy) down to the bottom edge */
function roadPersp(vx, vy, wBottom, yBottom, t, speed = 0, col = '#7a7672') {
  const L = vx - 6, Rr = vx + 6;
  let s = `<path d="M${L},${vy} L${Rr},${vy} L${f(vx + wBottom / 2)},${yBottom} L${f(vx - wBottom / 2)},${yBottom} Z" fill="${col}"/>
    <path d="M${L},${vy} L${f(vx - wBottom / 2)},${yBottom}" stroke="#c9c2b0" stroke-width="6" opacity="0.6"/><path d="M${Rr},${vy} L${f(vx + wBottom / 2)},${yBottom}" stroke="#c9c2b0" stroke-width="6" opacity="0.6"/>`;
  // centre dashes moving toward the viewer
  for (let i = 0; i < 14; i++) {
    let u = ((i / 14) + t * speed) % 1; u = u * u;
    const y = lerp(vy, yBottom, u), w = lerp(1, 16, u), len = lerp(4, 120, u);
    s += `<rect x="${f(vx - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(len)}" fill="#f2ecd8" opacity="0.85"/>`;
  }
  return s;
}
/** mud patch: glossy surface with slow bubbles and ripples (live) */
function mudPatch(cx, cy, rx, ry, t, opt = {}) {
  const r = mkRng(opt.seed || 4);
  const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const k = 0.85 + r() * 0.25; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  const d = smooth(pts, true, 0.9);
  let s = `<path d="${d}" fill="url(#mudGrad)"/><path d="${d}" fill="none" stroke="#3e2a1a" stroke-width="4" opacity="0.5"/>
    <g clip-path="url(#${opt.id || 'mud'}Clip)"><clipPath id="${opt.id || 'mud'}Clip"><path d="${d}"/></clipPath>
    ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${f(cx + (r() - 0.5) * rx * 1.6)}" cy="${f(cy + (r() - 0.5) * ry * 1.2)}" rx="${f(30 + r() * 80)}" ry="${f(6 + r() * 10)}" fill="#a07a56" opacity="${f(0.18 + 0.12 * Math.sin(t * 0.7 + i))}"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.5 + i * 0.37) % 1; const bx = cx + (r() - 0.5) * rx * 1.2, by = cy + (r() - 0.5) * ry; return `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(3 + ph * 10)}" fill="none" stroke="#a88660" stroke-width="2" opacity="${f((1 - ph) * 0.6)}"/>`; }).join('')}
    <path d="M${f(cx - rx * 0.6)},${f(cy - ry * 0.3)} C${f(cx - rx * 0.2)},${f(cy - ry * 0.5)} ${f(cx + rx * 0.2)},${f(cy - ry * 0.5)} ${f(cx + rx * 0.5)},${f(cy - ry * 0.35)}" stroke="#e8d6b8" stroke-width="6" fill="none" opacity="0.3" filter="url(#blur4)"/></g>`;
  return s;
}
/** reeds / tall grass clumps */
function reeds(x, y, s, t, seed = 1) {
  const r = mkRng(seed); let p = '';
  for (let i = 0; i < 9; i++) { const dx = (r() - 0.5) * 60, h = 120 + r() * 100, sw = Math.sin(t * 1.5 + i + x * 0.01) * 6; p += `<path d="M${f(dx)},0 Q${f(dx + sw * 0.5)},${f(-h * 0.6)} ${f(dx + sw + (r() - 0.5) * 20)},${f(-h)}" stroke="${['#7a8a3a', '#9aa84a', '#6a7a30'][i % 3]}" stroke-width="${f(4 + r() * 3)}" fill="none" stroke-linecap="round"/>`; }
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">${p}</g>`;
}
/** insects (gnats/flies) swarming around (cx,cy) */
function insects(t, cx, cy, n = 14, spread = 160, seed = 7, size = 1) {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const a = r() * 6.28, sp = 1.5 + r() * 2.5, rr = spread * (0.3 + r() * 0.7);
    const x = cx + Math.cos(t * sp + a) * rr + Math.sin(t * 7 + i) * 8, y = cy + Math.sin(t * sp * 1.3 + a) * rr * 0.6 + Math.cos(t * 9 + i) * 6;
    const wing = Math.abs(Math.sin(t * 60 + i)) * 4 * size;
    s += `<g transform="translate(${f(x)},${f(y)})"><ellipse rx="${f(3 * size)}" ry="${f(2 * size)}" fill="#1e1a16"/><ellipse cx="${f(-1 * size)}" cy="${f(-2 * size)}" rx="${f(wing)}" ry="${f(1.6 * size)}" fill="#e8eef2" opacity="0.6"/></g>`;
  }
  return s;
}
/** birds gliding (live) */
function birds(t, x0, y0, n = 4, seed = 3, scale = 1) {
  const r = mkRng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + ((t * (30 + r() * 30) + r() * 600) % 1400) - 200, y = y0 + r() * 200 + Math.sin(t * 0.8 + i) * 12;
    const flap = Math.sin(t * 8 + i * 2) * 8 * scale, w = 14 * scale;
    s += `<path d="M${f(x - w)},${f(y - flap)} Q${f(x - w / 2)},${f(y - 6 * scale)} ${f(x)},${f(y)} Q${f(x + w / 2)},${f(y - 6 * scale)} ${f(x + w)},${f(y - flap)}" stroke="#3a3a40" stroke-width="${f(2.4 * scale)}" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}

module.exports = { natureDefs, sky, clouds, mountains, hills, oak, poplar, bush, house, stream, rock, grass, roadPersp, mudPatch, reeds, insects, birds, ridgePoints, lin, radi };
