// art/characters.js — the three characters, rigged for acting.
// One shared head (eyes, lids, brows, mouth, blush, hair) with a fake-3D turn, so Mariam and the
// influencer act with the same vocabulary; articulated bodies driven by IK hand targets; an orange cat.
(function () {
  const { clamp, lerp } = A;

  // ---------- character designs (kept identical in every scene) ----------
  A.STYLE = {
    mariam: {
      skin: '#F6D9BF', skinShade: '#E4B596', blush: '#F09A88', line: '#5A3A2C',
      hair: '#6E4A33', hairShade: '#4E3324', hairHi: '#8E6748', hairLen: 175, hairType: 'bob',
      iris: '#7A4A2A', irisDark: '#3E2416', lips: '#C97A6E', lash: '#3A2418',
      cardigan: '#EFE2C4', cardiganShade: '#D6C29E', blouse: '#E3E9EC', blouseShade: '#C6D0D6',
      skirt: '#7B5135', skirtShade: '#5E3B25', shoes: '#5A3A28',
    },
    infl: {
      skin: '#F3D3BE', skinShade: '#DDAE93', blush: '#EE8C8C', line: '#4A2E2E',
      hair: '#2A1E24', hairShade: '#170F14', hairHi: '#4B3540', hairLen: 330, hairType: 'long',
      iris: '#4A2F22', irisDark: '#22140D', lips: '#C24D62', lash: '#1E1216', lashes: true, earrings: '#E6C36A',
      top: '#E9B8B4', topShade: '#CD918F', topHi: '#F8D8D2', pearls: '#FBF6EC',
    },
  };

  // ---------- the hair behind the head (drawn before the body) ----------
  A.hairBack = (ctx, F, st, t) => {
    const u = F.turn || 0, wind = F.wind || 0;
    const sw = (i) => Math.sin(t * 1.7 + i * 0.9) * (2 + wind * 9) + wind * 22 * (0.6 + 0.4 * Math.sin(t * 3.1 + i));
    ctx.save();
    if (st.hairType === 'bob') {
      const L = st.hairLen;
      const pts = [
        [-104 + u * 6, -40], [-114 + u * 8, 40], [-122 + sw(1), 120], [-110 + sw(2), L],
        [-70 + sw(3), L - 18], [-40 + sw(4), L - 4], [0 + sw(5), L - 20], [40 + sw(6), L - 2], [78 + sw(7), L - 16], [112 + sw(8), L + 2],
        [124 + sw(9), 120], [116 + u * 8, 40], [106 + u * 6, -40], [84, -100], [0 + u * 10, -124], [-84, -100],
      ];
      A.blob(ctx, pts, st.hairShade, st.line, 3);
      // inner lighter layer for depth
      A.blob(ctx, [[-90, 0], [-98 + sw(1) * 0.6, 100], [-60 + sw(3) * 0.6, L - 40], [0, L - 50], [60 + sw(6) * 0.6, L - 40], [100 + sw(8) * 0.6, 100], [92, 0]], A.rgba(st.hair, 0.65), null);
    } else {
      const L = st.hairLen;
      const pts = [
        [-104 + u * 6, -40], [-118, 60], [-130 + sw(1), 170], [-126 + sw(2), L - 40], [-104 + sw(3), L],
        [-50 + sw(4), L + 10], [0 + sw(5), L - 6], [50 + sw(6), L + 10], [104 + sw(7), L],
        [128 + sw(8), L - 40], [132 + sw(9), 170], [120, 60], [106 + u * 6, -40], [84, -100], [0 + u * 10, -124], [-84, -100],
      ];
      A.blob(ctx, pts, st.hairShade, st.line, 3);
      A.blob(ctx, [[-92, 0], [-108 + sw(1) * 0.6, 140], [-80 + sw(3) * 0.6, L - 50], [0, L - 60], [80 + sw(6) * 0.6, L - 50], [108 + sw(8) * 0.6, 140], [92, 0]], A.rgba(st.hair, 0.6), null);
    }
    ctx.restore();
  };

  // ---------- one eye ----------
  // F: open 0..1, lid (sad heaviness 0..1), gx, gy gaze, happy (smiling squint 0..1), closedHappy
  function eye(ctx, x, y, sx, F, st, side) {
    const open = clamp(F.open ?? 1), lid = F.lid || 0, happy = F.happy || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(sx * (side < 0 ? -1 : 1), 1);
    const ew = 18, eh = 21;
    // closed: a soft curve (sleep / peace) or an upturned arc (joy)
    if (open < 0.12) {
      const up = F.closedUp ?? (happy > 0.4 ? 1 : 0);
      ctx.lineCap = 'round';
      A.brush(ctx, [[-ew, 2], [-ew * 0.3, up ? -8 : 7], [ew * 0.4, up ? -8 : 7], [ew + 3, up ? 3 : -1]], st.lash, 5.2, [0.25, 0.25]);
      if (st.lashes) A.brush(ctx, [[ew - 2, up ? 0 : 2], [ew + 8, up ? -4 : 6]], st.lash, 3, [0.1, 0.5]);
      ctx.restore();
      return;
    }
    const top = -eh * open + lid * eh * 0.55; // upper lid height
    const bot = eh * 0.78 - happy * eh * 0.55; // a smile lifts the lower lid
    const tilt = (F.lidTilt || 0) * 6; // + : outer corner of lid lower (sad)
    const shape = (c) => {
      c.beginPath();
      c.moveTo(-ew, 3);
      c.bezierCurveTo(-ew * 0.6, top - 2 + tilt * -0.5, ew * 0.55, top - 2 + tilt, ew, 1 + tilt * 0.6);
      c.bezierCurveTo(ew * 0.6, bot, -ew * 0.5, bot + 1, -ew, 3);
      c.closePath();
    };
    shape(ctx); ctx.fillStyle = '#FFFDF8'; ctx.fill();
    ctx.save(); shape(ctx); ctx.clip();
    const gx = clamp(F.gx || 0, -1, 1) * 6 * (side < 0 ? -1 : 1), gy = clamp(F.gy || 0, -1, 1) * 5;
    const ix = gx, iy = 3 + gy;
    const g = ctx.createLinearGradient(0, iy - 15, 0, iy + 15);
    g.addColorStop(0, st.irisDark); g.addColorStop(0.55, st.iris); g.addColorStop(1, A.shade(st.iris, 0.3));
    A.ell(ctx, ix, iy, 11.5, 15, g, null);
    A.ell(ctx, ix, iy + 1, 5.5, 7.5, st.irisDark, null);
    // lid shadow on the eyeball
    ctx.fillStyle = 'rgba(120,80,70,0.22)'; ctx.fillRect(-ew - 2, top - 4, ew * 2 + 4, 7);
    // highlights (the life in the eye)
    A.ell(ctx, ix - 4.5, iy - 6, 3.6, 4.2, '#FFFFFF', null);
    A.ell(ctx, ix + 4.5, iy + 6, 1.7, 1.7, 'rgba(255,255,255,0.85)', null);
    if (F.screen) { ctx.globalAlpha = F.screen; A.ell(ctx, ix + 2, iy - 2, 5, 3.5, '#CFE8FF', null); ctx.globalAlpha = 1; }
    ctx.restore();
    // upper lash line: thick tapered brush, flicked at the outer corner
    const lashW = st.lashes ? 6.4 : 5.2;
    A.brush(ctx, [[-ew - 1, 4], [-ew * 0.55, top + 1 + tilt * -0.4], [ew * 0.35, top + 0.5 + tilt * 0.6], [ew + 2, 1 + tilt * 0.6], [ew + 6, -3 + tilt]], st.lash, lashW, [0.25, 0.35]);
    if (st.lashes) { A.brush(ctx, [[ew, 0 + tilt * 0.6], [ew + 10, -6 + tilt]], st.lash, 3, [0.05, 0.6]); A.brush(ctx, [[ew - 6, top + 3], [ew + 2, top - 5]], st.lash, 2.4, [0.05, 0.6]); }
    // crease
    A.brush(ctx, [[-ew * 0.5, top - 7 - lid * 2], [ew * 0.3, top - 8 - lid * 2], [ew * 0.9, top - 4]], A.rgba(st.line, 0.5), 1.6, [0.3, 0.3]);
    // lower line
    A.brush(ctx, [[-ew * 0.2, bot - 0.5], [ew * 0.5, bot - 2], [ew * 0.85, bot - 5]], A.rgba(st.line, 0.6), 1.8, [0.3, 0.3]);
    ctx.restore();
  }

  // ---------- the face and front hair (head centre at 0,0; 100 units ≈ half a head) ----------
  // F: turn, open, lid, lidTilt, gx, gy, happy, brow (raise), sad (brow angle), smile (-1..1), mouthOpen,
  //    teeth, tense (forced), blush, screen (phone glow in the eyes), wind
  A.face = (ctx, F, st, t) => {
    const u = clamp(F.turn || 0, -0.8, 0.8);
    const cx = u * 30;
    const wl = 84 * (1 + 0.26 * Math.min(0, u)), wr = 84 * (1 - 0.26 * Math.max(0, u));
    const face = [[wr, -40], [wr * 0.99, 22], [wr * 0.72 + u * 10, 80], [cx * 1.15, 117], [-wl * 0.72 + u * 10, 80], [-wl * 0.99 + u * 4, 22], [-wl, -40], [-60, -98], [0, -110], [60, -98]];
    // neck shadow / ears are part of the body; face fill
    A.blob(ctx, face, st.skin, st.line, 3);
    // cel shadow on the side away from the light (light from the window = screen left)
    ctx.save(); ctx.beginPath(); A.curve(ctx, face); ctx.clip();
    const lightX = F.lightX ?? -1;
    ctx.fillStyle = A.rgba(st.skinShade, 0.55);
    ctx.beginPath(); ctx.ellipse(-lightX * 118 + cx * 0.3, 30, 52, 140, 0, 0, Math.PI * 2); ctx.fill();
    // shadow under the fringe
    ctx.fillStyle = A.rgba(st.skinShade, 0.5); ctx.beginPath(); ctx.ellipse(cx * 0.5, -44, 110, 26, 0, 0, Math.PI * 2); ctx.fill();
    // blush
    const bl = F.blush ?? 0.35;
    if (bl > 0) for (const s of [-1, 1]) {
      const bx = cx + s * 46 * (s === Math.sign(u || 1) ? 1 - Math.abs(u) * 0.3 : 1), by = 52;
      const gr = ctx.createRadialGradient(bx, by, 0, bx, by, 26);
      gr.addColorStop(0, A.rgba(st.blush, 0.42 * bl)); gr.addColorStop(1, A.rgba(st.blush, 0));
      ctx.fillStyle = gr; ctx.fillRect(bx - 30, by - 30, 60, 60);
    }
    // phone glow from below
    if (F.screen) { const gr = ctx.createLinearGradient(0, 120, 0, -40); gr.addColorStop(0, `rgba(190,220,255,${0.35 * F.screen})`); gr.addColorStop(1, 'rgba(190,220,255,0)'); ctx.fillStyle = gr; ctx.fillRect(-120, -120, 240, 260); }
    ctx.restore();

    // eyes
    const ey = 14 + (F.gy || 0) * 1.5;
    const sep = 37;
    const sxL = 1 + 0.34 * Math.min(0, u) - 0.05 * Math.max(0, u), sxR = 1 - 0.34 * Math.max(0, u) + 0.05 * Math.max(0, -u);
    eye(ctx, cx - sep * (1 + 0.15 * Math.min(0, u)), ey, sxL, F, st, -1);
    eye(ctx, cx + sep * (1 - 0.15 * Math.max(0, u)), ey, sxR, F, st, 1);
    // brows
    const br = (F.brow || 0) * 8, sad = F.sad || 0, tense = F.tense || 0;
    for (const s of [-1, 1]) {
      const bx = cx + s * sep * (s < 0 ? 1 + 0.15 * Math.min(0, u) : 1 - 0.15 * Math.max(0, u)), sc = s < 0 ? sxL : sxR;
      const inner = [bx - s * 14 * sc, -16 - br - sad * 9 + tense * 2], mid = [bx + s * 2 * sc, -22 - br - sad * 2], outer = [bx + s * 17 * sc, -17 - br + sad * 5];
      A.brush(ctx, [inner, mid, outer], st.hairShade, 4.2, [0.2, 0.5]);
    }
    // nose: a small soft stroke on the shadow side
    const nx = cx + u * 16;
    A.brush(ctx, [[nx + 2 - u * 4, 44], [nx - 3 + u * 6, 55], [nx + 3, 58]], A.rgba(st.line, 0.7), 2.4, [0.4, 0.3]);
    // mouth
    const sm = F.smile ?? 0, op = F.mouthOpen || 0;
    const mx = cx + u * 10, my = 80;
    const mw = 15 + Math.max(0, sm) * 9 + tense * 9 + op * 2;
    ctx.save(); ctx.translate(mx, my);
    if (op > 0.06 || F.teeth) {
      const o = Math.max(op, F.teeth ? 0.25 : 0);
      ctx.beginPath();
      ctx.moveTo(-mw, -sm * 5);
      ctx.quadraticCurveTo(0, -sm * 2 - 3 + tense * 2, mw, -sm * 5);
      ctx.quadraticCurveTo(mw * 0.6, 4 + o * 22 - sm * 2, 0, 4 + o * 22);
      ctx.quadraticCurveTo(-mw * 0.6, 4 + o * 22 - sm * 2, -mw, -sm * 5);
      ctx.closePath();
      ctx.fillStyle = '#8A3F3A'; ctx.fill();
      ctx.save(); ctx.clip();
      if (F.teeth) { ctx.fillStyle = '#FFFBF4'; ctx.fillRect(-mw, -12, mw * 2, 9 + tense * 3); }
      A.ell(ctx, 0, 6 + o * 22, mw * 0.55, 8 + o * 5, '#D6716D', null);
      ctx.restore();
      ctx.lineWidth = 2.4; ctx.strokeStyle = st.line; ctx.lineJoin = 'round'; ctx.stroke();
      if (st.lips === '#C24D62') { ctx.globalAlpha = 0.5; ctx.lineWidth = 3; ctx.strokeStyle = st.lips; ctx.stroke(); ctx.globalAlpha = 1; }
    } else {
      // closed mouth: one living stroke, with lip colour for the influencer
      const c = sm * 6;
      if (st.lips === '#C24D62') A.ell(ctx, 0, 3, mw * 0.75, 4.5, A.rgba(st.lips, 0.85), null);
      A.brush(ctx, [[-mw, -c], [-mw * 0.4, c * 0.35 + 1], [mw * 0.4, c * 0.35 + 1], [mw, -c]], st.line, 3, [0.25, 0.25]);
      // soft lower-lip shadow
      A.brush(ctx, [[-5, 9 + c * 0.2], [5, 9 + c * 0.2]], A.rgba(st.line, 0.35), 2, [0.4, 0.4]);
      if (tense > 0.3) { // dimples of strain at the corners
        A.brush(ctx, [[-mw - 3, -c - 4], [-mw - 1, -c + 3]], A.rgba(st.line, 0.6), 1.6, [0.3, 0.3]);
        A.brush(ctx, [[mw + 3, -c - 4], [mw + 1, -c + 3]], A.rgba(st.line, 0.6), 1.6, [0.3, 0.3]);
      }
    }
    ctx.restore();

    // front hair
    const wind = F.wind || 0;
    const sw = (i, k = 1) => (Math.sin(t * 2.1 + i * 1.3) * (1.2 + wind * 6) + wind * 10 * (0.5 + 0.5 * Math.sin(t * 3.7 + i))) * k;
    const p = u * 22; // the parting follows the turn
    if (st.hairType === 'bob') {
      // side locks framing the face
      A.blob(ctx, [[-wl - 14, -50], [-wl - 6 + sw(1), 40], [-wl + 2 + sw(2), 118], [-wl + 16 + sw(3), 128], [-wl + 14, 50], [-wl + 6, -20]], st.hair, st.line, 2.6);
      A.blob(ctx, [[wr + 14, -50], [wr + 8 + sw(4), 40], [wr + 2 + sw(5), 122], [wr - 14 + sw(6), 132], [wr - 14, 50], [wr - 6, -20]], st.hair, st.line, 2.6);
      // the fringe cap
      const cap = [
        [-wl - 18, -10], [-108, -72], [-70, -118], [0 + p * 0.4, -132], [70, -118], [108, -72], [wr + 18, -10],
        [wr + 2, -8 + sw(7, 0.4)], [wr - 16, -34], [62 + p * 0.3, -26 + sw(8, 0.4)], [40 + p * 0.3, -50],
        [14 + p * 0.4, -30 + sw(9, 0.4)], [-8 + p * 0.5, -56], [-34 + p * 0.5, -32 + sw(10, 0.4)], [-58 + p * 0.5, -54],
        [-wl + 2 + sw(12, 0.5), -6], [-wl - 6, -20],
      ];
      A.blob(ctx, cap, st.hair, st.line, 3, { tension: 0.45 });
      // strand lines and a soft highlight
      ctx.save(); ctx.beginPath(); A.curve(ctx, cap, true, 0.45); ctx.clip();
      ctx.globalAlpha = 0.5;
      A.brush(ctx, [[-60, -104], [-10 + p * 0.3, -116], [50, -108]], st.hairHi, 10, [0.4, 0.4]);
      ctx.globalAlpha = 1;
      for (const [x0, x1] of [[-40, -30], [-5, 0], [30, 36], [60, 66]]) A.brush(ctx, [[x0 + p * 0.3, -110], [x1 + p * 0.4, -60]], A.rgba(st.hairShade, 0.7), 2, [0.3, 0.6]);
      ctx.restore();
    } else {
      // influencer: sleek side-swept hair, forehead visible, long locks over the shoulders
      A.blob(ctx, [[-wl - 16, -60], [-wl - 14 + sw(1), 50], [-wl - 2 + sw(2), 150], [-wl - 10 + sw(2), 220], [-wl + 8 + sw(3), 262], [-wl + 10, 200], [-wl + 14, 120], [-wl + 2, 30], [-wl + 4, -10]], st.hair, st.line, 2.6);
      A.blob(ctx, [[wr + 16, -60], [wr + 16 + sw(4), 50], [wr + 4 + sw(5), 160], [wr + 14 + sw(5), 230], [wr - 6 + sw(6), 276], [wr - 10, 200], [wr - 14, 120], [wr - 2, 30], [wr - 4, -10]], st.hair, st.line, 2.6);
      const cap = [
        [-wl - 18, -10], [-108, -74], [-70, -120], [10 + p * 0.4, -134], [76, -118], [110, -70], [wr + 18, -10],
        [wr + 2, -30], [wr - 20, -60], [60 + p * 0.3, -78], [20 + p * 0.3, -86], [-20 + p * 0.4, -78], [-56 + p * 0.4, -58], [-wl + 6, -28], [-wl - 6, -20],
      ];
      A.blob(ctx, cap, st.hair, st.line, 3, { tension: 0.4 });
      ctx.save(); ctx.beginPath(); A.curve(ctx, cap, true, 0.4); ctx.clip();
      ctx.globalAlpha = 0.45; A.brush(ctx, [[-70, -96], [0, -118], [70, -100]], st.hairHi, 12, [0.4, 0.4]); ctx.globalAlpha = 1;
      ctx.restore();
      // gold earrings
      for (const s of [-1, 1]) { const ex = s < 0 ? -wl - 4 : wr + 4; A.ell(ctx, ex, 62 + Math.sin(t * 2 + s) * 1.5, 5, 7, st.earrings, A.shade(st.earrings, -0.4), 1.5); }
    }
  };

  // ---------- arms: a sleeved limb from shoulder through elbow to wrist, then a hand ----------
  A.limb = (ctx, pts, widths, fill, ink, lw = 3) => {
    // tapered tube through 3 points
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const w = widths[i] / 2;
      L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
    }
    const ring = [...L, ...R.reverse()];
    ctx.beginPath(); A.curve(ctx, ring, true, 0.35);
    ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = ink; ctx.lineJoin = 'round'; ctx.stroke();
    return ring;
  };
  // a hand at wrist W pointing along angle a. kind: 'relax' | 'hold' (around a phone/cup edge) | 'flat' | 'fist'
  A.hand = (ctx, W, a, s, st, kind = 'relax', flip = 1) => {
    ctx.save(); ctx.translate(W[0], W[1]); ctx.rotate(a); ctx.scale(s, s * flip);
    const sk = st.skin, ln = st.line;
    if (kind === 'hold') {
      A.blob(ctx, [[-6, -16], [22, -20], [44, -14], [52, -2], [48, 12], [30, 18], [6, 16], [-6, 10]], sk, ln, 2.6);
      for (const y of [-8, 0, 8]) A.brush(ctx, [[32, y - 1], [46, y + 1]], A.rgba(ln, 0.55), 1.6, [0.3, 0.3]);
      A.blob(ctx, [[8, -14], [26, -28], [40, -32], [44, -26], [30, -18], [16, -8]], sk, ln, 2.4); // thumb
    } else if (kind === 'flat') {
      A.blob(ctx, [[-6, -15], [26, -17], [58, -12], [66, -3], [62, 8], [30, 14], [-6, 12]], sk, ln, 2.6);
      for (const y of [-6, 1, 8]) A.brush(ctx, [[40, y], [60, y + 0.5]], A.rgba(ln, 0.45), 1.5, [0.3, 0.3]);
      A.blob(ctx, [[6, -12], [24, -26], [38, -28], [40, -22], [24, -12]], sk, ln, 2.4);
    } else {
      A.blob(ctx, [[-6, -15], [24, -18], [50, -12], [58, 0], [54, 12], [36, 18], [8, 16], [-6, 10]], sk, ln, 2.6);
      for (const y of [-5, 3, 10]) A.brush(ctx, [[36, y], [52, y + 1.5]], A.rgba(ln, 0.45), 1.5, [0.3, 0.3]);
      A.blob(ctx, [[6, -12], [22, -24], [36, -26], [38, -20], [22, -10]], sk, ln, 2.4);
    }
    ctx.restore();
  };

  // ---------- Mariam, seated (3/4 view facing screen-left) ----------
  // origin = hips on the seat; 100 units ≈ half a head. P: lean, rot (whole body), headTurn, headTilt, F (face),
  // handN / handF ([x, y] targets in body units), handKindN/F, holdN / holdF (fn(ctx) drawn under the hand),
  // legs (bool), clothes: 'cardigan' | 'sleep', breathe
  A.mariam = (ctx, x, y, s, P, t) => {
    const st = A.STYLE.mariam;
    const ln = st.line;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (P.rot) ctx.rotate(P.rot);
    const br = Math.sin(t * Math.PI * 2 / 4.2) * 4 * (P.breathe ?? 1);
    const lean = P.lean || 0;
    // upper body rotates about the hips
    const piv = [0, -40];
    const R = (p) => { const c = Math.cos(lean), sn = Math.sin(lean); const dx = p[0] - piv[0], dy = p[1] - piv[1]; return [piv[0] + dx * c - dy * sn, piv[1] + dx * sn + dy * c]; };
    const shN = R([22, -440 - br]), shF = R([-84, -448 - br]), neck = R([-30, -476 - br]);
    const headC = R([-36 + (P.headX || 0), -588 - br + (P.headY || 0)]);
    const headRot = lean + (P.headTilt || 0);
    const clothes = P.clothes || 'cardigan';
    const bodyFill = clothes === 'sleep' ? '#F2E7D6' : st.cardigan, bodyShade = clothes === 'sleep' ? '#DCCDB4' : st.cardiganShade;

    // legs and skirt (seated, knees toward screen-left)
    if (P.legs !== false) {
      const kx = -290 + (P.knee || 0), ky = -40;
      const skirt = [[66, -120], [-100, -120], [-150, -84], [kx + 10, ky - 52], [kx - 34, ky - 16], [kx - 44, ky + 60], [kx - 40, 200], [kx - 54, 362], [kx + 6, 374], [kx + 64, 366], [kx + 66, 200], [kx + 80, 60], [-140, 34], [40, 28], [92, -40]];
      A.blob(ctx, skirt, st.skirt, ln, 3);
      ctx.save(); ctx.beginPath(); A.curve(ctx, skirt); ctx.clip();
      A.blob(ctx, [[kx + 30, ky + 50], [kx + 90, 70], [kx + 80, 380], [kx + 10, 390], [kx + 30, 200]], A.rgba(st.skirtShade, 0.55), null);
      for (const fx of [-30, 0, 30]) A.brush(ctx, [[kx + fx * 0.3, ky + 50], [kx + fx * 0.6 - 6, 220], [kx + fx - 10, 368]], A.rgba(st.skirtShade, 0.8), 3, [0.3, 0.2]);
      A.brush(ctx, [[-110, -100], [-210, -96], [kx - 10, ky - 40]], A.rgba('#9F6E4B', 0.7), 10, [0.3, 0.3]); // light along the lap
      A.brush(ctx, [[-60, 10], [-160, 20], [kx + 40, ky + 50]], A.rgba(st.skirtShade, 0.6), 4, [0.3, 0.3]);
      ctx.restore();
      A.blob(ctx, [[kx - 60, 366], [kx - 16, 358], [kx + 10, 372], [kx - 6, 384], [kx - 64, 382]], st.shoes, ln, 2.4);
    }

    // back hair
    ctx.save(); ctx.translate(headC[0], headC[1]); ctx.rotate(headRot); A.hairBack(ctx, { ...P.F, turn: P.headTurn }, st, t); ctx.restore();

    // far arm (behind the torso)
    const armA = 190, armB = 176;
    const handF = P.handF ? R(P.handF) : R([-40, -150]);
    const ikF = A.ik(shF, handF, armA, armB, P.bendF ?? -1);
    A.limb(ctx, [shF, ikF.E, ikF.H], [52, 44, 36], A.shade(bodyFill, -0.12), ln, 2.8);
    const aF = Math.atan2(ikF.H[1] - ikF.E[1], ikF.H[0] - ikF.E[0]);
    if (P.holdF) P.holdF(ctx, ikF.H, aF);
    A.hand(ctx, ikF.H, aF, 1.05, { ...st, skin: A.shade(st.skin, -0.06) }, P.handKindF || 'relax', P.flipF || 1);

    // torso: slim, a soft waist, the cardigan hanging loosely
    const torso = [neck, R([-66, -468 - br]), R([-92, -446 - br]), R([-106, -400]), R([-112, -350]), R([-104, -300]), R([-88, -260]), R([-80, -190]), R([-90, -110]), [-112, -40], [-104, 6], [52, 10], [70, -40], R([52, -150]), R([46, -230]), R([58, -330]), R([60, -410]), R([42, -440 - br]), R([-4, -476 - br])];
    A.blob(ctx, torso, clothes === 'sleep' ? bodyFill : st.blouse, ln, 3);
    if (clothes === 'cardigan') {
      const card = [R([-50, -472 - br]), R([-4, -478 - br]), R([44, -444 - br]), R([64, -410]), R([62, -330]), R([54, -230]), R([60, -150]), [76, -40], [62, 16], [-92, 16], [-98, -40], R([-82, -110]), R([-74, -200]), R([-80, -280]), R([-74, -360]), R([-60, -430 - br])];
      A.blob(ctx, card, bodyFill, ln, 3);
      ctx.save(); ctx.beginPath(); A.curve(ctx, card); ctx.clip();
      A.blob(ctx, [R([30, -450]), R([80, -330]), [90, 30], [20, 30], R([20, -200])], A.rgba(bodyShade, 0.7), null);
      A.brush(ctx, [R([-40, -300]), R([-10, -250]), R([20, -160])], A.rgba(bodyShade, 0.7), 3, [0.3, 0.3]);
      ctx.strokeStyle = A.rgba(bodyShade, 0.9); ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) { const xx = -92 + i * 13.5; ctx.beginPath(); ctx.moveTo(xx, -18); ctx.lineTo(xx + 1, 12); ctx.stroke(); }
      ctx.restore();
      A.brush(ctx, [R([-60, -430 - br]), R([-74, -360]), R([-80, -280]), R([-74, -200]), R([-82, -110]), [-98, -40], [-92, 14]], ln, 2.8, [0.1, 0.1]);
      for (const by of [-340, -270, -200]) A.ell(ctx, ...R([-70 + (by + 340) * -0.02, by]), 5, 5, '#B89A6E', ln, 1.4);
      // far front panel of the cardigan
      A.blob(ctx, [R([-52, -472 - br]), R([-66, -468 - br]), R([-92, -446 - br]), R([-106, -400]), R([-112, -350]), R([-106, -320]), R([-92, -360]), R([-80, -420])], A.shade(bodyFill, -0.05), ln, 2.4);
    } else {
      A.brush(ctx, [R([-62, -466 - br]), R([-38, -440]), R([-12, -470 - br])], A.rgba(ln, 0.7), 2.4, [0.2, 0.2]);
    }
    // neck
    const nk = [R([-50, -468 - br]), R([-48, -520 - br]), R([-16, -526 - br]), R([-8, -472 - br])];
    A.blob(ctx, nk, st.skinShade, ln, 2.6, { tension: 0.2 });

    // head
    ctx.save(); ctx.translate(headC[0], headC[1]); ctx.rotate(headRot);
    A.face(ctx, { ...P.F, turn: P.headTurn }, st, t);
    ctx.restore();

    // props in front of the body (e.g. the cat being hugged) are drawn here
    if (P.between) P.between(ctx, R);

    // near arm
    const handN = P.handN ? R(P.handN) : R([-150, -170]);
    const ikN = A.ik(shN, handN, armA, armB, P.bendN ?? 1);
    if (P.holdN && P.holdUnder) P.holdN(ctx, ikN.H, Math.atan2(ikN.H[1] - ikN.E[1], ikN.H[0] - ikN.E[0]));
    A.limb(ctx, [shN, ikN.E, ikN.H], [56, 48, 38], bodyFill, ln, 3);
    // sleeve fold + cuff
    A.brush(ctx, [lerp2(shN, ikN.E, 0.55, 10), lerp2(shN, ikN.E, 0.75, -8)], A.rgba(bodyShade, 0.9), 3, [0.3, 0.3]);
    const aN = Math.atan2(ikN.H[1] - ikN.E[1], ikN.H[0] - ikN.E[0]);
    if (P.holdN && !P.holdUnder) P.holdN(ctx, ikN.H, aN);
    A.hand(ctx, ikN.H, aN, 1.08, st, P.handKindN || 'relax', P.flipN || 1);
    if (P.after) P.after(ctx, R, ikN.H, aN);
    ctx.restore();
    return { handN: ikN.H, handF: ikF.H, headC };
  };
  function lerp2(a, b, k, off = 0) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [a[0] + dx * k - dy / d * off, a[1] + dy * k + dx / d * off]; }
  A.lerp2 = lerp2;

  // ---------- Mariam from behind (opening the curtains) ----------
  // arms: spread 0..1 (hands from the middle of the window to the sides), raise
  A.mariamBack = (ctx, x, y, s, P, t) => {
    const st = A.STYLE.mariam, ln = st.line;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // skirt
    A.blob(ctx, [[-120, -560], [120, -560], [150, -300], [190, 0], [0, 14], [-190, 0], [-150, -300]], st.skirt, ln, 3);
    ctx.save(); A.rr(ctx, -200, -560, 400, 580, 0); ctx.clip();
    for (const fx of [-110, -50, 20, 90]) A.brush(ctx, [[fx * 0.6, -520], [fx * 0.9, -250], [fx * 1.1, 0]], A.rgba(st.skirtShade, 0.75), 4, [0.3, 0.2]);
    ctx.restore();
    // arms (behind the back silhouette, reaching up and out)
    const sp = P.spread ?? 0, ra = P.raise ?? 0.6;
    const shL = [-118, -1000], shR = [118, -1000];
    const hx = lerp(70, 330, sp), hy = lerp(-930, -1140, ra);
    for (const [sh, side] of [[shL, -1], [shR, 1]]) {
      const H = [side * hx, hy + Math.sin(t * 3 + side) * 3];
      const k = A.ik(sh, H, 200, 185, side);
      A.limb(ctx, [sh, k.E, k.H], [70, 60, 48], st.cardigan, ln, 3);
      A.hand(ctx, k.H, Math.atan2(k.H[1] - k.E[1], k.H[0] - k.E[0]), 1, st, 'hold', side);
    }
    // cardigan back
    A.blob(ctx, [[-132, -1010], [-60, -1060], [60, -1060], [132, -1010], [150, -800], [140, -560], [0, -540], [-140, -560], [-150, -800]], st.cardigan, ln, 3);
    ctx.save(); ctx.beginPath(); A.curve(ctx, [[-132, -1010], [132, -1010], [140, -560], [-140, -560]]); ctx.clip();
    ctx.fillStyle = A.rgba(st.cardiganShade, 0.6); ctx.fillRect(40, -1100, 200, 600);
    ctx.strokeStyle = A.rgba(st.cardiganShade, 0.9); ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) { const xx = -140 + i * 16; ctx.beginPath(); ctx.moveTo(xx, -590); ctx.lineTo(xx, -550); ctx.stroke(); }
    ctx.restore();
    // neck + back of the head (hair)
    A.blob(ctx, [[-30, -1060], [-26, -1110], [26, -1110], [30, -1060]], st.skinShade, ln, 2.4);
    ctx.save(); ctx.translate(0, -1200); ctx.rotate(P.headTilt || 0);
    const L = st.hairLen, wind = P.wind || 0;
    const sw = (i) => Math.sin(t * 1.7 + i) * (2 + wind * 8);
    A.blob(ctx, [[-108, -20], [-118 + sw(1), 80], [-112 + sw(2), L], [-60 + sw(3), L - 14], [0 + sw(4), L - 4], [60 + sw(5), L - 14], [112 + sw(6), L], [118 + sw(7), 80], [108, -20], [80, -100], [0, -124], [-80, -100]], st.hair, ln, 3);
    ctx.save(); ctx.globalAlpha = 0.5; A.brush(ctx, [[-70, -80], [0, -112], [70, -80]], st.hairHi, 14, [0.4, 0.4]); ctx.restore();
    for (const xx of [-60, -20, 20, 60]) A.brush(ctx, [[xx * 0.5, -110], [xx, 40], [xx * 1.1 + sw(xx), L - 20]], A.rgba(st.hairShade, 0.8), 2.4, [0.2, 0.4]);
    ctx.restore();
    ctx.restore();
  };

  // ---------- the influencer, seated behind her table (front view) ----------
  // P: lean, slump, headTurn, headTilt, F, handL/handR targets (body units, origin = hips), kinds, holdL/holdR
  A.influencer = (ctx, x, y, s, P, t) => {
    const st = A.STYLE.infl, ln = st.line;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const br = Math.sin(t * Math.PI * 2 / 3.6) * 4 * (P.breathe ?? 1);
    const sl = P.slump || 0; // 0 upright and poised, 1 collapsed
    const lean = P.lean || 0;
    const piv = [0, -40];
    const R = (p) => { const c = Math.cos(lean), sn = Math.sin(lean); const dx = p[0] - piv[0], dy = p[1] - piv[1]; return [piv[0] + dx * c - dy * sn, piv[1] + dx * sn + dy * c]; };
    const shY = -450 + sl * 40 - br;
    const shL = R([-104 + sl * 10, shY + sl * 10]), shR = R([104 - sl * 10, shY + sl * 10]);
    const headC = R([P.headX || 0, -590 + sl * 70 - br + (P.headY || 0)]);
    const headRot = lean + (P.headTilt || 0);
    ctx.save(); ctx.translate(headC[0], headC[1]); ctx.rotate(headRot); A.hairBack(ctx, { ...P.F, turn: P.headTurn }, st, t); ctx.restore();
    // torso: silk blouse with a soft V neck
    const torso = [R([-40, shY - 18]), R([-96 + sl * 10, shY - 4]), R([-116 + sl * 10, shY + 40]), R([-108 + sl * 8, shY + 140]), R([-86, -200]), [-108, -20], [108, -20], R([86, -200]), R([108 - sl * 8, shY + 140]), R([116 - sl * 10, shY + 40]), R([96 - sl * 10, shY - 4]), R([40, shY - 18])];
    A.blob(ctx, torso, st.top, ln, 3);
    ctx.save(); ctx.beginPath(); A.curve(ctx, torso); ctx.clip();
    A.blob(ctx, [R([60, shY]), R([150, shY + 60]), [140, 0], [40, 0], R([50, -250])], A.rgba(st.topShade, 0.55), null);
    A.brush(ctx, [R([-60, shY + 20]), R([-20, shY + 120]), R([-30, -260])], A.rgba(st.topHi, 0.8), 10, [0.3, 0.3]);
    for (const fx of [-70, -20, 40, 85]) A.brush(ctx, [R([fx, shY + 140]), R([fx + 8, -120]), [fx + 12, -20]], A.rgba(st.topShade, 0.7), 2.4, [0.3, 0.3]);
    ctx.restore();
    // neck + V
    A.blob(ctx, [R([-30, shY - 16]), R([-28, shY - 70]), R([28, shY - 70]), R([30, shY - 16])], st.skinShade, ln, 2.4, { tension: 0.2 });
    A.blob(ctx, [R([-42, shY - 18]), R([0, shY + 70]), R([42, shY - 18])], st.skin, ln, 2.4, { tension: 0.1 });
    // pearls
    for (let i = 0; i <= 10; i++) { const k = i / 10, px = lerp(-34, 34, k), py = shY - 8 + Math.sin(k * Math.PI) * 34; A.ell(ctx, ...R([px, py]), 4.6, 4.6, st.pearls, A.rgba(ln, 0.6), 1.2); }
    // head
    ctx.save(); ctx.translate(headC[0], headC[1]); ctx.rotate(headRot); A.face(ctx, { ...P.F, turn: P.headTurn, lightX: P.lightX ?? 0.6 }, st, t); ctx.restore();
    // arms
    const out = {};
    for (const [sh, side, key] of [[shL, -1, 'L'], [shR, 1, 'R']]) {
      const H = P['hand' + key] ? R(P['hand' + key]) : R([side * 150, -120]);
      const k = A.ik(sh, H, 196, 180, P['bend' + key] ?? -side);
      A.limb(ctx, [sh, k.E, k.H], [46, 40, 32], st.top, ln, 2.8);
      const a = Math.atan2(k.H[1] - k.E[1], k.H[0] - k.E[0]);
      if (P['hold' + key]) P['hold' + key](ctx, k.H, a);
      A.hand(ctx, k.H, a, 0.92, st, P['kind' + key] || 'relax', P['flip' + key] || (side < 0 ? -1 : 1));
      out[key] = k.H;
    }
    ctx.restore();
    return out;
  };

  // ---------- the cat ----------
  // facing -1 = looking screen-left. P: pose 'sit' | 'curl', headRot, look, eyes 'open'|'half'|'closed'|'happy',
  // ears (0 up .. 1 flattened), paw (0..1 near front paw raised), pawTarget [x, y] in cat units, nuzzle (0..1),
  // tail (sway amount), purr (0..1), meow (0..1)
  const CAT = { body: '#E8944A', light: '#F7DDB8', stripe: '#C46E2E', line: '#7A4426', nose: '#E58A82', eye: '#B6C25A', eyeDark: '#4E5A1A' };
  A.CAT = CAT;
  A.cat = (ctx, x, y, s, P, t) => {
    const c = CAT, ln = c.line;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (P.facing ?? -1) * -1, s);
    const purr = (P.purr || 0) * Math.sin(t * 2 * Math.PI * 24) * 0.8;
    ctx.translate(purr, 0);
    const br = Math.sin(t * Math.PI * 2 / 2.4) * 3;
    if (P.pose === 'curl') { catCurl(ctx, P, t, br); ctx.restore(); return; }
    const nz = P.nuzzle || 0;
    // tail (behind)
    const ts = P.tail ?? 1;
    const tw = Math.sin(t * 1.6) * 30 * ts, tw2 = Math.sin(t * 1.6 - 1.2) * 40 * ts;
    const tail = [[70, -20], [130, -10], [170 + tw * 0.3, -60 + tw * 0.4], [168 + tw2 * 0.6, -140 + tw2 * 0.2], [150 + tw2, -190]];
    A.brush(ctx, tail, ln, 34, [0.05, 0.6]);
    A.brush(ctx, tail, c.body, 27, [0.05, 0.6]);
    A.brush(ctx, [tail[3], tail[4]], c.stripe, 18, [0.3, 0.6]);
    // haunch + body
    const body = [[95, -40], [98, -110], [60, -168 - br], [0, -178 - br], [-48, -186 - br], [-78, -140], [-80, -60], [-60, -4], [20, 0], [92, -4]];
    A.blob(ctx, body, c.body, ln, 3);
    ctx.save(); ctx.beginPath(); A.curve(ctx, body); ctx.clip();
    A.blob(ctx, [[-82, -150], [-50, -160], [-40, -60], [-66, 0], [-92, -40]], c.light, null); // chest
    for (const sx of [10, 40, 70]) A.brush(ctx, [[sx, -175], [sx + 10, -140], [sx + 4, -110]], A.rgba(c.stripe, 0.85), 9, [0.2, 0.6]);
    A.ell(ctx, 50, -70, 55, 60, A.rgba(c.stripe, 0.25), null); // haunch shade
    ctx.restore();
    // haunch line
    A.brush(ctx, [[30, -10], [10, -60], [30, -120], [70, -120]], A.rgba(ln, 0.7), 2.4, [0.2, 0.2]);
    // far front leg
    A.limb(ctx, [[-40, -100], [-34, -50], [-30, -6]], [30, 26, 24], A.shade(c.body, -0.08), ln, 2.4);
    A.ell(ctx, -32, -6, 17, 9, A.shade(c.light, -0.05), ln, 2.2);
    // near front leg: sits, or reaches out (paw)
    const pw = P.paw || 0;
    const pt = P.pawTarget || [-150, -110];
    const paw = [lerp(-62, pt[0], pw), lerp(-6, pt[1], pw)];
    const sh = [-56, -110];
    const el = [lerp(-58, (sh[0] + paw[0]) / 2 - 6, pw), lerp(-56, (sh[1] + paw[1]) / 2 + 14, pw)];
    A.limb(ctx, [sh, el, paw], [34, 28, 26], c.body, ln, 2.6);
    A.ell(ctx, paw[0], paw[1], 18, 10, c.light, ln, 2.2, pw * -0.6);
    for (const dx of [-6, 3]) A.brush(ctx, [[paw[0] + dx - 4, paw[1] - 4], [paw[0] + dx - 3, paw[1] + 4]], A.rgba(ln, 0.6), 1.4, [0.3, 0.3]);
    // head
    const hx = -52 - nz * 40, hy = -224 + nz * 40 - br;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate((P.headRot || 0) - nz * 0.55);
    catHead(ctx, P, t);
    ctx.restore();
    ctx.restore();
  };
  function catHead(ctx, P, t) {
    const c = CAT, ln = c.line;
    const ears = P.ears || 0;
    const tw = Math.max(0, Math.sin(t * 0.9) - 0.96) * 8; // occasional ear twitch
    // ears
    for (const [ex, side] of [[-34, -1], [30, 1]]) {
      const tip = [ex + side * (8 + ears * 30), -78 + ears * 40 - (side > 0 ? tw * 3 : 0)];
      A.blob(ctx, [[ex - 26, -34], tip, [ex + 24, -38]], c.body, ln, 2.6, { tension: 0.15 });
      A.blob(ctx, [[ex - 14, -38], [tip[0] * 0.85 + ex * 0.15, tip[1] + 16], [ex + 12, -40]], c.nose + '99', null, 0, { tension: 0.15 });
    }
    // head shape (3/4, facing -x)
    const head = [[-64, -10], [-56, -40], [-20, -56], [24, -54], [58, -30], [62, 10], [40, 40], [0, 50], [-44, 40]];
    A.blob(ctx, head, c.body, ln, 3);
    ctx.save(); ctx.beginPath(); A.curve(ctx, head); ctx.clip();
    for (const sx of [-10, 6, 22]) A.brush(ctx, [[sx, -58], [sx + 2, -38]], c.stripe, 6, [0.2, 0.6]);
    A.blob(ctx, [[-66, 10], [-40, 0], [-10, 14], [-4, 44], [-50, 46]], c.light, null); // muzzle
    ctx.restore();
    // cheek fluff
    A.brush(ctx, [[54, 18], [66, 30], [52, 36]], ln, 2, [0.3, 0.3]);
    // eyes
    const eyes = P.eyes || 'open';
    const lx = (P.look || 0) * 3;
    for (const [ex, sc] of [[-38, 0.82], [4, 1]]) {
      ctx.save(); ctx.translate(ex, -12); ctx.scale(sc, 1);
      if (eyes === 'closed' || eyes === 'happy') {
        A.brush(ctx, [[-11, eyes === 'happy' ? 3 : -1], [0, eyes === 'happy' ? -5 : 4], [11, eyes === 'happy' ? 3 : -1]], ln, 3.4, [0.3, 0.3]);
      } else {
        const op = eyes === 'half' ? 0.5 : 1;
        ctx.beginPath(); ctx.ellipse(0, 0, 11, 12 * op, 0, 0, Math.PI * 2); ctx.fillStyle = c.eye; ctx.fill();
        ctx.save(); ctx.clip();
        A.ell(ctx, lx, 1, 3.6 + (P.pupil || 0) * 4, 10, c.eyeDark, null);
        A.ell(ctx, lx - 3, -4, 2.6, 2.6, '#fff', null);
        if (op < 1) { ctx.fillStyle = c.body; ctx.fillRect(-14, -16, 28, 10); }
        ctx.restore();
        ctx.beginPath(); ctx.ellipse(0, 0, 11, 12 * op, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 3; ctx.strokeStyle = ln; ctx.stroke();
      }
      ctx.restore();
    }
    // nose + mouth
    A.blob(ctx, [[-22, 10], [-12, 10], [-17, 17]], c.nose, ln, 1.6, { tension: 0.2 });
    const mw = P.meow || 0;
    if (mw > 0.05) {
      A.ell(ctx, -17, 26 + mw * 4, 6, 3 + mw * 7, '#8A3F3A', ln, 1.6);
    } else {
      A.stroke(ctx, [[-27, 22], [-22, 26], [-17, 20], [-12, 26], [-7, 22]], ln, 1.8);
    }
    // whiskers
    ctx.globalAlpha = 0.55;
    for (const [dy, dx] of [[-2, 1], [5, 1.1]]) { A.stroke(ctx, [[-44, 18 + dy], [-70, 12 + dy * 1.6], [-86, 14 + dy * 2.2]], ln, 1.2); A.stroke(ctx, [[10, 18 + dy], [36 * dx, 14 + dy * 1.4], [52, 18 + dy * 2]], ln, 1.2); }
    ctx.globalAlpha = 1;
  }
  // curled up asleep (a loaf with the tail around)
  function catCurl(ctx, P, t, br) {
    const c = CAT, ln = c.line;
    const body = [[-110, -10], [-100, -70 - br], [-30, -104 - br], [60, -98 - br], [118, -56], [120, -6], [0, 6]];
    A.blob(ctx, body, c.body, ln, 3);
    ctx.save(); ctx.beginPath(); A.curve(ctx, body); ctx.clip();
    for (const sx of [-20, 20, 60, 90]) A.brush(ctx, [[sx, -104], [sx + 10, -70], [sx + 4, -40]], A.rgba(c.stripe, 0.85), 10, [0.2, 0.6]);
    ctx.restore();
    // tail wrapped around the front
    A.brush(ctx, [[110, -10], [60, 10], [-40, 8], [-110, -6]], ln, 30, [0.1, 0.5]);
    A.brush(ctx, [[110, -10], [60, 10], [-40, 8], [-110, -6]], c.body, 23, [0.1, 0.5]);
    // head resting on the paws at the front
    ctx.save(); ctx.translate(-92, -54 - br * 0.5); ctx.rotate(-0.25);
    catHead(ctx, { eyes: 'closed', ears: 0.15 }, t);
    ctx.restore();
    A.ell(ctx, -60, -2, 20, 10, c.light, ln, 2.2);
  }
})();
