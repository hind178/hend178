import React from 'react';
import {rnd, wave} from './kit';

// Sets painted in Hind's technique: gradients, soft blurred shadows, fine warm-brown lines.
const L = '#4a2812';
export const SetDefs: React.FC = () => (
	<defs>
		<linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2e4cb" /><stop offset="1" stopColor="#e4cfac" /></linearGradient>
		<linearGradient id="sWallCool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9e2d4" /><stop offset="1" stopColor="#d8ccb6" /></linearGradient>
		<radialGradient id="sLight" cx="0.25" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff8e8" stopOpacity="0.8" /><stop offset="1" stopColor="#fff8e8" stopOpacity="0" /></radialGradient>
		<linearGradient id="sFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a56f42" /><stop offset="1" stopColor="#c18a58" /></linearGradient>
		<linearGradient id="sWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4724" /><stop offset="0.3" stopColor="#a8693c" /><stop offset="0.65" stopColor="#c88a57" /><stop offset="1" stopColor="#7a4724" /></linearGradient>
		<linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb2de" /><stop offset="1" stopColor="#d3e7f4" /></linearGradient>
		<linearGradient id="sCurtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c97c74" /><stop offset="0.5" stopColor="#e2a39a" /><stop offset="1" stopColor="#b86a63" /></linearGradient>
		<linearGradient id="sSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ea3a3" /><stop offset="1" stopColor="#4f7676" /></linearGradient>
		<linearGradient id="sTV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a6a4c" /><stop offset="1" stopColor="#4e3420" /></linearGradient>
		<radialGradient id="sRug" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#c9886f" /><stop offset="1" stopColor="#9c5e4c" /></radialGradient>
		<linearGradient id="sTweed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6e4c32" /><stop offset="0.45" stopColor="#9b7452" /><stop offset="1" stopColor="#5e3f28" /></linearGradient>
		<linearGradient id="sCloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6efe0" /><stop offset="1" stopColor="#e2d4bb" /></linearGradient>
		<pattern id="sSprig" width={90} height={110} patternUnits="userSpaceOnUse">
			<path d="M 45,30 C 45,45 44,60 46,75 M 45,45 C 36,40 32,44 30,48 M 46,58 C 55,52 60,56 62,60" stroke="#cfb08a" strokeWidth={1.6} fill="none" strokeLinecap="round" />
			<circle cx={45} cy={26} r={3} fill="#deaa98" />
		</pattern>
		<pattern id="sTweedPat" width={8} height={8} patternUnits="userSpaceOnUse"><path d="M0,8 L8,0 M-2,2 L2,-2 M6,10 L10,6" stroke="#3e2818" strokeWidth={1} opacity={0.35} /></pattern>
		<filter id="sB4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
		<filter id="sB12" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12" /></filter>
		<filter id="sB30" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30" /></filter>
	</defs>
);

const Wall: React.FC<{h?: number; cool?: boolean}> = ({h = 1420, cool}) => (
	<g>
		<rect x={-1400} width={3880} height={h} fill={cool ? 'url(#sWallCool)' : 'url(#sWall)'} />
		<rect x={-1400} width={3880} height={h} fill="url(#sSprig)" opacity={0.5} />
		<rect x={-1400} width={3880} height={h} fill="url(#sLight)" />
	</g>
);
const Floor: React.FC<{y?: number}> = ({y = 1420}) => (
	<g>
		<rect x={-1400} y={y} width={3880} height={2700 - y} fill="url(#sFloor)" />
		{[38, 88, 152, 232, 330, 448].map((d, i) => <path key={d} d={`M -1400,${y + d} H 2480`} stroke="#7e4f2a" strokeWidth={1.6} opacity={0.3 + i * 0.03} />)}
		<rect x={-1400} y={y - 16} width={3880} height={18} fill="#8c5a33" />
		<rect x={-1400} y={y} width={3880} height={14} fill="#2a160a" opacity={0.2} filter="url(#sB4)" />
	</g>
);

