// «أسيل وسُهى» — painted sets (vertical 1080×1920 world, floor line ≈ y 1450). Static parts are baked once as
// watercolour plates (APlate → public/aplates); moving parts (light, dust, doors, lamps, scenery) stay live.
import React from 'react';
import {rnd} from '../kit';
import {staticFile} from 'remotion';
import {ZLand} from '../zahraa/Common';
import {PlateCtx, PLATE, P, Plaster, Window, Curtain, Floor, Shaft, Dust} from '../zahraa/Sets';
import {Z, ZWho} from '../zahraa/Rig';

export type AM = 'e1' | 'e2' | 'e3' | 'e4' | 'mem' | 'nt';
export const AP: Record<AM, P> = {
	e1: {wall: '#f1e2cc', wall2: '#e6cfb0', floor: '#c9a07a', floor2: '#b88d68', trim: '#b08664', light: '#fff0c8', sky: '#d6e6ee', sky2: '#f8e4bc', rug: '#c98a86', rug2: '#ecc890', cush: '#c4827e', cush2: '#ecd2b0', wood: '#9a6a48', wood2: '#7c5238', shade: '#7a5446', lightA: 0.5},
	mem: {wall: '#f6dfb4', wall2: '#ecca92', floor: '#d6a468', floor2: '#c48f55', trim: '#b4844f', light: '#fff0bf', sky: '#fde7b8', sky2: '#ffd98e', rug: '#c98a6c', rug2: '#efc074', cush: '#c97a62', cush2: '#f0cc8a', wood: '#94613a', wood2: '#774b2c', shade: '#8a5a3a', lightA: 0.7},
	e2: {wall: '#d8d3bd', wall2: '#c7c2a6', floor: '#a39a80', floor2: '#928a70', trim: '#8a8468', light: '#eef0dc', sky: '#cfd6d2', sky2: '#e0e0cc', rug: '#8c7a62', rug2: '#b2a780', cush: '#8f8a62', cush2: '#c4be9a', wood: '#7a6a52', wood2: '#625542', shade: '#5e5e4c', lightA: 0.3},
	e3: {wall: '#c4cbd2', wall2: '#b2bac4', floor: '#8e9298', floor2: '#7e8288', trim: '#747c86', light: '#e2eaf2', sky: '#c3d0dc', sky2: '#d8e0e8', rug: '#6e6874', rug2: '#9294a0', cush: '#6f7484', cush2: '#a2a8b4', wood: '#6a6662', wood2: '#56524f', shade: '#4c5666', lightA: 0.22},
	e4: {wall: '#dadcdc', wall2: '#c9cdd0', floor: '#a6a39e', floor2: '#95928e', trim: '#8c8b87', light: '#f4f2e8', sky: '#d4e0e8', sky2: '#ece6da', rug: '#8e807c', rug2: '#b8b0a4', cush: '#a48e8a', cush2: '#d2cabe', wood: '#7e7064', wood2: '#665a50', shade: '#5a6068', lightA: 0.36},
	nt: {wall: '#5a5a74', wall2: '#4b4b64', floor: '#45455a', floor2: '#3b3b4e', trim: '#3a3a4e', light: '#ffd9a0', sky: '#1c2440', sky2: '#2c3556', rug: '#5a3a44', rug2: '#7a6a5a', cush: '#5e4650', cush2: '#7c6a62', wood: '#4a3a34', wood2: '#3a2e2a', shade: '#2a2a3a', lightA: 0.3},
};
const desat = (m: AM) => m === 'e3' || m === 'nt' ? 0.45 : m === 'e2' ? 0.25 : m === 'e4' ? 0.2 : 0;

const APl: React.FC<{name: string; children: React.ReactNode}> = ({name, children}) => {
	const baking = React.useContext(PlateCtx);
	if (baking) return <g filter="url(#wc)">{children}</g>;
	const land = React.useContext(ZLand);
	const im = <image href={staticFile(`aplates/${name}.png`)} x={PLATE.x} y={PLATE.y} width={PLATE.w} height={PLATE.h} />;
	// landscape shows past the set's edges (x −900 … 2000): continue it with mirrored copies of the plate
	return land ? <g><g transform="translate(4000,0) scale(-1,1)">{im}</g><g transform="translate(-1800,0) scale(-1,1)">{im}</g>{im}</g> : im;
};
export const Dyn: React.FC<{children: React.ReactNode}> = ({children}) => (React.useContext(PlateCtx) ? null : <>{children}</>);

const BOOKC = ['#c98a86', '#4f6f98', '#e8c48a', '#7d9a7a', '#b8a2cf', '#a8584c', '#e9dcc4', '#5e4a6a', '#d9a35a', '#86a6b8', '#9a6a48', '#c46a5a'];
const dull = (c: string, k: number) => {const p = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const g = (p[0] + p[1] + p[2]) / 3; return '#' + p.map((v) => Math.round(v + (g - v) * k).toString(16).padStart(2, '0')).join('');};

