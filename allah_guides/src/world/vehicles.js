// Family vehicles: sedan, SUV, hatchback and the pickup truck (side view, rotating wheels, suspension bounce),
// rear views for follow shots, and a car-interior window rig for Hind's window shots.
const { f, lerp, clamp, mkRng, smooth } = require('../lib/util');
const { shade } = require('../characters/people');

const SPEC = {
  sedan: { L: 900, wb: [-290, 300], r: 66, body: (c) => `M-450,-70 C-452,-120 -440,-150 -400,-160 L-290,-176 C-230,-250 -150,-286 -40,-290 C60,-292 150,-280 210,-232 L300,-180 C380,-172 440,-150 452,-110 C458,-90 456,-70 450,-60 Z`, win: `M-250,-182 C-200,-238 -130,-266 -40,-270 L-30,-182 Z M-10,-270 C70,-270 140,-258 190,-226 L252,-182 L-10,-182 Z` },
  suv: { L: 940, wb: [-300, 310], r: 74, body: () => `M-470,-80 C-474,-150 -468,-300 -440,-320 C-400,-336 -100,-340 120,-336 C190,-334 230,-310 280,-250 L330,-196 C410,-188 458,-170 468,-120 C472,-96 470,-80 466,-66 Z`, win: `M-430,-200 L-420,-300 C-380,-314 -260,-316 -170,-314 L-170,-200 Z M-150,-314 L-10,-316 L-10,-200 L-150,-200 Z M10,-316 C100,-316 170,-312 210,-290 L270,-204 L10,-200 Z` },
  hatch: { L: 800, wb: [-250, 260], r: 62, body: () => `M-400,-70 C-404,-150 -396,-240 -360,-262 C-300,-286 -120,-290 0,-286 C90,-282 140,-260 190,-210 L260,-170 C340,-162 392,-140 400,-100 C404,-84 402,-70 398,-60 Z`, win: `M-350,-176 L-340,-248 C-300,-266 -200,-268 -130,-268 L-130,-176 Z M-110,-268 L0,-268 C70,-266 120,-246 160,-210 L190,-176 L-110,-176 Z` },
  pickup: { L: 1000, wb: [-320, 320], r: 72, body: () => `M-500,-80 L-500,-210 L-90,-210 L-90,-322 C-40,-330 80,-330 130,-318 C170,-300 220,-250 250,-210 L360,-196 C440,-186 488,-160 496,-118 C500,-96 498,-80 494,-66 Z`, win: `M-70,-212 L-70,-306 C-20,-314 60,-314 100,-304 C140,-284 180,-244 210,-212 Z` },
};

