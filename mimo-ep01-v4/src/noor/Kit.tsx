// «نور — المكالمة اللي ما إجت»: sets, props and close-up inserts.
// Backgrounds span x -1000..2100 so the same shots recompose for 16:9.
import React from 'react';
import {Grade} from '../zahraa/Common';
import {k, L, cl} from '../hd/Kit';
import {Hand} from '../omar/Kit';

export const FLOOR = 1450, FY = FLOOR + 30;
const W0 = -1000, WW = 3100;
const NOOR_SLEEVE = '#a189b6', NOOR_SKIN = '#e8bb98', MOM_SLEEVE = '#66723f', MOM_SKIN = '#e9be9c';
export {NOOR_SLEEVE, NOOR_SKIN};

/* ---------- small props ---------- */
export const Cable: React.FC<{x: number; y: number; to: [number, number]}> = ({x, y, to}) => (
	<path d={`M${x},${y} C${x},${y + 80} ${to[0] - 40},${to[1] - 30} ${to[0]},${to[1]}`} stroke="#f4f1ea" strokeWidth={6} fill="none" strokeLinecap="round" />);
/** phone lying flat (side view on a surface) */
export const PhoneFlat: React.FC<{glow?: number}> = ({glow = 0}) => (<g>
	<rect x={-46} y={-10} width={92} height={10} rx={4} fill="#1d2026" />
	{glow > 0 && <ellipse cx={0} cy={-14} rx={70} ry={26} fill="#cfe6ff" opacity={0.5 * glow} filter="url(#soft)" />}
</g>);
export const Notes: React.FC<{n?: number; r?: number}> = ({n = 5, r = 0}) => (<g transform={`rotate(${r})`}>
	{Array.from({length: n}).map((_, i) => <g key={i} transform={`translate(${i * 3},${-i * 4}) rotate(${(i % 3 - 1) * 3})`}>
		<rect x={-70} y={-34} width={140} height={68} rx={4} fill={i % 2 ? '#9fbf9a' : '#b2cfa8'} stroke="#7d9c78" strokeWidth={2} />
		<circle cx={0} cy={0} r={16} fill="none" stroke="#7d9c78" strokeWidth={3} /></g>)}
</g>);
export const Bag: React.FC<{c?: string; open?: number}> = ({c = '#6f7f9a', open = 0}) => (<g>
	<rect x={-130} y={-150} width={260} height={150} rx={22} fill={c} />
	<rect x={-130} y={-150} width={260} height={30} rx={14} fill="#000" opacity={0.12} />
	{open > 0 && <path d={`M-120,-150 Q0,${-150 - 60 * open} 120,-150`} fill="none" stroke="#3a4458" strokeWidth={8} />}
	<path d="M-70,-150 Q-70,-220 0,-220 Q70,-220 70,-150" stroke="#3a4458" strokeWidth={12} fill="none" />
</g>);
export const WorkBag: React.FC = () => (<g>
	<path d="M-110,0 L-96,-170 L96,-170 L110,0 Z" fill="#8a6a54" /><path d="M-60,-170 Q-60,-250 0,-250 Q60,-250 60,-170" stroke="#5e4636" strokeWidth={12} fill="none" />
	<rect x={-96} y={-120} width={192} height={10} fill="#000" opacity={0.12} />
</g>);
export const Glass: React.FC = () => (<g><path d="M-22,-70 L22,-70 L17,0 L-17,0 Z" fill="#dbeef5" opacity={0.85} /><rect x={-19} y={-44} width={38} height={40} fill="#a9d4e6" opacity={0.7} /></g>);
const Bulbs: React.FC<{x0: number; x1: number; y: number; sag: number; t: number; c?: string[]}> = ({x0, x1, y, sag, t, c = ['#ffd27a', '#ff9d7a', '#a6e0ff', '#c9f29a']}) => {
	const n = Math.round((x1 - x0) / 70);
	return (<g><path d={`M${x0},${y} Q${(x0 + x1) / 2},${y + sag * 2} ${x1},${y}`} stroke="#3a3040" strokeWidth={3} fill="none" />
		{Array.from({length: n + 1}).map((_, i) => {const u = i / n, x = L(x0, x1, u), yy = y + 4 * sag * u * (1 - u) + 10, a = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.7);
			return <g key={i}><circle cx={x} cy={yy} r={10} fill={c[i % c.length]} opacity={a} /><circle cx={x} cy={yy} r={26} fill={c[i % c.length]} opacity={0.22 * a} /></g>;})}</g>);
};