/** a row of book spines between x0..x1 standing on y */
export const Spines: React.FC<{x0: number; x1: number; y: number; seed: number; k?: number; gap?: number}> = ({x0, x1, y, seed, k = 0, gap = 0}) => {
	const out: React.ReactNode[] = [];
	let x = x0, i = 0;
	while (x < x1 - 20) {
		const w = 20 + rnd(i, seed) * 22, h = 110 + rnd(i, seed + 1) * 60, c = dull(BOOKC[Math.floor(rnd(i, seed + 2) * BOOKC.length)], k);
		const lean = rnd(i, seed + 3) > 0.92 ? 12 : 0;
		if (gap && rnd(i, seed + 4) < gap) {x += w + 2; i++; continue;}
		out.push(<g key={i} transform={lean ? `rotate(${lean} ${x + w} ${y})` : undefined}><rect x={x} y={y - h} width={w} height={h} rx={3} fill={c} /><rect x={x + 3} y={y - h + 14} width={w - 6} height={5} fill="#fff" opacity={0.35} /><rect x={x + 3} y={y - 24} width={w - 6} height={4} fill="#000" opacity={0.15} /></g>);
		x += w + 2 + lean; i++;
	}
	return <>{out}</>;
};
/** a closed book (front cover), origin = centre */
export const BookC: React.FC<{c?: string; w?: number; h?: number; r?: number}> = ({c = '#4f6f98', w = 80, h = 110, r = 0}) => (<g transform={`rotate(${r})`}>
	<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={c} /><rect x={-w / 2} y={-h / 2} width={10} height={h} rx={3} fill="#000" opacity={0.18} />
	<rect x={-w / 2 + 18} y={-h / 2 + 16} width={w - 30} height={10} rx={4} fill="#fff" opacity={0.55} /><circle cx={6} cy={8} r={w * 0.16} fill="#fff" opacity={0.3} />
	<rect x={w / 2 - 4} y={-h / 2 + 4} width={5} height={h - 8} fill="#f6efe2" />
</g>);
export const BookStack: React.FC<{n?: number; seed?: number}> = ({n = 4, seed = 1}) => (<g>{Array.from({length: n}).map((_, i) => <g key={i} transform={`translate(${(rnd(i, seed) - 0.5) * 14},${-i * 26})`}><rect x={-70} y={-24} width={140} height={24} rx={4} fill={BOOKC[(i * 5 + seed) % BOOKC.length]} /><rect x={-64} y={-20} width={128} height={4} fill="#fff" opacity={0.4} /></g>)}</g>);