function wheel(x, y, r, rot, rim = '#c9ccd3') {
  let spokes = '';
  for (let i = 0; i < 5; i++) { const a = rot + i * Math.PI * 2 / 5; spokes += `<path d="M${f(x + Math.cos(a) * r * 0.16)},${f(y + Math.sin(a) * r * 0.16)} L${f(x + Math.cos(a) * r * 0.5)},${f(y + Math.sin(a) * r * 0.5)}" stroke="${shade(rim, -0.35)}" stroke-width="${f(r * 0.12)}" stroke-linecap="round"/>`; }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1c1f"/><circle cx="${x}" cy="${y}" r="${f(r * 0.86)}" fill="none" stroke="#2e2d31" stroke-width="${f(r * 0.06)}"/>
    <circle cx="${x}" cy="${y}" r="${f(r * 0.58)}" fill="${rim}"/>${spokes}<circle cx="${x}" cy="${y}" r="${f(r * 0.14)}" fill="${shade(rim, 0.3)}"/>
    <path d="M${f(x - r * 0.4)},${f(y - r * 0.4)} A${f(r * 0.58)},${f(r * 0.58)} 0 0 1 ${f(x + r * 0.3)},${f(y - r * 0.5)}" stroke="#fff" stroke-width="3" fill="none" opacity="0.5"/>`;
}

/** side-view car. o = { x, y, s, dir, dist (px travelled -> wheel rotation), color, t, moving, heads:[{x,col}], cargo (svg drawn in pickup bed), door } */
function car(kind, o) {
  const sp = SPEC[kind];
  const c = o.color || '#e8e6e1', dk = shade(c, -0.35), lt = shade(c, 0.4);
  const rot = (o.dist || 0) / sp.r;
  const bounce = o.moving ? Math.sin((o.t || 0) * 11 + (o.seed || 0)) * 2.2 + Math.sin((o.t || 0) * 4.3) * 1.5 : 0;
  const body = sp.body(c);
  const heads = (o.heads || []).map((h) => `<g clip-path="url(#${o.id || kind}Win)"><circle cx="${h.x}" cy="${h.y || -214}" r="30" fill="${h.col || '#3a2a20'}"/><path d="M${h.x - 34},${(h.y || -214) + 70} C${h.x - 30},${(h.y || -214) + 30} ${h.x + 30},${(h.y || -214) + 30} ${h.x + 34},${(h.y || -214) + 70} Z" fill="${h.body || '#6a7a8a'}"/></g>`).join('');
  const wid = (o.id || kind) + 'Win';
  let bed = '';
  if (kind === 'pickup') bed = `<path d="M-500,-210 L-90,-210 L-90,-200 L-500,-200 Z" fill="${dk}"/>`;
  const inner = `
    <ellipse cx="0" cy="6" rx="${f(sp.L * 0.56)}" ry="22" fill="#1e1810" opacity="0.32" filter="url(#blur8)"/>
    <g transform="translate(0,${f(bounce)})">
      ${kind === 'pickup' && o.cargo ? `<g>${o.cargo}</g>` : ''}
      <path d="${body}" fill="${c}" stroke="${dk}" stroke-width="3"/>
      <clipPath id="${wid}"><path d="${sp.win}"/></clipPath>
      <path d="${sp.win}" fill="#3c4a58"/>${heads}
      <g clip-path="url(#${wid})"><path d="M-500,-340 L-380,-340 L-560,-150 L-680,-150 Z M-260,-340 L-200,-340 L-380,-150 L-440,-150 Z" fill="#fff" opacity="0.22" transform="translate(${f(((o.dist || 0) * 0.3) % 900)},0)"/><path d="M-500,-340 L-380,-340 L-560,-150 L-680,-150 Z" fill="#fff" opacity="0.22" transform="translate(${f(((o.dist || 0) * 0.3) % 900 + 900)},0)"/></g>
      <path d="${sp.win}" fill="none" stroke="${shade(c, -0.55)}" stroke-width="5"/>
      ${bed}
      <path d="M${-sp.L / 2 + 20},-120 L${sp.L / 2 - 30},-120" stroke="${dk}" stroke-width="3" opacity="0.6"/>
      <path d="M${-sp.L / 2 + 30},-150 C0,-160 ${sp.L / 3},-158 ${sp.L / 2 - 50},-150" stroke="${lt}" stroke-width="8" opacity="0.5" fill="none"/>
      ${kind !== 'pickup' ? `<path d="M-20,-186 L-20,-80" stroke="${dk}" stroke-width="3"/><rect x="0" y="-160" width="40" height="8" rx="4" fill="${dk}"/><rect x="-200" y="-160" width="40" height="8" rx="4" fill="${dk}"/>` : `<path d="M-90,-210 L-90,-80" stroke="${dk}" stroke-width="3"/><rect x="-60" y="-170" width="40" height="8" rx="4" fill="${dk}"/>`}
      <path d="M${sp.L / 2 - 20},-140 l14,0 l6,24 l-20,0 Z" fill="#ffe9a8" stroke="${dk}" stroke-width="2"/>
      <path d="M${-sp.L / 2 + 2},-150 l12,0 l0,30 l-12,0 Z" fill="#d23a2a"/>
      <rect x="${-sp.L / 2 - 6}" y="-86" width="${sp.L + 10}" height="22" rx="10" fill="#3a3a3e"/>
      <path d="M${sp.wb[0] - sp.r - 12},-64 A${sp.r + 12},${sp.r + 12} 0 0 1 ${sp.wb[0] + sp.r + 12},-64 Z" fill="#1a1a1c"/>
      <path d="M${sp.wb[1] - sp.r - 12},-64 A${sp.r + 12},${sp.r + 12} 0 0 1 ${sp.wb[1] + sp.r + 12},-64 Z" fill="#1a1a1c"/>
      ${o.door ? `<path d="M-20,-186 L${f(-20 + 150 * o.door)},-196 L${f(-20 + 150 * o.door)},-70 L-20,-80 Z" fill="${shade(c, -0.1)}" stroke="${dk}" stroke-width="3"/>` : ''}
    </g>
    ${wheel(sp.wb[0], -sp.r + 4, sp.r, rot)}${wheel(sp.wb[1], -sp.r + 4, sp.r, rot)}
    ${kind === 'pickup' ? `<g transform="translate(0,${f(bounce)})">${o.cargoFront || ''}<path d="M-500,-210 L-90,-210 L-90,-86 L-500,-86 Z" fill="${c}" stroke="${dk}" stroke-width="3"/><path d="M-480,-196 L-110,-196" stroke="${lt}" stroke-width="6" opacity="0.6"/><path d="M-480,-150 L-110,-150" stroke="${dk}" stroke-width="2" opacity="0.5"/></g>` : ''}`;
  const dir = o.dir || 1, s = o.s || 1;
  return `<g transform="translate(${f(o.x)},${f(o.y)}) scale(${f(s * dir)},${f(s)})">${inner}</g>`;
}
/** rear view (follow shots / convoy into the distance) */
function carRear(kind, o) {
  const c = o.color || '#e8e6e1', dk = shade(c, -0.4), lt = shade(c, 0.35);
  const w = kind === 'suv' ? 420 : kind === 'pickup' ? 440 : 400, h = kind === 'suv' ? 330 : kind === 'pickup' ? 320 : 280;
  const b = o.moving ? Math.sin((o.t || 0) * 10 + (o.seed || 0)) * 2 : 0;
  const top = kind === 'pickup' ? `<path d="M${-w * 0.36},${-h} L${w * 0.36},${-h} L${w * 0.4},${-h * 0.62} L${-w * 0.4},${-h * 0.62} Z" fill="${c}" stroke="${dk}" stroke-width="3"/><path d="M${-w * 0.3},${-h * 0.96} L${w * 0.3},${-h * 0.96} L${w * 0.33},${-h * 0.7} L${-w * 0.33},${-h * 0.7} Z" fill="#3c4a58"/>${o.cargo || ''}`
    : `<path d="M${-w * 0.38},${-h} C${-w * 0.3},${-h - 10} ${w * 0.3},${-h - 10} ${w * 0.38},${-h} L${w * 0.46},${-h * 0.55} L${-w * 0.46},${-h * 0.55} Z" fill="${c}" stroke="${dk}" stroke-width="3"/><path d="M${-w * 0.33},${-h * 0.95} L${w * 0.33},${-h * 0.95} L${w * 0.4},${-h * 0.6} L${-w * 0.4},${-h * 0.6} Z" fill="#3c4a58"/><path d="M${-w * 0.2},${-h * 0.92} L${-w * 0.05},${-h * 0.92} L${-w * 0.16},${-h * 0.62} L${-w * 0.3},${-h * 0.62} Z" fill="#fff" opacity="0.18"/>`;
  return `<g transform="translate(${f(o.x)},${f(o.y + b)}) scale(${f(o.s || 1)})">
    <ellipse cx="0" cy="4" rx="${w * 0.6}" ry="20" fill="#1e1810" opacity="0.35" filter="url(#blur8)"/>
    <rect x="${-w * 0.44}" y="-70" width="70" height="70" rx="14" fill="#1d1c1f"/><rect x="${w * 0.44 - 70}" y="-70" width="70" height="70" rx="14" fill="#1d1c1f"/>
    ${top}
    <path d="M${-w * 0.48},${-h * 0.58} L${w * 0.48},${-h * 0.58} L${w * 0.5},-60 L${-w * 0.5},-60 Z" fill="${c}" stroke="${dk}" stroke-width="3"/>
    <rect x="${-w * 0.46}" y="${-h * 0.5}" width="${w * 0.16}" height="34" rx="8" fill="#c8322a"/><rect x="${w * 0.3}" y="${-h * 0.5}" width="${w * 0.16}" height="34" rx="8" fill="#c8322a"/>
    ${o.brake ? `<ellipse cx="${-w * 0.38}" cy="${-h * 0.5 + 17}" rx="70" ry="40" fill="#ff4a30" opacity="0.45" filter="url(#blur8)"/><ellipse cx="${w * 0.38}" cy="${-h * 0.5 + 17}" rx="70" ry="40" fill="#ff4a30" opacity="0.45" filter="url(#blur8)"/>` : ''}
    <rect x="-60" y="${-h * 0.36}" width="120" height="34" rx="4" fill="#f2efe6" stroke="${dk}" stroke-width="2"/>
    <rect x="${-w * 0.5}" y="-74" width="${w}" height="22" rx="8" fill="#3a3a3e"/>
    <path d="M${-w * 0.44},${-h * 0.56} L${w * 0.44},${-h * 0.56}" stroke="${lt}" stroke-width="5" opacity="0.6"/></g>`;
}
/** inside the car: side window on the right with the landscape (svg) scrolling past; returns frame layers */
function interior(landscapeSvg, opt = {}) {
  const x = opt.wx ?? 430, y = opt.wy ?? 420, w = opt.ww ?? 760, h = opt.wh ?? 640;
  return {
    under: `<rect width="1080" height="1920" fill="#4a4540"/>`,
    window: `<clipPath id="intWin"><path d="M${x},${y + 60} C${x},${y + 10} ${x + 40},${y} ${x + 120},${y} L${x + w},${y} L${x + w},${y + h} L${x},${y + h} Z"/></clipPath>
      <g clip-path="url(#intWin)">${landscapeSvg}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bfe0f0" opacity="0.08"/>
        <path d="M${x + 60},${y} L${x + 200},${y} L${x + 40},${y + h} L${x - 100},${y + h} Z" fill="#fff" opacity="0.07"/></g>`,
    frame: `<path d="M0,0 L1080,0 L1080,${y} L${x + 120},${y} C${x + 40},${y} ${x},${y + 10} ${x},${y + 60} L${x},${y + h} L1080,${y + h} L1080,1920 L0,1920 Z" fill="#6b6560"/>
      <path d="M${x},${y + h} L1080,${y + h} L1080,${y + h + 60} L${x - 20},${y + h + 60} Z" fill="#57524d"/>
      <path d="M${x - 10},${y + 60} C${x - 10},${y - 2} ${x + 40},${y - 12} ${x + 120},${y - 12} L1080,${y - 12}" stroke="#8a847d" stroke-width="20" fill="none"/>
      <rect x="0" y="${y + h + 60}" width="1080" height="${1920 - y - h - 60}" fill="#5e5853"/>
      <path d="M0,${y - 200} C300,${y - 160} 600,${y - 140} 1080,${y - 150} L1080,0 L0,0 Z" fill="#7d776f"/>`,
  };
}
module.exports = { car, carRear, interior, wheel, SPEC };
