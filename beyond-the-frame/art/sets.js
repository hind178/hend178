// art/sets.js — the painted backgrounds. Each set is painted ONCE (in init) into an offscreen canvas at
// 2x, in watercolour layers on a paper grain, then drawn every frame under the live characters.
// Glass areas are left transparent so the outside world (sky, trees, birds) can move behind them.
(function () {
  const { lerp, clamp } = A;
  const INK = '#5A3A2C';
  A.SETS = {};
  const R = (seed) => A.rng(seed);

  // helpers that paint in world units onto a scaled canvas
  function paintRect(ctx, x, y, w, h, color, o = {}) { A.bbox(x, y, w, h); A.wash(ctx, (c) => c.rect(x, y, w, h), color, o); }
  function paintPoly(ctx, pts, color, o = {}) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    A.bbox(Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    A.wash(ctx, (c) => { c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.closePath(); }, color, o);
  }
  function paintBlob(ctx, pts, color, o = {}) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    A.bbox(Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    A.wash(ctx, (c) => A.curve(c, pts, true, 0.5), color, o);
  }
  function line(ctx, pts, a = 0.5, w = 2.2, color = INK) { ctx.save(); ctx.globalAlpha = a; A.stroke(ctx, pts, color, w, 0.2); ctx.restore(); }
  function paperOver(ctx, w, h, k = 0.5) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = k;
    const pat = ctx.createPattern(A.PAPER, 'repeat'); ctx.fillStyle = pat; ctx.fillRect(0, 0, w, h); ctx.restore();
  }
  function cut(ctx, x, y, w, h) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h); ctx.restore(); }

  // ---------- the far view outside Mariam's window: hills, rooftops, a church tower (transparent sky) ----------
  function paintOutside(ctx, W, H, seed = 11) {
    const r = R(seed);
    // far hills
    paintBlob(ctx, [[-50, H * 0.52], [W * 0.2, H * 0.42], [W * 0.45, H * 0.47], [W * 0.7, H * 0.38], [W + 50, H * 0.45], [W + 50, H * 0.7], [-50, H * 0.7]], '#9DB3C2', { seed: 1, alpha: 0.85, edge: 0.15, bloom: 0.15 });
    paintBlob(ctx, [[-50, H * 0.58], [W * 0.3, H * 0.52], [W * 0.6, H * 0.56], [W + 50, H * 0.5], [W + 50, H * 0.75], [-50, H * 0.75]], '#8FAE8E', { seed: 2, alpha: 0.9, edge: 0.15 });
    // rooftops: little houses
    for (let i = 0; i < 14; i++) {
      const hw = 70 + r() * 90, x = -40 + i * (W / 12) + r() * 30, base = H * (0.66 + r() * 0.06), hh = 60 + r() * 70;
      paintRect(ctx, x, base - hh, hw, hh + 200, ['#EFE1C6', '#E8D3B0', '#F2E7D3', '#DCC7A8'][i % 4], { seed: 20 + i, alpha: 0.95, edge: 0.3, bloom: 0.15 });
      paintPoly(ctx, [[x - 10, base - hh], [x + hw / 2, base - hh - 40 - r() * 20], [x + hw + 10, base - hh]], ['#C46A45', '#B95E3C', '#D07B50'][i % 3], { seed: 40 + i, alpha: 0.95, edge: 0.4 });
      for (let k = 0; k < 2; k++) paintRect(ctx, x + 14 + k * (hw / 2), base - hh + 24, 16, 22, '#7C8FA0', { seed: 60 + i * 2 + k, alpha: 0.8, edge: 0.2, bloom: 0 });
    }
    // a bell tower
    paintRect(ctx, W * 0.72, H * 0.42, 60, 260, '#EFE6D2', { seed: 90, alpha: 0.95 });
    paintPoly(ctx, [[W * 0.72 - 8, H * 0.42], [W * 0.72 + 30, H * 0.36], [W * 0.72 + 68, H * 0.42]], '#B85E3D', { seed: 91 });
    paintRect(ctx, W * 0.72 + 20, H * 0.45, 20, 30, '#6D7F8F', { seed: 92, alpha: 0.8 });
    // tree tops in front of the houses
    for (let i = 0; i < 10; i++) { const x = r() * W, y = H * (0.72 + r() * 0.08), rr = 40 + r() * 50; paintBlob(ctx, [[x - rr, y], [x - rr * 0.7, y - rr * 0.8], [x, y - rr * 1.1], [x + rr * 0.8, y - rr * 0.7], [x + rr, y], [x, y + rr * 0.4]], ['#6E9A5A', '#7FA866', '#5E8A4E'][i % 3], { seed: 100 + i, alpha: 0.95, edge: 0.3, bloom: 0.3 }); }
    // nearer roofs at the bottom
    paintPoly(ctx, [[-50, H * 0.84], [W * 0.35, H * 0.78], [W * 0.75, H * 0.82], [W + 50, H * 0.8], [W + 50, H + 10], [-50, H + 10]], '#C47250', { seed: 120, alpha: 0.95, edge: 0.4 });
    for (let i = 0; i < 18; i++) line(ctx, [[i * W / 16 - 20, H * 0.86], [i * W / 16 + 30, H + 10]], 0.25, 2, '#7A3A22');
  }

  // ---------- Mariam's window nook (world 1080 x 1920) ----------
  function paintRoom(ctx) {
    const W = 1080, H = 1920;
    // wall
    A.vgrad(ctx, 0, 0, W, H, [[0, '#E5D2B2'], [0.5, '#EBDcc0'.toUpperCase()], [1, '#E1CDAB']]);
    paintRect(ctx, -20, -20, W + 40, 1300, '#EAD8BA', { seed: 1, alpha: 0.6, bloom: 0.35, edge: 0 });
    A.bbox(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1660); ctx.clip(); A.dryBrush(ctx, { x: 0, y: 0, w: W, h: 1660 }, '#C9AE86', 260, 3, { len: 120, w: 5, angle: Math.PI / 2, spread: 0.15, alpha: 0.07 }); ctx.restore();
    // window frame (glass cut out later)
    const wx = 80, wy = 300, ww = 560, wh = 850;
    paintRect(ctx, wx - 30, wy - 40, ww + 60, wh + 60, '#F3EBDD', { seed: 3, alpha: 1, edge: 0.4 });
    paintRect(ctx, wx - 40, wy - 60, ww + 80, 34, '#EDE2CF', { seed: 4, alpha: 1, edge: 0.5 }); // lintel
    line(ctx, [[wx - 30, wy - 40], [wx + ww + 30, wy - 40], [wx + ww + 30, wy + wh + 20], [wx - 30, wy + wh + 20], [wx - 30, wy - 40]], 0.45, 2.4);
    line(ctx, [[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh], [wx, wy]], 0.5, 2.4);
    // curtain rod
    ctx.save(); ctx.fillStyle = '#8A6A48'; ctx.fillRect(wx - 70, wy - 80, ww + 140, 12); A.ell(ctx, wx - 74, wy - 74, 14, 14, '#7A5A3C', INK, 2); A.ell(ctx, wx + ww + 74, wy - 74, 14, 14, '#7A5A3C', INK, 2); ctx.restore();
    // sill bench: top, front, cabinet below
    paintPoly(ctx, [[30, 1150], [700, 1150], [730, 1200], [0, 1200]], '#C08A5E', { seed: 5, alpha: 1, edge: 0.5 });
    line(ctx, [[30, 1150], [700, 1150], [730, 1200], [0, 1200], [30, 1150]], 0.5, 2.4);
    paintRect(ctx, 0, 1200, 730, 46, '#A0704A', { seed: 6, alpha: 1, edge: 0.5 });
    paintRect(ctx, 0, 1246, 720, 400, '#D9B98E', { seed: 7, alpha: 1, edge: 0.4, bloom: 0.3 });
    for (const x of [20, 250, 480]) { line(ctx, [[x, 1290], [x + 220, 1290], [x + 220, 1600], [x, 1600], [x, 1290]], 0.45, 2.2); A.ell(ctx, x + 110, 1340, 9, 9, '#8A6A48', INK, 1.8); }
    // wainscot on the right wall
    paintRect(ctx, 720, 1300, 380, 350, '#D2B48A', { seed: 8, alpha: 0.9, edge: 0.3 });
    line(ctx, [[720, 1300], [1080, 1300]], 0.4, 2.4);
    // floor
    paintRect(ctx, 0, 1640, W, 300, '#B58A60', { seed: 9, alpha: 1, edge: 0.2, bloom: 0.3 });
    for (let i = 0; i < 9; i++) line(ctx, [[0, 1660 + i * 30 + i * i * 2], [W, 1655 + i * 30 + i * i * 2]], 0.25, 2, '#6A4A30');
    paintRect(ctx, 0, 1636, W, 16, '#8E6A48', { seed: 10, alpha: 1, edge: 0.3 });
    // rug
    paintBlob(ctx, [[340, 1760], [600, 1700], [1000, 1705], [1120, 1780], [900, 1860], [400, 1860]], '#B5644A', { seed: 11, alpha: 0.95, edge: 0.4, bloom: 0.3 });
    ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) A.stroke(ctx, [[420 + i * 20, 1770 + i * 10], [700, 1725 + i * 12], [1020, 1780 + i * 6]], '#F2D9B0', 5); ctx.restore();
    // shelf with books on the right wall
    paintRect(ctx, 700, 590, 400, 22, '#9A6E48', { seed: 12, alpha: 1, edge: 0.5 });
    const bc = ['#7F9A7A', '#C9774F', '#E2C48A', '#6E86A0', '#B85C5C', '#D8CDB4', '#8B6B9A'];
    let bx = 730; const rb = R(13);
    for (let i = 0; i < 9; i++) { const bw = 20 + rb() * 18, bh = 90 + rb() * 50; paintRect(ctx, bx, 590 - bh, bw, bh, bc[i % bc.length], { seed: 200 + i, alpha: 1, edge: 0.5, bloom: 0.1 }); line(ctx, [[bx + 4, 590 - bh + 14], [bx + bw - 4, 590 - bh + 14]], 0.3, 2, '#FFF6E0'); bx += bw + 3; if (i === 5) bx += 30; }
    // small framed sketch of mountains (a memory)
    paintRect(ctx, 760, 700, 150, 120, '#8A6A48', { seed: 14, alpha: 1, edge: 0.5 });
    paintRect(ctx, 774, 714, 122, 92, '#F4EDDD', { seed: 15, alpha: 1 });
    paintPoly(ctx, [[778, 800], [810, 740], [835, 770], [860, 730], [892, 800]], '#9DB3C2', { seed: 16, alpha: 0.9 });
    // the plant on the shelf, trailing
    A.plant(ctx, 1000, 590, 0.5, 'fern', 0, { seed: 4 });
    for (let k = 0; k < 4; k++) { const x0 = 980 + k * 18; const pts = []; for (let i = 0; i < 8; i++) pts.push([x0 + Math.sin(i * 0.8 + k) * 10, 600 + i * 32]); A.stroke(ctx, pts, '#557F3F', 2.4); for (const p of pts.slice(1)) A.ell(ctx, p[0] + 8, p[1], 12, 8, '#6E9A55', INK, 1.2, 0.5); }
    // armchair (back + seat; the near arm is painted on the foreground layer)
    const ch = '#8FA585', chD = '#6E8A68';
    paintBlob(ctx, [[640, 1450], [660, 1120], [720, 1020], [860, 990], [1000, 1010], [1070, 1080], [1090, 1480], [880, 1520]], ch, { seed: 17, alpha: 1, edge: 0.5, bloom: 0.35, dark: chD });
    line(ctx, [[660, 1120], [720, 1020], [860, 990], [1000, 1010], [1070, 1080]], 0.5, 2.6);
    ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 4; i++) A.stroke(ctx, [[700 + i * 90, 1040], [710 + i * 92, 1400]], chD, 6); ctx.restore();
    paintBlob(ctx, [[540, 1470], [560, 1430], [800, 1420], [1000, 1430], [1060, 1480], [1040, 1560], [560, 1560]], '#A2B597', { seed: 18, alpha: 1, edge: 0.5, dark: chD });
    line(ctx, [[540, 1470], [560, 1430], [800, 1420], [1000, 1430], [1060, 1480]], 0.5, 2.6);
    paintRect(ctx, 560, 1540, 480, 70, chD, { seed: 19, alpha: 1, edge: 0.5 });
    for (const x of [580, 1010]) paintRect(ctx, x, 1600, 22, 70, '#6A4A30', { seed: 20 + x, alpha: 1 });
    // a little knitted cushion on the sill where the cat likes to sit
    paintBlob(ctx, [[330, 1170], [360, 1140], [520, 1136], [560, 1166], [520, 1186], [360, 1188]], '#D98C6A', { seed: 21, alpha: 1, edge: 0.5, bloom: 0.3 });
    ctx.save(); ctx.globalAlpha = 0.4; for (let i = 0; i < 7; i++) A.stroke(ctx, [[360 + i * 26, 1142], [356 + i * 26, 1184]], '#F5C9A8', 3); ctx.restore();
    paperOver(ctx, W, H, 0.55);
    // glass hole
    cut(ctx, 114, 334, 492, 782);
  }
  function paintRoomFg(ctx) {
    // near arm of the armchair (in front of Mariam's hip)
    const ch = '#8FA585', chD = '#6E8A68';
    paintBlob(ctx, [[700, 1500], [740, 1450], [900, 1442], [1080, 1450], [1110, 1500], [1100, 1640], [720, 1640]], ch, { seed: 30, alpha: 1, edge: 0.5, bloom: 0.35, dark: chD });
    line(ctx, [[700, 1500], [740, 1450], [900, 1442], [1080, 1450]], 0.55, 2.8);
    paintBlob(ctx, [[700, 1500], [740, 1452], [790, 1455], [770, 1520], [760, 1640], [705, 1640]], A.shade(ch, 0.15), { seed: 31, alpha: 1, edge: 0.4 });
    ctx.save(); ctx.globalAlpha = 0.3; A.stroke(ctx, [[760, 1466], [1080, 1462]], '#D6E2C8', 8); ctx.restore();
    for (const x of [740, 1060]) paintRect(ctx, x, 1610, 22, 80, '#6A4A30', { seed: 32 + x, alpha: 1 });
    paperOver(ctx, 1080, 1920, 0.5);
  }

  // ---------- the bedroom at dawn (world 1080 x 1920) ----------
  function paintBedroom(ctx) {
    const W = 1080, H = 1920;
    A.vgrad(ctx, 0, 0, W, H, [[0, '#CFC6BA'], [1, '#BDB2A4']]);
    paintRect(ctx, -20, -20, W + 40, 1500, '#D3C8B8', { seed: 50, alpha: 0.6, bloom: 0.4, edge: 0 });
    // window with closed curtains glowing at the edges
    const wx = 120, wy = 260, ww = 520, wh = 640;
    paintRect(ctx, wx - 26, wy - 26, ww + 52, wh + 52, '#EFE7DA', { seed: 51, alpha: 1, edge: 0.4 });
    A.vgrad(ctx, wx, wy, ww, wh, [[0, '#F7D9AE'], [1, '#F2C9A0']]);
    for (const [x, w2, s] of [[wx - 40, 300, 52], [wx + ww - 260, 300, 53]]) {
      paintRect(ctx, x, wy - 40, w2, wh + 140, '#E7DCCB', { seed: s, alpha: 0.95, edge: 0.3, bloom: 0.3 });
      ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 6; i++) A.stroke(ctx, [[x + 25 + i * 45, wy - 30], [x + 30 + i * 46, wy + wh + 90]], '#A69580', 7); ctx.restore();
    }
    A.radial(ctx, wx + ww / 2, wy + wh / 2, 260, [[0, 'rgba(255,225,170,0.55)'], [1, 'rgba(255,225,170,0)']], 'screen');
    ctx.fillStyle = 'rgba(255,230,180,0.9)'; ctx.fillRect(wx + ww / 2 - 8, wy - 20, 16, wh + 60);
    ctx.fillStyle = '#8A6A48'; ctx.fillRect(wx - 70, wy - 60, ww + 140, 12);
    // headboard (right)
    paintBlob(ctx, [[760, 1360], [770, 980], [820, 930], [1000, 920], [1060, 960], [1080, 1360]], '#A9774F', { seed: 54, alpha: 1, edge: 0.5, bloom: 0.3 });
    line(ctx, [[770, 980], [820, 930], [1000, 920], [1060, 960]], 0.5, 2.6);
    for (const x of [830, 900, 970]) line(ctx, [[x, 960], [x, 1300]], 0.35, 3);
    // mattress + sheet
    paintRect(ctx, -40, 1320, 1100, 120, '#F1EADF', { seed: 55, alpha: 1, edge: 0.4 });
    paintRect(ctx, -40, 1440, 1100, 220, '#D8CBB6', { seed: 56, alpha: 1, edge: 0.4 });
    // floor
    paintRect(ctx, 0, 1660, W, 300, '#9C7A5A', { seed: 57, alpha: 1, edge: 0.2 });
    // nightstand on the left with a small clock and a plant
    paintRect(ctx, 0, 1180, 120, 480, '#B0855C', { seed: 58, alpha: 1, edge: 0.5 });
    paperOver(ctx, W, H, 0.55);
  }

  // ---------- the big window seen from behind Mariam (world 1080 x 1920) ----------
  function paintWindowWall(ctx) {
    const W = 1080, H = 1920;
    A.vgrad(ctx, 0, 0, W, H, [[0, '#E2CFAF'], [1, '#D8C3A0']]);
    paintRect(ctx, -20, -20, W + 40, H + 40, '#E6D3B4', { seed: 70, alpha: 0.5, bloom: 0.4, edge: 0 });
    const wx = 110, wy = 260, ww = 860, wh = 1120;
    paintRect(ctx, wx - 40, wy - 50, ww + 80, wh + 80, '#F3EBDD', { seed: 71, alpha: 1, edge: 0.4 });
    line(ctx, [[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh], [wx, wy]], 0.5, 3);
    paintPoly(ctx, [[wx - 60, wy + wh + 20], [wx + ww + 60, wy + wh + 20], [wx + ww + 90, wy + wh + 90], [wx - 90, wy + wh + 90]], '#C08A5E', { seed: 72, alpha: 1, edge: 0.5 });
    paintRect(ctx, wx - 90, wy + wh + 90, ww + 180, 60, '#A0704A', { seed: 73, alpha: 1, edge: 0.5 });
    ctx.fillStyle = '#8A6A48'; ctx.fillRect(wx - 90, wy - 96, ww + 180, 14);
    paperOver(ctx, W, H, 0.5);
    cut(ctx, wx + 30, wy + 30, ww - 60, wh - 60);
  }

  // ---------- the influencer's apartment (world 2160 x 3840) ----------
  // the perfect photograph lives in a 640 x 1138 frame centred at (1080, 1800); everything else is the truth
  A.PHOTO = { x: 1080, y: 1800, w: 640, h: 1138 };
  function paintInfl(ctx) {
    const W = 2160, H = 3840;
    // the real room: drab grey walls, a stain, a dim window with a blind half down
    A.vgrad(ctx, 0, 0, W, H, [[0, '#A9A6A4'], [0.6, '#9C9897'], [1, '#8E8986']]);
    paintRect(ctx, -20, -20, W + 40, 2700, '#ADA9A6', { seed: 80, alpha: 0.5, bloom: 0.45, edge: 0 });
    paintBlob(ctx, [[1700, 700], [1820, 640], [1900, 760], [1820, 860], [1720, 820]], '#968A7C', { seed: 81, alpha: 0.35, edge: 0.3 });
    // window on the left with the blind half down
    paintRect(ctx, 150, 500, 420, 760, '#C7CCD2', { seed: 82, alpha: 1, edge: 0.4 });
    paintRect(ctx, 150, 500, 420, 430, '#D9D2C2', { seed: 83, alpha: 1, edge: 0.4 });
    for (let i = 0; i < 12; i++) line(ctx, [[160, 520 + i * 35], [560, 520 + i * 35]], 0.25, 2);
    // floor
    paintRect(ctx, 0, 2700, W, 1200, '#86807A', { seed: 84, alpha: 1, edge: 0.2, bloom: 0.3 });
    for (let i = 0; i < 10; i++) line(ctx, [[0, 2740 + i * 60 + i * i * 4], [W, 2730 + i * 60 + i * i * 4]], 0.2, 3, '#4E4844');
    // the backdrop board: the "perfect wall" is a painted panel on stands
    const P = A.PHOTO, bx = P.x - 420, by = P.y - 700, bw = 840, bh = 1250;
    paintRect(ctx, bx, by, bw, bh, '#F2D6D2', { seed: 85, alpha: 1, edge: 0.3, bloom: 0.3, light: '#FBE7E2' });
    // arched mirror and a tiny shelf with a candle on the backdrop
    paintBlob(ctx, [[P.x - 150, P.y - 160], [P.x - 150, P.y - 420], [P.x, P.y - 540], [P.x + 150, P.y - 420], [P.x + 150, P.y - 160]], '#E7EEF0', { seed: 86, alpha: 1, edge: 0.4 });
    ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#D9B56A'; ctx.beginPath(); ctx.moveTo(P.x - 150, P.y - 160); ctx.lineTo(P.x - 150, P.y - 420); ctx.quadraticCurveTo(P.x, P.y - 600, P.x + 150, P.y - 420); ctx.lineTo(P.x + 150, P.y - 160); ctx.stroke(); ctx.restore();
    A.radial(ctx, P.x - 40, P.y - 400, 160, [[0, 'rgba(255,255,255,0.7)'], [1, 'rgba(255,255,255,0)']]);
    // the board's edges and its stands (only visible once we pull back)
    line(ctx, [[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh], [bx, by]], 0.6, 4, '#7A6A66');
    for (const x of [bx + 40, bx + bw - 40]) { line(ctx, [[x, by + bh], [x, by + bh + 260]], 0.9, 10, '#3A3A40'); line(ctx, [[x - 90, by + bh + 300], [x, by + bh + 200], [x + 90, by + bh + 300]], 0.9, 8, '#3A3A40'); }
    // gaffer tape holding the backdrop
    for (const [x, y, rt] of [[bx + 10, by + 20, -0.3], [bx + bw - 30, by + 30, 0.4]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(rt); ctx.fillStyle = 'rgba(60,60,66,0.8)'; ctx.fillRect(-30, -12, 80, 24); ctx.restore(); }
    // clothes rack, overloaded, on the left
    line(ctx, [[180, 1500], [180, 2750]], 0.9, 10, '#3A3A40'); line(ctx, [[600, 1500], [600, 2750]], 0.9, 10, '#3A3A40'); line(ctx, [[160, 1500], [620, 1500]], 0.9, 12, '#3A3A40');
    const rc = R(87), cc = ['#C8364E', '#2E3A5E', '#F2E6D6', '#E9B8B4', '#1E1E22', '#D8B25A', '#7E9AB8', '#B07A9A'];
    for (let i = 0; i < 13; i++) { const x = 200 + i * 31 + rc() * 8, len = 420 + rc() * 380; paintPoly(ctx, [[x - 16, 1520], [x + 26, 1520], [x + 44 + rc() * 20, 1520 + len], [x - 30, 1520 + len]], cc[i % cc.length], { seed: 300 + i, alpha: 1, edge: 0.5, bloom: 0.2 }); line(ctx, [[x + 4, 1490], [x + 4, 1520]], 0.8, 3, '#2A2A2E'); }
    // a chair buried in clothes
    paintRect(ctx, 260, 2580, 300, 40, '#6A5040', { seed: 88, alpha: 1 });
    paintBlob(ctx, [[220, 2600], [260, 2440], [400, 2400], [560, 2470], [600, 2610], [420, 2660]], '#8A8FA8', { seed: 89, alpha: 1, edge: 0.5, bloom: 0.3 });
    paintBlob(ctx, [[300, 2470], [380, 2380], [480, 2420], [470, 2520]], '#E9B8B4', { seed: 90, alpha: 1, edge: 0.5 });
    paintBlob(ctx, [[420, 2560], [520, 2500], [620, 2580], [560, 2680]], '#F2E6D6', { seed: 91, alpha: 1, edge: 0.5 });
    // shopping bags and delivery boxes on the right
    for (let i = 0; i < 5; i++) { const x = 1560 + (i % 3) * 150 + (i > 2 ? 60 : 0), y = 2860 - (i > 2 ? 160 : 0), w = 150 + rc() * 40, h = 150 + rc() * 30; paintRect(ctx, x, y - h, w, h, '#C9A47A', { seed: 400 + i, alpha: 1, edge: 0.5, bloom: 0.25 }); line(ctx, [[x, y - h * 0.55], [x + w, y - h * 0.55]], 0.4, 6, '#E8DCC4'); line(ctx, [[x, y - h], [x + w, y - h], [x + w, y], [x, y], [x, y - h]], 0.45, 2.4); }
    for (let i = 0; i < 3; i++) { const x = 1420 + i * 110, y = 3000; paintRect(ctx, x, y - 200, 120, 200, ['#1E1E22', '#F2E6D6', '#E9B8B4'][i], { seed: 410 + i, alpha: 1, edge: 0.5 }); line(ctx, [[x + 30, y - 200], [x + 60, y - 260], [x + 90, y - 200]], 0.8, 4, '#2A2A2E'); }
    // takeout and cups on the floor, a tired laundry basket
    for (let i = 0; i < 4; i++) { const x = 700 + i * 120, y = 3260 + (i % 2) * 30; paintPoly(ctx, [[x, y], [x + 80, y], [x + 70, y - 70], [x + 10, y - 70]], '#F1EDE6', { seed: 420 + i, alpha: 1, edge: 0.5 }); line(ctx, [[x, y], [x + 80, y], [x + 70, y - 70], [x + 10, y - 70], [x, y]], 0.5, 2.4); }
    for (let i = 0; i < 3; i++) { const x = 1240 + i * 70, y = 3330; paintRect(ctx, x, y - 90, 48, 90, '#E8E2D8', { seed: 430 + i, alpha: 1, edge: 0.5 }); ctx.save(); ctx.globalAlpha = 0.8; ctx.fillStyle = '#5A3E30'; ctx.fillRect(x - 4, y - 96, 56, 14); ctx.restore(); }
    paintBlob(ctx, [[160, 3300], [180, 3120], [520, 3110], [540, 3300]], '#B9A98E', { seed: 440, alpha: 1, edge: 0.5 });
    ctx.save(); ctx.globalAlpha = 0.4; for (let i = 0; i < 9; i++) A.stroke(ctx, [[180 + i * 40, 3130], [190 + i * 40, 3290]], '#6A5A48', 3); ctx.restore();
    for (let i = 0; i < 4; i++) paintBlob(ctx, [[220 + i * 70, 3120], [250 + i * 70, 3040], [300 + i * 70, 3060], [290 + i * 70, 3120]], cc[(i + 2) % cc.length], { seed: 450 + i, alpha: 1, edge: 0.5 });
    // cables snaking across the floor
    ctx.save(); ctx.globalAlpha = 0.85;
    A.stroke(ctx, [[1660, 2900], [1500, 3050], [1100, 3120], [800, 3060], [600, 3180], [300, 3400]], '#25252A', 8);
    A.stroke(ctx, [[520, 2780], [700, 2950], [1000, 3010], [1300, 2960], [1700, 3100], [2100, 3080]], '#25252A', 7);
    ctx.restore();
    // a laptop glowing on the floor
    paintPoly(ctx, [[1020, 3460], [1300, 3460], [1340, 3500], [980, 3500]], '#5A5A62', { seed: 460, alpha: 1 });
    paintPoly(ctx, [[1040, 3460], [1060, 3300], [1300, 3300], [1290, 3460]], '#3A3A42', { seed: 461, alpha: 1 });
    ctx.fillStyle = '#9FC3E8'; ctx.globalAlpha = 0.8; ctx.fillRect(1070, 3315, 205, 130); ctx.globalAlpha = 1;
    paperOver(ctx, W, H, 0.5);
  }

  // ---------- the neighbourhood at golden hour (world 2160 x 3840, painted at 1.5x) ----------
  A.TOWN = { winX: 1080, winY: 1690, winW: 230, winH: 300 };
  function paintTown(ctx) {
    const W = 2160, H = 3840;
    // sky: deep gold to peach to pink, with clouds
    A.vgrad(ctx, 0, 0, W, H, [[0, '#E9A877'], [0.25, '#F4C58E'], [0.42, '#FBDDA6'], [0.55, '#F7D0A0'], [1, '#E9B48A']]);
    for (let i = 0; i < 9; i++) { const r = R(500 + i); const x = r() * W, y = 300 + r() * 1100, w = 300 + r() * 400; paintBlob(ctx, [[x - w / 2, y], [x - w * 0.3, y - 50], [x, y - 70], [x + w * 0.3, y - 45], [x + w / 2, y], [x, y + 28]], ['#F7C6A8', '#F4B79C', '#FBD8B8'][i % 3], { seed: 510 + i, alpha: 0.75, edge: 0.15, bloom: 0.4, light: '#FFF0D8' }); }
    // the sun, low on the left
    A.radial(ctx, 420, 1540, 900, [[0, 'rgba(255,246,214,1)'], [0.08, 'rgba(255,236,190,0.9)'], [0.3, 'rgba(255,214,150,0.35)'], [1, 'rgba(255,200,140,0)']]);
    // far mountains
    paintBlob(ctx, [[-100, 1900], [300, 1640], [600, 1720], [900, 1560], [1300, 1700], [1700, 1580], [2300, 1760], [2300, 2200], [-100, 2200]], '#B79AAE', { seed: 520, alpha: 0.85, edge: 0.15, bloom: 0.3 });
    paintBlob(ctx, [[-100, 2000], [400, 1840], [800, 1900], [1200, 1820], [1700, 1900], [2300, 1840], [2300, 2300], [-100, 2300]], '#A6A39A', { seed: 521, alpha: 0.85, edge: 0.15 });
    // rooftops of the town, rows receding
    for (let row = 0; row < 4; row++) {
      const r = R(530 + row);
      const base = 2050 + row * 170, sc = 0.6 + row * 0.25;
      for (let i = 0; i < 16 - row * 2; i++) {
        const hw = (110 + r() * 90) * sc, x = -60 + i * (W / (14 - row * 2)) + r() * 40, hh = (80 + r() * 90) * sc;
        paintRect(ctx, x, base - hh, hw, hh + 300, ['#F4E3C4', '#EED3A8', '#F7E8CF', '#E6C9A0'][i % 4], { seed: 600 + row * 30 + i, alpha: 1, edge: 0.3, bloom: 0.2, light: '#FFF2D8' });
        paintPoly(ctx, [[x - 12 * sc, base - hh], [x + hw / 2, base - hh - (50 + r() * 30) * sc], [x + hw + 12 * sc, base - hh]], ['#C9663F', '#B95A38', '#D9784C'][i % 3], { seed: 700 + row * 30 + i, alpha: 1, edge: 0.4 });
        for (let k = 0; k < 2; k++) paintRect(ctx, x + (16 + k * hw / 2) , base - hh + 30 * sc, 18 * sc, 26 * sc, r() < 0.4 ? '#FFD98A' : '#7C8FA0', { seed: 800 + row * 40 + i * 2 + k, alpha: 0.9, edge: 0.2, bloom: 0 });
        // golden light on the sun-facing walls
        ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFC77A'; ctx.fillRect(x, base - hh, hw * 0.3, hh); ctx.restore();
      }
      for (let i = 0; i < 8; i++) { const x = r() * W, y = base + 20 + r() * 60, rr = (50 + r() * 50) * sc; paintBlob(ctx, [[x - rr, y], [x - rr * 0.7, y - rr * 0.9], [x, y - rr * 1.2], [x + rr * 0.8, y - rr * 0.8], [x + rr, y], [x, y + rr * 0.4]], ['#7FA866', '#93B470', '#6E9A5A'][i % 3], { seed: 900 + row * 20 + i, alpha: 1, edge: 0.3, bloom: 0.35, light: '#D8E8A0' }); }
    }
    // the street at the bottom with a lamp post and a little tree
    paintRect(ctx, 0, 3100, W, 800, '#C9A884', { seed: 950, alpha: 1, edge: 0.2, bloom: 0.3 });
    for (let i = 0; i < 12; i++) line(ctx, [[0, 3140 + i * 55], [W, 3130 + i * 55]], 0.18, 3, '#7A5A3C');
    // birds' perch: wires across the sky
    ctx.save(); ctx.globalAlpha = 0.5; A.stroke(ctx, [[0, 1250], [700, 1330], [1500, 1300], [2160, 1220]], '#5A4038', 3); A.stroke(ctx, [[0, 1290], [800, 1375], [2160, 1270]], '#5A4038', 2.5); ctx.restore();
    paperOver(ctx, W, H, 0.45);
  }

  // Mariam's building (drawn live, vector, so it stays crisp when the camera starts close)
  A.building = (ctx, t, glow = 1) => {
    const T = A.TOWN, bx = T.winX - 520, by = T.winY - 760, bw = 1040, bh = 2400;
    // facade
    const g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
    g.addColorStop(0, '#F8E2BE'); g.addColorStop(0.5, '#F2D7AE'); g.addColorStop(1, '#E4C298');
    ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh);
    ctx.save(); ctx.globalAlpha = 0.12; for (let i = 0; i < 40; i++) { const x = bx + A.h(i, 3) * bw, y = by + A.h(i, 4) * bh; A.ell(ctx, x, y, 60 + A.h(i, 5) * 90, 30 + A.h(i, 6) * 40, i % 2 ? '#C9A070' : '#FFF4DC', null); } ctx.restore();
    // roof + eaves
    ctx.fillStyle = '#B95A38'; A.poly(ctx, [[bx - 60, by], [bx + bw / 2, by - 260], [bx + bw + 60, by]]); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#8E4A30'; ctx.fillRect(bx - 60, by - 10, bw + 120, 26);
    // other windows (some lit)
    const wins = [[-340, -420], [0, -420], [340, -420], [-340, 0], [340, 0], [-340, 420], [0, 420], [340, 420]];
    wins.forEach(([dx, dy], i) => {
      const x = T.winX + dx - 90, y = T.winY + dy - 120;
      ctx.fillStyle = '#9DB0BE'; ctx.fillRect(x, y, 180, 240);
      if (i % 3 === 1) { ctx.fillStyle = 'rgba(255,214,140,0.85)'; ctx.fillRect(x, y, 180, 240); }
      ctx.lineWidth = 10; ctx.strokeStyle = '#F7EFE0'; ctx.strokeRect(x, y, 180, 240); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.strokeRect(x - 5, y - 5, 190, 250);
      ctx.beginPath(); ctx.moveTo(x + 90, y); ctx.lineTo(x + 90, y + 240); ctx.moveTo(x, y + 120); ctx.lineTo(x + 180, y + 120); ctx.lineWidth = 6; ctx.strokeStyle = '#F7EFE0'; ctx.stroke();
      // flower box
      ctx.fillStyle = '#A96A44'; ctx.fillRect(x - 10, y + 240, 200, 30);
      for (let k = 0; k < 7; k++) A.ell(ctx, x + 6 + k * 28, y + 236, 14, 12, k % 2 ? '#E8576A' : '#7FA866', null);
    });
    // her window: big, warm, open
    const x = T.winX - T.winW / 2, y = T.winY - T.winH / 2;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, T.winW, T.winH); ctx.clip();
    const ig = ctx.createLinearGradient(0, y, 0, y + T.winH); ig.addColorStop(0, '#F6DDB0'); ig.addColorStop(1, '#E8C590');
    ctx.fillStyle = ig; ctx.fillRect(x, y, T.winW, T.winH);
    // inside: Mariam in her chair with the cat asleep on her lap, tea in hand
    if (A.townInside) A.townInside(ctx, x, y, T.winW, T.winH, t);
    A.radial(ctx, x + T.winW / 2, y + T.winH / 2, T.winW, [[0, `rgba(255,220,160,${0.25 * glow})`], [1, 'rgba(255,220,160,0)']], 'screen');
    ctx.restore();
    ctx.lineWidth = 12; ctx.strokeStyle = '#F7EFE0'; ctx.strokeRect(x, y, T.winW, T.winH);
    ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.strokeRect(x - 6, y - 6, T.winW + 12, T.winH + 12);
    // open casement panes swung outward
    for (const s of [-1, 1]) {
      const hx = s < 0 ? x : x + T.winW;
      ctx.save(); ctx.globalAlpha = 0.9;
      A.poly(ctx, [[hx, y], [hx + s * 70, y - 16], [hx + s * 70, y + T.winH + 16], [hx, y + T.winH]]);
      ctx.fillStyle = 'rgba(190,215,230,0.55)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#F7EFE0'; ctx.stroke();
      ctx.restore();
    }
    // her flower box, blooming
    ctx.fillStyle = '#A96A44'; ctx.fillRect(x - 20, y + T.winH, T.winW + 40, 34); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.strokeRect(x - 20, y + T.winH, T.winW + 40, 34);
    for (let k = 0; k < 9; k++) { const fx = x - 8 + k * 31, fy = y + T.winH - 6 + Math.sin(t * 1.5 + k) * 2; A.ell(ctx, fx, fy, 16, 14, k % 2 ? '#7FA866' : '#6E9A5A', null); if (k % 2 === 0) A.ell(ctx, fx, fy - 10, 10, 9, '#F07A86', null); }
    // a vine climbing the facade
    ctx.save(); ctx.globalAlpha = 0.9;
    for (let v = 0; v < 2; v++) { const vx = bx + 40 + v * (bw - 80); const pts = []; for (let i = 0; i < 16; i++) pts.push([vx + Math.sin(i * 0.7 + v) * 30, by + bh - i * 120]); A.stroke(ctx, pts, '#557F3F', 5); for (const p of pts) A.ell(ctx, p[0] + 16, p[1], 22, 14, '#6E9A55', null, 0, 0.4); }
    ctx.restore();
  };

  // ---------- build everything once ----------
  A.buildSets = () => {
    A.PAPER = A.makePaper(1024, 7);
    const mk = (w, h, k, fn) => { const c = A.canvas(w * k, h * k); const x = c.getContext('2d'); x.scale(k, k); fn(x); c.k = k; c.ww = w; c.wh = h; return c; };
    A.SETS.room = mk(1080, 1920, 2, paintRoom);
    A.SETS.roomFg = mk(1080, 1920, 2, paintRoomFg);
    A.SETS.outside = mk(700, 900, 2, (x) => paintOutside(x, 700, 900));
    A.SETS.outsideBig = mk(1100, 1300, 1.6, (x) => paintOutside(x, 1100, 1300, 12));
    A.SETS.bedroom = mk(1080, 1920, 2, paintBedroom);
    A.SETS.windowWall = mk(1080, 1920, 2, paintWindowWall);
    A.SETS.infl = mk(2160, 3840, 1, paintInfl);
    A.SETS.town = mk(2160, 3840, 1.2, paintTown);
  };
  // draw a cached set in world coordinates
  A.drawSet = (ctx, c, x = 0, y = 0) => ctx.drawImage(c, x, y, c.ww, c.wh);
})();