/* ---------- Aseel's bedroom: bookshelf wall, window + reading chair, wardrobe ---------- */
export const ARoom: React.FC<{t: number; m: AM; wd?: number; stash?: number; lamp?: number; gaps?: number; night?: boolean}> = ({t, m, wd = 0, stash = 0, lamp = 0, gaps = 0}) => {
	const p = AP[m], k = desat(m);
	return (<g>
		<APl name={`aroom_${m}${gaps ? '_g' : ''}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={p.wall2} seed={21} />
			{/* bookshelf */}
			<rect x={-580} y={250} width={1100} height={1210} rx={8} fill={p.wood} />
			<rect x={-550} y={280} width={1040} height={1160} fill={p.wood2} />
			{[470, 670, 870, 1070, 1270, 1440].map((y, i) => <g key={y}>{i < 5 && <Spines x0={-540} x1={480} y={y - 6} seed={i * 7 + 3} k={k} gap={gaps ? 0.45 : 0} />}<rect x={-560} y={y - 6} width={1080} height={22} fill={p.wood} /></g>)}
			<g transform="translate(300,1252)"><rect x={-40} y={-90} width={80} height={90} rx={10} fill="#c9a27a" /><ellipse cx={0} cy={-110} rx={60} ry={40} fill="#7d9a7a" /></g>
			<g transform="translate(-360,452)"><rect x={-50} y={-110} width={100} height={110} rx={4} fill="#e9dcc4" /><rect x={-38} y={-98} width={76} height={86} fill={p.sky} /><circle cx={-12} cy={-64} r={14} fill={p.cush} /><circle cx={14} cy={-62} r={14} fill="#b8a2cf" /></g>
			{/* window */}
			<Window x={600} y={330} w={380} h={640} p={p} t={0} />
			<Curtain x={580} y={300} h={760} w={120} c={m === 'e3' || m === 'nt' ? '#9aa2b0' : '#e6c8bc'} c2={m === 'e3' ? '#848c98' : '#d4ab9c'} t={0} side={-1} />
			<Curtain x={1000} y={300} h={760} w={120} c={m === 'e3' || m === 'nt' ? '#9aa2b0' : '#e6c8bc'} c2={m === 'e3' ? '#848c98' : '#d4ab9c'} t={1} side={1} />
			{/* wardrobe body + interior */}
			<rect x={1120} y={250} width={540} height={1210} rx={10} fill={p.wood} />
			<rect x={1145} y={280} width={490} height={1150} fill="#3a2a22" />
			<rect x={1150} y={360} width={480} height={10} fill="#8a7a6a" />
			{[1190, 1260, 1330, 1420, 1500].map((x, i) => <path key={x} d={`M${x},368 L${x - 40},420 L${x - 36},${720 + (i % 2) * 60} L${x + 40},${720 + (i % 2) * 60} L${x + 44},420 Z`} fill={['#cf8b86', '#f4e8d4', '#4f6f98', '#e8c48a', '#93a682'][i]} />)}
			<rect x={1150} y={900} width={480} height={14} fill="#5a4a3e" />
			<Floor p={p} />
			{/* rug + reading chair + lamp */}
			<ellipse cx={420} cy={1690} rx={640} ry={150} fill={p.rug} /><ellipse cx={420} cy={1690} rx={580} ry={122} fill="none" stroke={p.rug2} strokeWidth={10} />
			<g transform="translate(820,1450)">
				<rect x={-190} y={-420} width={380} height={260} rx={60} fill={p.cush} /><rect x={-210} y={-260} width={420} height={140} rx={40} fill={p.cush} />
				<rect x={-240} y={-300} width={70} height={240} rx={30} fill={dull('#b97570', k)} /><rect x={170} y={-300} width={70} height={240} rx={30} fill={dull('#b97570', k)} />
				<rect x={-170} y={-275} width={340} height={40} rx={18} fill={p.cush2} opacity={0.6} />
				<rect x={-200} y={-120} width={18} height={120} fill={p.wood2} /><rect x={182} y={-120} width={18} height={120} fill={p.wood2} />
			</g>
			<rect x={1080} y={760} width={12} height={690} fill="#6a5a4a" /><path d="M1020,780 L1150,780 L1120,680 L1050,680 Z" fill="#f3e0c0" />
		</APl>
		{/* wardrobe: stashed books + doors (live) */}
		<Dyn>
			{stash > 0 && <g transform="translate(1390,1060)" opacity={Math.min(1, stash * 3)}><BookStack n={Math.max(1, Math.round(stash * 6))} seed={3} /></g>}
			{[0, 1].map((d) => {const w = 245 * (1 - wd * 0.86), x = d ? 1145 + 490 - w : 1145; return (<g key={d}><rect x={x} y={280} width={w} height={1150} fill={p.wood} stroke={p.wood2} strokeWidth={6} /><rect x={x + w * 0.12} y={330} width={w * 0.76} height={500} rx={8} fill={p.wood2} opacity={0.35} /><rect x={x + w * 0.12} y={880} width={w * 0.76} height={500} rx={8} fill={p.wood2} opacity={0.35} /><rect x={d ? x + 16 : x + w - 26} y={820} width={10} height={70} rx={5} fill="#d9b25a" /></g>);})}
			{lamp > 0 && <circle cx={1085} cy={760} r={300} fill="#ffcf8a" opacity={0.28 * lamp} filter="url(#soft)" />}
			<Shaft x1={640} x2={950} y={420} dx={-420} len={1300} c={p.light} a={p.lightA} t={t} />
			<Dust t={t} x={250} y={500} w={700} h={1000} n={24} c={p.light} a={0.6} />
		</Dyn>
	</g>);
};

/* ---------- Omani majlis: arched niches, lattice window, sadu floor cushions, mandoos, dallah ---------- */
const Sadu: React.FC<{x: number; y: number; w: number; h: number; c: string; c2: string}> = ({x, y, w, h, c, c2}) => (<g>
	<rect x={x} y={y} width={w} height={h} rx={26} fill={c} />
	<rect x={x + 10} y={y + h * 0.42} width={w - 20} height={h * 0.18} fill={c2} />
	{Array.from({length: Math.floor(w / 60)}).map((_, i) => <path key={i} d={`M${x + 30 + i * 60},${y + h * 0.42} l20,${h * 0.09} l-20,${h * 0.09} l-20,${-h * 0.09} Z`} fill={c} opacity={0.8} />)}
</g>);
export const Majlis: React.FC<{t: number; m: AM; old?: boolean; noSun?: boolean}> = ({t, m, old, noSun}) => {
	const p = AP[m], k = desat(m);
	return (<g>
		<APl name={`majlis_${m}${old ? '_old' : ''}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={old ? dull('#d9bf98', k) : p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={old ? dull('#c7a77c', k) : p.wall2} seed={old ? 31 : 27} />
			{old && Array.from({length: 7}).map((_, i) => <rect key={i} x={-900} y={140 + i * 70} width={2900} height={6} fill="#000" opacity={0.035} />)}
			{old && <g>{Array.from({length: 11}).map((_, i) => <rect key={i} x={-860 + i * 270} y={150} width={36} height={36} rx={18} fill={p.wood} />)}<rect x={-900} y={170} width={2900} height={20} fill={p.wood} /></g>}
			{[-300, 1380].map((x) => <g key={x}><path d={`M${x - 150},1050 L${x - 150},600 A150,150 0 0 1 ${x + 150},600 L${x + 150},1050 Z`} fill={old ? dull('#b8996e', k) : p.wall2} /><rect x={x - 150} y={820} width={300} height={14} fill={p.wood} />
				<g transform={`translate(${x - 40},820)`}><path d="M-30,0 Q-36,-60 -10,-80 L-6,-100 L10,-100 Q30,-70 34,-40 L56,-60 L46,-30 Q40,0 30,0 Z" fill={dull('#c9a24a', k)} /></g>
				<rect x={x + 40} y={760} width={50} height={60} rx={20} fill={dull('#5a7a8a', k)} /></g>)}
			<Window x={560} y={300} w={400} h={640} p={p} t={0} palms />
			<g opacity={0.35}>{Array.from({length: 8}).map((_, i) => <line key={i} x1={560} y1={500 + i * 60} x2={960} y2={500 + i * 60} stroke={p.trim} strokeWidth={4} />)}</g>
			<Floor p={p} />
			{/* floor cushions */}
			<Sadu x={-760} y={1290} w={1240} h={150} c={dull('#9c2f2c', k)} c2={dull('#2a1d1a', k)} />
			<rect x={-760} y={1170} width={1240} height={140} rx={40} fill={dull('#c4a47a', k)} />
			{[-640, -380, -120, 140].map((x) => <rect key={x} x={x} y={1186} width={220} height={110} rx={34} fill={dull('#9c2f2c', k)} opacity={0.75} />)}
			<Sadu x={1100} y={1290} w={900} h={150} c={dull('#9c2f2c', k)} c2={dull('#2a1d1a', k)} />
			<rect x={1100} y={1170} width={900} height={140} rx={40} fill={dull('#c4a47a', k)} />
			{/* mandoos chest */}
			<g transform="translate(1230,1150)"><rect x={-150} y={-180} width={300} height={180} rx={10} fill={dull('#6e3a22', k)} />{[-110, -40, 30, 100].map((x) => <rect key={x} x={x} y={-170} width={12} height={160} fill={dull('#d9b25a', k)} />)}<rect x={-150} y={-190} width={300} height={24} rx={8} fill={dull('#5a2e1a', k)} /><circle cx={0} cy={-90} r={16} fill={dull('#d9b25a', k)} /></g>
			{/* rug + tray with dallah and cups */}
			<rect x={-200} y={1560} width={1480} height={360} rx={30} fill={p.rug} /><rect x={-160} y={1590} width={1400} height={300} rx={24} fill="none" stroke={p.rug2} strokeWidth={12} />
			{Array.from({length: 10}).map((_, i) => <path key={i} d={`M${-60 + i * 140},1740 l40,-40 l40,40 l-40,40 Z`} fill={p.rug2} opacity={0.6} />)}
			<g transform="translate(540,1640)"><ellipse cx={0} cy={0} rx={150} ry={34} fill={dull('#c9a24a', k)} /><ellipse cx={0} cy={-6} rx={132} ry={26} fill={dull('#ddb86a', k)} />
				<g transform="translate(-40,-10)"><path d="M-30,0 Q-36,-60 -10,-80 L-6,-100 L10,-100 Q30,-70 34,-40 L60,-62 L48,-30 Q40,0 30,0 Z" fill={dull('#b8942e', k)} /></g>
				{[50, 90].map((x) => <path key={x} d={`M${x - 14},-30 L${x + 14},-30 L${x + 10},-6 L${x - 10},-6 Z`} fill="#f4efe6" />)}</g>
		</APl>
		{!noSun && <Dyn><Shaft x1={600} x2={920} y={420} dx={-360} len={1300} c={p.light} a={p.lightA} t={t} /></Dyn>}
		{!noSun && <Dyn><Dust t={t} x={240} y={500} w={600} h={1100} n={22} c={p.light} a={0.55} /></Dyn>}
	</g>);
};

/* ---------- brother's room ---------- */
export const BroRoom: React.FC<{t: number; m: AM; stash?: number}> = ({t, m, stash = 0}) => {
	const p = AP[m], k = desat(m);
	return (<g>
		<APl name={`bro_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={dull('#cfd8dc', k * 0.5)} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={dull('#b9c6cc', k * 0.5)} seed={41} />
			<rect x={-900} y={1000} width={2900} height={460} fill={dull('#a9bcc6', k * 0.5)} opacity={0.6} />
			<Window x={-260} y={360} w={330} h={520} p={p} t={0} arch={false} />
			<g transform="translate(380,560)"><rect x={-130} y={-170} width={260} height={340} rx={6} fill={dull('#3f6a9a', k)} /><circle cx={0} cy={-20} r={70} fill="#f3f0ea" /><path d="M-70,-20 Q0,-62 70,-20" stroke="#2a2a2a" strokeWidth={8} fill="none" /><rect x={-90} y={100} width={180} height={30} rx={6} fill="#fff" opacity={0.6} /></g>
			{/* small shelf (her hiding place) */}
			<rect x={700} y={780} width={360} height={20} fill={p.wood} /><rect x={700} y={980} width={360} height={20} fill={p.wood} />
			<Spines x0={710} x1={860} y={780} seed={55} k={k} /><g transform="translate(960,770)"><rect x={-30} y={-80} width={60} height={80} fill="#d9b25a" /><rect x={-40} y={-10} width={80} height={14} fill="#a8823e" /></g>
			<Floor p={p} />
			{/* bed */}
			<rect x={-760} y={1100} width={60} height={360} fill={p.wood} />
			<rect x={-740} y={1220} width={900} height={170} rx={20} fill={dull('#3f5a8a', k)} /><rect x={-720} y={1180} width={220} height={80} rx={30} fill="#f1efe8" />
			<rect x={-740} y={1380} width={900} height={60} fill={p.wood2} />
			{/* desk + lamp */}
			<rect x={1150} y={1120} width={500} height={24} fill={p.wood} /><rect x={1170} y={1144} width={24} height={310} fill={p.wood2} /><rect x={1606} y={1144} width={24} height={310} fill={p.wood2} />
			<rect x={1500} y={980} width={12} height={140} fill="#5a5a5a" /><path d="M1450,990 L1560,990 L1530,930 L1480,930 Z" fill={dull('#e9b949', k)} />
			<g transform="translate(560,1560)"><circle r={50} fill="#f3f0ea" /><path d="M-50,0 Q0,-30 50,0" stroke="#d0473b" strokeWidth={6} fill="none" /></g>
		</APl>
		<Dyn>{stash > 0 && <g transform="translate(990,980)">{Array.from({length: Math.round(stash * 5)}).map((_, i) => <rect key={i} x={-110 + i * 26} y={-150} width={22} height={150} rx={3} fill={BOOKC[(i * 3 + 1) % BOOKC.length]} />)}</g>}</Dyn>
		<Dyn><Shaft x1={-230} x2={40} y={400} dx={380} len={1200} c={p.light} a={p.lightA * 0.8} t={t} /></Dyn>
	</g>);
};

/* ---------- hallway: Aseel's room door (left) + bathroom door (right), wall clock ---------- */
export const Hall: React.FC<{t: number; m: AM; bd?: number; rd?: number; clock?: number}> = ({t, m, bd = 0, rd = 1, clock}) => {
	const p = AP[m], k = desat(m);
	const ct = clock ?? t;
	return (<g>
		<APl name={`hall_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={p.wall} />
			<Plaster x={-900} y={0} w={2900} h={1400} c={p.wall2} seed={51} />
			<rect x={-900} y={1050} width={2900} height={14} fill={p.trim} opacity={0.5} />
			{[[-120, dull('#c99a86', k)], [760, '#eeeae2']].map(([x, c]) => <g key={x as number}><rect x={(x as number) - 30} y={370} width={400} height={1100} fill={p.trim} /><rect x={x as number} y={400} width={340} height={1060} fill="#2e2622" /></g>)}
			<g transform="translate(420,640)"><rect x={-110} y={-80} width={220} height={160} rx={6} fill={p.wood} /><rect x={-96} y={-66} width={192} height={132} fill={p.sky2} /><path d="M-80,40 L-20,-20 L20,20 L50,-10 L90,40 Z" fill={p.cush} opacity={0.6} /></g>
			<rect x={1330} y={500} width={60} height={30} rx={8} fill={p.wood} /><path d="M1320,500 L1400,500 L1380,440 L1340,440 Z" fill="#f3e0c0" />
			<g transform="translate(420,380)"><circle r={70} fill="#f6f1e6" stroke={p.wood} strokeWidth={12} />{Array.from({length: 12}).map((_, i) => <circle key={i} cx={Math.sin(i * 0.5236) * 54} cy={-Math.cos(i * 0.5236) * 54} r={4} fill="#5a4a40" />)}</g>
			<Floor p={p} />
			<rect x={-300} y={1500} width={1700} height={300} rx={30} fill={p.rug} opacity={0.85} /><rect x={-260} y={1530} width={1620} height={240} rx={24} fill="none" stroke={p.rug2} strokeWidth={10} />
		</APl>
		<Dyn>
			<g transform="translate(420,380)"><line x1={0} y1={0} x2={Math.sin(ct * 0.25) * 40} y2={-Math.cos(ct * 0.25) * 40} stroke="#3a2a22" strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={Math.sin(ct * 3) * 56} y2={-Math.cos(ct * 3) * 56} stroke="#3a2a22" strokeWidth={5} strokeLinecap="round" /></g>
			{/* Aseel's door leaf (rd: 1 closed … 0 open) */}
			<g><rect x={-120} y={400} width={340 * Math.max(0.12, rd)} height={1060} fill={dull('#c99a86', k)} stroke={dull('#a8786a', k)} strokeWidth={6} /><circle cx={-120 + 340 * Math.max(0.12, rd) - 40} cy={940} r={12} fill="#d9b25a" /></g>
			{/* bathroom door leaf */}
			<g><rect x={760} y={400} width={340 * Math.max(0.12, bd)} height={1060} fill="#f2eee6" stroke="#cfc6b8" strokeWidth={6} />{bd > 0.4 && <rect x={800} y={460} width={340 * bd - 80} height={300} rx={8} fill="#cfdde4" opacity={0.7} />}<circle cx={760 + 340 * Math.max(0.12, bd) - 40} cy={940} r={12} fill="#b9b5ae" /></g>
			<circle cx={1360} cy={520} r={160} fill="#ffd9a0" opacity={0.22} filter="url(#soft)" />
		</Dyn>
	</g>);
};

/* ---------- outside: Aseel's home gate, or the old family house ---------- */
export const Outside: React.FC<{t: number; m: AM; v: 'home' | 'old'; dusk?: number}> = ({t, m, v, dusk = 0}) => {
	const p = AP[m], k = desat(m);
	const sky = m === 'e3' ? ['#a9b8c8', '#d2dae2'] : m === 'e2' ? ['#b9c4c0', '#e2e0cc'] : m === 'nt' ? ['#1c2440', '#3a4466'] : ['#9fc7e2', '#f6e2bc'];
	return (<g>
		<APl name={`out_${v}_${m}`}>
			<defs><linearGradient id={`sky${v}${m}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
			<rect x={-900} y={-500} width={2900} height={2000} fill={`url(#sky${v}${m})`} />
			<path d="M-900,980 Q-300,880 300,960 T1500,930 T2000,960 L2000,1300 L-900,1300 Z" fill={dull('#c9a77c', k)} opacity={0.6} />
			{[-700, 1500, 1800].map((x, i) => <g key={x} transform={`translate(${x},1200)`}><path d={`M0,0 Q-10,-250 10,-480`} stroke={dull('#6a5038', k)} strokeWidth={26} fill="none" />{[-80, -40, 0, 40, 80, 120, 160].map((a, j) => <path key={j} d={`M10,-480 q${Math.cos((a - 90) * 0.0175) * 120},${Math.sin((a - 90) * 0.0175) * 60 + 40} ${Math.cos((a - 90) * 0.0175) * 200},${Math.sin((a - 90) * 0.0175) * 80 + 120}`} stroke={dull('#5f7f4f', k)} strokeWidth={18} fill="none" strokeLinecap="round" />)}</g>)}
			{v === 'home' ? <g>
				<rect x={-900} y={700} width={2900} height={760} fill={dull('#f1ebe0', k)} />
				<rect x={-900} y={690} width={2900} height={30} fill={dull('#d8cbb6', k)} />
				{Array.from({length: 9}).map((_, i) => <rect key={i} x={-880 + i * 340} y={640} width={60} height={60} fill={dull('#d8cbb6', k)} />)}
				<rect x={330} y={760} width={420} height={700} rx={10} fill={dull('#d8cbb6', k)} />
				<path d="M350,1460 L350,900 A190,140 0 0 1 730,900 L730,1460 Z" fill={dull('#6e3a22', k)} />
				<line x1={540} y1={780} x2={540} y2={1460} stroke={dull('#4a2616', k)} strokeWidth={8} />
				{[880, 1000, 1120, 1240, 1360].map((y) => <line key={y} x1={360} y1={y} x2={720} y2={y} stroke={dull('#4a2616', k)} strokeWidth={4} opacity={0.6} />)}
				<circle cx={510} cy={1120} r={10} fill="#d9b25a" /><circle cx={570} cy={1120} r={10} fill="#d9b25a" />
				{Array.from({length: 26}).map((_, i) => <circle key={i} cx={-200 + rnd(i, 3) * 460} cy={700 + rnd(i, 4) * 260} r={30 + rnd(i, 5) * 30} fill={dull(i % 3 ? '#c85a8a' : '#6f8f5a', k)} opacity={0.9} />)}
				<rect x={940} y={880} width={180} height={140} rx={8} fill={dull('#7a5a40', k)} /><rect x={952} y={892} width={156} height={116} fill={p.sky} />
			</g> : <g>
				<rect x={-500} y={600} width={1900} height={860} fill={dull('#c89e6e', k)} />
				{Array.from({length: 14}).map((_, i) => <rect key={i} x={-500 + i * 140} y={560} width={70} height={60} fill={dull('#c89e6e', k)} />)}
				{Array.from({length: 30}).map((_, i) => <rect key={i} x={-480 + (i % 10) * 190 + rnd(i, 2) * 40} y={660 + Math.floor(i / 10) * 260 + rnd(i, 3) * 60} width={60 + rnd(i, 4) * 50} height={6} fill="#000" opacity={0.08} />)}
				<path d="M380,1460 L380,980 A160,140 0 0 1 700,980 L700,1460 Z" fill={dull('#5a3420', k)} />
				{Array.from({length: 4}).map((_, r) => Array.from({length: 3}).map((__, c) => <rect key={r + '' + c} x={410 + c * 95} y={1030 + r * 100} width={70} height={70} rx={6} fill="none" stroke={dull('#3a2010', k)} strokeWidth={5} />))}
				{[-200, 1100].map((x) => <g key={x}><path d={`M${x},900 L${x},780 A60,60 0 0 1 ${x + 120},780 L${x + 120},900 Z`} fill={dull('#4a2c1a', k)} />{[0, 1, 2].map((j) => <line key={j} x1={x + 30 + j * 30} y1={740} x2={x + 30 + j * 30} y2={900} stroke={dull('#8a6a4a', k)} strokeWidth={6} />)}</g>)}
			</g>}
			<rect x={-900} y={1440} width={2900} height={1000} fill={dull('#d8c4a0', k)} />
			{Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={-800 + rnd(i, 7) * 2700} cy={1480 + rnd(i, 8) * 500} rx={20 + rnd(i, 9) * 40} ry={5} fill="#a08560" opacity={0.25} />)}
		</APl>
		<Dyn>
			{[0, 1, 2].map((i) => <ellipse key={i} cx={((t * 12 + i * 700) % 2600) - 800} cy={180 + i * 90} rx={220} ry={46} fill="#fff" opacity={m === 'nt' ? 0.08 : 0.45} filter="url(#soft6)" />)}
			{dusk > 0 && <rect x={-1500} y={-1000} width={4080} height={4000} fill="#ff9a5a" opacity={dusk * 0.28} style={{mixBlendMode: 'soft-light'}} />}
		</Dyn>
	</g>);
};

/* ---------- readers' gathering: warm library hall, pendant lamps, chairs in a circle ---------- */
export const Gather: React.FC<{t: number; m: AM}> = ({t, m}) => {
	const p = AP[m];
	return (<g>
		<APl name={`gather_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill="#e9d2ae" />
			<Plaster x={-900} y={0} w={2900} h={1400} c="#dcbf94" seed={61} />
			{[-760, 1280].map((x) => <g key={x}><rect x={x} y={200} width={560} height={1260} fill="#7a4e30" /><rect x={x + 20} y={220} width={520} height={1220} fill="#5a3620" />{[420, 620, 820, 1020, 1220, 1420].map((y, i) => <g key={y}>{i < 5 && <Spines x0={x + 30} x1={x + 520} y={y - 6} seed={x + i * 13} />}<rect x={x + 10} y={y - 6} width={540} height={20} fill="#7a4e30" /></g>)}</g>)}
			{[-80, 460].map((x) => <g key={x}><path d={`M${x},1000 L${x},520 A170,170 0 0 1 ${x + 340},520 L${x + 340},1000 Z`} fill="#f6e2b5" /><path d={`M${x},1000 L${x},520 A170,170 0 0 1 ${x + 340},520 L${x + 340},1000 Z`} fill="none" stroke="#9a6a48" strokeWidth={14} /><line x1={x + 170} y1={350} x2={x + 170} y2={1000} stroke="#9a6a48" strokeWidth={8} /></g>)}
			<Floor p={AP.mem} />
			<ellipse cx={540} cy={1700} rx={760} ry={190} fill="#a8584c" /><ellipse cx={540} cy={1700} rx={690} ry={160} fill="none" stroke="#e8c48a" strokeWidth={12} />
			<g transform="translate(540,1640)"><ellipse cx={0} cy={-120} rx={190} ry={40} fill="#8a5a3a" /><rect x={-14} y={-120} width={28} height={120} fill="#6e452b" />
				<g transform="translate(-80,-140)"><BookC c="#4f6f98" w={70} h={30} /></g><g transform="translate(-60,-168)"><BookC c="#e8c48a" w={64} h={26} /></g>
				{[40, 100].map((x) => <path key={x} d={`M${x - 16},-170 L${x + 16},-170 L${x + 12},-138 L${x - 12},-138 Z`} fill="#f4efe6" />)}</g>
		</APl>
		<Dyn>
			{[-260, 300, 820, 1340].map((x, i) => <g key={x}><line x1={x} y1={-300} x2={x} y2={300 + (i % 2) * 60} stroke="#3a2a22" strokeWidth={4} /><path d={`M${x - 60},${300 + (i % 2) * 60} L${x + 60},${300 + (i % 2) * 60} L${x + 34},${240 + (i % 2) * 60} L${x - 34},${240 + (i % 2) * 60} Z`} fill="#c9a24a" />
				<circle cx={x} cy={330 + (i % 2) * 60} r={220} fill="#ffcf7a" opacity={0.22 + 0.03 * Math.sin(t * 2 + i)} filter="url(#soft)" /></g>)}
			<path d={`M-600,160 Q540,${330 + Math.sin(t) * 6} 1700,160`} stroke="#5a3a20" strokeWidth={3} fill="none" />
			{Array.from({length: 16}).map((_, i) => {const x = -600 + i * 145, y = 160 + Math.sin((i / 15) * Math.PI) * 170; return <circle key={i} cx={x} cy={y} r={10} fill="#fff1b8" opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} />;})}
			<Dust t={t} x={0} y={400} w={1080} h={1100} n={26} c="#ffe8b0" a={0.6} />
		</Dyn>
	</g>);
};

/* ---------- school corridor ---------- */
export const School: React.FC<{t: number; m: AM}> = ({t, m}) => {
	const p = AP[m], k = desat(m);
	return (<g>
		<APl name={`school_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2000} fill={dull('#efe7d6', k)} />
			<rect x={-900} y={950} width={2900} height={510} fill={dull('#8fb0a0', k)} />
			<rect x={-900} y={940} width={2900} height={16} fill={dull('#6f907f', k)} />
			{[-700, 300, 1300].map((x) => <g key={x}><rect x={x} y={500} width={300} height={960} fill={dull('#6f8f7a', k)} /><rect x={x + 30} y={540} width={240} height={200} fill={p.sky} opacity={0.7} /><circle cx={x + 260} cy={1000} r={12} fill="#d9b25a" /></g>)}
			{[-180, 820].map((x) => <g key={x}><rect x={x} y={420} width={380} height={300} fill={dull('#a8784c', k)} /><rect x={x + 16} y={436} width={348} height={268} fill={dull('#d9b88a', k)} />
				{Array.from({length: 5}).map((_, i) => <rect key={i} x={x + 40 + (i % 3) * 110} y={460 + Math.floor(i / 3) * 120} width={90} height={100} fill={['#fff7e8', '#f6e2b5', '#e6eef4', '#f4d6d0', '#e8f0e0'][i]} transform={`rotate(${(i - 2) * 3} ${x + 85 + (i % 3) * 110} ${510 + Math.floor(i / 3) * 120})`} />)}</g>)}
			<Floor p={{...p, floor: dull('#c8c0b0', k), floor2: dull('#b0a898', k), trim: dull('#6f907f', k)}} />
		</APl>
		<Dyn><Shaft x1={-650} x2={-450} y={540} dx={500} len={1100} c={p.light} a={p.lightA * 0.6} t={t} /></Dyn>
	</g>);
};

/* ---------- school bus, looking back down the aisle ---------- */
export const BusBack: React.FC<{t: number; m: AM}> = ({t, m}) => {
	const k = desat(m);
	const sc = (t * 260) % 900;
	return (<g>
		<APl name={`bus_${m}`}>
			<rect x={-900} y={-500} width={2900} height={2400} fill={dull('#d9d4c4', k)} />
			<path d="M-900,-100 L240,520 L840,520 L2000,-100 Z" fill={dull('#efeadc', k)} />
			<path d="M-900,2000 L240,1240 L840,1240 L2000,2000 Z" fill={dull('#6a6a6e', k)} />
			<rect x={240} y={520} width={600} height={720} fill={dull('#c9c2ae', k)} /><rect x={330} y={600} width={420} height={260} rx={20} fill="#000" opacity={0.25} />
		</APl>
		<Dyn>
			{[-1, 1].map((sd) => {const x0 = sd < 0 ? -900 : 2000, x1 = sd < 0 ? 240 : 840; return (<g key={sd}>
				<clipPath id={`bw${sd}`}><path d={`M${x0},250 L${x1},640 L${x1},860 L${x0},1000 Z`} /></clipPath>
				<g clipPath={`url(#bw${sd})`}><rect x={-900} y={200} width={2900} height={900} fill={m === 'e3' ? '#b8c6d4' : '#cfe0ea'} />
					{Array.from({length: 6}).map((_, i) => {const x = ((i * 300 + sc * (sd < 0 ? 1 : -1)) % 1800 + 1800) % 1800 - 900; return <g key={i}><rect x={x} y={760} width={30} height={240} fill="#6a5038" /><ellipse cx={x + 15} cy={740} rx={100} ry={40} fill="#5f7f4f" /></g>;})}
					<rect x={-900} y={880} width={2900} height={200} fill="#d8c4a0" /></g>
				<path d={`M${x0},250 L${x1},640 L${x1},860 L${x0},1000 Z`} fill="none" stroke={dull('#8a8478', k)} strokeWidth={14} />
				{[0.3, 0.6].map((f) => <line key={f} x1={x0 + (x1 - x0) * f} y1={250 + 390 * f} x2={x0 + (x1 - x0) * f} y2={1000 - 140 * f} stroke={dull('#8a8478', k)} strokeWidth={10} />)}
			</g>);})}
		</Dyn>
	</g>);
};
/** a bus bench back, drawn in front of whoever sits on it */
export const BusSeat: React.FC<{x: number; y: number; s?: number; m: AM}> = ({x, y, s = 1, m}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-230} y={-330} width={460} height={250} rx={40} fill={dull('#3f5a8a', desat(m))} /><rect x={-230} y={-330} width={460} height={40} rx={20} fill={dull('#5f7aa8', desat(m))} /><rect x={-240} y={-90} width={480} height={30} rx={10} fill="#8a8a8a" />
</g>);

/* ---------- dream: misty abstract space (symbolic light only) ---------- */
export const Dream: React.FC<{t: number; a?: number}> = ({t, a = 1}) => (<g opacity={a}>
	<defs><radialGradient id="dr1" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#f3eefb" /><stop offset="0.5" stopColor="#c9c2e2" /><stop offset="1" stopColor="#6c6a9a" /></radialGradient>
		<radialGradient id="dr2" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffffff" stopOpacity="0.8" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient></defs>
	<rect x={-1500} y={-1000} width={4080} height={4000} fill="url(#dr1)" />
	{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={540 + Math.sin(t * 0.2 + i * 1.7) * 600} cy={1500 + i * 60 + Math.cos(t * 0.15 + i) * 30} rx={600} ry={120} fill="url(#dr2)" opacity={0.55} />)}
	{Array.from({length: 26}).map((_, i) => <circle key={'o' + i} cx={(rnd(i, 2) * 1600 - 260 + Math.sin(t * 0.3 + i) * 40)} cy={((rnd(i, 3) * 1900 - t * (10 + rnd(i, 4) * 14)) % 1900 + 1900) % 1900} r={4 + rnd(i, 5) * 10} fill="#fff" opacity={0.35 + 0.3 * Math.sin(t + i)} />)}
	<rect x={-1500} y={1380} width={4080} height={1000} fill="#e6e0f2" opacity={0.6} />
</g>);

/* ---------- plates composition ---------- */
export const ASetFor: React.FC<{name: string}> = ({name}) => {
	const [set, a, b] = name.split('_');
	if (set === 'aroom') return <ARoom t={0} m={a as AM} gaps={b === 'g' ? 1 : 0} />;
	if (set === 'majlis') return <Majlis t={0} m={a as AM} old={b === 'old'} />;
	if (set === 'bro') return <BroRoom t={0} m={a as AM} />;
	if (set === 'hall') return <Hall t={0} m={a as AM} />;
	if (set === 'out') return <Outside t={0} m={b as AM} v={a as 'home' | 'old'} />;
	if (set === 'gather') return <Gather t={0} m={a as AM} />;
	if (set === 'school') return <School t={0} m={a as AM} />;
	return <BusBack t={0} m={a as AM} />;
};

/* a character drawn as a backlit silhouette (hooks, claims, distance) */
export const Sil: React.FC<React.ComponentProps<typeof Z> & {c?: string}> = ({c = '#2a2c3a', ...p}) => <Z {...p} tint={c} tintA={0.92} />;
export type {ZWho};