/* ---------- Noor's bedroom (mother's house = 'home', grandparents' house = 'gp') ---------- */
export type RM = 'day' | 'night' | 'morning' | 'eve';
export const NRoom: React.FC<{t: number; m?: RM; place?: 'home' | 'gp'; glow?: number}> = ({t, m = 'day', place = 'home', glow = 0}) => {
	const night = m === 'night', gp = place === 'gp';
	const wall = night ? (gp ? '#5e6478' : '#5a6078') : gp ? '#efe2cc' : '#e4dccd';
	const sky = night ? '#25304e' : m === 'morning' ? '#f8dfb4' : m === 'eve' ? '#f1c69a' : '#d6e8f0';
	return (<g>
		<rect x={W0} y={-200} width={WW} height={1700} fill={wall} />
		{gp && Array.from({length: 22}).map((_, i) => <line key={i} x1={-980 + i * 150} y1={-200} x2={-980 + i * 150} y2={1120} stroke={night ? '#545a6e' : '#e6d6bc'} strokeWidth={14} />)}
		<rect x={W0} y={1120} width={WW} height={330} fill={night ? '#4e546a' : gp ? '#dcc8a8' : '#d4cab6'} />
		{/* window */}
		<g transform="translate(640,380)">
			<rect x={-20} y={-20} width={420} height={500} rx={8} fill={night ? '#6a7088' : '#f3ecde'} />
			<rect x={0} y={0} width={380} height={460} fill={sky} />
			{night ? <circle cx={270} cy={110} r={34} fill="#f3ecd2" opacity={0.9} /> : <circle cx={m === 'morning' ? 90 : 280} cy={m === 'eve' ? 380 : 120} r={50} fill="#fff3d0" opacity={0.7} />}
			{gp && <path d="M0,460 Q60,330 120,460 Q190,300 260,460 Q320,350 380,460 Z" fill={night ? '#2c3a3a' : '#9dbf8a'} opacity={0.8} />}
			<rect x={186} y={0} width={8} height={460} fill={night ? '#6a7088' : '#f3ecde'} /><rect x={0} y={226} width={380} height={8} fill={night ? '#6a7088' : '#f3ecde'} />
			<path d={`M-40,-30 L60,-30 Q${40 + Math.sin(t * 0.8) * 6},240 70,520 L-40,520 Z`} fill={gp ? (night ? '#6a5a6e' : '#c79aac') : night ? '#5d667e' : '#a8b9c8'} />
			<path d={`M420,-30 L320,-30 Q${340 - Math.sin(t * 0.8) * 6},240 310,520 L420,520 Z`} fill={gp ? (night ? '#6a5a6e' : '#c79aac') : night ? '#5d667e' : '#a8b9c8'} />
		</g>
		{gp && <g transform="translate(-260,520)"><rect x={-80} y={-100} width={160} height={200} rx={6} fill="#a8784c" /><rect x={-64} y={-84} width={128} height={168} fill={night ? '#5a6a6a' : '#cfe0d0'} /><path d="M-64,84 L-20,10 L20,50 L64,-10 L64,84 Z" fill={night ? '#44544a' : '#8fb486'} /></g>}
		<rect x={W0} y={FLOOR} width={WW} height={900} fill={night ? '#454658' : gp ? '#c4a27a' : '#b8a184'} />
		{gp && <ellipse cx={300} cy={1560} rx={620} ry={90} fill={night ? '#5a3e4a' : '#a84f48'} opacity={0.7} />}
		{/* bed */}
		<rect x={-140} y={1190} width={760} height={150} rx={20} fill={night ? '#7a86a6' : gp ? '#f4e9ee' : '#e9ecef'} />
		<rect x={-140} y={1330} width={760} height={120} fill={night ? '#4e5670' : gp ? '#9a6a4a' : '#8a7a6a'} />
		<rect x={-180} y={960} width={60} height={490} rx={10} fill={night ? '#4e5670' : gp ? '#9a6a4a' : '#8a7a6a'} />
		<rect x={-110} y={1130} width={230} height={90} rx={36} fill={night ? '#a3adc6' : '#fbfbf8'} />
		{gp && <rect x={220} y={1180} width={400} height={40} rx={14} fill={night ? '#8a7aa0' : '#c79aac'} />}
		{/* nightstand + lamp + phone on charger */}
		<g transform="translate(830,1450)">
			<rect x={-100} y={-250} width={200} height={250} rx={6} fill={night ? '#4e5670' : gp ? '#9a6a4a' : '#9a8068'} />
			<rect x={-86} y={-200} width={172} height={10} fill="#000" opacity={0.12} />
			<rect x={-8} y={-380} width={16} height={130} fill="#666" /><path d="M-60,-380 L60,-380 L40,-460 L-40,-460 Z" fill={night ? '#f3d98a' : '#efe1bf'} />
			<g transform="translate(-30,-250)"><PhoneFlat glow={glow} /></g>
			<Cable x={-76} y={-252} to={[-100, -120]} />
		</g>
		{night && <circle cx={830} cy={1050} r={280} fill="#ffd98a" opacity={0.16} />}
		{night && <Grade c="#3a4a7a" a={0.16} mode="multiply" />}
	</g>);
};
/** the nightstand point where the phone lies, for reach targets */
export const PHONE_AT: [number, number] = [800, 1200];

