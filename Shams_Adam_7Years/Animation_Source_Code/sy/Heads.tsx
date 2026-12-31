/* Heads for «شمس وآدم — سبع سنوات من الحب الصامت».
   Head units: eye line at y=0, crown ≈ -60, chin ≈ +45. Each character has its own skull, jaw,
   eyes, brows, nose, mouth and hair — no shared face template. */
import React from 'react';
import {P, smooth, shade, f, clamp} from './Geo';

export const INK = '#5e3f30';
export type Ex = 'neutral' | 'smile' | 'laugh' | 'sad' | 'cry' | 'worried' | 'surprised' | 'shocked' | 'serious' | 'tender' | 'sleep' | 'kiss' | 'calm';
export type HeadState = {ex?: Ex; t?: number; talk?: number; blink?: number; look?: P; tear?: number; sway?: number; time?: number};

type Contour = {tw: number; cw: number; cy: number; jw: number; jy: number; chw: number; chy: number; crown: number; cran: number};
type Eye = {x: number; y: number; w: number; h: number; shape: 'round' | 'almond' | 'small' | 'hooded' | 'soft' | 'cat'; iris: string; r: number; lash: number};
type Brow = {dy: number; th: number; arch: number; len: number; tilt: number; c: string};
export type Face = {
	skin: string; contour: Contour; eye: Eye; brow: Brow;
	nose: 'button' | 'straight' | 'broad' | 'round' | 'small' | 'kid';
	mouth: {y: number; w: number; lip?: string};
	ear: number; blush?: number; hair: HairId; hairC: string; beard?: string; earring?: boolean; neck: number;
};
export type HairId = 'sh8' | 'sh10' | 'sh14' | 'sh17' | 'ad11' | 'ad17' | 'ad20' | 'bro' | 'fia' | 'sis' | 'cou';

/* ───────────────────────── contour ───────────────────────── */
const contourPts = (c: Contour): P[] => {
	const L: P[] = [[-c.cran, -30], [-c.tw, -10], [-c.cw, c.cy], [-c.jw, c.jy], [-c.chw - 6, c.chy - 5], [-c.chw, c.chy]];
	const R: P[] = L.slice().reverse().map(([x, y]) => [-x, y] as P);
	return [[0, c.crown], [-c.cran * 0.72, c.crown + 7], ...L, [0, c.chy + 3], ...R, [c.cran * 0.72, c.crown + 7]];
};
const turnPt = (p: P, t: number): P => {
	const [x, y] = p;
	const k = x * t > 0 ? 1 - 0.2 * Math.abs(t) : 1 + 0.04 * Math.abs(t);
	return [x * k - 2 * t, y];
};

