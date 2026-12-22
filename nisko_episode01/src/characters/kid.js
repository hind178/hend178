// Tiny magical children (and Nisko). Chibi storybook proportions.
// Local units: feet centre at (0,0), total height ≈ 300 (head centre at (0,-222)).
// World height = 300 * s.
const { f, lerp, clamp } = require('../lib/util');
const { P } = require('../lib/defs');

const STYLES = {
  nisko: { boy: true, hair: '#3b2418', hairHi: '#6d4630', shirt: '#f3e7cf', shirtSh: '#d9c7a4', vest: '#8F3A48', vestSh: '#5e2230', pants: '#79543A', pantsSh: '#553824', skin: 'kid', tuft: 1 },
  k1: { boy: true, hair: '#2a1a10', hairHi: '#5a3a24', shirt: '#e7d3a6', shirtSh: '#c7b07e', vest: '#48664A', vestSh: '#2f4632', pants: '#5d4a38', pantsSh: '#3e3022', skin: 'kid', tuft: 2 },
  k2: { boy: false, hair: '#3e2416', hairHi: '#76503a', dress: '#B87048', dressSh: '#8a4e2e', scarf: '#F5E5CA', scarfSh: '#d8c39c', skin: 'kid' },
  k3: { boy: true, hair: '#4a2c1a', hairHi: '#7d5638', shirt: '#cfdcd2', shirtSh: '#a7b8ab', vest: '#79543A', vestSh: '#553824', pants: '#25364E', pantsSh: '#18243a', skin: 'kid', tuft: 3 },
  k4: { boy: false, hair: '#2c1a10', hairHi: '#5c3c26', dress: '#48664A', dressSh: '#2f4632', braids: true, skin: 'kid' },
  k5: { boy: false, hair: '#4b2d1b', hairHi: '#80583a', dress: '#8F3A48', dressSh: '#62222f', scarf: '#D9B66B', scarfSh: '#a8803a', skin: 'kid' },
  k6: { boy: true, hair: '#352015', hairHi: '#64432c', shirt: '#f0dfc0', shirtSh: '#d0bb94', vest: '#25364E', vestSh: '#18243a', pants: '#79543A', pantsSh: '#553824', skin: 'kid', tuft: 1 },
  k7: { boy: false, hair: '#3a2214', hairHi: '#6a4630', dress: '#D9B66B', dressSh: '#a8803a', braids: true, skin: 'kid' },
};

const DEF = { x: 0, y: 0, s: 1, rot: 0, look: [0, 0], blink: 0, smile: 0.4, open: 0, cry: 0, worry: 0, tears: 0, squash: 1,
  armL: [12, 0], armR: [12, 0], walk: 0, walkAmp: 0, sit: false, op: 1, headTilt: 0, grip: false, bob: 0 };

function chain(pts, w, fill, stroke) {
  const d = 'M' + pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' L');
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w + 3.2}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function limb(A, B, w, fill, stroke) {
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2;
  return `<path d="M${f(A[0] + nx)},${f(A[1] + ny)} L${f(B[0] + nx)},${f(B[1] + ny)} A${w / 2},${w / 2} 0 0 1 ${f(B[0] - nx)},${f(B[1] - ny)} L${f(A[0] - nx)},${f(A[1] - ny)} A${w / 2},${w / 2} 0 0 1 ${f(A[0] + nx)},${f(A[1] + ny)} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>`;
}

