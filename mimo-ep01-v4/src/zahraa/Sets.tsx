// Painted sets for «زهراء» (vertical 1080×1920 world; floor line ≈ y 1450). Every set takes a mood palette.
import React from 'react';
import {rnd} from '../kit';
import {Img, staticFile} from 'remotion';

/* painted plates: the watercolour-filtered static part of every set is rendered once (ZPlate) and reused as an image */
export const PlateCtx = React.createContext(false); // true while baking plates
export const PLATE = {x: -1000, y: -100, w: 3080, h: 2200, sc: 1.4};
export const Plate: React.FC<{name: string; children: React.ReactNode}> = ({name, children}) => {
	const baking = React.useContext(PlateCtx);
	if (baking) return <g filter="url(#wc)">{children}</g>;
	return <image href={staticFile(`zplates/${name}.png`)} x={PLATE.x} y={PLATE.y} width={PLATE.w} height={PLATE.h} />;
};
export const Dyn: React.FC<{children: React.ReactNode}> = ({children}) => (React.useContext(PlateCtx) ? null : <>{children}</>);


export type Mood = 'warm' | 'ill' | 'loss' | 'mem' | 'night';
export type P = {wall: string; wall2: string; floor: string; floor2: string; trim: string; light: string; sky: string; sky2: string; rug: string; rug2: string; cush: string; cush2: string; wood: string; wood2: string; shade: string; lightA: number};
export const PAL: Record<Mood, P> = {
	warm: {wall: '#efdcbc', wall2: '#e4c99f', floor: '#c99a6a', floor2: '#b7875a', trim: '#a9784f', light: '#fff1c6', sky: '#cfe3ee', sky2: '#f6e2b5', rug: '#a3443a', rug2: '#d9a35a', cush: '#b8563f', cush2: '#e2b46a', wood: '#8a5a3a', wood2: '#6e452b', shade: '#7a5040', lightA: 0.55},
	mem: {wall: '#f4ddb0', wall2: '#ebc98e', floor: '#d6a468', floor2: '#c48f55', trim: '#b4844f', light: '#fff0bf', sky: '#fde7b8', sky2: '#ffd98e', rug: '#b5503c', rug2: '#e8b860', cush: '#c4603e', cush2: '#efc074', wood: '#94613a', wood2: '#774b2c', shade: '#8a5a3a', lightA: 0.7},
	ill: {wall: '#ddd3c0', wall2: '#cfc3ad', floor: '#a99a84', floor2: '#978872', trim: '#8f846f', light: '#f2ecdc', sky: '#d9dfdf', sky2: '#e6e2d6', rug: '#7f5a4c', rug2: '#a8986c', cush: '#8a6a58', cush2: '#b3a37c', wood: '#77634f', wood2: '#5f4e3e', shade: '#6a6250', lightA: 0.3},
	loss: {wall: '#c3cbd1', wall2: '#b1bbc3', floor: '#8a8f94', floor2: '#7a8086', trim: '#727a82', light: '#e4ecf2', sky: '#c9d6e0', sky2: '#dde4ea', rug: '#6b5a5c', rug2: '#8f8a86', cush: '#6f6a70', cush2: '#99949a', wood: '#6a6460', wood2: '#57524f', shade: '#4f5866', lightA: 0.25},
	night: {wall: '#5a5a74', wall2: '#4b4b64', floor: '#45455a', floor2: '#3b3b4e', trim: '#3a3a4e', light: '#ffd9a0', sky: '#1c2440', sky2: '#2c3556', rug: '#5a3a44', rug2: '#7a6a5a', cush: '#5e4650', cush2: '#7c6a62', wood: '#4a3a34', wood2: '#3a2e2a', shade: '#2a2a3a', lightA: 0.35},
};

export const SetDefs: React.FC = () => (<defs>
	<filter id="wc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves={2} seed={4} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={7} /></filter>
	<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={18} /></filter>
	<filter id="soft6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={6} /></filter>
	<filter id="bokeh" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
	<radialGradient id="zvig" cx="50%" cy="46%" r="72%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="1" /></radialGradient>
</defs>);

/* plaster wall blotches */
export const Plaster: React.FC<{x: number; y: number; w: number; h: number; c: string; seed?: number}> = ({x, y, w, h, c, seed = 1}) => (<g opacity={0.35}>
	{Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={x + rnd(i, seed) * w} cy={y + rnd(i, seed + 1) * h} rx={60 + rnd(i, seed + 2) * 160} ry={40 + rnd(i, seed + 3) * 120} fill={c} filter="url(#soft)" />)}
