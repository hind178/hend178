// «البنية اللي لعبت وياها» — sets. Vertical world 1080×1920 (extra margin for camera moves).
// Corr: one-point-perspective hospital corridor (depth for far-away figures). Front: the hospital at night —
// lit entrance (x≈540) and the garden with benches and lamps further right (x≈1500–2200).
import React from 'react';
import {rnd} from '../kit';
import {L} from '../zahraa/Common';

/* ---------- corridor ---------- */
export const VPX = 540, FAR_T = 760, FAR_B = 1080, FAR_L = 410, FAR_R = 670;
/** character scale for a figure standing at floor height y in the corridor */
export const depthS = (y: number) => Math.max(0.12, (y - 1000) / 800);
const wallTop = (x: number, side: -1 | 1) => side < 0 ? -200 + (x + 1000) * ((FAR_T + 200) / (FAR_L + 1000)) : -200 + (2080 - x) * ((FAR_T + 200) / (2080 - FAR_R));
const wallBot = (x: number, side: -1 | 1) => side < 0 ? 2300 - (x + 1000) * ((2300 - FAR_B) / (FAR_L + 1000)) : 2300 - (2080 - x) * ((2300 - FAR_B) / (2080 - FAR_R));

export const Corr: React.FC<{t: number; m?: 'night' | 'warm'; chairs?: boolean}> = ({t, m = 'night', chairs = false}) => {
	const P = m === 'night'
		? {wall: '#dbe4e0', wall2: '#cbd7d2', dado: '#a9c3bb', floor: '#c4cbc6', floor2: '#b3bab5', ceil: '#e9eeec', door: '#9fb6ae', win: '#1d2a48', light: '#f4fbff'}
		: {wall: '#ebe3d4', wall2: '#ddd3c2', dado: '#c9b99a', floor: '#cfc5b4', floor2: '#bfb4a2', ceil: '#f3eee4', door: '#b9a07e', win: '#1d2a48', light: '#fff6e2'};
	const band = (side: -1 | 1, f0: number, f1: number, c: string) => {
		const xn = side < 0 ? -1000 : 2080, xf = side < 0 ? FAR_L : FAR_R;
		const y = (x: number, f: number) => L(wallBot(x, side), wallTop(x, side), f);
		return <path d={`M${xn},${y(xn, f0)} L${xf},${y(xf, f0)} L${xf},${y(xf, f1)} L${xn},${y(xn, f1)} Z`} fill={c} />;
	};
	const door = (side: -1 | 1, x0: number, x1: number, key: string) => {
		const y = (x: number, f: number) => L(wallBot(x, side), wallTop(x, side), f);
		return <g key={key}>
			<path d={`M${x0},${y(x0, 0)} L${x1},${y(x1, 0)} L${x1},${y(x1, 0.5)} L${x0},${y(x0, 0.5)} Z`} fill={P.door} />
			<path d={`M${x0 + (x1 - x0) * 0.12},${y(x0, 0.06)} L${x1 - (x1 - x0) * 0.12},${y(x1, 0.06)} L${x1 - (x1 - x0) * 0.12},${y(x1, 0.44)} L${x0 + (x1 - x0) * 0.12},${y(x0, 0.44)} Z`} fill="#000" opacity={0.07} />
			<circle cx={x0 + (x1 - x0) * (side < 0 ? 0.82 : 0.18)} cy={y(x0 + (x1 - x0) * 0.82, 0.24)} r={Math.abs(x1 - x0) * 0.04} fill="#e8e6de" />
		</g>;
	};
	// ceiling lights recede toward the vanishing point
	const lights = [0, 1, 2, 3, 4, 5, 6].map((i) => {const d = 1 / (1 + i * 0.85); return {y: L(FAR_T - 10, -60, d), hw: L(26, 300, d), hh: L(4, 40, d), fy: L(FAR_B + 6, 2150, d), fw: L(30, 420, d)};});
	return (<g>
		<rect x={-1500} y={-400} width={4100} height={3000} fill={P.wall} />
		{/* ceiling */}
		<path d={`M-1000,-200 L2080,-200 L${FAR_R},${FAR_T} L${FAR_L},${FAR_T} Z`} fill={P.ceil} />
		{/* walls */}
		<path d={`M-1000,-200 L${FAR_L},${FAR_T} L${FAR_L},${FAR_B} L-1000,2300 Z`} fill={P.wall} />
		<path d={`M2080,-200 L${FAR_R},${FAR_T} L${FAR_R},${FAR_B} L2080,2300 Z`} fill={P.wall2} />
		{band(-1, 0, 0.34, P.dado)}{band(1, 0, 0.34, P.dado)}
		{band(-1, 0.34, 0.36, '#ffffff')}{band(1, 0.34, 0.36, '#ffffff')}
		{/* floor */}
		<path d={`M${FAR_L},${FAR_B} L${FAR_R},${FAR_B} L2080,2300 L-1000,2300 Z`} fill={P.floor} />
		{[0.12, 0.3, 0.5, 0.7, 0.88].map((f) => <line key={f} x1={L(FAR_L, FAR_R, f)} y1={FAR_B} x2={L(-1000, 2080, f)} y2={2300} stroke={P.floor2} strokeWidth={3} />)}
		{[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {const d = 1 / (1 + i * 0.55); const y = L(FAR_B, 2300, d); const xl = L(FAR_L, -1000, d), xr = L(FAR_R, 2080, d); return <line key={i} x1={xl} y1={y} x2={xr} y2={y} stroke={P.floor2} strokeWidth={2} />;})}
		{/* doors on both walls */}
		{door(-1, -820, -560, 'l1')}{door(-1, -120, 60, 'l2')}{door(-1, 240, 320, 'l3')}
		{door(1, 1640, 1900, 'r1')}{door(1, 1020, 1200, 'r2')}{door(1, 760, 840, 'r3')}
		{/* far end: window onto the night */}
		<rect x={FAR_L} y={FAR_T} width={FAR_R - FAR_L} height={FAR_B - FAR_T} fill={P.wall2} />
		<rect x={FAR_L + 50} y={FAR_T + 50} width={FAR_R - FAR_L - 100} height={150} fill={P.win} />
		<line x1={VPX} y1={FAR_T + 50} x2={VPX} y2={FAR_T + 200} stroke={P.wall} strokeWidth={6} />
		{Array.from({length: 7}).map((_, i) => <circle key={i} cx={FAR_L + 60 + rnd(i, 3) * 140} cy={FAR_T + 60 + rnd(i, 4) * 120} r={1.6} fill="#fff" opacity={0.7} />)}
		<rect x={FAR_L} y={FAR_B - 8} width={FAR_R - FAR_L} height={8} fill={P.floor2} />
		{chairs && [0, 1, 2].map((i) => {const x = L(1500, 1080, i / 2.2), y = L(1780, 1460, i / 2.2), s = depthS(y) * 1.0; return <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
			<rect x={-70} y={-360} width={140} height={190} rx={18} fill="#5d8c8e" /><rect x={-74} y={-200} width={148} height={40} rx={12} fill="#4f7a7c" />
			<rect x={-60} y={-160} width={10} height={160} fill="#8a9494" /><rect x={50} y={-160} width={10} height={160} fill="#8a9494" /></g>;})}
		{/* lights + their pools on the floor */}
		{lights.map((l, i) => <g key={i}>
			<ellipse cx={VPX} cy={l.fy} rx={l.fw} ry={l.fw * 0.12} fill="#fff" opacity={0.22} />
			<rect x={VPX - l.hw} y={l.y - l.hh} width={l.hw * 2} height={l.hh * 2} rx={l.hh * 0.4} fill={P.light} />
		</g>)}
		<rect x={-1500} y={-400} width={4100} height={3000} fill={P.light} opacity={0.03 + 0.012 * Math.sin(t * 11)} />
	</g>);
};

