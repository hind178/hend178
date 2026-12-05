// Two goats (side view, articulated): GOAT 01 white with light-brown markings, GOAT 02 brown with white markings.
// Local frame: ground at y=0, facing +x, ~620 long, withers ~ -400.  Legs are 2-segment FK with a real
// carpal (front) / hock (hind) joint, diagonal-pair walk cycle, ear flicks, tail wag, breathing, blink,
// horizontal goat pupils, and a mud layer (dirt 0..1) for the muddy state.
const { f, lerp, clamp, smooth, tube, rad } = require('../lib/util');

const GOATS = {
  g1: { base: '#f4efe6', shade: '#d9cfbf', deep: '#b8ab98', line: '#8c7d6a', mark: '#c99a66', markDeep: '#a87a4c', horn: '#cbbd9f', hoof: '#4a3c30', iris: '#c9a23a', nose: '#d8a99a' },
  g2: { base: '#8a5a36', shade: '#734828', deep: '#5c381e', line: '#3e2412', mark: '#f2ece2', markDeep: '#d6cbbb', horn: '#7a6a55', hoof: '#2e241c', iris: '#d8a83a', nose: '#6e4a3a' },
};

/** tapered limb through hip H -> joint K -> foot F (one smooth outline, no visible joint circles) */
function limb(H, K, F, w0, w1, w2) {
  const off = (A, B, w) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1; return [-dy / L * w / 2, dx / L * w / 2]; };
  const o0 = off(H, K, w0), o2 = off(K, F, w2);
  const oa = off(H, K, w1), ob = off(K, F, w1), o1 = [(oa[0] + ob[0]) / 2, (oa[1] + ob[1]) / 2];
  const Lp = [[H[0] + o0[0], H[1] + o0[1]], [K[0] + o1[0], K[1] + o1[1]], [F[0] + o2[0], F[1] + o2[1]]];
  const Rp = [[F[0] - o2[0], F[1] - o2[1]], [K[0] - o1[0], K[1] - o1[1]], [H[0] - o0[0], H[1] - o0[1]]];
  return smooth([...Lp, ...Rp], true, 0.55);
}
/** one leg: hip/shoulder at H, angles in degrees (0 = straight down) */
function leg(H, a1, a2, L1, L2, w, col, hoof, line, hind) {
  const d = (ang) => [Math.sin(rad(ang)), Math.cos(rad(ang))];
  const K = [H[0] + d(a1)[0] * L1, H[1] + d(a1)[1] * L1];
  const F = [K[0] + d(a1 + a2)[0] * L2, K[1] + d(a1 + a2)[1] * L2];
  const shape = hind ? limb(H, K, F, w * 2.4, w * 0.8, w * 0.58) : limb(H, K, F, w * 1.8, w * 0.82, w * 0.6);
  const ang = a1 + a2;
  const hf = `<g transform="translate(${f(F[0])},${f(F[1])}) rotate(${f(-ang * 0.6)})"><path d="M-11,-12 L12,-12 L18,5 C9,8 -9,8 -13,5 Z" fill="${hoof}"/><path d="M3,-10 L4,5" stroke="#000" stroke-width="2" opacity="0.4"/></g>`;
  return { svg: `<path d="${shape}" fill="${col}" stroke="${line}" stroke-width="2"/>` + hf, foot: F, knee: K, hip: H, shape };
}