/* ---------- café (mother's café in the evening, or the first job) ---------- */
export const CafeSet: React.FC<{t: number; eve?: boolean}> = ({t, eve}) => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill={eve ? '#cbb59a' : '#e9d9bf'} />
	<rect x={W0} y={-200} width={WW} height={180} fill={eve ? '#7a5a44' : '#9a7454'} />
	{/* menu boards (shapes only, no text) */}
	{[160, 560].map((x) => <g key={x} transform={`translate(${x},260)`}><rect x={-170} y={-120} width={340} height={240} rx={10} fill="#2f3a36" />
		{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-140} y={-90 + i * 52} width={170} height={14} rx={7} fill="#e8e2d2" opacity={0.6} /><rect x={80} y={-90 + i * 52} width={50} height={14} rx={7} fill="#e8e2d2" opacity={0.5} /></g>)}</g>)}
	{/* shelves with jars */}
	{[1400, -560].map((x) => <g key={x}><rect x={x - 220} y={420} width={440} height={16} fill="#8a6446" />{[0, 1, 2, 3].map((i) => <rect key={i} x={x - 190 + i * 100} y={350} width={60} height={70} rx={10} fill={['#c9a06a', '#a7c4b5', '#e3c48a', '#b98d7a'][i]} />)}</g>)}
	{/* pendant lamps */}
	{[-300, 140, 540, 940, 1380].map((x, i) => <g key={x}><line x1={x} y1={-20} x2={x} y2={150} stroke="#3a2a20" strokeWidth={4} />
		<path d={`M${x - 50},210 L${x + 50},210 L${x + 30},150 L${x - 30},150 Z`} fill="#3a4a44" />
		<circle cx={x} cy={240} r={eve ? 150 : 90} fill="#ffd690" opacity={(eve ? 0.3 : 0.15) + 0.03 * Math.sin(t * 2 + i)} filter="url(#soft)" /></g>)}
	<rect x={W0} y={FLOOR} width={WW} height={900} fill={eve ? '#8a6a52' : '#b08a68'} />
	{Array.from({length: 30}).map((_, i) => <line key={i} x1={-1000 + i * 110} y1={FLOOR} x2={-1000 + i * 110 - 200} y2={2200} stroke="#000" strokeWidth={3} opacity={0.06} />)}
	{/* espresso machine on the back counter */}
	<g transform="translate(700,1040)"><rect x={-130} y={-200} width={260} height={200} rx={14} fill="#b9bcc0" /><rect x={-110} y={-180} width={220} height={60} rx={8} fill="#8a8e94" />
		<rect x={-70} y={-60} width={30} height={40} fill="#3a3a3a" /><rect x={40} y={-60} width={30} height={40} fill="#3a3a3a" />
		<path d={`M-55,-80 q${Math.sin(t * 3) * 6},-30 0,-60`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.35} /></g>
	<rect x={W0} y={1040} width={WW} height={14} fill="#7a5a40" />
	{/* tables */}
	{[-640, 1520].map((x) => <g key={x} transform={`translate(${x},1450)`}><rect x={-110} y={-260} width={220} height={20} rx={8} fill="#7a5a40" /><rect x={-10} y={-240} width={20} height={240} fill="#5a4030" />
		<g transform="translate(-40,-260)"><path d="M-18,-36 L18,-36 L14,0 L-14,0 Z" fill="#f5efe4" /></g></g>)}
	{eve && <Grade c="#ffcf9a" a={0.1} mode="screen" />}