export const Window: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 300, h = 450}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} rx={10} fill="url(#sSky)" />
		<ellipse cx={x + w * 0.32} cy={y + h * 0.24} rx={60} ry={18} fill="#fff" opacity={0.75} filter="url(#sB4)" />
		<rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="#7a5536" strokeWidth={13} />
		<path d={`M ${x + w / 2},${y} V ${y + h} M ${x},${y + h / 2} H ${x + w}`} stroke="#7a5536" strokeWidth={9} />
		{[[x - 50, x + 6, 1], [x + w + 50, x + w - 6, -1]].map(([a, b, k]) => (
			<path key={a} d={`M ${a},${y - 24} C ${a + 30 * k},${y + 150} ${a + 6 * k},${y + 300} ${b},${y + h + 60} L ${a},${y + h + 60} Z`} fill="url(#sCurtain)" stroke="#94534d" strokeWidth={1.3} />
		))}
		<rect x={x - 60} y={y - 38} width={w + 120} height={16} rx={8} fill="#6b4529" />
	</g>
);

/* old CRT television on a wooden cabinet */
export const OldTV: React.FC<{x: number; y: number; s?: number; t: number; glow?: number; img?: string}> = ({x, y, s = 1, t, glow = 1, img}) => {
	const flick = 0.75 + 0.12 * wave(t, 0.7) + 0.08 * wave(t, 2.3, 1);
	return (
		<g transform={`translate(${x},${y}) scale(${s})`}>
			<ellipse cx={0} cy={250} rx={170} ry={16} fill="#2a160a" opacity={0.35} filter="url(#sB12)" />
			<rect x={-150} y={120} width={300} height={130} rx={6} fill="url(#sWood)" stroke={L} strokeWidth={1.6} />
			<rect x={-138} y={134} width={130} height={100} rx={4} fill="none" stroke="#5a341a" strokeWidth={1.4} /><rect x={8} y={134} width={130} height={100} rx={4} fill="none" stroke="#5a341a" strokeWidth={1.4} />
			<circle cx={-20} cy={184} r={4} fill="#d9b46a" /><circle cx={20} cy={184} r={4} fill="#d9b46a" />
			<path d="M -30,-128 L -90,-230 M 30,-128 L 100,-226" stroke="#5a5a5a" strokeWidth={4} strokeLinecap="round" />
			<circle cx={-90} cy={-230} r={6} fill="#777" /><circle cx={100} cy={-226} r={6} fill="#777" />
			<rect x={-140} y={-130} width={280} height={250} rx={26} fill="url(#sTV)" stroke={L} strokeWidth={1.8} />
			<rect x={-118} y={-108} width={190} height={200} rx={34} fill="#1d2a36" />
			{img ? <g>
				<clipPath id="tvScreen"><rect x={-110} y={-100} width={174} height={184} rx={30} /></clipPath>
				<image href={img} x={-110} y={-100} width={174} height={184} preserveAspectRatio="xMidYMid slice" clipPath="url(#tvScreen)" opacity={0.92 + 0.08 * flick} />
				<rect x={-110} y={-100} width={174} height={184} rx={30} fill="#fff" opacity={0.06 * (1 - flick)} />
			</g> : <rect x={-110} y={-100} width={174} height={184} rx={30} fill="#9cc6e8" opacity={0.85 * flick * glow} />}
			<ellipse cx={-50} cy={-50} rx={40} ry={14} fill="#fff" opacity={0.6 * glow} filter="url(#sB4)" />
			<path d="M -100,-80 C -60,-96 0,-96 50,-84" stroke="#fff" strokeWidth={6} opacity={0.25} fill="none" />
			{[0, 1, 2].map((i) => <circle key={i} cx={104} cy={-70 + i * 40} r={9} fill="#c9a46a" stroke="#5a3a1a" strokeWidth={1.2} />)}
			<g opacity={0.8}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M 92,${48 + i * 9} H 120`} stroke="#3a2412" strokeWidth={2} />)}</g>
		</g>
	);
};

export const Sofa: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 520}) => (
	<g transform={`translate(${x},${y})`}>
		<ellipse cx={w / 2} cy={330} rx={w * 0.58} ry={20} fill="#2a160a" opacity={0.3} filter="url(#sB12)" />
		<rect x={20} y={0} width={w - 40} height={190} rx={40} fill="url(#sSofa)" stroke="#2f4a4a" strokeWidth={1.6} />
		{[0, 1].map((i) => <rect key={i} x={44 + i * (w - 88) / 2} y={22} width={(w - 104) / 2} height={150} rx={30} fill="#6f9696" stroke="#3c5f5f" strokeWidth={1.2} />)}
		<rect x={0} y={150} width={w} height={150} rx={30} fill="url(#sSofa)" stroke="#2f4a4a" strokeWidth={1.6} />
		<rect x={-20} y={100} width={80} height={220} rx={34} fill="#5f8888" stroke="#2f4a4a" strokeWidth={1.6} />
		<rect x={w - 60} y={100} width={80} height={220} rx={34} fill="#5f8888" stroke="#2f4a4a" strokeWidth={1.6} />
		<path d={`M 60,170 H ${w - 60}`} stroke="#a8c6c6" strokeWidth={4} opacity={0.5} />
		<rect x={70} y={60} width={90} height={80} rx={20} fill="#e5b4a4" stroke="#a8705f" strokeWidth={1.2} transform="rotate(-8 115 100)" />
		<rect x={20} y={300} width={24} height={26} fill="#3a2410" /><rect x={w - 44} y={300} width={24} height={26} fill="#3a2410" />
	</g>
);

export const Door: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
	<g transform={`translate(${x},${y})`}>
		<rect x={-14} y={-14} width={268} height={874} fill="#7a4a26" stroke={L} strokeWidth={1.6} />
		<rect x={0} y={0} width={240} height={860} fill="#fff6dc" />
		<rect x={0} y={0} width={240} height={860} fill="#ffe7b0" opacity={0.6 * open} filter="url(#sB30)" />
		<path d="M 0,860 L 240,860 L 300,1000 L -60,1000 Z" fill="#fff2c8" opacity={0.35 * open} filter="url(#sB12)" />
		<g transform={`translate(240,0) scale(${1 - 0.82 * open},1)`}>
			<rect x={-240} y={0} width={240} height={860} fill="url(#sWood)" stroke={L} strokeWidth={1.6} />
			<rect x={-210} y={40} width={180} height={340} rx={6} fill="none" stroke="#5a341a" strokeWidth={2} />
			<rect x={-210} y={420} width={180} height={390} rx={6} fill="none" stroke="#5a341a" strokeWidth={2} />
			<circle cx={-210 + 6} cy={450} r={9} fill="#d9b46a" stroke="#6e4a1e" strokeWidth={1.2} />
		</g>
	</g>
);

export const LivingRoom: React.FC<{t: number; door?: number; tv?: boolean; tvGlow?: number; noSofa?: boolean}> = ({t, door = 0, tv = true, tvGlow = 1, noSofa}) => (
	<g>
		<SetDefs />
		<Wall />
		<Window x={110} y={300} />
		<g>{[[560, 420, 96, 120], [680, 400, 120, 150]].map(([px, py, w, h]) => (
			<g key={px}><rect x={px + 6} y={py + 6} width={w} height={h} fill="#2a160a" opacity={0.25} filter="url(#sB4)" />
				<rect x={px} y={py} width={w} height={h} rx={4} fill="#efe3cc" stroke="#6b4a2f" strokeWidth={8} />
				<circle cx={px + w / 2} cy={py + h * 0.42} r={w * 0.18} fill="#c9a38a" /><path d={`M ${px + w * 0.25},${py + h - 12} C ${px + w * 0.3},${py + h * 0.62} ${px + w * 0.7},${py + h * 0.62} ${px + w * 0.75},${py + h - 12} Z`} fill="#b08a74" /></g>
		))}</g>
		<Door x={820} y={560} open={door} />
		<Floor />
		<ellipse cx={540} cy={1700} rx={500} ry={120} fill="url(#sRug)" />
		<ellipse cx={540} cy={1700} rx={440} ry={96} fill="none" stroke="#f0d9bb" strokeWidth={5} strokeDasharray="16 10" opacity={0.8} />
		{!noSofa && <Sofa x={230} y={1140} />}
		{tv && <OldTV x={130} y={1250} s={0.85} t={t} glow={tvGlow} />}
	</g>
);

export const Hallway: React.FC = () => (
	<g>
		<SetDefs />
		<Wall cool />
		<rect x={-1400} y={1100} width={3880} height={320} fill="#cdb894" opacity={0.6} />
		<path d="M -1400,1100 H 2480" stroke="#8c6a46" strokeWidth={8} />
		<g><rect x={90} y={360} width={240} height={360} rx={120} fill="#c9dbe6" stroke="#8a6a46" strokeWidth={10} /><ellipse cx={180} cy={480} rx={50} ry={90} fill="#fff" opacity={0.4} filter="url(#sB12)" /></g>
		<Floor />
		<rect x={-1400} y={1600} width={3880} height={320} fill="#6a3f22" opacity={0.15} />
	</g>
);

/* standing coat rack; hooks at y≈ top+70 */
export const CoatRack: React.FC<{x: number; top: number; bottom: number; scarf?: boolean}> = ({x, top, bottom, scarf = true}) => (
	<g>
		<ellipse cx={x} cy={bottom + 8} rx={120} ry={14} fill="#2a160a" opacity={0.35} filter="url(#sB12)" />
		<path d={`M ${x - 100},${bottom} L ${x},${bottom - 60} L ${x + 100},${bottom} M ${x - 70},${bottom - 4} L ${x},${bottom - 50} L ${x + 70},${bottom - 4}`} stroke="#5a341a" strokeWidth={14} strokeLinecap="round" fill="none" />
		<rect x={x - 11} y={top} width={22} height={bottom - top - 40} rx={8} fill="url(#sWood)" stroke={L} strokeWidth={1.4} />
		<circle cx={x} cy={top - 6} r={18} fill="#a8693c" stroke={L} strokeWidth={1.4} />
		{[-1, 1].map((k) => <path key={k} d={`M ${x},${top + 60} C ${x + k * 30},${top + 50} ${x + k * 52},${top + 30} ${x + k * 60},${top + 6}`} stroke="#7a4724" strokeWidth={10} fill="none" strokeLinecap="round" />)}
		{scarf && <path d={`M ${x - 58},${top + 14} C ${x - 90},${top + 120} ${x - 70},${top + 260} ${x - 96},${top + 380} L ${x - 54},${top + 386} C ${x - 40},${top + 260} ${x - 50},${top + 130} ${x - 40},${top + 30} Z`} fill="#c7a15a" stroke="#7a5a28" strokeWidth={1.4} />}
	</g>
);

/* father's tweed jacket hanging by its loop at (0,0); pocket opening centre ≈ (-62,250) */
export const JACKET_POCKET = {x: -62, y: 252};
const jacketBody = 'M -18,-2 C -60,6 -112,30 -130,60 C -140,160 -146,320 -142,420 C -100,432 -40,436 0,436 C 40,436 100,432 142,420 C 146,320 140,160 130,60 C 112,30 60,6 18,-2 Z';
export const Jacket: React.FC<{glow?: number; bulge?: number; t?: number}> = ({glow = 0, bulge = 0, t = 0}) => (
	<g>
		<path d={jacketBody} transform="translate(8,10)" fill="#2a160a" opacity={0.3} filter="url(#sB12)" />
		<path d={jacketBody} fill="url(#sTweed)" stroke="#3a2414" strokeWidth={1.8} />
		<clipPath id="jkClip"><path d={jacketBody} /></clipPath>
		<g clipPath="url(#jkClip)">
			<rect x={-150} y={-10} width={300} height={450} fill="url(#sTweedPat)" />
			<path d="M -120,80 C -126,200 -128,320 -124,420" stroke="#3a2414" strokeWidth={18} opacity={0.35} filter="url(#sB12)" fill="none" />
			<path d="M 110,80 C 118,200 120,320 116,420" stroke="#3a2414" strokeWidth={18} opacity={0.3} filter="url(#sB12)" fill="none" />
		</g>
		<path d="M -18,-2 C -30,60 -40,120 -34,200 L 0,250 L 34,200 C 40,120 30,60 18,-2 Z" fill="#c9b08a" stroke="#3a2414" strokeWidth={1.4} />
		<path d="M -18,-2 C -48,60 -62,110 -58,160 L -34,200 C -40,120 -30,60 -18,-2 Z M 18,-2 C 48,60 62,110 58,160 L 34,200 C 40,120 30,60 18,-2 Z" fill="#8a6446" stroke="#3a2414" strokeWidth={1.4} />
		<path d="M 0,250 L 0,436" stroke="#3a2414" strokeWidth={1.4} />
		{[290, 350].map((y) => <circle key={y} cx={-10} cy={y} r={7} fill="#4a2e1c" stroke="#24140a" strokeWidth={1.2} />)}
		{/* the pocket on the right: heavy and warm */}
		<g transform={`translate(${-62},${300}) scale(${1 + 0.04 * bulge},${1 + 0.06 * bulge}) translate(62,-300)`}>
			<ellipse cx={-62} cy={300} rx={46 + 6 * bulge} ry={30 + 10 * bulge} fill="#3a2414" opacity={0.25 + 0.1 * bulge} filter="url(#sB4)" />
		</g>
		<circle cx={-62} cy={290} r={70} fill="#ffb86a" opacity={glow * (0.35 + 0.1 * wave(t, 0.8))} filter="url(#sB30)" />
		<path d="M -112,240 L -12,244" stroke="#3a2414" strokeWidth={2} />
		<path d="M 18,240 L 112,236" stroke="#3a2414" strokeWidth={2} />
		<path d="M 20,232 L 112,228 L 110,252 L 22,256 Z" fill="#8a6446" stroke="#3a2414" strokeWidth={1.2} />
		<rect x={-8} y={-26} width={16} height={30} rx={6} fill="none" stroke="#3a2414" strokeWidth={3} />
	</g>
);
/* pocket front: drawn over the hand so it really goes inside */
export const JacketPocketFront: React.FC<{bulge?: number}> = ({bulge = 0}) => (
	<g transform={`translate(-62,300) scale(${1 + 0.04 * bulge},${1 + 0.06 * bulge}) translate(62,-300)`}>
		<path d="M -116,246 L -10,250 L -12,340 C -40,346 -80,346 -114,338 Z" fill="url(#sTweed)" stroke="#3a2414" strokeWidth={1.4} />
		<rect x={-116} y={246} width={106} height={96} fill="url(#sTweedPat)" />
		<path d="M -118,232 L -8,236 L -10,262 L -116,258 Z" fill="#8a6446" stroke="#3a2414" strokeWidth={1.2} />
	</g>
);

export const DiningTable: React.FC<{y?: number}> = ({y = 1480}) => (
	<g>
		<rect x={-1400} y={y} width={3880} height={2600 - y} fill="url(#sCloth)" />
		<path d={`M -1400,${y} H 2480`} stroke="#c9b28a" strokeWidth={3} />
		{Array.from({length: 40}, (_, i) => <path key={i} d={`M ${-1400 + i * 96},${y + 10} V 2600`} stroke="#d8c6a6" strokeWidth={2} opacity={0.5} />)}
		<rect x={-1400} y={y} width={3880} height={30} fill="#000" opacity={0.08} filter="url(#sB4)" />
		{/* rice platter, salad, bread, tea */}
		<ellipse cx={540} cy={y + 150} rx={170} ry={46} fill="#e9e4da" stroke="#9a8f7e" strokeWidth={1.6} />
		<ellipse cx={540} cy={y + 132} rx={140} ry={42} fill="#f6eed8" /><ellipse cx={540} cy={y + 120} rx={100} ry={30} fill="#efdcae" />
		{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={460 + rnd(i, 2) * 160} cy={y + 100 + rnd(i, 3) * 40} rx={4} ry={2} fill="#fffaf0" />)}
		<ellipse cx={230} cy={y + 170} rx={90} ry={30} fill="#7fa8c8" stroke="#4a6a86" strokeWidth={1.4} /><ellipse cx={230} cy={y + 158} rx={74} ry={22} fill="#7bab55" />
		{Array.from({length: 8}, (_, i) => <circle key={i} cx={190 + i * 11} cy={y + 154 + (i % 2) * 6} r={6} fill={i % 3 ? '#d9473f' : '#f2e07a'} />)}
		<path d={`M 800,${y + 180} C 820,${y + 120} 940,${y + 120} 960,${y + 180} Z`} fill="#d9a35c" stroke="#8a5a28" strokeWidth={1.4} />
		{[120, 900].map((x) => <g key={x}><rect x={x} y={y + 40} width={34} height={56} rx={6} fill="#b54a2a" opacity={0.8} stroke="#7a2e18" strokeWidth={1.2} /><ellipse cx={x + 17} cy={y + 40} rx={17} ry={5} fill="#d9774a" /></g>)}
	</g>
);

export const Leaves: React.FC<{t: number; n?: number; seed?: number}> = ({t, n = 26, seed = 1}) => (
	<g>{Array.from({length: n}, (_, i) => {
		const r = (k: number) => rnd(i + seed * 50, k);
		const x = r(1) * 1180 - 50 + 60 * wave(t, 0.2 + r(2) * 0.2, r(3) * 6);
		const y = ((r(4) * 2000 + t * (120 + 80 * r(5))) % 2100) - 100;
		const c = ['#d9873a', '#c45a2a', '#e8b04a', '#a8642a'][i % 4];
		return <path key={i} transform={`translate(${x},${y}) rotate(${t * 90 * (r(6) - 0.5) + r(7) * 360}) scale(${0.8 + r(8)})`} d="M 0,-14 C 10,-8 12,6 0,14 C -12,6 -10,-8 0,-14 Z M 0,-14 L 0,14" fill={c} stroke="#7a3e14" strokeWidth={1} opacity={0.9} />;
	})}</g>
);

export const Bubble: React.FC<{x: number; y: number; r: number; op: number; from: [number, number]; children?: React.ReactNode}> = ({x, y, r, op, from, children}) => (
	<g opacity={op}>
		{[0.3, 0.55, 0.78].map((k, i) => <circle key={i} cx={from[0] + (x - from[0]) * k * 0.85} cy={from[1] + (y - from[1]) * k * 0.85} r={10 + i * 10} fill="#fffaf2" stroke="#d9c4a2" strokeWidth={2} />)}
		<circle cx={x} cy={y} r={r} fill="#fffaf2" stroke="#d9c4a2" strokeWidth={3} />
		<clipPath id="bubClip"><circle cx={x} cy={y} r={r - 6} /></clipPath>
		<g clipPath="url(#bubClip)">{children}</g>
	</g>
);

export const Basket: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		{!front && <>
			<ellipse cx={0} cy={60} rx={190} ry={22} fill="#2a160a" opacity={0.3} filter="url(#sB12)" />
			<ellipse cx={0} cy={-40} rx={170} ry={40} fill="#7a4e26" stroke={L} strokeWidth={1.6} />
			<ellipse cx={0} cy={-36} rx={150} ry={30} fill="#d98c8c" />
			<path d="M -150,-36 C -120,-60 120,-60 150,-36" stroke="#f2c0bd" strokeWidth={6} fill="none" />
		</>}
		{front && <>
			<path d="M -170,-40 C -160,40 -110,64 0,64 C 110,64 160,40 170,-40 C 120,-10 -120,-10 -170,-40 Z" fill="#b07a42" stroke={L} strokeWidth={1.6} />
			{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-150 + i * 37},${-22 + Math.abs(i - 4) * 3} C ${-146 + i * 37},10 ${-140 + i * 37},40 ${-136 + i * 37},${56 - Math.abs(i - 4) * 4}`} stroke="#7a4e26" strokeWidth={3} fill="none" />)}
			{[-6, 18, 40].map((yy) => <path key={yy} d={`M -164,${yy} C -100,${yy + 22} 100,${yy + 22} 164,${yy}`} stroke="#d4a066" strokeWidth={3} fill="none" opacity={0.7} />)}
			<path d="M -170,-40 C -120,-10 120,-10 170,-40" stroke="#e8c28a" strokeWidth={6} fill="none" />
		</>}
	</g>
);

export const MilkBowl: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<ellipse cx={0} cy={44} rx={90} ry={12} fill="#2a160a" opacity={0.3} filter="url(#sB4)" />
		<path d="M -80,0 C -76,40 -40,50 0,50 C 40,50 76,40 80,0 Z" fill="#e9f1f6" stroke="#8aa2b2" strokeWidth={1.6} />
		<ellipse cx={0} cy={0} rx={80} ry={18} fill="#c9dce8" stroke="#8aa2b2" strokeWidth={1.6} />
		<ellipse cx={0} cy={4} rx={70} ry={13} fill="#fffdf7" />
		<path d="M -60,16 C -50,34 -20,40 10,40" stroke="#fff" strokeWidth={6} opacity={0.7} fill="none" />
	</g>
);