function draw(p, styleName = 'nisko', uid = '') {
  const q = { ...DEF, ...p };
  const S = STYLES[styleName], sk = P[S.skin];
  const id = styleName + uid;
  const line = '#3a2418';
  const walkL = q.walkAmp ? Math.sin(q.walk) * 22 * q.walkAmp : 0;
  const bobW = q.walkAmp ? -Math.abs(Math.cos(q.walk)) * 6 * q.walkAmp : 0;
  let s = '';
  // shadow
  s += `<ellipse cx="0" cy="2" rx="50" ry="9" fill="#2a160a" opacity="0.28" filter="url(#blur2)"/>`;
  // legs + bare feet
  const hipY = -72;
  const legs = (side) => {
    const sx = side * 14, sw = side * walkL;
    const knee = q.sit ? [sx * 0.6 + 34, hipY - 4] : [sx + sw * 0.5, hipY + 36];
    const foot = q.sit ? [sx * 0.6 + 40, hipY + 34] : [sx + sw, -8 + (q.walkAmp ? Math.max(0, Math.sin(q.walk + (side > 0 ? Math.PI : 0))) * -10 * q.walkAmp : 0)];
    const pantsC = S.boy ? S.pants : sk.skin, pantsS = S.boy ? S.pantsSh : sk.skinLine;
    return chain([[sx, hipY], knee, [foot[0], foot[1] - 6]], 21, pantsC, pantsS)
      + `<ellipse cx="${f(foot[0] + (q.sit ? 6 : side * 2))}" cy="${f(foot[1])}" rx="${q.sit ? 9 : 13}" ry="${q.sit ? 13 : 8}" fill="${sk.skin}" stroke="${sk.skinLine}" stroke-width="1.4"/>
      ${S.boy ? `<path d="M${f(foot[0] - 11)},${f(foot[1] - 12)} L${f(foot[0] + 11)},${f(foot[1] - 12)}" stroke="${S.pantsSh}" stroke-width="4" stroke-linecap="round"/>` : ''}`;
  };
  // arms (shoulder at ±30,-146); angle 0 = hanging down, positive = outward; e = elbow bend
  const arm = (side, [a, e]) => {
    const Sx = side * 30, Sy = -146;
    const r1 = (a) * Math.PI / 180, r2 = (a + e) * Math.PI / 180;
    const E = [Sx + side * Math.sin(r1) * 38, Sy + Math.cos(r1) * 38];
    const Wp = [E[0] + side * Math.sin(r2) * 34, E[1] + Math.cos(r2) * 34];
    const sl = S.boy ? S.shirt : S.dress, slS = S.boy ? S.shirtSh : S.dressSh;
    const hand = q.grip
      ? `<circle cx="${f(Wp[0])}" cy="${f(Wp[1])}" r="9.5" fill="${sk.skin}" stroke="${sk.skinLine}" stroke-width="1.4"/><path d="M${f(Wp[0] - 6)},${f(Wp[1] - 3)} l12,0 M${f(Wp[0] - 6)},${f(Wp[1] + 2)} l12,0" stroke="${sk.skinLine}" stroke-width="1"/>`
      : `<ellipse cx="${f(Wp[0])}" cy="${f(Wp[1] + 3)}" rx="9" ry="10.5" fill="${sk.skin}" stroke="${sk.skinLine}" stroke-width="1.4"/><ellipse cx="${f(Wp[0] - side * 7)}" cy="${f(Wp[1] - 1)}" rx="3.5" ry="5.5" fill="${sk.skin}" stroke="${sk.skinLine}" stroke-width="1.2" transform="rotate(${-side * 30} ${f(Wp[0] - side * 7)} ${f(Wp[1] - 1)})"/>`;
    return chain([[Sx, Sy], E, Wp], 19, sl, slS) + hand;
  };
  // body
  let body = '';
  if (S.boy) {
    body += `<path d="M-36,-160 C-44,-120 -42,-90 -36,-68 C-12,-60 12,-60 36,-68 C42,-90 44,-120 36,-160 C14,-170 -14,-170 -36,-160 Z" fill="${S.shirt}" stroke="${S.shirtSh}" stroke-width="2"/>
      <path d="M-36,-158 C-44,-120 -42,-92 -36,-70 C-24,-66 -14,-65 -9,-65 L-9,-150 C-14,-160 -24,-164 -36,-158 Z" fill="${S.vest}" stroke="${S.vestSh}" stroke-width="2"/>
      <path d="M36,-158 C44,-120 42,-92 36,-70 C24,-66 14,-65 9,-65 L9,-150 C14,-160 24,-164 36,-158 Z" fill="${S.vest}" stroke="${S.vestSh}" stroke-width="2"/>
      <path d="M-30,-146 C-34,-120 -33,-96 -30,-76 M30,-146 C34,-120 33,-96 30,-76" stroke="${P.gold}" stroke-width="2" fill="none" opacity="0.8"/>
      <path d="M-34,-74 C-12,-66 12,-66 34,-74 L36,-64 C12,-56 -12,-56 -36,-64 Z" fill="${S.pants}" stroke="${S.pantsSh}" stroke-width="1.6"/>
      <circle cx="0" cy="-130" r="2.4" fill="${S.shirtSh}"/><circle cx="0" cy="-110" r="2.4" fill="${S.shirtSh}"/>`;
  } else {
    body += `<path d="M-34,-160 C-42,-130 -48,-90 -58,-48 C-30,-38 30,-38 58,-48 C48,-90 42,-130 34,-160 C14,-170 -14,-170 -34,-160 Z" fill="${S.dress}" stroke="${S.dressSh}" stroke-width="2"/>
      <path d="M-50,-62 C-20,-54 20,-54 50,-62" stroke="${P.cream}" stroke-width="4" fill="none" opacity="0.8" stroke-dasharray="6 5"/>
      <path d="M-16,-160 C-12,-148 12,-148 16,-160" stroke="${P.gold}" stroke-width="3" fill="none"/>`;
  }
  // head
  const lx = clamp(q.look[0], -1, 1) * 5, ly = clamp(q.look[1], -1, 1) * 4;
  const bl = clamp(q.blink);
  const eye = (cx) => {
    const ry = 15 * (1 - bl * 0.92);
    return `<g>
      <ellipse cx="${cx}" cy="-224" rx="12.5" ry="${f(ry)}" fill="#fffaf5" stroke="${line}" stroke-width="1.6"/>
      ${bl < 0.7 ? `<clipPath id="${id}e${cx}"><ellipse cx="${cx}" cy="-224" rx="12.5" ry="${f(ry)}"/></clipPath>
      <g clip-path="url(#${id}e${cx})"><circle cx="${f(cx + lx)}" cy="${f(-222 + ly)}" r="10" fill="url(#irisWarm)"/><circle cx="${f(cx + lx)}" cy="${f(-222 + ly)}" r="5" fill="#1a0c05"/>
      <circle cx="${f(cx + lx - 3.5)}" cy="${f(-226 + ly)}" r="3.4" fill="#fff"/><circle cx="${f(cx + lx + 3.5)}" cy="${f(-218 + ly)}" r="1.5" fill="#fff" opacity="0.85"/>
      <path d="M${cx - 13},-236 L${cx + 13},-236 L${cx + 13},-228 C${cx},-232 ${cx - 6},-232 ${cx - 13},-228 Z" fill="#3a1d10" opacity="0.25"/></g>` : `<path d="M${cx - 12},-222 C${cx - 5},-216 ${cx + 5},-216 ${cx + 12},-222" stroke="${line}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
      <path d="M${cx - 13},${f(-224 - ry * 0.55)} C${cx - 6},${f(-224 - ry * 1.05)} ${cx + 6},${f(-224 - ry * 1.05)} ${cx + 13},${f(-224 - ry * 0.55)}" stroke="${line}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>`;
  };
  const w = q.worry;
  const brow = (cx, side) => `<path d="M${cx - 11},${f(-246 - (side < 0 ? w * 4 : -w * 1) + q.open * 0)} C${cx - 4},${f(-252 - w * 2)} ${cx + 4},${f(-252 - w * 2)} ${cx + 11},${f(-246 - (side > 0 ? w * 4 : -w * 1))}" stroke="${S.hair}" stroke-width="3.6" fill="none" stroke-linecap="round" transform="${side > 0 ? '' : ''}"/>`;
  // mouth
  let mouth = '';
  const my = -190;
  if (q.cry > 0.3) {
    mouth = `<path d="M-10,${my + 2} C-8,${my - 8} 8,${my - 8} 10,${my + 2} C8,${my + 10} -8,${my + 10} -10,${my + 2} Z" fill="#7a2c2a" stroke="${line}" stroke-width="1.4"/><path d="M-6,${my + 6} C-2,${my + 3} 2,${my + 3} 6,${my + 6}" stroke="#d26a6a" stroke-width="3" fill="none"/>`;
  } else if (q.open > 0.12) {
    const h = 3 + q.open * 11, wd = 7 + q.smile * 3;
    mouth = `<path d="M${-wd},${my - 2} C${-wd * 0.6},${f(my - 2 - q.smile * 2)} ${wd * 0.6},${f(my - 2 - q.smile * 2)} ${wd},${my - 2} C${wd * 0.7},${f(my + h)} ${-wd * 0.7},${f(my + h)} ${-wd},${my - 2} Z" fill="#7a2c2a" stroke="${line}" stroke-width="1.4"/><ellipse cx="0" cy="${f(my + h * 0.6)}" rx="${f(wd * 0.45)}" ry="${f(h * 0.25)}" fill="#d97a78"/>`;
  } else {
    const c = q.smile * 6;
    mouth = `<path d="M-8,${f(my - c * 0.5)} C-4,${f(my + c)} 4,${f(my + c)} 8,${f(my - c * 0.5)}" stroke="${line}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  }
  const tears = q.tears > 0 ? `<g opacity="${clamp(q.tears).toFixed(2)}" fill="#d8f0ff" stroke="#8cbcd8" stroke-width="1"><path d="M-22,-210 c-2,6 -4,12 -1,16 c3,3 6,0 5,-4 c-1,-4 -2,-8 -4,-12 Z"/><path d="M22,-210 c2,6 4,12 1,16 c-3,3 -6,0 -5,-4 c1,-4 2,-8 4,-12 Z"/></g>` : '';
  let hairBack = '', hairFront = '';
  if (S.boy) {
    hairFront = `<path d="M-60,-232 C-64,-268 -40,-294 -2,-296 C36,-296 62,-274 60,-234 C52,-252 40,-262 24,-266 C18,-258 8,-254 -2,-256 C-12,-262 -20,-266 -30,-262 C-42,-258 -52,-248 -60,-232 Z" fill="${S.hair}" stroke="#1a0e08" stroke-width="1.6"/>
      <path d="M-40,-276 C-26,-288 -6,-292 12,-288" stroke="${S.hairHi}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
      ${S.tuft === 1 ? `<path d="M-6,-294 C-2,-306 8,-310 14,-306 C6,-304 2,-300 2,-294 Z" fill="${S.hair}"/>` : S.tuft === 2 ? `<path d="M10,-292 c6,-10 16,-12 22,-8 c-8,0 -12,4 -14,10 Z" fill="${S.hair}"/>` : `<path d="M-30,-286 c-4,-10 2,-18 10,-20 c-4,6 -4,12 -2,18 Z" fill="${S.hair}"/>`}`;
  } else if (S.scarf) {
    hairBack = `<path d="M-70,-226 C-74,-282 -36,-306 0,-306 C36,-306 74,-282 70,-226 C72,-190 62,-160 52,-140 C20,-130 -20,-130 -52,-140 C-62,-160 -72,-190 -70,-226 Z" fill="${S.scarf}" stroke="${S.scarfSh}" stroke-width="2"/>`;
    hairFront = `<path d="M-64,-226 C-66,-276 -32,-300 0,-300 C32,-300 66,-276 64,-226 C56,-258 30,-272 0,-272 C-30,-272 -56,-258 -64,-226 Z" fill="${S.scarf}" stroke="${S.scarfSh}" stroke-width="2"/>
      <path d="M-30,-272 C-12,-266 12,-266 30,-272" stroke="${S.hair}" stroke-width="6" fill="none"/><path d="M-50,-262 C-30,-290 30,-290 50,-262" stroke="${S.scarfSh}" stroke-width="2" fill="none" opacity="0.7"/>`;
  } else {
    hairBack = `<path d="M-64,-232 C-68,-280 -34,-302 0,-302 C34,-302 68,-280 64,-232 C66,-210 60,-196 54,-188 L-54,-188 C-60,-196 -66,-210 -64,-232 Z" fill="${S.hair}" stroke="#1a0e08" stroke-width="1.6"/>
      ${S.braids ? `<path d="M-58,-200 C-66,-180 -64,-160 -58,-140" stroke="${S.hair}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M58,-200 C66,-180 64,-160 58,-140" stroke="${S.hair}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="-58" cy="-136" r="6" fill="${P.burgundy}"/><circle cx="58" cy="-136" r="6" fill="${P.burgundy}"/>` : ''}`;
    hairFront = `<path d="M-62,-226 C-64,-272 -34,-298 0,-298 C34,-298 64,-272 62,-226 C54,-246 40,-258 20,-262 C10,-256 -4,-254 -14,-258 C-30,-262 -50,-250 -62,-226 Z" fill="${S.hair}" stroke="#1a0e08" stroke-width="1.6"/>
      <path d="M-36,-282 C-20,-292 4,-294 20,-288" stroke="${S.hairHi}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>`;
  }
  const head = `<g transform="rotate(${f(q.headTilt)} 0 -170)">
    ${hairBack}
    <ellipse cx="-62" cy="-218" rx="10" ry="14" fill="${sk.skin}" stroke="${sk.skinLine}" stroke-width="1.4"/><ellipse cx="62" cy="-218" rx="10" ry="14" fill="${sk.skin}" stroke="${sk.skinLine}" stroke-width="1.4"/>
    <path d="M-62,-226 C-64,-272 -34,-292 0,-292 C34,-292 64,-272 62,-226 C62,-190 38,-168 0,-166 C-38,-168 -62,-190 -62,-226 Z" fill="url(#${S.skin}Face)" stroke="${sk.skinLine}" stroke-width="1.8"/>
    <ellipse cx="-34" cy="-200" rx="11" ry="7" fill="${sk.blush}" opacity="0.55" filter="url(#blur2)"/><ellipse cx="34" cy="-200" rx="11" ry="7" fill="${sk.blush}" opacity="0.55" filter="url(#blur2)"/>
    ${eye(-24)}${eye(24)}${brow(-24, -1)}${brow(24, 1)}
    <path d="M-3,-206 C-1,-202 3,-202 4,-205" stroke="${sk.skinLine}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${mouth}${tears}
    ${hairFront}
  </g>`;
  const armBack = arm(-1, q.armL), armFront = arm(1, q.armR);
  s += `<g transform="translate(0,${f(bobW + q.bob)}) scale(${f(1 / Math.sqrt(q.squash))},${f(q.squash)})">${legs(-1)}${legs(1)}${q.grip ? '' : armBack}${body}${q.grip ? '' : armFront}${head}${q.grip ? armBack + armFront : ''}</g>`;
  return `<g opacity="${q.op}" transform="translate(${f(q.x)},${f(q.y)}) rotate(${f(q.rot)}) scale(${q.s})">${s}</g>`;
}
module.exports = { draw, STYLES };