/* ───────────────────────── eyes ───────────────────────── */
const EyeG: React.FC<{e: Eye; side: -1 | 1; x: number; y: number; sx: number; open: number; happy: boolean; look: P; up: number; skin: string}> = ({e, side, x, y, sx, open, happy, look, up, skin}) => {
	const w = e.w * sx * 0.84, h = e.h * 0.84;
	const R = e.r * 0.86, irisC = shade(e.iris, -0.3);
	const lid = shade(skin, -0.45);
	if (happy) {
		return <path d={`M${f(x - w)} ${f(y + 1)} Q${f(x)} ${f(y - h * 1.3)} ${f(x + w)} ${f(y + 1)}`} stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />;
	}
	if (open < 0.18) {
		return <g><path d={`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + h * 0.55)} ${f(x + w)} ${f(y)}`} stroke={INK} strokeWidth={2.3} fill="none" strokeLinecap="round" />
			{e.lash > 0 && <path d={`M${f(x + side * w)} ${f(y)} l${f(side * 3)} ${f(-1.5)}`} stroke={INK} strokeWidth={1.6} strokeLinecap="round" />}</g>;
	}
	// sclera outline per shape (outer corner = side)
	const o = side; // +1: outer corner to the right
	const hh = h * open;
	let top: string, bot: string;
	switch (e.shape) {
		case 'round': top = `Q${f(x - w * 0.95)} ${f(y - hh * 1.25)} ${f(x + o * 0.1 * w)} ${f(y - hh * 1.15)} Q${f(x + w * 0.95)} ${f(y - hh * 1.1)} ${f(x + w)} ${f(y + 0.5)}`;
			bot = `Q${f(x + w * 0.85)} ${f(y + hh * 1.0)} ${f(x)} ${f(y + hh * 1.0)} Q${f(x - w * 0.85)} ${f(y + hh * 0.95)} ${f(x - w)} ${f(y)}`; break;
		case 'almond': top = `Q${f(x - o * w * 0.4)} ${f(y - hh * 1.35)} ${f(x + o * w * 0.3)} ${f(y - hh * 1.05)} Q${f(x + o * w * 0.75)} ${f(y - hh * 0.8)} ${f(x + w * o)} ${f(y - hh * 0.05)}`;
			bot = `Q${f(x + o * w * 0.4)} ${f(y + hh * 0.85)} ${f(x - o * w * 0.25)} ${f(y + hh * 0.7)} Q${f(x - o * w * 0.75)} ${f(y + hh * 0.5)} ${f(x - w * o)} ${f(y)}`; break;
		case 'small': top = `Q${f(x)} ${f(y - hh * 1.4)} ${f(x + w * o)} ${f(y)}`; bot = `Q${f(x)} ${f(y + hh * 0.9)} ${f(x - w * o)} ${f(y)}`; break;
		case 'hooded': top = `Q${f(x - o * w * 0.2)} ${f(y - hh * 1.05)} ${f(x + w * o)} ${f(y + hh * 0.05)}`; bot = `Q${f(x)} ${f(y + hh * 0.95)} ${f(x - w * o)} ${f(y)}`; break;
		case 'soft': top = `Q${f(x - o * w * 0.1)} ${f(y - hh * 1.3)} ${f(x + w * o)} ${f(y - hh * 0.1)}`; bot = `Q${f(x + o * w * 0.1)} ${f(y + hh * 0.9)} ${f(x - w * o)} ${f(y)}`; break;
		default: /* cat */ top = `Q${f(x - o * w * 0.25)} ${f(y - hh * 1.3)} ${f(x + w * o * 1.05)} ${f(y - hh * 0.45)}`; bot = `Q${f(x + o * w * 0.2)} ${f(y + hh * 0.95)} ${f(x - w * o)} ${f(y + 0.5)}`;
	}
	const start = e.shape === 'round' ? `M${f(x - w)} ${f(y)}` : `M${f(x - w * o)} ${f(y)}`;
	const scl = `${start} ${top} ${bot} Z`;
	const id = `e${Math.round(x * 10)}_${Math.round(y * 10)}_${side}`;
	const ix = x + look[0] * w * 0.38, iy = y + look[1] * hh * 0.35 + (1 - open) * 1.5;
	const topOnly = `${start} ${top}`;
	return (<g>
		<defs><clipPath id={id}><path d={scl} /></clipPath></defs>
		<path d={scl} fill="#fffdf8" />
		<g clipPath={`url(#${id})`}>
			<circle cx={ix} cy={iy} r={R} fill={irisC} />
			<circle cx={ix} cy={iy + R * 0.3} r={R * 0.6} fill={shade(e.iris, 0.1)} opacity={0.35} />
			<circle cx={ix} cy={iy} r={R * 0.45} fill="#1a100c" />
			<circle cx={ix - R * 0.32} cy={iy - R * 0.36} r={R * 0.24} fill="#fff" />
		</g>
		<path d={topOnly} stroke={INK} strokeWidth={e.lash > 0 ? 2.9 : 2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
		{e.lash > 0 && <path d={`M${f(x + w * o * 0.95)} ${f(y - hh * 0.25)} q${f(o * 3.5)} ${f(-1.6)} ${f(o * 5.2)} ${f(-4.2)} M${f(x + w * o * 0.7)} ${f(y - hh * 0.8)} q${f(o * 2.2)} ${f(-1.5)} ${f(o * 3)} ${f(-4)}`} stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />}
		<path d={`${start} ${bot}`} stroke={lid} strokeWidth={1.1} fill="none" opacity={0.7} />
		{e.shape === 'hooded' && <path d={`M${f(x - w * 0.9)} ${f(y - hh * 1.45)} Q${f(x)} ${f(y - hh * 2.0)} ${f(x + w)} ${f(y - hh * 1.1)}`} stroke={lid} strokeWidth={1.2} fill="none" />}
		{(e.shape === 'round' || e.shape === 'soft' || e.shape === 'cat') && <path d={`M${f(x - w * 0.75)} ${f(y - hh * 1.65)} Q${f(x)} ${f(y - hh * 2.05)} ${f(x + w * 0.8)} ${f(y - hh * 1.6)}`} stroke={lid} strokeWidth={0.9} fill="none" opacity={0.6} />}
	</g>);
};

/* ───────────────────────── brows / nose / mouth ───────────────────────── */
const BrowG: React.FC<{b: Brow; x: number; y: number; side: -1 | 1; sx: number; inner: number; lift: number}> = ({b, x, y, side, sx, inner, lift}) => {
	const L = b.len * sx;
	const xi = x - side * L * 0.5, xo = x + side * L * 0.5;
	const yi = y - inner - lift + b.tilt, yo = y - lift - b.tilt * 0.3 + inner * 0.25;
	const cx = x + side * L * 0.05, cy = Math.min(yi, yo) - b.arch - lift * 0.2;
	const th = b.th;
	const d = `M${f(xi)} ${f(yi + th * 0.45)} Q${f(cx)} ${f(cy - th * 0.5)} ${f(xo)} ${f(yo)} Q${f(cx)} ${f(cy + th * 0.55)} ${f(xi)} ${f(yi + th * 0.45 + th * 0.7)} Z`;
	return <path d={d} fill={b.c} stroke={b.c} strokeWidth={0.6} strokeLinejoin="round" />;
};
const NoseG: React.FC<{n: Face['nose']; x: number; skin: string; t: number}> = ({n, x, skin, t}) => {
	const s = shade(skin, -0.32);
	const tt = t * 4;
	switch (n) {
		case 'straight': return <g><path d={`M${f(x + 1 + tt * 0.3)} ${f(4)} Q${f(x + 3.5 + tt)} ${f(16)} ${f(x + 4 + tt)} ${f(22)}`} stroke={s} strokeWidth={1.4} fill="none" strokeLinecap="round" />
			<path d={`M${f(x - 5)} ${f(23)} Q${f(x - 1)} ${f(26.5)} ${f(x + 3 + tt)} ${f(24.5)}`} stroke={INK} strokeWidth={1.7} fill="none" strokeLinecap="round" /></g>;
		case 'broad': return <g><path d={`M${f(x - 7)} ${f(21)} Q${f(x - 9)} ${f(26)} ${f(x - 4)} ${f(26)} Q${f(x)} ${f(28.5)} ${f(x + 4)} ${f(26)} Q${f(x + 9)} ${f(26)} ${f(x + 7)} ${f(21)}`} stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
			<path d={`M${f(x + 2 + tt)} ${f(6)} Q${f(x + 4 + tt)} ${f(14)} ${f(x + 5)} ${f(19)}`} stroke={s} strokeWidth={1.3} fill="none" /></g>;
		case 'round': return <g><path d={`M${f(x - 5)} ${f(22)} Q${f(x - 7.5)} ${f(26.5)} ${f(x - 2)} ${f(26.5)} Q${f(x + 2)} ${f(28)} ${f(x + 5 + tt * 0.4)} ${f(24.5)}`} stroke={INK} strokeWidth={1.7} fill="none" strokeLinecap="round" />
			<path d={`M${f(x + 1.5 + tt * 0.4)} ${f(8)} Q${f(x + 4 + tt)} ${f(16)} ${f(x + 5 + tt * 0.5)} ${f(21)}`} stroke={s} strokeWidth={1.2} fill="none" /></g>;
		case 'small': return <path d={`M${f(x - 3)} ${f(19)} Q${f(x + 1 + tt * 0.4)} ${f(22.5)} ${f(x + 3.5 + tt * 0.3)} ${f(18.5)}`} stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />;
		case 'kid': return <path d={`M${f(x - 2.5)} ${f(17)} Q${f(x + 0.5 + tt * 0.3)} ${f(19.5)} ${f(x + 3)} ${f(16.5)}`} stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />;
		default: /* button */ return <g><path d={`M${f(x - 3.5)} ${f(19.5)} Q${f(x)} ${f(22.5)} ${f(x + 3.5 + tt * 0.3)} ${f(19)}`} stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
			<path d={`M${f(x + 1 + tt * 0.5)} ${f(10)} Q${f(x + 2.5 + tt)} ${f(14)} ${f(x + 2.6 + tt * 0.6)} ${f(17)}`} stroke={s} strokeWidth={1} fill="none" opacity={0.6} /></g>;
	}
};
const MouthG: React.FC<{m: Face['mouth']; x: number; ex: Ex; talk: number; skin: string; female: boolean}> = ({m, x, ex, talk, skin, female}) => {
	const y = m.y, w = m.w;
	const lip = m.lip || shade(skin, -0.25);
	const dark = '#5a2424';
	const open = (k: number, smile = 0) => {
		const hgt = 3 + k * 7;
		const d = `M${f(x - w * 0.62)} ${f(y - smile)} Q${f(x)} ${f(y - 1.5 - smile * 0.4)} ${f(x + w * 0.62)} ${f(y - smile)} Q${f(x + w * 0.4)} ${f(y + hgt)} ${f(x)} ${f(y + hgt + 0.5)} Q${f(x - w * 0.4)} ${f(y + hgt)} ${f(x - w * 0.62)} ${f(y - smile)} Z`;
		return <g><path d={d} fill={dark} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
			<path d={`M${f(x - w * 0.36)} ${f(y + hgt - 0.6)} Q${f(x)} ${f(y + hgt * 0.45)} ${f(x + w * 0.36)} ${f(y + hgt - 0.6)}`} fill="#c9706a" />
			{k > 0.35 && <path d={`M${f(x - w * 0.5)} ${f(y - smile * 0.8 + 0.5)} Q${f(x)} ${f(y + 0.2 - smile * 0.3)} ${f(x + w * 0.5)} ${f(y - smile * 0.8 + 0.5)} L${f(x + w * 0.45)} ${f(y + 1.8 - smile * 0.5)} Q${f(x)} ${f(y + 2.6)} ${f(x - w * 0.45)} ${f(y + 1.8 - smile * 0.5)} Z`} fill="#fff" />}
		</g>;
	};
	if (talk > 0.08 && ex !== 'laugh' && ex !== 'shocked' && ex !== 'surprised') return open(talk * 0.8, ex === 'smile' || ex === 'tender' ? 2 : 0);
	switch (ex) {
		case 'laugh': return open(0.9, 3.5);
		case 'shocked': return <ellipse cx={x} cy={y + 2.5} rx={w * 0.26} ry={4.6} fill={dark} stroke={INK} strokeWidth={1.6} />;
		case 'surprised': return <ellipse cx={x} cy={y + 1.5} rx={w * 0.2} ry={3} fill={dark} stroke={INK} strokeWidth={1.5} />;
		case 'kiss': return <g><ellipse cx={x + 1} cy={y + 0.5} rx={w * 0.17} ry={2.6} fill={lip} stroke={INK} strokeWidth={1.4} /></g>;
		case 'sad': case 'cry': return <path d={`M${f(x - w * 0.42)} ${f(y + 2.2)} Q${f(x)} ${f(y - 2)} ${f(x + w * 0.42)} ${f(y + 2.2)}`} stroke={INK} strokeWidth={1.9} fill="none" strokeLinecap="round" />;
		case 'worried': return <path d={`M${f(x - w * 0.4)} ${f(y + 1.2)} Q${f(x - w * 0.15)} ${f(y - 1)} ${f(x)} ${f(y + 0.6)} Q${f(x + w * 0.2)} ${f(y + 1.8)} ${f(x + w * 0.4)} ${f(y)}`} stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />;
		case 'serious': return <path d={`M${f(x - w * 0.42)} ${f(y + 0.5)} Q${f(x)} ${f(y + 0.2)} ${f(x + w * 0.42)} ${f(y + 0.8)}`} stroke={INK} strokeWidth={1.9} fill="none" strokeLinecap="round" />;
		case 'sleep': return <path d={`M${f(x - w * 0.25)} ${f(y + 0.5)} Q${f(x)} ${f(y + 2)} ${f(x + w * 0.25)} ${f(y + 0.5)}`} stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />;
		case 'smile': case 'tender': case 'calm': {
			const k = ex === 'smile' ? 1 : ex === 'tender' ? 0.75 : 0.45;
			return <g><path d={`M${f(x - w * 0.55)} ${f(y - 1.5 * k)} Q${f(x)} ${f(y + 5.5 * k)} ${f(x + w * 0.55)} ${f(y - 1.5 * k)}`} stroke={INK} strokeWidth={1.9} fill="none" strokeLinecap="round" />
				{female && <path d={`M${f(x - w * 0.25)} ${f(y + 4.2 * k + 1.5)} Q${f(x)} ${f(y + 5.8 * k + 2.3)} ${f(x + w * 0.25)} ${f(y + 4.2 * k + 1.5)}`} stroke={lip} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.8} />}
				<path d={`M${f(x - w * 0.6)} ${f(y - 2.6 * k)} q${f(-1.2)} ${f(1)} ${f(-1.4)} ${f(2.4)}`} stroke={INK} strokeWidth={1.1} fill="none" opacity={0.55} />
				<path d={`M${f(x + w * 0.6)} ${f(y - 2.6 * k)} q${f(1.2)} ${f(1)} ${f(1.4)} ${f(2.4)}`} stroke={INK} strokeWidth={1.1} fill="none" opacity={0.55} /></g>;
		}
		default: return <g><path d={`M${f(x - w * 0.42)} ${f(y)} Q${f(x)} ${f(y + 2.2)} ${f(x + w * 0.42)} ${f(y)}`} stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
			{female && <path d={`M${f(x - w * 0.2)} ${f(y + 4)} Q${f(x)} ${f(y + 5.4)} ${f(x + w * 0.2)} ${f(y + 4)}`} stroke={lip} strokeWidth={1.5} fill="none" strokeLinecap="round" opacity={0.75} />}</g>;
	}
};