/** draw a goat.  p = { x, y, s, dir, walk, walkAmp, head (deg, + = up), ear, tail, breathe, blink, mouth, dirt, struggle, look, tag } */
function draw(kind, p = {}) {
  const c = GOATS[kind];
  const id = p.tag || kind;
  const t = p.walk || 0, amp = p.walkAmp || 0, st = p.struggle || 0;
  const br = Math.sin((p.breathe || 0) * 2 * Math.PI / (p.breathRate || 2.2)) * (0.012 + st * 0.01 + (p.pant || 0) * 0.03);
  const dir = p.dir || 1;
  // walk cycle: diagonal pairs (LF+RH, RF+LH)
  const sw = (ph) => Math.sin(t + ph) * 22 * amp;
  const lift = (ph) => Math.max(0, Math.sin(t + ph + Math.PI / 2)) * 26 * amp;
  const strug = (ph) => st * Math.sin((p.breathe || 0) * 7 + ph) * 18;
  const bodyBob = amp ? -Math.abs(Math.sin(t)) * 6 * amp : 0;
  const bodyTilt = (p.tilt || 0) + st * Math.sin((p.breathe || 0) * 3.1) * 3;
  // geometry
  const bodyD = smooth([[-236,-372],[-180,-392],[-60,-386],[80,-392],[150,-408],[196,-452],[222,-492],[262,-468],[240,-404],[214,-330],[176,-252],[100,-214],[-20,-206],[-140,-214],[-214,-246],[-246,-310]], true, 0.9);
  const headUp = (p.head || 0) + st * Math.sin((p.breathe || 0) * 2.3 + 1) * 8;
  const earA = (p.ear || 0) + Math.sin((p.breathe || 0) * 0.9) * 3 + (Math.sin((p.breathe || 0) * 0.37) > 0.93 ? Math.sin((p.breathe || 0) * 40) * 12 : 0);
  const tailA = (p.tail || 0) + Math.sin((p.breathe || 0) * 5) * 6;
  const blink = clamp(p.blink || 0);
  const farCol = c.shade, nearCol = c.base;
  // legs (far first)
  const LF = leg([150, -250], -4 + sw(0) + strug(0), 8 - lift(0) * 0.9 + Math.abs(strug(0)) * 0.6, 125, 128, 30, farCol, c.hoof, c.line, false);
  const LH = leg([-180, -270], -16 + sw(Math.PI) + strug(2), 24 + lift(Math.PI) * 0.8, 140, 128, 30, farCol, c.hoof, c.line, true);
  const RF = leg([170, -248], -4 + sw(Math.PI) + strug(1), 8 - lift(Math.PI) * 0.9 + Math.abs(strug(1)) * 0.6, 125, 128, 32, nearCol, c.hoof, c.line, false);
  const RH = leg([-156, -268], -16 + sw(0) + strug(3), 24 + lift(0) * 0.8, 140, 128, 32, nearCol, c.hoof, c.line, true);
  // fix hind-leg geometry: hock bends backwards
  const legDirt = (L) => p.dirt ? `<clipPath id="${id}L${Math.round(L.hip[0])}"><path d="${L.shape}"/></clipPath><g clip-path="url(#${id}L${Math.round(L.hip[0])})"><path d="M${f(L.hip[0] - 200)},${f(lerp(L.hip[1], L.foot[1], 0.08 + (1 - p.dirt) * 0.75))} q50,-14 100,0 t100,0 t100,0 t100,0 L${f(L.hip[0] + 200)},30 L${f(L.hip[0] - 200)},30 Z" fill="#6b4a2c" opacity="${(0.92 * clamp(p.dirt * 1.3)).toFixed(2)}"/><path d="M${f(L.foot[0] - 6)},${f(L.foot[1] - 120)} l2,90" stroke="#a07a52" stroke-width="3" opacity="${(0.5 * p.dirt).toFixed(2)}"/></g>` : '';
  // markings
  const marks = kind === 'g1'
    ? `<ellipse cx="-150" cy="-360" rx="80" ry="55" fill="${c.mark}" opacity="0.85"/><ellipse cx="40" cy="-400" rx="60" ry="26" fill="${c.mark}" opacity="0.6"/><ellipse cx="-60" cy="-260" rx="70" ry="30" fill="${c.mark}" opacity="0.4"/>`
    : `<ellipse cx="-40" cy="-250" rx="150" ry="34" fill="${c.mark}" opacity="0.95"/><ellipse cx="150" cy="-300" rx="45" ry="60" fill="${c.mark}" opacity="0.9"/><path d="M-120,-420 C-80,-405 -40,-404 0,-418" stroke="${c.mark}" stroke-width="16" fill="none" opacity="0.7"/>`;
  const fur = `<g fill="none" stroke="${c.line}" stroke-width="1.6" opacity="0.35">${Array.from({ length: 16 }, (_, i) => { const x = -210 + i * 26; return `<path d="M${x},-${330 - (i % 3) * 20} q6,18 2,34"/>`; }).join('')}</g>`;
  const dirtBody = p.dirt ? `<g clip-path="url(#${id}Body)"><path d="M-260,${f(-300 + (1 - p.dirt) * 60)} C-180,${f(-310 + (1 - p.dirt) * 60)} -40,${f(-286 + (1 - p.dirt) * 60)} 60,${f(-300 + (1 - p.dirt) * 60)} C120,-310 180,-296 230,${f(-290 + (1 - p.dirt) * 60)} L230,-200 L-260,-200 Z" fill="#6b4a2c" opacity="${(0.9 * p.dirt).toFixed(2)}"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${-210 + i * 48},${f(-300 + (1 - p.dirt) * 60)} q-6,${18 + (i % 3) * 12} 2,${30 + (i % 4) * 10}" stroke="#6b4a2c" stroke-width="10" stroke-linecap="round" opacity="${(0.7 * p.dirt).toFixed(2)}"/>`).join('')}
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${-220 + (i * 37) % 420}" cy="${-340 + (i * 23) % 70}" r="${4 + (i % 3) * 3}" fill="#6b4a2c" opacity="${(0.6 * p.dirt).toFixed(2)}"/>`).join('')}</g>` : '';
  // head (local, rotated about neck top)
  const pupil = (p.look || 0) * 3;
  const mouthO = clamp(p.mouth || 0);
  const head = `<g transform="translate(232,-470) rotate(${f(-headUp)}) translate(-232,470)">
    <g transform="translate(236,-532) rotate(${f(-10 + earA)})"><path d="M0,0 C-30,10 -66,26 -92,34 C-80,16 -46,-6 -6,-14 Z" fill="${kind === 'g1' ? c.mark : c.base}" stroke="${c.line}" stroke-width="2"/><path d="M-12,-4 C-36,6 -60,18 -78,26" stroke="${c.nose}" stroke-width="5" fill="none" opacity="0.6"/></g>
    <path d="M232,-552 C226,-590 200,-612 176,-614 C196,-600 210,-580 214,-550 Z" fill="${c.horn}" stroke="${c.line}" stroke-width="2"/>
    <path d="M214,-544 C226,-572 262,-582 300,-566 C332,-552 352,-526 362,-498 C368,-482 362,-468 348,-464 C332,-462 316,-468 300,-476 C280,-468 252,-468 236,-480 C220,-494 208,-520 214,-544 Z" fill="${c.base}" stroke="${c.line}" stroke-width="2.2"/>
    ${kind === 'g1' ? `<path d="M262,-574 C292,-570 330,-546 352,-512 C330,-526 296,-540 262,-552 Z" fill="${c.mark}" opacity="0.7"/>` : `<path d="M268,-576 C300,-566 334,-540 356,-504 C350,-498 340,-500 334,-508 C318,-532 292,-552 262,-560 Z" fill="${c.mark}" opacity="0.95"/>`}
    <path d="M346,-484 C352,-478 352,-472 346,-470" stroke="${c.line}" stroke-width="2.4" fill="none"/>
    <ellipse cx="350" cy="-484" rx="9" ry="7" fill="${c.nose}" opacity="0.6"/>
    <path d="M326,-466 C334,${f(-464 + mouthO * 14)} 348,${f(-464 + mouthO * 12)} 354,-470" stroke="${c.line}" stroke-width="2" fill="${mouthO > 0.1 ? '#5a2a26' : 'none'}"/>
    <path d="M296,-470 C296,-446 290,-426 280,-412 C276,-430 274,-448 276,-470 Z" fill="${kind === 'g1' ? c.shade : c.deep}" stroke="${c.line}" stroke-width="1.6"/>
    <g transform="translate(270,-536)"><ellipse rx="13" ry="${f(11 * (1 - blink * 0.9))}" fill="${c.iris}" stroke="#2a1d10" stroke-width="2"/>
      ${blink < 0.6 ? `<rect x="${f(-8 + pupil)}" y="-3" width="16" height="6" rx="3" fill="#120c06"/><circle cx="${f(-5 + pupil)}" cy="-5" r="2.6" fill="#fff"/>` : ''}
      <path d="M-16,-6 C-8,${f(-14 + blink * 12)} 8,${f(-14 + blink * 12)} 16,-6" stroke="${c.line}" stroke-width="3" fill="${c.base}" opacity="${blink > 0.2 ? 1 : 0.95}"/></g>
    <path d="M246,-574 C246,-610 228,-640 202,-648 C226,-630 236,-604 236,-572 Z" fill="${c.horn}" stroke="${c.line}" stroke-width="2"/>
    <g transform="translate(232,-536) rotate(${f(-6 + earA * 1.2)})"><path d="M0,0 C-34,14 -72,30 -100,40 C-86,18 -50,-8 -6,-14 Z" fill="${kind === 'g1' ? c.mark : c.deep}" stroke="${c.line}" stroke-width="2"/></g>
    ${p.dirt ? `<path d="M206,-350 C230,-388 250,-420 270,-460 L280,-420 C260,-390 240,-370 220,-346 Z" fill="#5a4330" opacity="${(p.dirt * 0.5).toFixed(2)}"/><circle cx="310" cy="-500" r="7" fill="#5a4330" opacity="${(p.dirt * 0.7).toFixed(2)}"/><circle cx="246" cy="-510" r="5" fill="#5a4330" opacity="${(p.dirt * 0.6).toFixed(2)}"/>` : ''}
  </g>`;
  const neck = `<path d="M232,-470 C250,-430 246,-380 230,-330 L210,-330 C220,-380 222,-430 212,-470 Z" fill="${c.shade}" opacity="0.5"/><path d="M196,-430 C220,-400 230,-370 226,-330" stroke="${c.line}" stroke-width="1.6" fill="none" opacity="0.4"/>`;
  const tail = `<g transform="translate(-232,-394) rotate(${f(-30 + tailA)})"><path d="M0,0 C-8,-20 -6,-44 4,-58 C16,-44 16,-20 10,0 Z" fill="${kind === 'g1' ? c.base : c.deep}" stroke="${c.line}" stroke-width="2"/></g>`;
  const inner = `
    <ellipse cx="0" cy="0" rx="300" ry="30" fill="#2a2014" opacity="${p.noShadow ? 0 : 0.3}" filter="url(#blur8)"/>
    <g transform="translate(0,${f(bodyBob)})">
      ${LF.svg}${LH.svg}${legDirt(LF)}${legDirt(LH)}
      <g transform="rotate(${f(bodyTilt)} 0 -320)">
        ${tail}
        <clipPath id="${id}Body"><path d="${bodyD}"/></clipPath>
        <g transform="translate(0,-320) scale(1,${(1 + br).toFixed(4)}) translate(0,320)">
          <path d="${bodyD}" fill="${c.base}" stroke="${c.line}" stroke-width="2.4"/>
          <g clip-path="url(#${id}Body)">${marks}${fur}
            <path d="M-240,-250 C-100,-236 60,-236 210,-270 L220,-200 L-260,-200 Z" fill="${c.deep}" opacity="0.35" filter="url(#blur8)"/>
            <path d="M-200,-410 C-80,-424 60,-428 160,-410" stroke="#fff" stroke-width="14" opacity="0.18" filter="url(#blur4)" fill="none"/></g>
          ${dirtBody}
        </g>
        ${neck}${head}
      </g>
      ${RF.svg}${RH.svg}${legDirt(RF)}${legDirt(RH)}
      <g transform="rotate(${f(bodyTilt)} 0 -320)"><ellipse cx="-150" cy="-300" rx="62" ry="48" fill="${kind === 'g1' ? c.mark : c.base}" opacity="${kind === 'g1' ? 0.0 : 1}"/></g>
    </g>`;
  return `<g transform="translate(${f(p.x || 0)},${f(p.y || 0)}) scale(${f((p.s || 1) * dir)},${p.s || 1})" opacity="${p.opacity ?? 1}">${inner}</g>`;
}
module.exports = { draw, GOATS };
