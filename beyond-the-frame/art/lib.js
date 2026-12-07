// art/lib.js — the drawing toolkit for "Beyond the Frame".
// Soft watercolour painting for the sets (cached once), clean warm-brown ink for the characters,
// smooth curves, inverse kinematics, camera, light and colour grading.
(function () {
  const A = (globalThis.A = {});
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
  const smoother = (k) => { k = clamp(k); return k * k * k * (k * (k * 6 - 15) + 10); };
  A.clamp = clamp; A.lerp = lerp; A.smooth = smooth; A.smoother = smoother;
  // 0 → 1 between t0 and t1, eased
  A.ss = (t, t0, t1) => smooth((t - t0) / (t1 - t0));
  A.sss = (t, t0, t1) => smoother((t - t0) / (t1 - t0));
  A.lin = (t, t0, t1) => clamp((t - t0) / (t1 - t0));
  A.inOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  A.outBack = (k, s = 1.7) => { k = clamp(k) - 1; return k * k * ((s + 1) * k + s) + 1; };
  A.outQuad = (k) => 1 - (1 - clamp(k)) * (1 - clamp(k));
  // keyframes: [[t, value], ...] with smootherstep between
  A.keys = (t, ks) => {
    if (t <= ks[0][0]) return ks[0][1];
    for (let i = 0; i < ks.length - 1; i++) {
      const [t0, v0] = ks[i], [t1, v1] = ks[i + 1];
      if (t < t1) {
        const k = smoother((t - t0) / (t1 - t0));
        if (typeof v0 === 'number') return lerp(v0, v1, k);
        const o = {}; for (const key of Object.keys(v0)) o[key] = lerp(v0[key], v1[key] ?? v0[key], k); return o;
      }
    }
    return ks[ks.length - 1][1];
  };
  // hand-drawn timing: characters are animated "on twos" (15 drawings a second), like cel animation
  A.twos = (t) => Math.floor(t * 15 + 1e-6) / 15;
  // stateless hash noise
  A.h = (...xs) => { let s = 0x9e3779b9; for (const x of xs) { s = Math.imul(s ^ Math.floor(x * 1000 + 7), 0x85ebca6b); s ^= s >>> 13; s = Math.imul(s, 0xc2b2ae35); s ^= s >>> 16; } return (s >>> 0) / 4294967296; };
  A.noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, a = A.h(i, seed) * 2 - 1, b = A.h(i + 1, seed) * 2 - 1, k = f * f * (3 - 2 * f); return a + (b - a) * k; };
  A.rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  // ---------- colour ----------
  const hex = (c) => { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16)); };
  A.hex = hex;
  A.rgba = (c, a = 1) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };
  A.mix = (c1, c2, k) => { const a = hex(c1), b = hex(c2); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, '0')).join(''); };
  A.shade = (c, k) => (k >= 0 ? A.mix(c, '#ffffff', k) : A.mix(c, '#2a1a14', -k));

  // ---------- smooth paths ----------
  // Catmull-Rom through points → bezier. closed = loop.
  A.curve = (ctx, pts, closed = true, tension = 0.5, move = true) => {
    const n = pts.length;
    if (n < 2) return;
    const P = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    if (move) ctx.moveTo(pts[0][0], pts[0][1]); else ctx.lineTo(pts[0][0], pts[0][1]);
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      const k = tension / 3;
      ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k, p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k, p2[0], p2[1]);
    }
    if (closed) ctx.closePath();
  };
  // fill + ink in one go
  A.blob = (ctx, pts, fill, ink, lw = 3, opts = {}) => {
    ctx.beginPath(); A.curve(ctx, pts, opts.closed !== false, opts.tension ?? 0.5);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (ink && lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  };
  A.stroke = (ctx, pts, ink, lw = 3, tension = 0.5) => {
    ctx.beginPath(); A.curve(ctx, pts, false, tension); ctx.lineWidth = lw; ctx.strokeStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  };
  // a tapered brush stroke along points (thick in the middle, thin ends) — the Ghibli line
  A.brush = (ctx, pts, color, w = 4, taper = [0.2, 0.2]) => {
    if (pts.length < 2) return;
    // resample along a catmull curve
    const sm = [];
    const n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
      for (let s = 0; s < 8; s++) {
        const u = s / 8, u2 = u * u, u3 = u2 * u;
        sm.push([0, 1].map((d) => 0.5 * ((2 * p1[d]) + (-p0[d] + p2[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * u3)));
      }
    }
    sm.push(pts[n - 1]);
    const L = [], R = [];
    for (let i = 0; i < sm.length; i++) {
      const a = sm[Math.max(0, i - 1)], b = sm[Math.min(sm.length - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const u = i / (sm.length - 1);
      const ww = w * 0.5 * Math.min(1, u / Math.max(0.001, taper[0]), (1 - u) / Math.max(0.001, taper[1]));
      L.push([sm[i][0] - dy * ww, sm[i][1] + dx * ww]); R.push([sm[i][0] + dy * ww, sm[i][1] - dx * ww]);
    }
    ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
    for (const p of L) ctx.lineTo(p[0], p[1]);
    for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  };
  A.ell = (ctx, x, y, rx, ry, fill, ink, lw = 2, rot = 0) => {
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (ink) { ctx.lineWidth = lw; ctx.strokeStyle = ink; ctx.stroke(); }
  };
  A.rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
  A.poly = (ctx, pts) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); };

  // ---------- inverse kinematics: shoulder S, hand target H, bone lengths a, b, bend = ±1 ----------
  A.ik = (S, H, a, b, bend = 1) => {
    let dx = H[0] - S[0], dy = H[1] - S[1];
    let d = Math.hypot(dx, dy);
    const dm = Math.max(Math.abs(a - b) + 1, Math.min(a + b - 0.5, d));
    if (d < 1e-6) { dx = 1; dy = 0; d = 1; }
    const ux = dx / d, uy = dy / d;
    const x = (a * a - b * b + dm * dm) / (2 * dm);
    const y = Math.sqrt(Math.max(0, a * a - x * x)) * bend;
    const E = [S[0] + ux * x - uy * y, S[1] + uy * x + ux * y];
    const Hc = [S[0] + ux * dm, S[1] + uy * dm];
    return { E, H: Hc };
  };

  // ---------- camera: world point (x, y) at the frame centre, zoom, roll ----------
  A.cam = (ctx, c) => {
    ctx.translate(G.W / 2, G.H / 2);
    if (c.rot) ctx.rotate(c.rot);
    ctx.scale(c.zoom || 1, c.zoom || 1);
    ctx.translate(-c.x, -c.y);
  };
  // gentle handheld drift (cinematic breathing camera), deterministic
  A.drift = (t, amp = 4, seed = 1) => ({ x: A.noise(t * 0.35, seed) * amp, y: A.noise(t * 0.3, seed + 9) * amp * 0.7, r: A.noise(t * 0.25, seed + 3) * 0.002 * amp / 4 });

  // ---------- offscreen canvases ----------
  A.canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };

  // ---------- watercolour painting (used when the sets are painted once, in init) ----------
  // paper grain + pigment granulation tile
  A.makePaper = (size = 1024, seed = 7) => {
    const c = A.canvas(size, size), x = c.getContext('2d');
    const img = x.createImageData(size, size), d = img.data, r = A.rng(seed);
    // value noise at several octaves for cold-press paper
    const oct = [[8, 0.5], [32, 0.3], [128, 0.2]];
    const grids = oct.map(([n]) => { const g = new Float32Array((n + 1) * (n + 1)); for (let i = 0; i < g.length; i++) g[i] = r(); for (let i = 0; i <= n; i++) { g[i * (n + 1) + n] = g[i * (n + 1)]; g[n * (n + 1) + i] = g[i]; } return g; });
    for (let y = 0; y < size; y++) for (let xx = 0; xx < size; xx++) {
      let v = 0;
      oct.forEach(([n, w], k) => {
        const fx = (xx / size) * n, fy = (y / size) * n, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
        const g = grids[k], N = n + 1;
        const a = g[iy * N + ix], b = g[iy * N + ix + 1], c2 = g[(iy + 1) * N + ix], e = g[(iy + 1) * N + ix + 1];
        const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
        v += w * (a + (b - a) * sx + (c2 - a) * sy + (a - b - c2 + e) * sx * sy);
      });
      const speck = r() < 0.004 ? -0.25 : 0;
      const val = 0.86 + v * 0.14 + (r() - 0.5) * 0.05 + speck;
      const i = (y * size + xx) * 4;
      d[i] = 255 * Math.min(1, val + 0.02); d[i + 1] = 255 * Math.min(1, val + 0.005); d[i + 2] = 255 * Math.min(1, val - 0.03); d[i + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    return c;
  };
  // a watercolour wash: the path is filled in several translucent layers with drifting edges,
  // pigment blooms inside, and a darker "pooled" edge. pathFn(ctx) builds the path.
  A.wash = (ctx, pathFn, color, { seed = 1, alpha = 0.9, edge = 0.35, bloom = 0.25, layers = 3, jitter = 3, dark, light } = {}) => {
    const r = A.rng(seed);
    ctx.save();
    // an opaque base coat, then translucent glazes that drift past the edge (the watercolour bleed)
    ctx.beginPath(); pathFn(ctx); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fill();
    for (let l = 0; l < layers - 1; l++) {
      ctx.save();
      ctx.translate((r() - 0.5) * jitter * 2, (r() - 0.5) * jitter * 2);
      ctx.beginPath(); pathFn(ctx);
      ctx.globalAlpha = 0.18 * alpha;
      ctx.fillStyle = l % 2 ? (light || A.shade(color, 0.12)) : (dark || A.shade(color, -0.1)); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    // blooms and granulation inside the shape
    ctx.beginPath(); pathFn(ctx); ctx.clip();
    const bb = A._bbox || { x: 0, y: 0, w: G.W, h: G.H };
    if (bloom > 0) {
      const nb = 10;
      for (let i = 0; i < nb; i++) {
        const x = bb.x + r() * bb.w, y = bb.y + r() * bb.h, rad = (0.12 + r() * 0.35) * Math.max(bb.w, bb.h);
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        const c = r() < 0.5 ? (dark || A.shade(color, -0.18)) : (light || A.shade(color, 0.22));
        g.addColorStop(0, A.rgba(c, bloom * 0.55)); g.addColorStop(1, A.rgba(c, 0));
        ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
    }
    ctx.restore();
    // pooled edge
    if (edge > 0) {
      ctx.save();
      ctx.beginPath(); pathFn(ctx);
      ctx.lineWidth = 2.2; ctx.strokeStyle = A.rgba(dark || A.shade(color, -0.3), edge * 0.6);
      ctx.filter = 'blur(0.8px)'; ctx.stroke();
      ctx.restore();
    }
  };
  A.bbox = (x, y, w, h) => { A._bbox = { x, y, w, h }; };
  // soft gradient wash in a rect (sky, walls)
  A.vgrad = (ctx, x, y, w, h, stops) => {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    for (const [k, c] of stops) g.addColorStop(k, c);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  };
  A.radial = (ctx, x, y, r, stops, op = 'source-over') => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    for (const [k, c] of stops) g.addColorStop(k, c);
    ctx.save(); ctx.globalCompositeOperation = op; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
  };
  // painterly texture strokes (dry brush) inside the current clip
  A.dryBrush = (ctx, bb, color, n, seed, { len = 60, w = 3, angle = 0, spread = 0.4, alpha = 0.12 } = {}) => {
    const r = A.rng(seed);
    ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = bb.x + r() * bb.w, y = bb.y + r() * bb.h, a = angle + (r() - 0.5) * spread, l = len * (0.5 + r());
      ctx.globalAlpha = alpha * (0.4 + r() * 0.6); ctx.lineWidth = w * (0.5 + r());
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 6, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 6, x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
    ctx.restore();
  };

  // ---------- colour grading of the finished frame ----------
  // warm: golden hour soft-light; cold: blue multiply + desaturation (the room never changes, the colour does)
  A.grade = (ctx, { warm = 0, cold = 0, bright = 0, desat = null } = {}) => {
    ctx.save();
    ctx.setTransform(G.scale, 0, 0, G.scale, 0, 0);
    const ds = desat ?? cold * 0.78;
    if (ds > 0.001) { ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = Math.min(1, ds); ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, G.W, G.H); }
    if (cold > 0.001) {
      ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = cold * 0.55; ctx.fillStyle = '#AFC0D8'; ctx.fillRect(0, 0, G.W, G.H);
      ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = cold * 0.35; ctx.fillStyle = '#3A5070'; ctx.fillRect(0, 0, G.W, G.H);
    }
    if (warm > 0.001) {
      ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = warm * 0.35; ctx.fillStyle = '#FFD9A8'; ctx.fillRect(0, 0, G.W, G.H);
      ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = warm * 0.22; ctx.fillStyle = '#FF9A40'; ctx.fillRect(0, 0, G.W, G.H);
    }
    if (bright) { ctx.globalCompositeOperation = bright > 0 ? 'screen' : 'multiply'; ctx.globalAlpha = Math.abs(bright); ctx.fillStyle = bright > 0 ? '#ffffff' : '#000000'; ctx.fillRect(0, 0, G.W, G.H); }
    ctx.restore();
  };
  A.gradeAt = (t) => A.keys(t, SCORE.grade);

  // sun shafts from a window: a fan of soft beams (screen)
  A.shafts = (ctx, ox, oy, ang, len, spread, n, alpha, t, seed = 3, color = '255,226,170') => {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) {
      const a = ang + (i / (n - 1) - 0.5) * spread + A.noise(t * 0.2 + i, seed) * 0.02;
      const w = 30 + A.h(i, seed) * 90;
      const fl = alpha * (0.5 + 0.5 * A.noise(t * 0.4 + i * 3, seed + 1));
      const ex = ox + Math.cos(a) * len, ey = oy + Math.sin(a) * len;
      const g = ctx.createLinearGradient(ox, oy, ex, ey);
      g.addColorStop(0, `rgba(${color},${fl})`); g.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = g;
      const nx = -Math.sin(a), ny = Math.cos(a);
      ctx.beginPath(); ctx.moveTo(ox + nx * w * 0.3, oy + ny * w * 0.3); ctx.lineTo(ex + nx * w, ey + ny * w); ctx.lineTo(ex - nx * w, ey - ny * w); ctx.lineTo(ox - nx * w * 0.3, oy - ny * w * 0.3); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };
  // dust motes drifting in light
  A.motes = (ctx, x, y, w, h, t, n, alpha = 0.6, seed = 5) => {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) {
      const sp = 6 + A.h(i, seed) * 14;
      const px = x + ((A.h(i, seed + 1) * w + Math.sin(t * 0.3 + i) * 20 + t * sp) % w + w) % w;
      const py = y + ((A.h(i, seed + 2) * h - t * sp * 0.6 + Math.cos(t * 0.4 + i * 2) * 15) % h + h) % h;
      const r = 1.2 + A.h(i, seed + 3) * 2.6;
      const a = alpha * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.8 + i)));
      ctx.fillStyle = `rgba(255,240,205,${a})`; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };
  // a flying bird silhouette (two wing strokes), flap phase in turns
  A.bird = (ctx, x, y, s, flap, color = '#4A3A35') => {
    const f = Math.sin(flap * Math.PI * 2);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(-22, -f * 12); ctx.quadraticCurveTo(-10, -4 - f * 4, 0, 2); ctx.quadraticCurveTo(10, -4 - f * 4, 22, -f * 12);
    ctx.quadraticCurveTo(10, 2 - f * 2, 0, 6); ctx.quadraticCurveTo(-10, 2 - f * 2, -22, -f * 12); ctx.fill();
    ctx.restore();
  };
  // an icon heart
  A.heart = (ctx, x, y, s, fill, ink, lw = 2) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-16, -2, -10, -16, 0, -7); ctx.bezierCurveTo(10, -16, 16, -2, 0, 8); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (ink) { ctx.lineWidth = lw / s; ctx.strokeStyle = ink; ctx.stroke(); }
    ctx.restore();
  };
})();
