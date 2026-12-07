// art/props.js — objects the characters touch: phone (and its feed), tea things, plants, flowers,
// window panes, curtains, photography equipment, clocks. Everything here animates, so it is drawn live.
(function () {
  const { clamp, lerp } = A;
  const INK = '#5A3A2C';

  // ---------- the phone ----------
  // centre (x, y), width w (height = 2.05 w), rot; screen(ctx, sw, sh) draws in screen units (0,0)-(sw,sh)
  A.phone = (ctx, x, y, w, rot, screen, { back = false, caseColor = '#E9B9A2', glow = 1, on = 1 } = {}) => {
    const h = w * 2.05;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    if (back) {
      A.rr(ctx, -w / 2, -h / 2, w, h, w * 0.16); ctx.fillStyle = caseColor; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
      A.rr(ctx, -w * 0.38, -h * 0.44, w * 0.32, w * 0.32, w * 0.08); ctx.fillStyle = A.shade(caseColor, -0.15); ctx.fill(); ctx.lineWidth = 1.6; ctx.stroke();
      A.ell(ctx, -w * 0.3, -h * 0.4, w * 0.06, w * 0.06, '#2B2B33', null); A.ell(ctx, -w * 0.15, -h * 0.4, w * 0.06, w * 0.06, '#2B2B33', null);
      ctx.restore(); return;
    }
    A.rr(ctx, -w / 2, -h / 2, w, h, w * 0.16); ctx.fillStyle = caseColor; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
    const sw = w * 0.88, sh = h - w * 0.12;
    ctx.save();
    A.rr(ctx, -sw / 2, -sh / 2, sw, sh, w * 0.12); ctx.clip();
    ctx.fillStyle = '#16161C'; ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
    if (on > 0 && screen) {
      ctx.save(); ctx.globalAlpha = on; ctx.translate(-sw / 2, -sh / 2); screen(ctx, sw, sh); ctx.restore();
    }
    // glass sheen
    const g = ctx.createLinearGradient(-sw / 2, -sh / 2, sw / 2, sh / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(0.4, 'rgba(255,255,255,0)'); g.addColorStop(0.42, 'rgba(255,255,255,0.05)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
    ctx.restore();
    ctx.restore();
  };
  // light the phone casts on its surroundings (screen glow)
  A.phoneGlow = (ctx, x, y, r, a) => { if (a > 0) A.radial(ctx, x, y, r, [[0, `rgba(190,215,255,${0.28 * a})`], [1, 'rgba(190,215,255,0)']], 'screen'); };

  // ---------- the social feed (no words anywhere: only pictures, icons and grey bars) ----------
  // posts: kinds 'breakfast' | 'dress' | 'flowers' | 'apartment' | 'selfie'
  A.feed = (ctx, sw, sh, scroll, t, opts = {}) => {
    ctx.fillStyle = '#FBFAF7'; ctx.fillRect(0, 0, sw, sh);
    const kinds = opts.kinds || ['breakfast', 'dress', 'flowers', 'apartment', 'breakfast'];
    const ph = sw * 1.18 + sw * 0.34; // one post: header + picture + icons
    ctx.save(); ctx.translate(0, sw * 0.16 - scroll * ph);
    kinds.forEach((k, i) => {
      const y0 = i * ph;
      // header: avatar + name bar
      A.ell(ctx, sw * 0.09, y0 + sw * 0.07, sw * 0.045, sw * 0.045, '#E9B8B4', '#C9A07A', 2);
      ctx.fillStyle = '#2B2B33'; ctx.globalAlpha = 0.75; A.rr(ctx, sw * 0.17, y0 + sw * 0.05, sw * 0.28, sw * 0.03, 4); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = '#C9C9CF'; A.rr(ctx, sw * 0.17, y0 + sw * 0.09, sw * 0.18, sw * 0.022, 4); ctx.fill();
      // verified dot
      A.ell(ctx, sw * 0.48, y0 + sw * 0.065, sw * 0.016, sw * 0.016, '#6FA8E8', null);
      // picture
      ctx.save(); ctx.translate(0, y0 + sw * 0.14);
      ctx.beginPath(); ctx.rect(0, 0, sw, sw * 1.18); ctx.clip();
      (opts.draw && opts.draw[k] ? opts.draw[k] : A.feedPic[k])(ctx, sw, sw * 1.18, t);
      ctx.restore();
      // icons: heart (filled), comment, share; and a likes bar
      const iy = y0 + sw * 0.14 + sw * 1.18 + sw * 0.07;
      const pop = opts.likePop && i === opts.likePop.i ? 1 + 0.4 * Math.max(0, 1 - (t - opts.likePop.t) * 3) : 1;
      A.heart(ctx, sw * 0.08, iy, sw * 0.0042 * 1.15 * pop, '#E5484D', null);
      ctx.strokeStyle = '#2B2B33'; ctx.lineWidth = sw * 0.007;
      ctx.beginPath(); ctx.arc(sw * 0.19, iy, sw * 0.03, 0.3, Math.PI * 2 - 0.1); ctx.lineTo(sw * 0.17, iy + sw * 0.04); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sw * 0.27, iy + sw * 0.02); ctx.lineTo(sw * 0.33, iy - sw * 0.03); ctx.lineTo(sw * 0.32, iy + sw * 0.035); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = '#2B2B33'; ctx.globalAlpha = 0.7; A.rr(ctx, sw * 0.05, iy + sw * 0.06, sw * 0.24, sw * 0.026, 4); ctx.fill(); ctx.globalAlpha = 0.35; A.rr(ctx, sw * 0.05, iy + sw * 0.1, sw * 0.6, sw * 0.022, 4); ctx.fill(); ctx.globalAlpha = 1;
    });
    ctx.restore();
    // top bar: a camera icon and a heart icon, no logo, no words
    ctx.fillStyle = '#FBFAF7'; ctx.fillRect(0, 0, sw, sw * 0.13);
    ctx.strokeStyle = '#2B2B33'; ctx.lineWidth = sw * 0.008;
    A.rr(ctx, sw * 0.05, sw * 0.05, sw * 0.07, sw * 0.055, 5); ctx.stroke(); ctx.beginPath(); ctx.arc(sw * 0.085, sw * 0.078, sw * 0.014, 0, 7); ctx.stroke();
    A.heart(ctx, sw * 0.9, sw * 0.08, sw * 0.003, null, '#2B2B33', 2);
    ctx.fillStyle = '#E8E8EC'; ctx.fillRect(0, sw * 0.13, sw, 2);
  };

  // little paintings inside the posts
  A.feedPic = {
    breakfast(ctx, w, h, t) {
      // a flat-lay: marble, croissants, berries, latte, peonies — perfect
      ctx.fillStyle = '#F3EEE8'; ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 0.25; for (let i = 0; i < 6; i++) A.stroke(ctx, [[0, h * (0.1 + i * 0.17)], [w * 0.4, h * (0.05 + i * 0.18)], [w, h * (0.15 + i * 0.16)]], '#B9B3B8', 2); ctx.globalAlpha = 1;
      A.ell(ctx, w * 0.36, h * 0.6, w * 0.25, w * 0.25, '#FFFFFF', '#D8D2CC', 3);
      for (const [x, y, r] of [[0.3, 0.55, 0.1], [0.43, 0.65, 0.09]]) { A.blob(ctx, [[w * (x - r), h * y], [w * x, h * y - w * r * 0.7], [w * (x + r), h * y], [w * x, h * y + w * r * 0.4]], '#D99A4E', '#9A5E2A', 2); }
      A.ell(ctx, w * 0.75, h * 0.35, w * 0.13, w * 0.13, '#FFFFFF', '#D8D2CC', 3); A.ell(ctx, w * 0.75, h * 0.35, w * 0.1, w * 0.1, '#C8915E', null); A.heart(ctx, w * 0.75, h * 0.35, w * 0.002, '#F2E1C8', null);
      A.ell(ctx, w * 0.72, h * 0.75, w * 0.12, w * 0.12, '#FFFFFF', '#D8D2CC', 3);
      for (let i = 0; i < 9; i++) A.ell(ctx, w * (0.67 + (i % 3) * 0.05), h * (0.72 + Math.floor(i / 3) * 0.035), w * 0.022, w * 0.022, i % 2 ? '#B4283C' : '#3A3E7A', null);
      for (let i = 0; i < 4; i++) { const x = w * (0.12 + i * 0.07), y = h * (0.2 + (i % 2) * 0.06); A.ell(ctx, x, y, w * 0.07, w * 0.065, i % 2 ? '#F2B5C2' : '#F7CCD5', '#D88C9C', 2); A.ell(ctx, x, y, w * 0.03, w * 0.03, '#E98FA3', null); }
      A.radial(ctx, w * 0.2, 0, w, [[0, 'rgba(255,250,235,0.5)'], [1, 'rgba(255,250,235,0)']]);
    },
    dress(ctx, w, h, t) {
      // her, posing in an expensive dress against a flower wall
      ctx.fillStyle = '#F6E2E4'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const x = A.h(i, 1) * w, y = A.h(i, 2) * h * 0.7; A.ell(ctx, x, y, w * 0.06, w * 0.055, ['#F4B6C4', '#FBD5DC', '#EE9FB2', '#FFFFFF'][i % 4], null); A.ell(ctx, x, y, w * 0.02, w * 0.02, '#D97C92', null); }
      ctx.save(); ctx.translate(w * 0.5, h * 1.02); const s = w / 760;
      A.blob(ctx, [[-120 * 4 * s, 0], [-60 * 4 * s, -260 * 4 * s * 0.55], [60 * 4 * s, -260 * 4 * s * 0.55], [120 * 4 * s, 0]].map(([x, y]) => [x * 0.5, y]), '#C8364E', '#7A1F2E', 2);
      A.influencer(ctx, 0, -h * 0.47, s * 1.05, { F: { smile: 0.9, teeth: true, happy: 0.1, tense: 0.2 }, headTurn: -0.15, headTilt: -0.08, handL: [-130, -150], handR: [110, -560], kindR: 'flat' }, t);
      ctx.restore();
    },
    flowers(ctx, w, h, t) {
      ctx.fillStyle = '#EAF0F4'; ctx.fillRect(0, 0, w, h);
      A.blob(ctx, [[w * 0.38, h * 0.95], [w * 0.36, h * 0.62], [w * 0.64, h * 0.62], [w * 0.62, h * 0.95]], '#F8F8FA', '#B7BCC8', 3);
      for (let i = 0; i < 9; i++) A.stroke(ctx, [[w * 0.5, h * 0.66], [w * (0.25 + i * 0.065), h * (0.3 + A.h(i, 3) * 0.12)]], '#5F8A4E', 3);
      for (let i = 0; i < 14; i++) { const x = w * (0.18 + A.h(i, 5) * 0.64), y = h * (0.14 + A.h(i, 6) * 0.3), r = w * (0.07 + A.h(i, 7) * 0.04); A.ell(ctx, x, y, r, r * 0.9, ['#F2A7B8', '#FFFFFF', '#F7C6D0', '#E37B95'][i % 4], '#C77C8E', 2); A.ell(ctx, x, y, r * 0.4, r * 0.35, '#E992A6', null); }
    },
    apartment(ctx, w, h, t) {
      // a bright luxury apartment: tall windows, white sofa, a city view
      ctx.fillStyle = '#F4F1EC'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 3; i++) { const x = w * (0.08 + i * 0.3); A.vgrad(ctx, x, h * 0.08, w * 0.25, h * 0.55, [[0, '#9CCBEA'], [1, '#E9F2F7']]); ctx.strokeStyle = '#D9D2C7'; ctx.lineWidth = 6; ctx.strokeRect(x, h * 0.08, w * 0.25, h * 0.55); for (let k = 0; k < 4; k++) { ctx.fillStyle = '#B5C7D3'; ctx.fillRect(x + k * w * 0.06 + 6, h * (0.45 - k * 0.04), w * 0.045, h * (0.18 + k * 0.04)); } }
      A.rr(ctx, w * 0.1, h * 0.66, w * 0.8, h * 0.14, 30); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = '#D6D0C6'; ctx.lineWidth = 3; ctx.stroke();
      for (const x of [0.25, 0.5, 0.72]) A.ell(ctx, w * x, h * 0.68, w * 0.08, h * 0.03, x === 0.5 ? '#E9B8B4' : '#EADFCF', '#CFC5B6', 2);
      A.ell(ctx, w * 0.5, h * 0.92, w * 0.35, h * 0.04, '#E5DCD0', null);
      A.blob(ctx, [[w * 0.86, h * 0.66], [w * 0.8, h * 0.4], [w * 0.92, h * 0.3], [w * 0.96, h * 0.5]], '#6E9A5A', '#4B6E3C', 2);
      A.radial(ctx, w * 0.5, h * 0.3, w, [[0, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]);
    },
  };

  // ---------- tea things ----------
  A.teacup = (ctx, x, y, s, { tea = 1, chip = true, steam = 1, t = 0, color = '#F4EEE2', band = '#8FA8B8' } = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    A.ell(ctx, 0, 6, 62, 14, '#EFE8DA', INK, 2.4); // saucer
    A.blob(ctx, [[-44, -52], [44, -52], [38, -10], [22, 6], [-22, 6], [-38, -10]], color, INK, 2.6, { tension: 0.3 });
    A.brush(ctx, [[-41, -32], [0, -26], [41, -32]], band, 5, [0.1, 0.1]);
    ctx.beginPath(); ctx.ellipse(52, -28, 14, 16, 0, -1.4, 1.4); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = color; ctx.stroke();
    A.ell(ctx, 0, -52, 44, 9, '#EDE4D2', INK, 2.4);
    if (tea > 0) A.ell(ctx, 0, -50 + (1 - tea) * 10, 38 * (0.8 + 0.2 * tea), 6.5, '#B5733C', null);
    if (chip) A.blob(ctx, [[18, -60], [26, -61], [22, -54]], '#D9CDB8', INK, 1.4, { tension: 0.1 });
    ctx.restore();
    if (steam > 0) A.steam(ctx, x, y - 60 * s, s, t, steam);
  };
  A.steam = (ctx, x, y, s, t, a = 1, n = 3) => {
    ctx.save();
    for (let i = 0; i < n; i++) {
      const ph = (t * 0.45 + i / n) % 1;
      const pts = [];
      for (let k = 0; k <= 6; k++) { const yy = -k * 22 * s - ph * 60 * s; pts.push([x + (i - 1) * 14 * s + Math.sin(k * 0.9 + t * 1.6 + i * 2) * 9 * s * (k / 6 + 0.3), y + yy]); }
      ctx.globalAlpha = a * 0.45 * Math.sin(ph * Math.PI);
      A.stroke(ctx, pts, '#FFFFFF', 6 * s);
    }
    ctx.restore();
  };
  A.teapot = (ctx, x, y, s, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    A.brush(ctx, [[60, -50], [100, -80], [128, -110]], INK, 22, [0.1, 0.1]);
    A.brush(ctx, [[60, -50], [100, -80], [126, -108]], '#7FA3B5', 15, [0.1, 0.1]);
    ctx.beginPath(); ctx.ellipse(-78, -60, 30, 34, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#7FA3B5'; ctx.stroke();
    A.blob(ctx, [[-70, -100], [70, -100], [84, -50], [60, 0], [-60, 0], [-84, -50]], '#7FA3B5', INK, 3, { tension: 0.45 });
    A.brush(ctx, [[-50, -80], [-30, -92], [0, -94]], 'rgba(255,255,255,0.55)', 9, [0.3, 0.3]);
    A.ell(ctx, 0, -104, 40, 10, '#6A8EA0', INK, 2.4); A.ell(ctx, 0, -116, 10, 8, '#6A8EA0', INK, 2.4);
    for (let i = 0; i < 5; i++) A.ell(ctx, -40 + i * 20, -50, 5, 5, '#F2E6CF', null);
    ctx.restore();
  };
  A.wateringCan = (ctx, x, y, s, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    A.brush(ctx, [[-60, -40], [-120, -90], [-160, -110]], INK, 20, [0.1, 0.1]);
    A.brush(ctx, [[-60, -40], [-120, -90], [-158, -109]], '#9CB7A4', 13, [0.1, 0.1]);
    A.ell(ctx, -166, -114, 12, 16, '#8AA693', INK, 2.4, -0.6);
    A.blob(ctx, [[-70, -110], [60, -110], [66, 0], [-74, 0]], '#9CB7A4', INK, 3, { tension: 0.15 });
    ctx.beginPath(); ctx.arc(0, -110, 52, Math.PI, 0); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#9CB7A4'; ctx.stroke();
    A.brush(ctx, [[-50, -90], [-48, -20]], 'rgba(255,255,255,0.5)', 9, [0.2, 0.2]);
    ctx.restore();
  };
  // a stream of water from (x0,y0) falling to (x1,y1)
  A.waterStream = (ctx, x0, y0, x1, y1, t, a = 1, w = 7) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.7 * a;
    for (let i = 0; i < 3; i++) {
      const pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([lerp(x0, x1, u) + Math.sin(t * 18 + k + i * 2) * 1.5 + (i - 1) * 3 * u, y0 + (y1 - y0) * u * u * 0.6 + (y1 - y0) * u * 0.4]); }
      A.stroke(ctx, pts, i === 1 ? '#E6F3FA' : '#A8D2EA', w - i * 2);
    }
    for (let i = 0; i < 8; i++) { const ph = (t * 3 + i / 8) % 1; A.ell(ctx, x1 + (A.h(i, 2) - 0.5) * 50, y1 - ph * 30 + ph * ph * 40, 3, 4, '#BFE2F4', null); }
    ctx.restore();
  };

  // ---------- plants on the windowsill ----------
  // bloom 0..1 opens the flowers; wind sways the leaves
  A.plant = (ctx, x, y, s, kind, t, { bloom = 1, wind = 0, seed = 1, wet = 0 } = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const sway = (k) => Math.sin(t * 1.3 + k + seed) * (0.03 + wind * 0.14) + wind * 0.12;
    // pot
    A.blob(ctx, [[-52, -88], [52, -88], [42, 0], [-42, 0]], '#C9774F', INK, 2.6, { tension: 0.1 });
    A.rr(ctx, -58, -100, 116, 22, 6); ctx.fillStyle = '#B9663F'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
    A.brush(ctx, [[-30, -70], [-26, -12]], 'rgba(255,220,190,0.45)', 9, [0.2, 0.2]);
    if (wet) { ctx.globalAlpha = wet * 0.5; A.ell(ctx, 0, -100, 46, 8, '#5A3A28', null); ctx.globalAlpha = 1; }
    if (kind === 'fern') {
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI / 2 + (i - 4) * 0.28 + sway(i);
        const L = 150 + A.h(i, seed) * 70;
        const pts = [[0, -96], [Math.cos(a) * L * 0.5, -96 + Math.sin(a) * L * 0.55], [Math.cos(a) * L * 0.95, -96 + Math.sin(a) * L * 0.8 + 30]];
        A.stroke(ctx, pts, '#4F7A3E', 3);
        for (let k = 1; k < 8; k++) { const u = k / 8, px = lerp(pts[0][0], pts[2][0], u), py = lerp(pts[0][1], pts[2][1], u) - Math.sin(u * Math.PI) * 30; for (const sd of [-1, 1]) A.ell(ctx, px + sd * 12, py - 4, 14 * (1 - u * 0.5), 6, sd > 0 ? '#7BAA5C' : '#6A9A4E', null, 0, a + sd * 0.8); }
      }
    } else if (kind === 'geranium') {
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.45 + sway(i); const L = 70 + A.h(i, seed + 1) * 40; const lx = Math.cos(a) * L, ly = -96 + Math.sin(a) * L; A.stroke(ctx, [[0, -96], [lx * 0.6, ly + 10], [lx, ly]], '#557F3F', 3); A.ell(ctx, lx, ly, 28, 22, i % 2 ? '#79A65A' : '#6B9A4E', INK, 1.8); A.brush(ctx, [[lx - 14, ly], [lx + 14, ly]], 'rgba(80,110,60,0.4)', 3, [0.3, 0.3]); }
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + (i - 1) * 0.42 + sway(i + 10) * 1.2;
        const L = 170 + i * 15;
        const fx = Math.cos(a) * L, fy = -96 + Math.sin(a) * L;
        A.stroke(ctx, [[0, -96], [fx * 0.5, (fy - 96) / 2], [fx, fy]], '#557F3F', 3);
        const b = clamp(bloom * 1.25 - i * 0.12);
        if (b < 0.15) { A.ell(ctx, fx, fy, 11, 14, '#6F9A50', INK, 1.6); continue; }
        for (let p = 0; p < 7; p++) { const pa = p / 7 * Math.PI * 2 + i; const r = 24 * b; A.ell(ctx, fx + Math.cos(pa) * r, fy + Math.sin(pa) * r * 0.8, 16 * b, 14 * b, p % 2 ? '#E8576A' : '#F07A86', A.rgba('#A83444', 0.8), 1.4); }
        A.ell(ctx, fx, fy, 8 * b, 8 * b, '#F6C36A', null);
      }
    } else { // succulent / small daisy
      for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; A.ell(ctx, Math.cos(a) * 26, -112 + Math.sin(a) * 9, 24, 12, i % 2 ? '#94B88A' : '#A8C79C', INK, 1.6, a); }
      A.ell(ctx, 0, -116, 16, 10, '#B9D6AE', INK, 1.6);
      const b = clamp(bloom);
      for (let k = 0; k < 2; k++) {
        const fx = -20 + k * 46 + sway(k) * 40, fy = -190 - k * 30;
        A.stroke(ctx, [[k * 10 - 5, -116], [fx, fy]], '#6B8F4E', 2.6);
        if (b > 0.15) { for (let p = 0; p < 10; p++) { const pa = p / 10 * Math.PI * 2; A.ell(ctx, fx + Math.cos(pa) * 14 * b, fy + Math.sin(pa) * 14 * b, 9 * b, 4 * b, '#FFFDF5', A.rgba(INK, 0.5), 1, pa); } A.ell(ctx, fx, fy, 7 * b, 7 * b, '#F2BE45', null); }
        else A.ell(ctx, fx, fy, 6, 8, '#7C9A5C', INK, 1.4);
      }
    }
    ctx.restore();
  };

  // ---------- a sheer curtain panel (hangs from x0..x1 at rod y, open 0..1 gathers it to `side`) ----------
  A.curtain = (ctx, x0, x1, y, h, open, side, t, { wind = 0, color = '#F6EEDC', alpha = 0.78, light = 1 } = {}) => {
    const full = x1 - x0;
    const width = full * lerp(1, 0.22, open);
    const xa = side < 0 ? x0 : x1 - width;
    const n = 9;
    const top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const x = xa + u * width;
      const billow = wind * (0.5 + 0.5 * Math.sin(t * 2.2 + u * 3)) * 90 * (side < 0 ? u : 1 - u);
      top.push([x, y]);
      bot.push([x + Math.sin(t * 1.1 + u * 5) * (6 + wind * 20) + billow * 0.5 * -side, y + h + Math.sin(u * Math.PI * 3 + t) * 8 - billow * 0.3]);
    }
    const pts = [...top, ...bot.reverse()];
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath(); A.curve(ctx, pts, true, 0.3);
    ctx.fillStyle = color; ctx.fill();
    ctx.clip();
    // folds: vertical shading stripes that bunch up when open
    const folds = 7;
    for (let i = 0; i < folds; i++) {
      const u = (i + 0.5) / folds; const x = xa + u * width;
      const g = ctx.createLinearGradient(x - width / folds / 2, 0, x + width / folds / 2, 0);
      g.addColorStop(0, 'rgba(180,150,110,0)'); g.addColorStop(0.5, `rgba(180,150,110,${0.18 + open * 0.15})`); g.addColorStop(1, 'rgba(180,150,110,0)');
      ctx.fillStyle = g; ctx.fillRect(x - width / folds / 2, y, width / folds, h + 40);
    }
    if (light > 0) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(255,236,190,${0.18 * light})`); g.addColorStop(1, `rgba(255,236,190,${0.05 * light})`); ctx.fillStyle = g; ctx.fillRect(xa - 40, y, width + 80, h + 60); }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.6; ctx.beginPath(); A.curve(ctx, pts, true, 0.3); ctx.lineWidth = 2; ctx.strokeStyle = '#B79F7E'; ctx.stroke(); ctx.restore();
    // rings on the rod
    for (let i = 0; i <= 6; i++) A.ell(ctx, xa + (i / 6) * width, y, 7, 7, null, '#8A6A48', 2.4);
  };

  // ---------- a wall clock ----------
  A.clock = (ctx, x, y, r, hours, { face = '#FBF6EA', rim = '#9A7454' } = {}) => {
    A.ell(ctx, x + 4, y + 6, r, r, 'rgba(60,40,30,0.18)', null);
    A.ell(ctx, x, y, r, r, face, rim, r * 0.12);
    A.ell(ctx, x, y, r * 0.94, r * 0.94, null, A.rgba(INK, 0.6), 1.5);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); ctx.lineTo(x + Math.cos(a) * r * (i % 3 ? 0.84 : 0.88), y + Math.sin(a) * r * (i % 3 ? 0.84 : 0.88)); ctx.lineWidth = i % 3 ? 2 : 4; ctx.strokeStyle = INK; ctx.stroke(); }
    const ha = (hours % 12) / 12 * Math.PI * 2 - Math.PI / 2, ma = (hours % 1) * Math.PI * 2 - Math.PI / 2;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5); ctx.lineWidth = r * 0.08; ctx.strokeStyle = '#3A2A22'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ma) * r * 0.74, y + Math.sin(ma) * r * 0.74); ctx.lineWidth = r * 0.05; ctx.stroke();
    A.ell(ctx, x, y, r * 0.06, r * 0.06, '#3A2A22', null);
  };

  // ---------- peonies in a glass vase (the influencer's flowers); arrange = 0..1 moves one stem ----------
  A.vase = (ctx, x, y, s, t, { arrange = 0, wilt = 0 } = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const stems = [[-60, -250, 0], [-20, -290, 1], [30, -280, 2], [70, -240, 3], [0, -230, 4]];
    stems.forEach(([sx, sy, i]) => {
      let fx = sx, fy = sy;
      if (i === 4) { fx = lerp(-110, 10, arrange); fy = lerp(-200, -330, arrange); }
      fy += wilt * 30 * (i % 2 ? 1 : 0.6);
      A.stroke(ctx, [[0, -70], [fx * 0.5, (fy - 70) / 2], [fx, fy]], '#5E8A4A', 4);
      A.ell(ctx, fx * 0.6 + 14, (fy - 70) * 0.55, 22, 9, '#6E9A55', null, 0, 0.5);
      const r = 46 + (i % 2) * 6;
      for (let p = 0; p < 9; p++) { const a = p / 9 * Math.PI * 2 + i; A.ell(ctx, fx + Math.cos(a) * r * 0.45, fy + Math.sin(a) * r * 0.38, r * 0.55, r * 0.45, ['#F5B8C6', '#FAD0D8', '#F09DB1'][(p + i) % 3], A.rgba('#C77C8E', 0.8), 1.4); }
      A.ell(ctx, fx, fy, r * 0.42, r * 0.36, '#F7C4CF', A.rgba('#C77C8E', 0.8), 1.4);
      A.ell(ctx, fx, fy - 4, r * 0.2, r * 0.16, '#E88FA4', null);
    });
    // glass vase
    ctx.save(); ctx.globalAlpha = 0.75;
    A.blob(ctx, [[-50, -110], [50, -110], [62, -50], [44, 0], [-44, 0], [-62, -50]], 'rgba(220,236,240,0.6)', '#8FA6AE', 2.6, { tension: 0.35 });
    ctx.restore();
    A.ell(ctx, 0, -60, 44, 10, 'rgba(170,205,215,0.5)', null);
    A.brush(ctx, [[-36, -96], [-44, -40]], 'rgba(255,255,255,0.8)', 6, [0.2, 0.2]);
    ctx.restore();
  };

  // ---------- photography gear ----------
  A.ringLight = (ctx, x, y, s, on, t) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // stand
    A.stroke(ctx, [[0, 0], [0, 900]], '#2E2E34', 12);
    for (const a of [-0.5, 0, 0.5]) A.stroke(ctx, [[0, 900], [Math.sin(a) * 220, 1080]], '#2E2E34', 10);
    if (on > 0) A.radial(ctx, 0, 0, 900, [[0, `rgba(255,255,250,${0.55 * on})`], [0.3, `rgba(255,250,240,${0.22 * on})`], [1, 'rgba(255,250,240,0)']], 'screen');
    ctx.beginPath(); ctx.arc(0, 0, 200, 0, Math.PI * 2); ctx.lineWidth = 56; ctx.strokeStyle = '#2E2E34'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 200, 0, Math.PI * 2); ctx.lineWidth = 34; ctx.strokeStyle = on > 0.5 ? '#FFFFFF' : '#8E8E98'; ctx.stroke();
    if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = on; ctx.beginPath(); ctx.arc(0, 0, 200, 0, Math.PI * 2); ctx.lineWidth = 80; ctx.strokeStyle = 'rgba(255,255,240,0.35)'; ctx.filter = 'blur(12px)'; ctx.stroke(); ctx.restore(); }
    // phone clamp in the middle
    A.rr(ctx, -46, -90, 92, 180, 14); ctx.fillStyle = '#2E2E34'; ctx.fill();
    ctx.restore();
  };
  A.tripod = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const a of [-0.35, 0.05, 0.4]) A.stroke(ctx, [[0, 0], [Math.sin(a) * 300, 760]], '#34343C', 10);
    A.stroke(ctx, [[0, 0], [0, -120]], '#34343C', 14);
    A.rr(ctx, -70, -200, 140, 80, 12); ctx.fillStyle = '#2A2A30'; ctx.fill();
    A.ell(ctx, 20, -160, 26, 26, '#4A4A56', '#15151A', 3); A.ell(ctx, 20, -160, 12, 12, '#1E2A3A', null);
    ctx.restore();
  };
  A.softbox = (ctx, x, y, s, on) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    A.stroke(ctx, [[0, 0], [0, 1000]], '#2E2E34', 10);
    for (const a of [-0.5, 0.5]) A.stroke(ctx, [[0, 1000], [Math.sin(a) * 200, 1150]], '#2E2E34', 9);
    A.poly(ctx, [[-220, -260], [160, -200], [160, 200], [-220, 260]]); ctx.fillStyle = '#26262C'; ctx.fill();
    A.poly(ctx, [[150, -190], [190, -180], [190, 180], [150, 190]]); ctx.fillStyle = on ? '#FFFFFF' : '#9A9AA2'; ctx.fill();
    ctx.restore();
  };
})();