/* ───────────────────────── hair ───────────────────────── */
type HairOut = {back?: string; front: string; strands?: string[]; extra?: React.ReactNode; side?: string};
const wav = (ps: P[], sway: number, y0 = 30, span = 170): P[] => ps.map(([x, y]) => [x + (y > y0 ? sway * Math.min(1, (y - y0) / span) * 10 : 0), y]);
const braid = (x0: number, y0: number, n: number, sway: number, c: string, side: number, tie: string) => {
	const els: React.ReactNode[] = [];
	for (let i = 0; i < n; i++) {
		const yy = y0 + i * 13.5;
		const xx = x0 + sway * 8 * (i / n) + side * i * 0.6;
		els.push(<ellipse key={i} cx={xx + (i % 2 ? 1.4 : -1.4)} cy={yy} rx={7.6 - i * 0.3} ry={8.4} fill={c} stroke={INK} strokeWidth={1.8} transform={`rotate(${i % 2 ? 16 : -16} ${xx} ${yy})`} />);
	}
	const ye = y0 + n * 13.5 - 3, xe = x0 + sway * 8 + side * n * 0.6;
	els.push(<rect key="t" x={xe - 4.5} y={ye - 3} width={9} height={5.5} rx={2.5} fill={tie} stroke={INK} strokeWidth={1.4} />);
	els.push(<path key="e" d={`M${f(xe - 5)} ${f(ye + 2)} Q${f(xe - 6)} ${f(ye + 12)} ${f(xe - 1)} ${f(ye + 15)} Q${f(xe + 1)} ${f(ye + 10)} ${f(xe + 2)} ${f(ye + 15)} Q${f(xe + 6)} ${f(ye + 11)} ${f(xe + 5)} ${f(ye + 2)} Z`} fill={c} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />);
	return els;
};
const bumpy = (ps: P[], amp: number, yMin = -999): P[] => {
	const cx = ps.reduce((a, p) => a + p[0], 0) / ps.length, cy = ps.reduce((a, p) => a + p[1], 0) / ps.length;
	const out: P[] = [];
	ps.forEach((p, i) => {
		out.push(p);
		const q = ps[(i + 1) % ps.length];
		const m: P = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
		if (m[1] < yMin) return;
		const dx = m[0] - cx, dy = m[1] - cy, l = Math.hypot(dx, dy) || 1;
		out.push([m[0] + dx / l * amp, m[1] + dy / l * amp]);
	});
	return out;
};
const wide = (ps: P[], k: number, y0 = -20): P[] => ps.map(([x, y]) => [y > y0 ? x * k : x, y]);
const hairOf = (id: HairId, sw: number, c: string): HairOut => {
	switch (id) {
		case 'sh17': return {
			back: smooth(bumpy(wide(wav([[-38, -50], [-49, -22], [-53, 12], [-57, 48], [-52, 84], [-61, 118], [-54, 152], [-62, 184], [-40, 206], [-14, 196], [0, 204], [16, 196], [42, 206], [64, 184], [56, 152], [63, 118], [54, 84], [59, 48], [55, 12], [50, -22], [38, -50], [0, -64]], sw), 1.18), 5, -40)),
			front: smooth(wav([[-10, -62], [12, -64], [31, -56], [42, -38], [44, -14], [43, 12], [48, 42], [43, 72], [50, 104], [42, 134], [34, 124], [37, 94], [32, 64], [35, 34], [31, 8], [28, -14], [17, -31], [2, -35], [-12, -32], [-23, -27], [-30, -12], [-32, 12], [-31, 42], [-37, 72], [-33, 100], [-41, 128], [-51, 112], [-47, 82], [-50, 50], [-46, 20], [-45, -10], [-40, -38], [-27, -56]], sw, 40, 120), true, 0.55),
			strands: ['M-12 -60 Q8 -50 26 -30', 'M-18 -56 Q-30 -40 -38 -12', 'M44 0 Q52 30 46 58 Q40 84 50 110', 'M-46 4 Q-54 34 -48 62 Q-42 90 -52 118', 'M36 -6 Q40 30 38 60', 'M-40 10 Q-42 50 -40 90', 'M30 20 Q34 60 40 110', 'M-36 50 Q-38 90 -44 118']};
		case 'sh14': return {
			back: smooth(bumpy(wide(wav([[-38, -50], [-48, -22], [-52, 10], [-56, 40], [-60, 70], [-48, 90], [-26, 84], [0, 90], [26, 84], [48, 90], [60, 70], [56, 40], [52, 10], [48, -22], [38, -50], [0, -64]], sw, 20, 70), 1.18), 5, -40)),
			front: smooth(wav([[-10, -62], [12, -64], [31, -56], [42, -38], [44, -14], [44, 14], [50, 44], [56, 70], [44, 76], [38, 58], [34, 32], [31, 8], [27, -14], [16, -31], [2, -35], [-12, -32], [-23, -27], [-30, -12], [-32, 12], [-34, 38], [-42, 62], [-54, 72], [-50, 48], [-47, 20], [-45, -10], [-40, -38], [-27, -56]], sw, 20, 60), true, 0.55),
			strands: ['M-12 -60 Q8 -50 26 -30', 'M-18 -56 Q-30 -40 -38 -12', 'M46 6 Q54 30 48 54 Q46 66 54 76', 'M-48 6 Q-56 30 -50 54 Q-48 66 -56 76', 'M38 -4 Q42 30 48 62', 'M-40 6 Q-42 36 -48 62']};
		case 'sh8': case 'sh10': {
			const n = id === 'sh8' ? 7 : 8;
			return {
				back: smooth([[-38, -48], [-46, -20], [-46, 10], [-40, 30], [0, 34], [40, 30], [46, 10], [46, -20], [38, -48], [0, -64]]),
				front: smooth([[-40, -34], [-28, -56], [-8, -64], [14, -63], [33, -54], [43, -34], [45, -10], [42, 8], [37, -6], [31, -22], [20, -33], [6, -37], [-6, -31], [-17, -36], [-28, -30], [-34, -14], [-38, 4], [-43, -10]], true, 0.55),
				strands: ['M-6 -62 Q-22 -50 -34 -24', 'M4 -62 Q24 -52 38 -28'],
				extra: <g>{braid(-44, 14, n, sw, c, -1, '#e0a93a')}{braid(44, 14, n, sw, c, 1, '#e0a93a')}</g>};
		}
		case 'ad20': case 'ad17': {
			const k = id === 'ad17' ? 1.06 : 1;
			const s = (ps: P[]) => ps.map(([x, y]) => [x * k, y * (y < 0 ? k : 1)] as P);
			return {
				front: smooth((s([[-36, -18], [-40, -38], [-37, -54], [-27, -66], [-14, -73], [-1, -76], [12, -76], [25, -72], [36, -63], [42, -48], [42, -30], [38, -14], [35, -27], [31, -37], [24, -40], [17, -34], [12, -24], [9, -33], [3, -39], [-7, -40], [-17, -38], [-26, -35], [-32, -26], [-34, -12]])), true, 0.6),
				extra: <g>{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return <circle key={i} cx={f(4 + Math.cos(a) * 36 * k)} cy={f(-46 * k + Math.sin(a) * 26 * k)} r={9.5 - Math.abs(i - 4) * 0.5} fill={c} stroke={INK} strokeWidth={1.3} />; })}<path d={smooth(s([[-30, -50], [-10, -66], [14, -66], [32, -52], [34, -36], [20, -42], [6, -38], [-12, -44], [-28, -38]]), true, 0.6)} fill={c} /><path d="M-4 -40 Q10 -52 26 -44 Q30 -36 36 -30" stroke={INK} strokeWidth={1.3} fill="none" /></g>,
				strands: ['M-26 -62 Q-10 -70 6 -66', 'M-4 -72 Q16 -70 30 -58', 'M10 -60 Q22 -52 28 -42', 'M-30 -48 Q-22 -52 -12 -50', 'M14 -46 Q16 -36 13 -27'],
				side: 'M-36 -18 L-36 -4 Q-35 2 -33 -2 L-33 -16 Z'};
		}
		case 'ad11': return {
			front: smooth(([[-37, -16], [-41, -34], [-36, -50], [-26, -60], [-14, -66], [0, -68], [14, -67], [27, -61], [37, -50], [42, -34], [39, -16], [35, -28], [28, -36], [20, -33], [14, -38], [6, -34], [-2, -38], [-10, -34], [-18, -37], [-26, -32], [-33, -24]]), true, 0.7),
			extra: <g>{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return <circle key={i} cx={f(Math.cos(a) * 36)} cy={f(-42 + Math.sin(a) * 24)} r={8.5 - Math.abs(i - 4) * 0.4} fill={c} stroke={INK} strokeWidth={1.3} />; })}<path d={smooth([[-28, -46], [-8, -60], [12, -60], [30, -48], [30, -36], [14, -40], [-4, -36], [-20, -42]], true, 0.6)} fill={c} /></g>,
			strands: ['M-28 -52 q6 -6 12 -2', 'M-8 -60 q6 -6 12 -2', 'M12 -58 q6 -6 12 -1', 'M-18 -44 q5 -5 10 -1', 'M4 -48 q5 -5 10 -1', 'M22 -46 q5 -5 9 0']};
		case 'bro': return {
			front: smooth([[-38, -16], [-40, -40], [-32, -56], [-14, -64], [8, -65], [28, -58], [38, -44], [39, -18], [35, -30], [27, -38], [12, -41], [-2, -40], [-16, -38], [-27, -35], [-33, -26]], true, 0.5),
			strands: ['M-14 -62 Q-2 -52 10 -42', 'M-24 -56 Q-18 -48 -10 -40', 'M6 -62 Q20 -54 28 -42']};
		case 'fia': return {
			front: smooth([[-36, -16], [-38, -40], [-28, -58], [-6, -67], [18, -66], [34, -57], [40, -40], [38, -16], [34, -30], [24, -42], [8, -46], [-8, -45], [-20, -41], [-28, -34], [-33, -24]], true, 0.5),
			strands: ['M-6 -64 Q12 -60 30 -46', 'M-20 -58 Q-2 -54 18 -48', 'M-30 -46 Q-22 -48 -12 -46']};
		case 'sis': return {
			back: smooth(wav([[-38, -50], [-46, -20], [-48, 20], [-50, 80], [-51, 140], [-49, 202], [0, 208], [49, 202], [51, 140], [50, 80], [48, 20], [46, -20], [38, -50], [0, -64]], sw, 40, 160), true, 0.4),
			front: smooth(wav([[0, -64], [-20, -60], [-36, -46], [-43, -20], [-43, 20], [-43, 80], [-41, 150], [-31, 152], [-30, 80], [-31, 20], [-29, -10], [-22, -32], [-9, -44], [0, -46], [9, -44], [22, -32], [29, -10], [31, 20], [30, 80], [31, 152], [41, 150], [43, 80], [43, 20], [43, -20], [36, -46], [20, -60]], sw, 40, 120), true, 0.35),
			strands: ['M-3 -60 Q-18 -50 -26 -26', 'M3 -60 Q18 -50 26 -26', 'M-36 0 L-36 140', 'M36 0 L36 140']};
		default: /* cou */ return {
			back: smooth([[-38, -48], [-49, -20], [-52, 15], [-52, 44], [-42, 56], [0, 52], [42, 56], [52, 44], [52, 15], [49, -20], [38, -48], [0, -64]]),
			front: smooth([[-40, -30], [-30, -55], [-8, -64], [16, -63], [36, -51], [45, -28], [47, 6], [50, 40], [43, 54], [37, 40], [35, 10], [31, -12], [21, -25], [6, -29], [-8, -24], [-18, -21], [-28, -23], [-33, -10], [-35, 16], [-38, 42], [-46, 54], [-50, 38], [-48, 4]], true, 0.55),
			strands: ['M16 -60 Q-4 -46 -26 -26', 'M30 -52 Q40 -24 42 20', 'M-38 -10 Q-42 20 -44 46']};
	}
};

