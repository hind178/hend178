/* Geometry helpers for the «سبع سنوات» rig. */
export type P = [number, number];
export const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
export const len = (a: P) => Math.hypot(a[0], a[1]);
export const norm = (a: P): P => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
export const perp = (a: P): P => [-a[1], a[0]];
export const pol = (a: number, r: number): P => [Math.sin(a) * r, Math.cos(a) * r]; // angle 0 = straight down
export const f = (n: number) => n.toFixed(1);
export const pt = (p: P) => `${f(p[0])} ${f(p[1])}`;

/* Two-bone IK: root, target, upper length, lower length, bend sign → joint */
export const ik = (root: P, tgt: P, a: number, b: number, bend: 1 | -1): P => {
	const d = sub(tgt, root);
	let L = len(d);
	L = Math.min(L, a + b - 0.01);
	L = Math.max(L, Math.abs(a - b) + 0.01);
	const cosA = (a * a + L * L - b * b) / (2 * a * L);
	const ang = Math.acos(Math.max(-1, Math.min(1, cosA)));
	const base = Math.atan2(d[1], d[0]);
	const t = base + ang * bend;
	return [root[0] + Math.cos(t) * a, root[1] + Math.sin(t) * a];
};
/* Clamp the target so a limb never stretches */
export const reach = (root: P, tgt: P, a: number, b: number): P => {
	const d = sub(tgt, root), L = len(d), m = a + b - 0.5;
	return L > m ? add(root, mul(norm(d), m)) : tgt;
};

/* Tapered limb outline through 3 points (no visible joint): returns a closed path. */
export const limb = (p0: P, p1: P, p2: P, w0: number, w1: number, w2: number, mode: 'closed' | 'cap' | 'open' = 'closed', flat = false) => {
	const d0 = norm(sub(p1, p0)), d1 = norm(sub(p2, p1));
	const n0 = perp(d0), n1 = perp(d1);
	const nm = norm(add(n0, n1));
	const c = Math.max(0.55, n0[0] * nm[0] + n0[1] * nm[1]);
	const m = (w: number) => mul(nm, w / 2 / c);
	const a0 = add(p0, mul(n0, w0 / 2)), b0 = sub(p0, mul(n0, w0 / 2));
	const a1 = add(p1, m(w1)), b1 = sub(p1, m(w1));
	const a2 = add(p2, mul(n1, w2 / 2)), b2 = sub(p2, mul(n1, w2 / 2));
	// round the outer side of the joint a little
	const ca = add(p1, mul(nm, w1 / 2 / c * 1.0)), cb = sub(p1, mul(nm, w1 / 2 / c * 1.0));
	const mid = (u: P, v: P, k = 0.5): P => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k];
	const a01 = mid(a0, a1, 0.8), a12 = mid(a1, a2, 0.2), b01 = mid(b0, b1, 0.8), b12 = mid(b1, b2, 0.2);
	const r2 = w2 / 2, r0 = w0 / 2;
	const body = `M${pt(a0)} L${pt(a01)} Q${pt(ca)} ${pt(a12)} L${pt(a2)} ${flat ? 'L' : `A${f(r2)} ${f(r2)} 0 0 0 `}${pt(b2)} L${pt(b12)} Q${pt(cb)} ${pt(b01)} L${pt(b0)}`;
	return mode === 'open' ? body : mode === 'cap' ? `${body} A${f(r0)} ${f(r0)} 0 0 0 ${pt(a0)} Z` : `${body} Z`;
};
/* Two-point tapered segment */
export const seg = (p0: P, p1: P, w0: number, w1: number, cap1 = true, mode: 'closed' | 'cap' | 'open' = 'closed') => {
	const n = perp(norm(sub(p1, p0)));
	const a0 = add(p0, mul(n, w0 / 2)), b0 = sub(p0, mul(n, w0 / 2)), a1 = add(p1, mul(n, w1 / 2)), b1 = sub(p1, mul(n, w1 / 2));
	const body = `M${pt(a0)} L${pt(a1)} ${cap1 ? `A${f(w1 / 2)} ${f(w1 / 2)} 0 0 0 ${pt(b1)}` : `L${pt(b1)}`} L${pt(b0)}`;
	return mode === 'open' ? body : mode === 'cap' ? `${body} A${f(w0 / 2)} ${f(w0 / 2)} 0 0 0 ${pt(a0)} Z` : `${body} Z`;
};
/* Smooth closed path through points (Catmull-Rom → cubic) */
export const smooth = (ps: P[], closed = true, k = 0.5) => {
	const n = ps.length;
	const g = (i: number) => ps[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
	let d = `M${pt(ps[0])}`;
	const last = closed ? n : n - 1;
	for (let i = 0; i < last; i++) {
		const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
		const c1: P = [p1[0] + (p2[0] - p0[0]) * k / 3, p1[1] + (p2[1] - p0[1]) * k / 3];
		const c2: P = [p2[0] - (p3[0] - p1[0]) * k / 3, p2[1] - (p3[1] - p1[1]) * k / 3];
		d += ` C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
	}
	return d + (closed ? ' Z' : '');
};
export const shade = (hex: string, k: number) => {
	const n = parseInt(hex.slice(1), 16);
	let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
	if (k < 0) { r *= 1 + k; g *= 1 + k * 1.05; b *= 1 + k * 0.85; }
	else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
	const h = (v: number) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
	return `#${h(r)}${h(g)}${h(b)}`;
};
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