</g>);
/** the front counter, drawn over the person behind it */
export const CafeCounter: React.FC<{x?: number; w?: number; c?: string; top?: string; cups?: boolean}> = ({x = 540, w = 820, c = '#8a6446', top = '#c69a68', cups = true}) => (<g transform={`translate(${x},0)`}>
	<rect x={-w / 2} y={1120} width={w} height={330} fill={c} />
	{[0, 1, 2].map((i) => <rect key={i} x={-w / 2 + 30 + i * (w - 60) / 3} y={1160} width={(w - 60) / 3 - 20} height={250} rx={8} fill="#000" opacity={0.08} />)}
	<rect x={-w / 2 - 20} y={1100} width={w + 40} height={30} rx={8} fill={top} />
	{cups && <g><g transform={`translate(${w / 2 - 120},1100)`}><path d="M-22,-46 L22,-46 L18,0 L-18,0 Z" fill="#f5efe4" /><ellipse cx={0} cy={-46} rx={22} ry={6} fill="#b97a4a" /></g>
		<rect x={-w / 2 + 60} y={1040} width={110} height={60} rx={6} fill="#5a6a64" /></g>}
</g>);

/* ---------- new workplace: a bookshop / stationery store ---------- */
export const ShopSet: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill="#e6e0d2" />
	{[-700, -160, 1240, 1780].map((x, j) => <g key={x}><rect x={x - 240} y={160} width={480} height={1290} fill="#8a6a50" />
		{[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={x - 220} y={190 + r * 250} width={440} height={220} fill="#6e523c" />
			{Array.from({length: 11}).map((_, i) => {const h = 140 + ((i * 37 + r * 11 + j * 5) % 60); return <rect key={i} x={x - 210 + i * 39} y={400 + r * 250 - h} width={32} height={h} rx={3} fill={['#c9725a', '#5e7fa6', '#e0b45a', '#6f9a7a', '#9a7ab0', '#d9cdb5'][(i + r + j) % 6]} />;})}</g>)}</g>)}
	{/* window with street light */}
	<rect x={300} y={200} width={480} height={640} fill="#d6e6ee" /><rect x={300} y={200} width={480} height={640} fill="#fff" opacity={0.15 + 0.05 * Math.sin(t)} />
	<rect x={536} y={200} width={8} height={640} fill="#efe8da" /><rect x={300} y={516} width={480} height={8} fill="#efe8da" />
	<rect x={W0} y={FLOOR} width={WW} height={900} fill="#bba78a" />
	<rect x={W0} y={FLOOR} width={WW} height={10} fill="#a8946f" />