/* ───────────────────────── head component ───────────────────────── */
const EXP: Record<Ex, {open: number; happy?: boolean; inner: number; lift: number; look?: P}> = {
	neutral: {open: 1, inner: 0, lift: 0}, smile: {open: 0.92, inner: 0, lift: 0.5}, laugh: {open: 1, happy: true, inner: 0, lift: 1.5},
	sad: {open: 0.78, inner: 4, lift: 0, look: [0, 0.4]}, cry: {open: 0.7, inner: 5, lift: 0, look: [0, 0.3]}, worried: {open: 0.95, inner: 4.5, lift: 1},
	surprised: {open: 1.18, inner: 1, lift: 4.5}, shocked: {open: 1.25, inner: 2.5, lift: 6}, serious: {open: 0.85, inner: -2.2, lift: -0.5},
	tender: {open: 0.72, inner: 1.2, lift: 0.2, look: [0, 0.25]}, sleep: {open: 0, inner: 0, lift: -0.5}, kiss: {open: 0, inner: 1.5, lift: 0.5}, calm: {open: 0.88, inner: 0, lift: 0},
};

export const Head: React.FC<{face: Face; st?: HeadState; female?: boolean; layer?: 'all' | 'back' | 'front'; noHair?: boolean}> = ({face, st = {}, female = false, layer = 'all', noHair = false}) => {
	const {ex = 'neutral', t = 0, talk = 0, blink = 0, tear = 0, sway = 0} = st;
	const E = EXP[ex];
	const look: P = st.look || E.look || [0, 0];
	const open = Math.max(0, E.open * (1 - blink));
	const c = face.contour, e = face.eye;
	const skin = face.skin, skinSh = shade(skin, -0.14);
	const H = hairOf(face.hair, sway, face.hairC);
	const hc = face.hairC, hcHi = shade(hc, 0.22), hcSh = shade(hc, -0.3);
	const cpts = contourPts(c).map((p) => turnPt(p, t));
	const contour = smooth(cpts, true, 0.62);
	const dx = 10 * t; // feature shift
	const sxN = 1 - 0.28 * Math.max(0, t), sxF = 1 - 0.28 * Math.max(0, -t);
	const exL = -e.x * (1 - 0.12 * Math.abs(t)) + dx - 1.5 * Math.max(0, t), exR = e.x * (1 - 0.12 * Math.abs(t)) + dx + 1.5 * Math.max(0, -t);
	const earL = turnPt([-c.tw - 1, face.ear], t), earR = turnPt([c.tw + 1, face.ear], t);
	const showEarL = t < 0.45, showEarR = t > -0.45;
	const backHair = !noHair && H.back && <g transform={`translate(${f(-3 * t)},0)`}><path d={H.back} fill={hcSh} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" /></g>;
	if (layer === 'back') return <>{backHair}</>;
	const ear = (p: P, s: number) => <g>
		<path d={`M${f(p[0])} ${f(p[1] - 9)} q${f(s * 9)} ${f(-3)} ${f(s * 8)} ${f(9)} q${f(-s * 1)} ${f(9)} ${f(-s * 7)} ${f(9)} Z`} fill={skin} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
		<path d={`M${f(p[0] + s * 2)} ${f(p[1] - 4)} q${f(s * 4)} ${f(0)} ${f(s * 3)} ${f(6)}`} stroke={skinSh} strokeWidth={1.4} fill="none" />
		{face.earring && <circle cx={p[0] + s * 3} cy={p[1] + 10} r={2.4} fill="none" stroke="#d4a23c" strokeWidth={1.4} />}
	</g>;
	const id = `hc${face.hair}${Math.round(t * 100)}`;
	return (<g>
		{layer === 'all' && backHair}
		{showEarL && ear(earL, -1)}{showEarR && ear(earR, 1)}
		<defs><clipPath id={id}><path d={contour} /></clipPath></defs>
		<path d={contour} fill={skin} />
		{/* cel shade: far cheek + under hair */}
		<g clipPath={`url(#${id})`}>
			<path d={`M${f(c.cw * 0.45 + dx * 1.4)} -40 Q${f(c.cw * 1.05 + dx)} ${f(c.cy)} ${f(c.chw * 0.6 + dx)} ${f(c.chy + 4)} L80 80 L80 -60 Z`} fill={skinSh} opacity={0.55} />
			<path d={`M-60 ${f(c.crown)} L60 ${f(c.crown)} L60 -34 Q0 -26 -60 -34 Z`} fill={shade(skin, -0.2)} opacity={0.25} />
			{face.beard && <path d={smooth([[-c.jw - 4, -2], [-c.jw + 1, 18], [-c.chw - 4, c.chy - 2], [0, c.chy + 6], [c.chw + 4, c.chy - 2], [c.jw - 1, 18], [c.jw + 4, -2], [c.jw - 4, 10], [12, face.mouth.y - 5], [0, face.mouth.y - 4.5], [-12, face.mouth.y - 5], [-c.jw + 4, 10]].map((p) => turnPt(p as P, t)), true, 0.5)} fill={face.beard} opacity={0.5} />}
			{face.beard && Array.from({length: 26}, (_, i) => <circle key={i} cx={f(((i * 37) % 52) - 26 + dx * 0.6)} cy={f(c.chy - 4 - ((i * 23) % 26))} r={0.9} fill={shade(face.beard, -0.3)} opacity={0.6} />)}
		</g>
		<path d={contour} fill="none" stroke={INK} strokeWidth={1.7} strokeLinejoin="round" />
		{!noHair && H.side && <path d={H.side} fill={hc} transform={`translate(${f(-2 * t)},0)`} />}
		{face.blush && <g opacity={face.blush}><ellipse cx={exL - 3} cy={e.y + 15} rx={7} ry={3.8} fill="#f08a80" opacity={0.2} /><ellipse cx={exR + 3} cy={e.y + 15} rx={7 * (1 - 0.2 * Math.max(0, t))} ry={3.8} fill="#f08a80" opacity={0.2} /></g>}
		<EyeG e={e} side={-1} x={exL} y={e.y} sx={sxF} open={open} happy={!!E.happy} look={look} up={0} skin={skin} />
		<EyeG e={e} side={1} x={exR} y={e.y} sx={sxN} open={open} happy={!!E.happy} look={look} up={0} skin={skin} />
		<BrowG b={face.brow} x={exL} y={e.y - face.brow.dy} side={-1} sx={sxF} inner={E.inner} lift={E.lift} />
		<BrowG b={face.brow} x={exR} y={e.y - face.brow.dy} side={1} sx={sxN} inner={E.inner} lift={E.lift} />
		<g transform={`translate(0,${f(e.y)})`}><NoseG n={face.nose} x={dx * 1.25} skin={skin} t={t} /></g>
		{face.beard && <path d={`M${f(dx - face.mouth.w * 0.62)} ${f(face.mouth.y - 3)} Q${f(dx)} ${f(face.mouth.y - 8.5)} ${f(dx + face.mouth.w * 0.62)} ${f(face.mouth.y - 3)} Q${f(dx)} ${f(face.mouth.y - 5)} ${f(dx - face.mouth.w * 0.62)} ${f(face.mouth.y - 3)} Z`} fill={face.beard} opacity={0.75} stroke={shade(face.beard, -0.3)} strokeWidth={0.6} />}
		<MouthG m={face.mouth} x={dx * 1.15} ex={ex} talk={talk} skin={skin} female={female} />
		{tear > 0 && <g opacity={clamp(tear * 1.5)}>
			<path d={`M${f(exL + 3)} ${f(e.y + 6 + tear * 14)} q-2.6 4 0 5.6 q2.6 -1.6 0 -5.6 Z`} fill="#bfe3ff" stroke="#7fb4dc" strokeWidth={0.8} />
			<path d={`M${f(exL + 2)} ${f(e.y + 5)} L${f(exL + 3)} ${f(e.y + 5 + tear * 14)}`} stroke="#bfe3ff" strokeWidth={1.6} opacity={0.7} />
			<path d={`M${f(exL - e.w * 0.9)} ${f(e.y + 2)} Q${f(exL)} ${f(e.y + 6)} ${f(exL + e.w * 0.9)} ${f(e.y + 2)}`} stroke="#bfe3ff" strokeWidth={1.4} fill="none" opacity={0.8} />
			<path d={`M${f(exR - e.w * 0.9)} ${f(e.y + 2)} Q${f(exR)} ${f(e.y + 6)} ${f(exR + e.w * 0.9)} ${f(e.y + 2)}`} stroke="#bfe3ff" strokeWidth={1.4} fill="none" opacity={0.8} />
		</g>}
		{/* front hair */}
		{!noHair && <g transform={`translate(${f(3 * t)},0)`}>
			<path d={H.front} fill={hc} stroke={INK} strokeWidth={1.7} strokeLinejoin="round" />
			<g opacity={0.55}>{(H.strands || []).map((d, i) => <path key={i} d={d} stroke={i % 2 ? hcSh : hcHi} strokeWidth={1.5} fill="none" strokeLinecap="round" />)}</g>
			{H.extra}
		</g>}
	</g>);
};