</g>);

export const Shaft: React.FC<{x1: number; x2: number; y: number; dx: number; len: number; c: string; a: number; t: number}> = ({x1, x2, y, dx, len, c, a, t}) => (
	<path d={`M${x1},${y} L${x2},${y} L${x2 + dx},${y + len} L${x1 + dx - 60},${y + len} Z`} fill={c} opacity={a * (0.85 + 0.15 * Math.sin(t * 0.7))} filter="url(#soft)" style={{mixBlendMode: 'screen'}} />
);
export const Dust: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; c?: string; a?: number}> = ({t, x, y, w, h, n = 30, c = '#fff6dc', a = 0.7}) => (<g>
	{Array.from({length: n}).map((_, i) => {
		const px = x + ((rnd(i, 1) * w + Math.sin(t * 0.3 + i) * 30 + t * 6 * (rnd(i, 4) - 0.3)) % w + w) % w;
		const py = y + ((rnd(i, 2) * h - t * (6 + rnd(i, 3) * 10)) % h + h) % h;
		return <circle key={i} cx={px} cy={py} r={1.5 + rnd(i, 5) * 3} fill={c} opacity={a * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.8 + i)))} />;
	})}
</g>);

export const Window: React.FC<{x: number; y: number; w: number; h: number; p: P; t: number; arch?: boolean; palms?: boolean}> = ({x, y, w, h, p, t, arch = true, palms = true}) => {
	const top = arch ? `M${x},${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2}` : `M${x},${y} L${x + w},${y}`;
	const d = `${top} L${x + w},${y + h} L${x},${y + h} Z`;
	return (<g>
		<path d={d} fill={p.trim} transform={`translate(-16,-16) scale(1)`} opacity={0} />
		<clipPath id={`win${x}${y}`}><path d={d} /></clipPath>
		<path d={d} fill={p.sky} />
		<g clipPath={`url(#win${x}${y})`}>
			<rect x={x} y={y + h * 0.45} width={w} height={h * 0.55} fill={p.sky2} opacity={0.7} />
			{palms && <g opacity={0.55}>
				<path d={`M${x + w * 0.75},${y + h} Q${x + w * 0.72},${y + h * 0.6} ${x + w * 0.78},${y + h * 0.3}`} stroke={p.shade} strokeWidth={14} fill="none" />
				{[-70, -30, 10, 50, 90, 130].map((a, i) => <path key={i} d={`M${x + w * 0.78},${y + h * 0.3} q${Math.cos(rad(a - 90)) * 90},${Math.sin(rad(a - 90)) * 50 + 30} ${Math.cos(rad(a - 90)) * 150 + Math.sin(t + i) * 3},${Math.sin(rad(a - 90)) * 70 + 80}`} stroke={p.shade} strokeWidth={10} fill="none" strokeLinecap="round" />)}
				<rect x={x} y={y + h * 0.82} width={w} height={h * 0.2} fill={p.shade} opacity={0.5} />
			</g>}
		</g>
		<path d={d} fill="none" stroke={p.trim} strokeWidth={18} />
		<line x1={x + w / 2} y1={y + (arch ? w * 0.1 : 0)} x2={x + w / 2} y2={y + h} stroke={p.trim} strokeWidth={10} />
		<line x1={x} y1={y + h * 0.55} x2={x + w} y2={y + h * 0.55} stroke={p.trim} strokeWidth={10} />
		<rect x={x - 30} y={y + h} width={w + 60} height={22} rx={6} fill={p.trim} />
	</g>);
};
const rad = (d: number) => (d * Math.PI) / 180;
export const Curtain: React.FC<{x: number; y: number; h: number; w: number; c: string; c2: string; t: number; side: 1 | -1}> = ({x, y, h, w, c, c2, t, side}) => (<g>
	<path d={`M${x},${y} L${x + w * side},${y} Q${x + w * 0.6 * side + Math.sin(t * 0.8) * 6},${y + h * 0.5} ${x + w * 0.8 * side},${y + h} L${x},${y + h} Z`} fill={c} />
	{[0.25, 0.5, 0.75].map((f, i) => <path key={i} d={`M${x + w * f * side},${y} Q${x + w * f * 0.8 * side + Math.sin(t * 0.8 + i) * 4},${y + h * 0.5} ${x + w * f * side},${y + h}`} stroke={c2} strokeWidth={8} fill="none" opacity={0.6} />)}
</g>);