</g>);
export const ShopCounter: React.FC<{x?: number}> = ({x = 540}) => (<g transform={`translate(${x},0)`}>
	<rect x={-330} y={1150} width={660} height={300} fill="#6e8a8a" /><rect x={-350} y={1128} width={700} height={30} rx={8} fill="#cfc3a8" />
	<g transform="translate(-200,1128)"><rect x={-40} y={-26} width={80} height={26} rx={4} fill="#c9725a" /><rect x={-34} y={-46} width={70} height={20} rx={4} fill="#5e7fa6" /></g>
	<g transform="translate(200,1128)"><rect x={-60} y={-60} width={120} height={60} rx={6} fill="#3a3f44" /><rect x={-50} y={-52} width={100} height={30} rx={4} fill="#a9c9b9" /></g>
</g>);

/* ---------- festival: stalls, string lights, evening sky ---------- */
export const FestSet: React.FC<{t: number}> = ({t}) => (<g>
	<defs><linearGradient id="festsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4a7a" /><stop offset="0.6" stopColor="#c98a8a" /><stop offset="1" stopColor="#f3c08a" /></linearGradient></defs>
	<rect x={W0} y={-200} width={WW} height={1700} fill="url(#festsky)" />
	{[-800, -300, 200, 700, 1200, 1700].map((x, i) => <rect key={x} x={x} y={700 - (i % 3) * 120} width={260} height={800} fill="#5a5470" opacity={0.6} />)}
	<Bulbs x0={-1000} x1={2100} y={420} sag={60} t={t} />
	<Bulbs x0={-1000} x1={2100} y={620} sag={40} t={t + 1} />
	{/* stalls */}
	{[-560, 200, 960, 1640].map((x, i) => <g key={x} transform={`translate(${x},1450)`}>
		<rect x={-220} y={-520} width={440} height={520} fill={['#e9d6b8', '#d8e2d0', '#efd2c8', '#d8d2e8'][i]} />
		{Array.from({length: 8}).map((_, j) => <path key={j} d={`M${-240 + j * 60},-620 L${-180 + j * 60},-620 L${-180 + j * 60},-540 Q${-210 + j * 60},-500 ${-240 + j * 60},-540 Z`} fill={j % 2 ? '#f5efe4' : ['#c9564a', '#4f8a7a', '#d9944a', '#7a5ab0'][i]} />)}
		<rect x={-220} y={-260} width={440} height={30} fill="#8a6446" />
		{[0, 1, 2, 3].map((j) => <circle key={j} cx={-150 + j * 100} cy={-290} r={26} fill={['#e8b860', '#c9564a', '#8fbf7a', '#f0d08a'][(i + j) % 4]} />)}
	</g>)}
	{/* balloons */}
	{[[-200, 820], [520, 760], [1300, 840]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y + Math.sin(t * 1.4 + i) * 12})`}><ellipse cx={0} cy={0} rx={34} ry={42} fill={['#e86a6a', '#6ab0e8', '#f0c84a'][i]} /><path d="M0,42 q-10,60 6,140" stroke="#fff" strokeWidth={2} fill="none" opacity={0.6} /></g>)}
	<rect x={W0} y={FLOOR} width={WW} height={900} fill="#8a7a72" />
	<rect x={W0} y={FLOOR} width={WW} height={900} fill="#ffd8a0" opacity={0.1} />
</g>);

/* ---------- the big staircase: h 0 afternoon → 1 sunset → 2 dusk ---------- */
export const StairsSet: React.FC<{t: number; h: number}> = ({t, h}) => {
	const sky = h < 1 ? ['#9fc7e2', '#f2e2c0'] : h < 1.6 ? ['#d98a6a', '#f6c58a'] : ['#2c3556', '#7a6a8a'];
	const stone = h < 1 ? '#d8c8ac' : h < 1.6 ? '#d8b08e' : '#7a7488';
	return (<g>
		<defs><linearGradient id={'st' + Math.round(h * 10)} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
		<rect x={W0} y={-200} width={WW} height={1700} fill={`url(#st${Math.round(h * 10)})`} />
		{h >= 1 && h < 1.6 && <circle cx={1400} cy={760} r={110} fill="#ffe2a8" opacity={0.85} />}
		{h >= 1.6 && Array.from({length: 18}).map((_, i) => <circle key={i} cx={-900 + (i * 173) % 3000} cy={40 + (i * 97) % 600} r={3} fill="#fff" opacity={0.5 + 0.3 * Math.sin(t * 2 + i)} />)}
		{/* city skyline */}
		{Array.from({length: 16}).map((_, i) => <rect key={i} x={-1000 + i * 200} y={760 - ((i * 53) % 220)} width={170} height={500} fill={h >= 1.6 ? '#3a3a52' : '#a8a4a8'} opacity={0.7} />)}
		{h >= 1.6 && Array.from({length: 30}).map((_, i) => <rect key={'w' + i} x={-980 + (i * 103) % 3000} y={640 + (i * 71) % 300} width={14} height={18} fill="#ffd98a" opacity={0.8} />)}
		{/* steps */}
		{Array.from({length: 14}).map((_, i) => <g key={i}><rect x={W0} y={880 + i * 48} width={WW} height={48} fill={stone} /><rect x={W0} y={880 + i * 48} width={WW} height={10} fill="#fff" opacity={0.16} /><rect x={W0} y={918 + i * 48} width={WW} height={10} fill="#000" opacity={0.08} /></g>)}
		{/* lamp posts */}
		{[-500, 1600].map((x) => <g key={x}><rect x={x - 8} y={300} width={16} height={1150} fill="#3a3a44" /><circle cx={x} cy={290} r={28} fill={h >= 1.6 ? '#ffe2a0' : '#eeeeee'} />
			{h >= 1.6 && <circle cx={x} cy={290} r={200} fill="#ffd98a" opacity={0.25} filter="url(#soft)" />}</g>)}
		<rect x={W0} y={1552} width={WW} height={800} fill={stone} /><rect x={W0} y={1552} width={WW} height={800} fill="#000" opacity={0.1} />
		{h >= 1.6 && <Grade c="#3a4a7a" a={0.18} mode="multiply" />}
	</g>);
};
export const STEP = (i: number) => 880 + i * 48; // top edge of step i