/* ---------- hospital at night: entrance + garden ---------- */
const Lamp: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (<g>
	<ellipse cx={x} cy={y + 6} rx={260} ry={46} fill="#ffd98a" opacity={0.14} />
	<rect x={x - 7} y={y - 520} width={14} height={520} fill="#2c3346" />
	<rect x={x - 22} y={y - 16} width={44} height={20} rx={6} fill="#2c3346" />
	<path d={`M${x - 34},${y - 520} L${x + 34},${y - 520} L${x + 22},${y - 566} L${x - 22},${y - 566} Z`} fill="#2c3346" />
	<rect x={x - 26} y={y - 518} width={52} height={36} rx={6} fill="#ffe6a8" />
	<circle cx={x} cy={y - 500} r={170} fill="#ffd98a" opacity={0.2 + 0.01 * Math.sin(t * 7 + x)} filter="url(#soft)" />
</g>);
const NTree: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M0,0 L-6,-300 M-4,-200 L-70,-300 M-2,-240 L60,-340" stroke="#2a2a36" strokeWidth={24} fill="none" strokeLinecap="round" />
	{[[-90, -360, 130], [50, -420, 140], [-10, -520, 130], [120, -330, 100], [-140, -280, 90]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(t * 0.9 + i) * 4} cy={cy} r={r} fill={i % 2 ? '#24403f' : '#2c4b48'} />)}
</g>);
export const Bench: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-230} y={-400} width={460} height={30} rx={8} fill="#7a5a40" /><rect x={-230} y={-360} width={460} height={30} rx={8} fill="#6e5038" />
	<rect x={-240} y={-250} width={480} height={34} rx={8} fill="#7a5a40" />
	<rect x={-210} y={-216} width={16} height={216} fill="#2c3346" /><rect x={194} y={-216} width={16} height={216} fill="#2c3346" />
	<rect x={-214} y={-400} width={12} height={160} fill="#2c3346" /><rect x={202} y={-400} width={12} height={160} fill="#2c3346" />