export const Floor: React.FC<{p: P; y?: number}> = ({p, y = 1450}) => (<g>
	<rect x={-900} y={y} width={2900} height={1400} fill={p.floor} />
	{Array.from({length: 16}).map((_, i) => <line key={i} x1={-900 + i * 190} y1={y} x2={-2200 + i * 330} y2={y + 1300} stroke={p.floor2} strokeWidth={5} opacity={0.6} />)}
	{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-900} y1={y + 60 + i * i * 55} x2={2000} y2={y + 60 + i * i * 55} stroke={p.floor2} strokeWidth={4} opacity={0.4} />)}
	<rect x={-900} y={y - 26} width={2900} height={30} fill={p.trim} />
</g>);

/* ---------------- living room (salon) ---------------- */
export const LivingRoom: React.FC<{t: number; m: Mood; momSpot?: boolean}> = ({t, m}) => {
	const p = PAL[m];
	return (<g>
		<Plate name={`living_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={p.wall2} />
			<rect x={-900} y={1060} width={2900} height={16} fill={p.trim} opacity={0.6} />
			<Window x={560} y={330} w={380} h={620} p={p} t={t} />
			<Curtain x={540} y={300} h={760} w={150} c={m === 'loss' ? '#8c96a6' : '#c9a27a'} c2={m === 'loss' ? '#77818f' : '#b08860'} t={t} side={-1} />
			<Curtain x={960} y={300} h={760} w={150} c={m === 'loss' ? '#8c96a6' : '#c9a27a'} c2={m === 'loss' ? '#77818f' : '#b08860'} t={t + 1} side={1} />
			{/* framed calligraphy-like ornament + shelf */}
			<rect x={80} y={430} width={300} height={190} rx={6} fill={p.wood} /><rect x={96} y={446} width={268} height={158} fill={p.wall2} />
			<path d="M120,540 q40,-60 80,0 t80,0 t60,-20" stroke={p.wood2} strokeWidth={6} fill="none" opacity={0.6} />
			<rect x={-300} y={760} width={360} height={18} fill={p.wood} /><ellipse cx={-200} cy={720} rx={34} ry={44} fill={p.cush} /><rect x={-80} y={700} width={60} height={60} rx={8} fill={p.cush2} />
			<Floor p={p} />
			{/* floor cushions along the wall (mfarish) */}
			<rect x={-700} y={1280} width={1180} height={150} rx={30} fill={p.cush} />
			<rect x={-700} y={1180} width={1180} height={130} rx={36} fill={p.cush2} />
			{[-560, -300, -40, 220].map((x) => <rect key={x} x={x} y={1196} width={200} height={110} rx={30} fill={p.cush} opacity={0.6} />)}
			<rect x={1160} y={1280} width={900} height={150} rx={30} fill={p.cush} /><rect x={1160} y={1180} width={900} height={130} rx={36} fill={p.cush2} />
			{/* rug */}
			<ellipse cx={540} cy={1660} rx={620} ry={170} fill={p.rug} />
			<ellipse cx={540} cy={1660} rx={560} ry={140} fill="none" stroke={p.rug2} strokeWidth={14} />
			<ellipse cx={540} cy={1660} rx={420} ry={96} fill="none" stroke={p.rug2} strokeWidth={6} opacity={0.7} />
			{Array.from({length: 12}).map((_, i) => <circle key={i} cx={540 + Math.cos(i / 12 * Math.PI * 2) * 300} cy={1660 + Math.sin(i / 12 * Math.PI * 2) * 66} r={10} fill={p.rug2} opacity={0.8} />)}
		</Plate>
		<Dyn><Shaft x1={600} x2={900} y={420} dx={-380} len={1300} c={p.light} a={p.lightA} t={t} /></Dyn>
		<Dyn><Dust t={t} x={240} y={500} w={600} h={1100} n={26} c={p.light} a={0.6} /></Dyn>
	</g>);
};

/* ---------------- kitchen ---------------- */
export const Kitchen: React.FC<{t: number; m: Mood; steam?: number}> = ({t, m, steam = 1}) => {
	const p = PAL[m];
	return (<g>
		<Plate name={`kitchen_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1200} c={p.wall2} seed={5} />
			{/* tiles */}
			<g opacity={0.5}>{Array.from({length: 13 * 6}).map((_, i) => <rect key={i} x={-700 + (i % 26) * 100} y={880 + Math.floor(i / 26) * 100} width={96} height={96} fill={i % 3 === 0 ? p.sky : p.wall2} />)}</g>
			<Window x={600} y={380} w={360} h={420} p={p} t={t} arch={false} />
			<Curtain x={590} y={370} h={200} w={190} c="#e6d6bc" c2="#cdbb9c" t={t} side={1} />
			<Curtain x={970} y={370} h={200} w={190} c="#e6d6bc" c2="#cdbb9c" t={t} side={-1} />
			{/* shelf + jars + hanging pan */}
			<rect x={-400} y={560} width={720} height={20} fill={p.wood} />
			{[-360, -250, -130, 0, 140].map((x, i) => <g key={x}><rect x={x} y={470} width={80} height={90} rx={12} fill={['#d9b27a', '#a8c0b8', '#e8d2a8', '#b9775a', '#cfd7c0'][i]} /><rect x={x + 6} y={460} width={68} height={18} rx={6} fill={p.wood2} /></g>)}
			<circle cx={-520} cy={700} r={70} fill="#5a4a44" /><rect x={-530} y={560} width={20} height={80} fill="#5a4a44" />
			<Floor p={p} y={1500} />
			{/* counter + cabinets */}
			<rect x={-900} y={1150} width={2900} height={40} fill="#d8cdbb" />
			<rect x={-900} y={1190} width={2900} height={320} fill={p.wood} />
			{[-860, -560, -260, 40, 340, 640, 940, 1240].map((x) => <g key={x}><rect x={x} y={1212} width={270} height={270} rx={8} fill={p.wood2} opacity={0.55} /><rect x={x + 120} y={1330} width={30} height={10} rx={4} fill="#d9b25a" /></g>)}
			{/* stove + pot */}
			<rect x={-160} y={1090} width={420} height={60} rx={8} fill="#3d3a3a" /><ellipse cx={-50} cy={1092} rx={70} ry={10} fill="#222" /><ellipse cx={150} cy={1092} rx={70} ry={10} fill="#222" />
			<g transform="translate(-50,1040)"><rect x={-80} y={-70} width={160} height={110} rx={14} fill="#b8b4ae" /><rect x={-92} y={-78} width={184} height={16} rx={8} fill="#9a958e" /><rect x={-120} y={-50} width={40} height={12} rx={5} fill="#9a958e" /></g>
			{/* sink */}
			<rect x={600} y={1120} width={360} height={40} rx={10} fill="#a9b4b8" /><path d="M770,1120 L770,1040 Q770,1010 800,1010 L830,1010" stroke="#9aa4a8" strokeWidth={12} fill="none" />
		</Plate>
		<Dyn>{steam > 0 && [-90, -50, -10].map((x, i) => <path key={i} d={`M${x},${960} q20,-50 0,-100 q-20,-50 0,-100`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={steam * (0.18 + 0.1 * Math.sin(t * 2 + i))} transform={`translate(${Math.sin(t + i) * 8},${-((t * 40 + i * 30) % 60)})`} filter="url(#soft6)" />)}</Dyn>
		<Dyn><Shaft x1={620} x2={940} y={420} dx={-260} len={900} c={p.light} a={p.lightA * 0.8} t={t} /></Dyn>
	</g>);
};

/* ---------------- mother's bedroom (bed seen from its foot) ---------------- */
export const Bedroom: React.FC<{t: number; m: Mood; lamp?: number}> = ({t, m, lamp = 0}) => {
	const p = PAL[m];
	return (<g>
		<Plate name={`bedroom_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={p.wall2} seed={9} />
			<Window x={-330} y={360} w={340} h={560} p={p} t={t} />
			<Curtain x={-350} y={330} h={680} w={130} c={m === 'loss' ? '#9aa2ae' : '#d4b48e'} c2={m === 'loss' ? '#848c98' : '#b89670'} t={t} side={-1} />
			<Curtain x={30} y={330} h={680} w={130} c={m === 'loss' ? '#9aa2ae' : '#d4b48e'} c2={m === 'loss' ? '#848c98' : '#b89670'} t={t + 1} side={1} />
			{/* wardrobe */}
			<rect x={1150} y={300} width={520} height={1150} rx={10} fill={p.wood} /><line x1={1410} y1={320} x2={1410} y2={1430} stroke={p.wood2} strokeWidth={8} />
			<rect x={1380} y={820} width={14} height={60} rx={6} fill="#d9b25a" /><rect x={1426} y={820} width={14} height={60} rx={6} fill="#d9b25a" />
			<Floor p={p} />
			{/* headboard */}
			<path d="M230,1180 L230,760 Q540,650 850,760 L850,1180 Z" fill={p.wood} />
			<path d="M270,1150 L270,800 Q540,710 810,800 L810,1150 Z" fill={p.wood2} opacity={0.45} />
			{/* side table + lamp + water glass */}
			<rect x={900} y={1120} width={220} height={20} fill={p.wood} /><rect x={915} y={1140} width={190} height={300} fill={p.wood2} />
			<rect x={990} y={1000} width={16} height={120} fill="#8a7a62" /><path d="M940,1000 L1060,1000 L1030,920 L970,920 Z" fill="#efe0c0" />
			<g transform="translate(1070,1090)"><path d="M-14,-34 L14,-34 L11,28 L-11,28 Z" fill="#dfeaf0" opacity={0.75} /><rect x={-11} y={0} width={22} height={26} fill="#bcd7e6" opacity={0.7} /></g>
		</Plate>
		<Dyn>{lamp > 0 && <circle cx={1000} cy={980} r={260} fill="#ffcf8a" opacity={0.25 * lamp} filter="url(#soft)" />}</Dyn>
		<Dyn><Shaft x1={-300} x2={0} y={420} dx={420} len={1200} c={p.light} a={p.lightA * 0.9} t={t} /></Dyn>
		<Dyn><Dust t={t} x={-200} y={500} w={700} h={900} n={20} c={p.light} a={0.5} /></Dyn>
	</g>);
};
/* the bed's near half — drawn in front of the person lying/propped in it */
export const BedFront: React.FC<{m: Mood; empty?: boolean; folded?: boolean}> = ({m, empty, folded}) => {
	const p = PAL[m];
	const q = m === 'loss' ? ['#9aa4b4', '#808b9c', '#c4cad3'] : m === 'ill' ? ['#b9a7a0', '#a08e88', '#e6ddd0'] : ['#c78f7a', '#ad7560', '#f1e2c8'];
	return (<Plate name={`bedfront_${m}_${empty ? 1 : 0}${folded ? 1 : 0}`}>
		<rect x={200} y={1180} width={680} height={60} rx={20} fill="#f4efe6" />
		{!empty && <path d="M190,1235 Q540,1190 890,1235 L910,1560 L170,1560 Z" fill={q[0]} />}
		{empty && <><rect x={190} y={1225} width={720} height={60} rx={14} fill={q[2]} /><path d="M190,1280 L910,1280 L910,1560 L170,1560 Z" fill={q[0]} /></>}
		{Array.from({length: 4}).map((_, i) => <line key={i} x1={210 + i * 170} y1={1260} x2={190 + i * 180} y2={1560} stroke={q[1]} strokeWidth={6} opacity={0.6} />)}
		<path d="M190,1380 Q540,1350 910,1380" stroke={q[2]} strokeWidth={10} fill="none" opacity={0.7} />
		{folded && <g><rect x={420} y={1215} width={240} height={46} rx={12} fill={q[1]} /><rect x={430} y={1188} width={220} height={36} rx={12} fill={q[0]} /></g>}
		<rect x={170} y={1560} width={740} height={120} fill={p.wood} /><rect x={170} y={1560} width={740} height={18} fill={p.wood2} />
	</Plate>);
};

/* ---------------- Zahraa's room today: big window, sheer curtain ---------------- */
export const WindowRoom: React.FC<{t: number; m: Mood}> = ({t, m}) => {
	const p = PAL[m];
	return (<g>
		<Plate name={`window_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={p.wall2} seed={13} />
			<Window x={420} y={260} w={480} h={900} p={p} t={t} palms />
			<path d={`M400,230 L640,230 Q600,700 ${560 + Math.sin(t * 0.6) * 10},1200 L400,1200 Z`} fill="#fffaf0" opacity={0.5} />
			<path d={`M920,230 L700,230 Q760,700 ${780 + Math.sin(t * 0.6 + 1) * 10},1200 L920,1200 Z`} fill="#fffaf0" opacity={0.45} />
			<Floor p={p} />
			{/* plant */}
			<rect x={1050} y={1300} width={120} height={150} rx={14} fill="#b0704e" />
			{Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={1110 + Math.cos(i) * 70} cy={1230 - i * 22} rx={26} ry={70} fill="#6f8f5a" transform={`rotate(${-50 + i * 16 + Math.sin(t + i) * 2} ${1110 + Math.cos(i) * 70} ${1230 - i * 22})`} />)}
		</Plate>
		<Dyn><Shaft x1={460} x2={880} y={320} dx={-460} len={1400} c={p.light} a={p.lightA} t={t} /></Dyn>
		<Dyn><Dust t={t} x={150} y={400} w={700} h={1100} n={34} c={p.light} a={0.7} /></Dyn>
	</g>);
};