/* ---------- a house front door (mother's house or the grandparents') ---------- */
export const Porch: React.FC<{t: number; v: 'mom' | 'gp'; open?: number; eve?: boolean}> = ({t, v, open = 0, eve}) => {
	const gp = v === 'gp';
	const wall = gp ? '#e8d8b8' : '#d8cdbd', door = gp ? '#4f7a6a' : '#6e4a32';
	const w = 380 * (1 - open * 0.8);
	return (<g>
		<rect x={W0} y={-200} width={WW} height={1700} fill={eve ? '#b9b2b8' : '#a9cce4'} />
		<rect x={W0} y={120} width={WW} height={1330} fill={wall} />
		{Array.from({length: 26}).map((_, i) => <line key={i} x1={W0} y1={160 + i * 52} x2={2100} y2={160 + i * 52} stroke="#000" strokeWidth={2} opacity={0.05} />)}
		{[-520, 1560].map((x) => <g key={x}><rect x={x - 150} y={420} width={300} height={360} fill="#8a6a50" /><rect x={x - 130} y={440} width={260} height={320} fill={eve ? '#f3cf8a' : '#cfe2ee'} opacity={eve ? 0.85 : 1} />
			<rect x={x - 4} y={440} width={8} height={320} fill="#8a6a50" />{gp && <rect x={x - 160} y={780} width={320} height={60} rx={8} fill="#7a9a5a" />}</g>)}
		{/* doorway */}
		<rect x={330} y={600} width={420} height={850} fill="#5a4a3e" />
		<rect x={350} y={620} width={380} height={830} fill="#3a2a20" />
		{open > 0 && <g><rect x={350} y={620} width={380} height={830} fill="#ffe2b0" opacity={0.55 * open} /><circle cx={540} cy={900} r={260} fill="#fff0c8" opacity={0.35 * open} filter="url(#soft)" /></g>}
		<path d={`M350,620 L${350 + w},${620 + open * 26} L${350 + w},${1450 - open * 12} L350,1450 Z`} fill={door} />
		{[760, 980, 1200].map((y) => <rect key={y} x={350 + w * 0.12} y={y + open * 8} width={w * 0.76} height={150} rx={8} fill="#000" opacity={0.12} />)}
		<circle cx={350 + w * 0.86} cy={1060 + open * 6} r={12} fill="#d9b25a" />
		<rect x={300} y={1450} width={480} height={40} fill="#b8aa98" />
		{gp && <g transform="translate(870,1450)"><path d="M-60,0 L-46,-120 L46,-120 L60,0 Z" fill="#b9704a" /><circle cx={0} cy={-170} r={70} fill="#6f9a5a" /><circle cx={-40} cy={-140} r={50} fill="#7fae66" /></g>}
		<rect x={W0} y={FLOOR} width={WW} height={900} fill="#a8a094" />
		{eve && <Grade c="#ffb070" a={0.12} mode="multiply" />}
	</g>);
};
/** interior side of the doorway, for the knock seen from inside */
export const DoorInside: React.FC<{t: number; m?: 'warm' | 'loss'}> = ({m = 'warm'}) => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill={m === 'warm' ? '#e8d6b8' : '#cfd2d4'} />
	<rect x={W0} y={1120} width={WW} height={330} fill={m === 'warm' ? '#dcc6a2' : '#c2c6c8'} />
	<rect x={330} y={540} width={420} height={910} fill="#5a4030" /><rect x={350} y={560} width={380} height={890} fill="#7a5238" />
	{[700, 950, 1200].map((y) => <rect key={y} x={390} y={y} width={300} height={200} rx={8} fill="#000" opacity={0.1} />)}
	<circle cx={680} cy={1020} r={13} fill="#d9b25a" />
	<rect x={-460} y={980} width={300} height={470} fill="#9a7458" /><rect x={-440} y={1000} width={260} height={40} fill="#000" opacity={0.1} />
	<rect x={W0} y={FLOOR} width={WW} height={900} fill={m === 'warm' ? '#b68e68' : '#9a9590'} />