</g>);
export const BENCH_X = 1720, BENCH_Y = 1560;

export const Front: React.FC<{t: number}> = ({t}) => (<g>
	<defs><linearGradient id="bntsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1a36" /><stop offset="1" stopColor="#2a3d66" /></linearGradient></defs>
	<rect x={-1500} y={-400} width={4400} height={2000} fill="url(#bntsky)" />
	{Array.from({length: 60}).map((_, i) => <circle key={i} cx={-1400 + rnd(i, 1) * 4200} cy={-300 + rnd(i, 2) * 560} r={1.5 + rnd(i, 3) * 1.6} fill="#fff" opacity={0.4 + 0.3 * Math.sin(t * 2 + i)} />)}
	<circle cx={1900} cy={40} r={70} fill="#f4efd8" /><circle cx={1900} cy={40} r={150} fill="#f4efd8" opacity={0.12} />
	{/* building */}
	<rect x={-1300} y={280} width={2700} height={1000} fill="#3c4a6a" />
	<rect x={-1300} y={250} width={2700} height={40} fill="#33405e" />
	{Array.from({length: 4}).map((_, r) => Array.from({length: 18}).map((_, c) => {const lit = rnd(r * 31 + c, 5) > 0.42; const x = -1240 + c * 148; if (x > 240 && x < 800 && r === 3) return null; return <rect key={r + '-' + c} x={x} y={330 + r * 200} width={96} height={120} rx={4} fill={lit ? (rnd(c, r) > 0.7 ? '#dfe9f2' : '#f3d98e') : '#2a3450'} opacity={lit ? 0.92 : 1} />;}))}
	{/* entrance: canopy + lit glass doors */}
	<rect x={250} y={900} width={580} height={380} fill="#2f3a56" />
	<rect x={290} y={940} width={500} height={340} fill="#fbe7b6" />
	<rect x={290} y={940} width={500} height={340} fill="#fff6dc" opacity={0.5} />
	<line x1={540} y1={940} x2={540} y2={1280} stroke="#8a8f9a" strokeWidth={8} />
	<line x1={415} y1={940} x2={415} y2={1280} stroke="#8a8f9a" strokeWidth={5} /><line x1={665} y1={940} x2={665} y2={1280} stroke="#8a8f9a" strokeWidth={5} />
	<path d="M190,880 L890,880 L850,840 L230,840 Z" fill="#e8ecf2" /><rect x={190} y={880} width={700} height={22} fill="#c6ccd8" />
	<circle cx={540} cy={1100} r={420} fill="#ffe2a0" opacity={0.16} filter="url(#soft)" />
	{/* ground: plaza + garden */}
	<rect x={-1500} y={1280} width={4400} height={1200} fill="#3a4a52" />
	<path d={`M240,1280 L840,1280 L1180,2400 L-100,2400 Z`} fill="#6a7282" />
	{Array.from({length: 9}).map((_, i) => {const d = i / 8; return <line key={i} x1={L(240, -100, d * d)} y1={L(1280, 2400, d * d)} x2={L(840, 1180, d * d)} y2={L(1280, 2400, d * d)} stroke="#5c6474" strokeWidth={3} />;})}
	<path d="M1050,1280 L2900,1280 L2900,2400 L1300,2400 Z" fill="#2e4a46" />
	<path d="M1240,1420 Q1700,1380 2900,1400 L2900,1700 Q1800,1680 1300,1720 Z" fill="#5a6474" opacity={0.85} />
	{Array.from({length: 80}).map((_, i) => <path key={i} d={`M${1100 + rnd(i, 7) * 1800},${1300 + rnd(i, 8) * 1000} l-6,-22 M${1104 + rnd(i, 7) * 1800},${1300 + rnd(i, 8) * 1000} l6,-20`} stroke="#3e5e58" strokeWidth={4} />)}
	{/* hedges */}
	{[-900, -500, 1150].map((x) => <ellipse key={x} cx={x} cy={1300} rx={220} ry={70} fill="#23403c" />)}
	<NTree x={-700} y={1330} s={1.1} t={t} /><NTree x={1280} y={1320} s={1.15} t={t} /><NTree x={2350} y={1330} s={1.25} t={t} />
	<Lamp x={-120} y={1420} t={t} /><Lamp x={1180} y={1430} t={t} /><Lamp x={2140} y={1460} t={t} />
	<Bench x={BENCH_X} y={BENCH_Y} />
</g>);

/** blue night grade with a slightly lifted floor so faces stay readable */
export const NightGrade: React.FC<{a?: number}> = ({a = 1}) => (<>
	<rect x={-1500} y={-1000} width={4400} height={4000} fill="#3b4d86" opacity={0.26 * a} style={{mixBlendMode: 'multiply'}} />
	<rect x={-1500} y={-1000} width={4400} height={4000} fill="#9fb4e8" opacity={0.08 * a} style={{mixBlendMode: 'screen'}} />
</>);