/* ───────────────────────── cast faces ───────────────────────── */
const SH_HAIR = '#6e3b22';
const shamsFace = (age: 8 | 10 | 14 | 17): Face => {
	const kid = age <= 10;
	const k = age === 8 ? 0 : age === 10 ? 0.3 : age === 14 ? 0.75 : 1;
	const L = (a: number, b: number) => a + (b - a) * k;
	return {
		skin: '#f6d6bc', hair: age === 8 ? 'sh8' : age === 10 ? 'sh10' : age === 14 ? 'sh14' : 'sh17', hairC: SH_HAIR, earring: age === 17,
		contour: {tw: L(36, 33), cw: L(37, 33.5), cy: L(10, 7), jw: L(29, 24.5), jy: L(30, 31), chw: L(12, 8.5), chy: L(41, 47), crown: L(-62, -60), cran: L(40, 37)},
		eye: {x: L(16, 15.5), y: L(6, 2), w: L(10, 9.4), h: L(8, 7), shape: 'round', iris: '#5a3019', r: L(6.4, 5.8), lash: 1},
		brow: {dy: L(15, 15), th: L(2.3, 2.2), arch: 3.2, len: L(15, 16), tilt: -0.5, c: '#5a2e1a'},
		nose: kid ? 'kid' : 'button', mouth: {y: L(28, 32), w: L(14, 15), lip: '#c8706c'}, ear: L(14, 10), blush: kid ? 1 : 0.8, neck: L(13, 12),
	};
};
const adamFace = (age: 11 | 17 | 20): Face => {
	const k = age === 11 ? 0 : age === 17 ? 0.8 : 1;
	const L = (a: number, b: number) => a + (b - a) * k;
	return {
		skin: '#efc6a0', hair: age === 11 ? 'ad11' : age === 17 ? 'ad17' : 'ad20', hairC: '#1f1c22',
		contour: {tw: L(35, 31), cw: L(36, 31), cy: L(10, 4), jw: L(30, 26.5), jy: L(30, 33), chw: L(12, 10.5), chy: L(40, 49), crown: L(-62, -60), cran: L(38, 35)},
		eye: {x: L(15, 14.5), y: L(5, 0), w: L(9.6, 9.4), h: L(7.2, 5.6), shape: 'almond', iris: '#3b2418', r: L(5.8, 5), lash: 0},
		brow: {dy: L(13, 11.5), th: L(3.4, 4), arch: 1.6, len: L(16, 18), tilt: 0.3, c: '#1f1a1c'},
		nose: age === 11 ? 'kid' : 'straight', mouth: {y: L(28, 35), w: L(15, 17)}, ear: L(12, 9), neck: L(12, 14),
	};
};
export const FACES: Record<string, Face> = {
	shams8: shamsFace(8), shams10: shamsFace(10), shams14: shamsFace(14), shams17: shamsFace(17),
	adam11: adamFace(11), adam17: adamFace(17), adam20: adamFace(20),
	bro: {skin: '#eec39e', hair: 'bro', hairC: '#5a3a24',
		contour: {tw: 37, cw: 39, cy: 8, jw: 36, jy: 30, chw: 19, chy: 44, crown: -60, cran: 39},
		eye: {x: 16, y: 1, w: 7.6, h: 5, shape: 'small', iris: '#4a3020', r: 4.4, lash: 0},
		brow: {dy: 12, th: 4.4, arch: 3.4, len: 17, tilt: 0, c: '#3e2818'}, nose: 'broad', mouth: {y: 35, w: 19}, ear: 9, neck: 17},
	bro12: {skin: '#eec39e', hair: 'bro', hairC: '#5a3a24',
		contour: {tw: 38, cw: 40, cy: 10, jw: 35, jy: 30, chw: 18, chy: 41, crown: -62, cran: 40},
		eye: {x: 16.5, y: 5, w: 8.4, h: 6, shape: 'small', iris: '#4a3020', r: 5, lash: 0},
		brow: {dy: 13, th: 3.8, arch: 3.4, len: 16, tilt: 0, c: '#3e2818'}, nose: 'kid', mouth: {y: 30, w: 17}, ear: 12, neck: 13},
	fiance: {skin: '#e9bf98', hair: 'fia', hairC: '#4a2e1e', beard: '#6e4a34',
		contour: {tw: 34, cw: 34, cy: 6, jw: 33, jy: 33, chw: 17, chy: 49, crown: -60, cran: 36},
		eye: {x: 15, y: 0, w: 8.8, h: 5.4, shape: 'hooded', iris: '#4a2e1e', r: 4.8, lash: 0},
		brow: {dy: 12.5, th: 3.2, arch: 1.2, len: 16, tilt: 0.6, c: '#3a2416'}, nose: 'round', mouth: {y: 36, w: 18}, ear: 9, neck: 16},
	sister: {skin: '#f4d2b6', hair: 'sis', hairC: '#19171b',
		contour: {tw: 32, cw: 32.5, cy: 8, jw: 25, jy: 32, chw: 9, chy: 47, crown: -60, cran: 35},
		eye: {x: 14, y: 1, w: 9, h: 6.2, shape: 'soft', iris: '#2e1d16', r: 5, lash: 1},
		brow: {dy: 13.5, th: 1.9, arch: 1.4, len: 15, tilt: -0.2, c: '#1e1a1c'}, nose: 'small', mouth: {y: 33, w: 14, lip: '#c56670'}, ear: 9, blush: 0.6, neck: 13},
	cousin: {skin: '#ecc4a2', hair: 'cou', hairC: '#1d191b',
		contour: {tw: 35, cw: 36, cy: 10, jw: 29, jy: 30, chw: 12, chy: 44, crown: -60, cran: 37},
		eye: {x: 15, y: 1, w: 9.2, h: 6.6, shape: 'cat', iris: '#3a2418', r: 5.2, lash: 1},
		brow: {dy: 14, th: 2.6, arch: 2.6, len: 15, tilt: -0.8, c: '#211b1c'}, nose: 'small', mouth: {y: 32, w: 16, lip: '#c96a6a'}, ear: 10, blush: 0.6, neck: 13},
};