</g>);

/* ---------- inserts ---------- */
/** the phone on the nightstand from above: notification glow, a hand reaching then pulling back */
export const ChargerClose: React.FC<{t: number; lt: number; glow?: number; reach?: number; night?: boolean; dark?: number}> = ({t, glow = 0, reach = 0, night, dark = 0}) => (<g>
	<rect x={W0} y={-200} width={WW} height={2400} fill={night ? '#5a4c48' : '#9a8068'} />
	{Array.from({length: 14}).map((_, i) => <line key={i} x1={W0} y1={i * 170} x2={2100} y2={i * 170 + 30} stroke="#000" strokeWidth={4} opacity={0.06} />)}
	<path d="M700,1100 C900,1300 1000,1500 1200,2200" stroke="#f4f1ea" strokeWidth={18} fill="none" strokeLinecap="round" />
	<g transform="translate(540,940) rotate(-6)">
		<rect x={-230} y={-440} width={460} height={880} rx={56} fill="#1d2026" />
		<rect x={-206} y={-410} width={412} height={820} rx={40} fill={glow > 0 ? '#2e3a4e' : '#14171c'} />
		{glow > 0 && <g opacity={glow}>
			<text x={0} y={-250} textAnchor="middle" fontFamily="Tajawal" fontWeight={700} fontSize={84} fill="#eef2f8">{`${10 + Math.floor(t / 60) % 2}:4${Math.floor(t) % 10}`.slice(0, 5)}</text>
			<rect x={-176} y={-120} width={352} height={110} rx={26} fill="#eef2f8" opacity={0.9} />
			<circle cx={130} cy={-65} r={28} fill="#8aa0b8" /><rect x={-150} y={-90} width={200} height={16} rx={8} fill="#8a94a4" /><rect x={-150} y={-56} width={140} height={14} rx={7} fill="#b0b8c4" />
		</g>}
		<rect x={-30} y={420} width={60} height={30} rx={8} fill="#cfcac0" />
	</g>
	{glow > 0 && <circle cx={540} cy={900} r={520} fill="#bcd6ff" opacity={0.14 * glow} filter="url(#soft)" />}
	{reach > 0 && <Hand x={L(1400, 760, reach)} y={L(1900, 1300, reach)} r={-38} s={1.25} sleeve={NOOR_SLEEVE} skin={NOOR_SKIN} grip={0.1} />}
	{dark > 0 && <rect x={W0} y={-200} width={WW} height={2400} fill="#101424" opacity={dark} />}
	{night && <Grade c="#3a4a7a" a={0.2} mode="multiply" />}
</g>);
/** counting notes at the end of a long day, then handing them over */
export const MoneyClose: React.FC<{t: number; lt: number; d: number}> = ({lt, d}) => {
	const count = k(lt, 0.3, d * 0.6), give = k(lt, d * 0.62, d * 0.9);
	const flips = Math.floor(count * 6);
	return (<g>
		<rect x={W0} y={-200} width={WW} height={2400} fill="#8a6446" />
		<rect x={W0} y={-200} width={WW} height={2400} fill="#ffcf9a" opacity={0.08} />
		<g transform={`translate(${L(470, 700, give)},${L(1230, 900, give)}) scale(2.3)`}>
			<Notes n={6 - Math.min(flips, 5)} r={-8} />
		</g>
		{Array.from({length: Math.min(flips, 5)}).map((_, i) => <g key={i} transform={`translate(${L(700, 720, give)},${L(1250 - i * 8, 900 - i * 8, give)}) rotate(${10 - i * 3}) scale(2.3)`}><Notes n={1} /></g>)}
		<Hand x={L(380, 600, give)} y={L(1500, 1300, give)} r={L(20, 50, give)} s={1.15} sleeve={NOOR_SLEEVE} skin={NOOR_SKIN} grip={0.35 + 0.2 * Math.sin(lt * 9) * (1 - give)} />
		<Hand x={L(760, 640, give)} y={L(1560, 1320, give)} r={L(-18, -40, give)} s={1.15} sleeve={NOOR_SLEEVE} skin={NOOR_SKIN} grip={0.3} />
		{give > 0.05 && <Hand x={L(1500, 1080, give)} y={L(400, 560, give)} r={-150} s={1.15} sleeve={MOM_SLEEVE} skin={MOM_SKIN} grip={give > 0.9 ? 0.6 : 0.1} />}
	</g>);
};
/** packing a few clothes into a small bag, the phone beside it (EP2 end) */
export const PackClose: React.FC<{t: number; lt: number; d: number; look?: number}> = ({lt, d}) => {
	const fold = (i: number) => k(lt, 0.4 + i * d * 0.22, 0.4 + i * d * 0.22 + d * 0.18);
	return (<g>
		<rect x={W0} y={-200} width={WW} height={2400} fill="#c9b8a4" />
		<g transform="translate(540,1220) scale(2.4)"><Bag c="#6f7f9a" open={1} /></g>
		{[0, 1, 2].map((i) => {const f = fold(i); return <g key={i} transform={`translate(${L(-80 + i * 70, 540, f)},${L(560, 1000 - i * 30, f)}) rotate(${L(-20 + i * 14, 0, f)})`}>
			<rect x={-150} y={-60} width={300} height={120} rx={20} fill={['#efe6d8', '#a189b6', '#5e7fa6'][i]} /><rect x={-150} y={-10} width={300} height={8} fill="#000" opacity={0.08} /></g>;})}
		<g transform="translate(1000,1520) rotate(12) scale(2.2)"><rect x={-46} y={-80} width={92} height={160} rx={14} fill="#1d2026" /><rect x={-40} y={-72} width={80} height={144} rx={10} fill="#14171c" /></g>
		<Hand x={L(300, 600, k(lt, 0, d * 0.7))} y={1500} r={14} s={1.2} sleeve={NOOR_SLEEVE} skin={NOOR_SKIN} grip={0.5} />
	</g>);
};
