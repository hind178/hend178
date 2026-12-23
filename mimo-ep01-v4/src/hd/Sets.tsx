// «حنين ودعاء» — painted sets (vertical 1080×1920 world, floor line y 1450). Static parts are baked once as
// watercolour plates (HDPlate → public/hdplates); moving parts (doors, light, leaves, clocks, birds) stay live.
import React from 'react';
import {staticFile} from 'remotion';
import {rnd} from '../kit';
import {PlateCtx, PLATE, Shaft, Dust} from '../zahraa/Sets';

export const FLOOR = 1450;
const HPl: React.FC<{name: string; children: React.ReactNode}> = ({name, children}) => {
	const baking = React.useContext(PlateCtx);
	if (baking) return <g filter="url(#wc)">{children}</g>;
	return <image href={staticFile(`hdplates/${name}.png`)} x={PLATE.x} y={PLATE.y} width={PLATE.w} height={PLATE.h} />;
};
export const Dyn: React.FC<{children: React.ReactNode}> = ({children}) => (React.useContext(PlateCtx) ? null : <>{children}</>);

const Sky: React.FC<{id: string; a: string; b: string}> = ({id, a, b}) => (<>
	<defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
	<rect x={-1000} y={-200} width={3100} height={1700} fill={`url(#${id})`} />
</>);
const Palm: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#6f8a58'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M0,0 Q-14,-260 12,-520" stroke="#7a5c40" strokeWidth={30} fill="none" />
	{[-160, -120, -80, -40, 0, 40, 80, 120, 160].map((a, j) => <path key={j} d={`M12,-520 q${Math.sin(a * 0.0175) * 120},${-Math.cos(a * 0.0175) * 50 + 30} ${Math.sin(a * 0.0175) * 220},${-Math.cos(a * 0.0175) * 40 + 120}`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />)}
</g>);
const Tree: React.FC<{x: number; y: number; s?: number; c?: string; c2?: string}> = ({x, y, s = 1, c = '#8fae78', c2 = '#7a9a64'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M0,0 L-6,-260 M-4,-180 L-60,-280 M-2,-220 L50,-320" stroke="#7a5c40" strokeWidth={22} fill="none" strokeLinecap="round" />
	{[[-80, -330, 110], [40, -380, 120], [-10, -470, 110], [100, -300, 90], [-120, -250, 80]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? c2 : c} />)}
</g>);
const Win: React.FC<{x: number; y: number; w: number; h: number; frame: string; glass?: string; grille?: boolean}> = ({x, y, w, h, frame, glass = '#cfe1ea', grille}) => (<g>
	<rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={6} fill={frame} />
	<rect x={x} y={y} width={w} height={h} fill={glass} />
	<path d={`M${x},${y + h} L${x + w * 0.6},${y} L${x + w},${y} L${x + w},${y + h * 0.2} L${x + w * 0.3},${y + h} Z`} fill="#fff" opacity={0.25} />
	<line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={frame} strokeWidth={8} />
	{grille && Array.from({length: 5}).map((_, i) => <line key={i} x1={x + (i + 0.5) * (w / 5)} y1={y} x2={x + (i + 0.5) * (w / 5)} y2={y + h} stroke="#3e3a38" strokeWidth={5} opacity={0.7} />)}
	{grille && <><line x1={x} y1={y + h * 0.33} x2={x + w} y2={y + h * 0.33} stroke="#3e3a38" strokeWidth={5} opacity={0.7} /><line x1={x} y1={y + h * 0.66} x2={x + w} y2={y + h * 0.66} stroke="#3e3a38" strokeWidth={5} opacity={0.7} /></>}
	<rect x={x - 20} y={y + h + 8} width={w + 40} height={16} rx={4} fill={frame} />
</g>);
const Pavement: React.FC<{y?: number; a?: string; b?: string; road?: boolean}> = ({y = FLOOR, a = '#d9cdb6', b = '#c9bca2', road = true}) => (<g>
	<rect x={-1000} y={y} width={3100} height={road ? 330 : 900} fill={a} />
	{Array.from({length: 3}).map((_, r) => Array.from({length: 26}).map((_, c) => <rect key={r + '-' + c} x={-1000 + c * 125 + (r % 2) * 60} y={y + 8 + r * 104} width={118} height={96} rx={4} fill={(r + c) % 3 ? b : a} opacity={0.55} />))}
	{road && <><rect x={-1000} y={y + 320} width={3100} height={34} fill="#b9b2a6" /><rect x={-1000} y={y + 354} width={3100} height={700} fill="#77777c" />
		{Array.from({length: 12}).map((_, i) => <rect key={i} x={-980 + i * 280} y={y + 560} width={160} height={18} rx={4} fill="#e9e4d6" opacity={0.75} />)}
		{Array.from({length: 60}).map((_, i) => <ellipse key={'n' + i} cx={-1000 + rnd(i, 3) * 3100} cy={y + 380 + rnd(i, 4) * 300} rx={10 + rnd(i, 5) * 30} ry={3} fill="#5f5f64" opacity={0.5} />)}</>}
</g>);

/* ---------- 1. the street between the two houses and the school (morning / afternoon) ---------- */
export const Street: React.FC<{t: number; m: 'am' | 'pm'; still?: number}> = ({t, m, still = 0}) => {
	const pm = m === 'pm';
	const fac = ['#efe3cc', '#e4cfae', '#f1e8da', '#dcc3a0', '#ede0c6', '#e6d6bb'];
	const doorC = ['#5b7a8c', '#7a4a30', '#5e7a5a', '#8a5a3a', '#4f6a86', '#7a3f34'];
	return (<g>
		<HPl name={`street_${m}`}>
			<Sky id={`sk${m}`} a={pm ? '#a9c4d6' : '#9fc7e2'} b={pm ? '#f2d7ae' : '#f6e6c6'} />
			<path d="M-1000,760 Q-400,690 200,740 T1400,720 T2100,740 L2100,900 L-1000,900 Z" fill="#c9b08a" opacity={0.5} />
			<Palm x={-760} y={820} s={0.8} /><Palm x={1540} y={820} s={0.9} /><Palm x={1900} y={820} s={0.7} />
			{/* utility pole + sagging wires */}
			<rect x={980} y={240} width={22} height={1220} fill="#6e6a66" /><rect x={930} y={280} width={122} height={14} fill="#6e6a66" />
			<path d="M-1000,330 Q0,420 940,286 M1040,286 Q1600,380 2100,320 M-1000,380 Q0,470 940,300 M1040,300 Q1600,420 2100,370" stroke="#3e3a38" strokeWidth={3} fill="none" opacity={0.7} />
			{Array.from({length: 6}).map((_, i) => {const x = -1000 + i * 520, h = 640 + rnd(i, 2) * 120, top = 1450 - h; return <g key={i}>
				<rect x={x} y={top} width={520} height={h} fill={fac[i]} />
				<rect x={x} y={top - 26} width={520} height={30} fill="#cdbb9e" />
				{Array.from({length: 6}).map((_, j) => <rect key={j} x={x + 14 + j * 86} y={top - 60} width={44} height={40} fill="#cdbb9e" />)}
				<rect x={x + 506} y={top} width={14} height={h} fill="#000" opacity={0.06} />
				<path d={`M${x + 70},1450 L${x + 70},${1450 - 420} A90,70 0 0 1 ${x + 250},${1450 - 420} L${x + 250},1450 Z`} fill={doorC[i]} />
				<line x1={x + 160} y1={1450 - 490} x2={x + 160} y2={1450} stroke="#000" strokeWidth={5} opacity={0.2} />
				<Win x={x + 320} y={top + 110} w={150} h={180} frame="#8a6a4a" grille />
				{i % 2 === 0 && Array.from({length: 12}).map((_, k) => <circle key={k} cx={x + 380 + rnd(k, i) * 120} cy={top + 10 + rnd(k, i + 3) * 120} r={22 + rnd(k, 5) * 16} fill={k % 3 ? '#c85a8a' : '#6f8f5a'} />)}
			</g>;})}
			<Pavement />
			{[-600, 300, 1300].map((x, i) => <Tree key={x} x={x} y={1500} s={0.95} c={i === 1 ? '#9db884' : '#8fae78'} />)}
		</HPl>
		<Dyn>
			{[0, 1].map((i) => <ellipse key={i} cx={((t * 10 * (1 - still) + i * 1300) % 3000) - 900} cy={140 + i * 110} rx={240} ry={44} fill="#fff" opacity={0.45} filter="url(#soft6)" />)}
			{Array.from({length: 7}).map((_, i) => {const tt = (t * (1 - still * 0.85) * 0.25 + i * 0.37) % 1; return <ellipse key={'lf' + i} cx={-400 + i * 330 + Math.sin(tt * 9 + i) * 60} cy={900 + tt * 700} rx={10} ry={5} fill={i % 2 ? '#c9a24a' : '#8fae78'} transform={`rotate(${tt * 360 + i * 40} ${-400 + i * 330} ${900 + tt * 700})`} opacity={0.85} />;})}
			<Shaft x1={-200} x2={700} y={-100} dx={pm ? 700 : -500} len={1900} c="#fff2cc" a={pm ? 0.18 : 0.25} t={t} />
		</Dyn>
	</g>);
};

/* ---------- 2. the schoolyard: building, entrance, concrete yard, a painted hopscotch, planters ---------- */
export const Yard: React.FC<{t: number}> = ({t}) => (<g>
	<HPl name="yard">
		<Sky id="skyd" a="#a4cbe4" b="#f4e6c8" />
		<Palm x={-800} y={700} s={0.8} /><Palm x={1900} y={700} s={0.85} />
		<rect x={-760} y={260} width={2600} height={1200} fill="#ecd9b0" />
		<rect x={-760} y={230} width={2600} height={40} fill="#c9ae84" />
		<rect x={-760} y={830} width={2600} height={26} fill="#d2b88e" />
		{Array.from({length: 9}).map((_, i) => <g key={i}><Win x={-660 + i * 290} y={370} w={170} h={300} frame="#7a8a9a" glass="#cfe2ec" /><Win x={-660 + i * 290} y={940} w={170} h={300} frame="#7a8a9a" glass="#cfe2ec" /></g>)}
		<rect x={360} y={880} width={360} height={570} fill="#c9ae84" />
		<rect x={390} y={920} width={300} height={530} fill="#5f7a8a" />
		<line x1={540} y1={920} x2={540} y2={1450} stroke="#4a6070" strokeWidth={8} />
		<rect x={330} y={1450} width={420} height={24} fill="#cdbfa6" />
		<rect x={-1000} y={1450} width={3100} height={900} fill="#d6ccba" />
		{Array.from({length: 14}).map((_, i) => <line key={i} x1={-1000 + i * 240} y1={1450} x2={-1300 + i * 260} y2={2300} stroke="#c2b7a2" strokeWidth={4} />)}
		{/* hopscotch in chalk (no numbers) */}
		<g transform="translate(1180,1760) scale(1,0.42)" stroke="#f6f2ea" strokeWidth={9} fill="none" opacity={0.85}>
			{[[0, 0], [0, -140], [-70, -280], [70, -280], [0, -420], [-70, -560], [70, -560]].map(([x, y], i) => <rect key={i} x={x - 70} y={y - 140} width={140} height={140} />)}
		</g>
		{[-700, -260, 1380, 1820].map((x) => <g key={x}><rect x={x - 90} y={1380} width={180} height={110} rx={10} fill="#b98a62" /><Tree x={x} y={1390} s={0.7} /></g>)}
	</HPl>
	<Dyn>
		<Shaft x1={900} x2={1500} y={-100} dx={-700} len={1900} c="#fff2cc" a={0.22} t={t} />
		{[0, 1, 2].map((i) => {const ph = (t * 0.12 + i * 0.33) % 1; return <path key={i} d={`M${-600 + ph * 2600},${180 + i * 60 + Math.sin(ph * 20) * 10} q14,-12 28,0 q14,-12 28,0`} stroke="#4a4a50" strokeWidth={4} fill="none" />;})}
	</Dyn>
</g>);

/* ---------- 3. hospital corridor: double doors with round windows, chairs along the wall ---------- */
export const Hosp: React.FC<{t: number; door?: number; m?: 'a' | 'b'}> = ({t, door = 0, m = 'a'}) => (<g>
	<HPl name="hosp">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#e3ebe7" />
		<rect x={-1000} y={1000} width={3100} height={450} fill="#b4ccc4" />
		<rect x={-1000} y={990} width={3100} height={16} fill="#97b3aa" />
		<rect x={-1000} y={960} width={3100} height={14} rx={7} fill="#c9cfcf" />
		{[-600, 0, 1100, 1700].map((x) => <rect key={x} x={x - 160} y={60} width={320} height={40} rx={10} fill="#f8fbfa" />)}
		<rect x={340} y={620} width={400} height={830} fill="#9fb8b0" />
		{[[360, 540], [540, 720]].map(([a, b], i) => <g key={i}><rect x={a} y={640} width={b - a - 4} height={810} fill="#dfe6e2" /><circle cx={(a + b) / 2} cy={820} r={56} fill="#cfe1ea" stroke="#9fb8b0" strokeWidth={10} /><rect x={(a + b) / 2 - 50} y={1100} width={100} height={14} rx={6} fill="#a8b8b4" /></g>)}
		<rect x={-860} y={560} width={380} height={300} fill="#d4dedb" /><rect x={-840} y={580} width={340} height={260} fill="#eef3f1" /><path d="M-800,800 L-700,680 L-620,760 L-560,700 L-520,800 Z" fill="#a9c2b8" />
		{/* chair rows (backs against the wall) */}
		{[[-760, 4], [980, 4]].map(([x0, n]) => Array.from({length: n}).map((_, i) => <g key={x0 + '-' + i} transform={`translate(${x0 + i * 170},1450)`}>
			<rect x={-70} y={-360} width={140} height={190} rx={18} fill="#5d8c8e" /><rect x={-74} y={-200} width={148} height={40} rx={12} fill="#4f7a7c" />
			<rect x={-60} y={-160} width={10} height={160} fill="#8a9494" /><rect x={50} y={-160} width={10} height={160} fill="#8a9494" /></g>))}
		<rect x={-1000} y={1450} width={3100} height={900} fill="#cfd3cf" />
		{Array.from({length: 10}).map((_, i) => <line key={i} x1={-1000} y1={1470 + i * i * 9} x2={2100} y2={1470 + i * i * 9} stroke="#bcc1bd" strokeWidth={3} />)}
		<ellipse cx={540} cy={1600} rx={600} ry={60} fill="#fff" opacity={0.25} />
	</HPl>
	<Dyn>
		{door > 0 && <g><rect x={360} y={640} width={360} height={810} fill="#fdf8ee" opacity={0.85 * door} /><circle cx={540} cy={900} r={260} fill="#fff6e0" opacity={0.4 * door} filter="url(#soft)" /></g>}
		{door > 0 && <path d={`M360,640 L${360 + 180 * (1 - door * 0.7)},${640 + 30 * door} L${360 + 180 * (1 - door * 0.7)},${1450 - 10 * door} L360,1450 Z`} fill="#d4dcd8" />}
		{door > 0 && <path d={`M720,640 L${720 - 180 * (1 - door * 0.7)},${640 + 30 * door} L${720 - 180 * (1 - door * 0.7)},${1450 - 10 * door} L720,1450 Z`} fill="#c8d0cc" />}
		<rect x={-1000} y={-200} width={3100} height={700} fill="#e8f4f2" opacity={0.05 + 0.02 * Math.sin(t * 9)} />
	</Dyn>
</g>);

/* ---------- 4. clinic waiting room (EP1 end → EP2 start): window with blinds, teal chairs, plant, blank screen ---------- */
export const Wait: React.FC<{t: number}> = ({t}) => (<g>
	<HPl name="wait">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#ece6da" />
		<rect x={-1000} y={1040} width={3100} height={410} fill="#d9cfbe" />
		<rect x={-1000} y={1030} width={3100} height={14} fill="#c4b9a6" />
		<rect x={700} y={380} width={720} height={620} fill="#c9a77c" /><rect x={720} y={400} width={680} height={580} fill="#dcebf2" />
		<path d="M720,840 Q900,760 1100,800 T1400,780 L1400,980 L720,980 Z" fill="#b9cfa8" />
		{Array.from({length: 22}).map((_, i) => <rect key={i} x={720} y={404 + i * 26} width={680} height={13} fill="#f4efe6" opacity={0.85} />)}
		<rect x={-330} y={430} width={420} height={250} rx={10} fill="#3c3f46" /><rect x={-314} y={446} width={388} height={218} rx={6} fill="#4d5560" /><rect x={-150} y={680} width={60} height={30} fill="#3c3f46" />
		<rect x={-860} y={520} width={300} height={220} fill="#b98a62" /><rect x={-846} y={534} width={272} height={192} fill="#e9eef0" /><circle cx={-710} cy={630} r={60} fill="#cfe0c4" />
		{Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${-520 + i * 200},1450)`}>
			<rect x={-80} y={-420} width={160} height={230} rx={22} fill="#4f8584" /><rect x={-86} y={-210} width={172} height={46} rx={14} fill="#3f6f6e" />
			<rect x={-70} y={-164} width={10} height={164} fill="#8b8f8f" /><rect x={60} y={-164} width={10} height={164} fill="#8b8f8f" /></g>)}
		<g transform="translate(1620,1450)"><rect x={-90} y={-170} width={180} height={170} rx={14} fill="#b9805e" />{[-60, -20, 20, 60, 0].map((a, i) => <ellipse key={i} cx={a * 1.6} cy={-280 - Math.abs(a) * 0.8 - i * 20} rx={46} ry={120} fill={i % 2 ? '#6f9a62' : '#86ad72'} transform={`rotate(${a * 0.6} ${a * 1.6} ${-280 - Math.abs(a) * 0.8})`} />)}</g>
		<rect x={-1000} y={1450} width={3100} height={900} fill="#c7b496" />
		{Array.from({length: 18}).map((_, i) => <line key={i} x1={-1000 + i * 190} y1={1450} x2={-1500 + i * 230} y2={2300} stroke="#b7a385" strokeWidth={4} />)}
	</HPl>
	<Dyn>
		<Shaft x1={720} x2={1400} y={400} dx={-600} len={1300} c="#fff6dc" a={0.16} t={t} />
		<Dust t={t} x={200} y={400} w={1000} h={900} n={14} c="#fff6dc" a={0.35} />
	</Dyn>
</g>);

/* ---------- 5. treatment centre abroad: big windows onto green hills and pines, white floor ---------- */
export const Center: React.FC<{t: number}> = ({t}) => (<g>
	<HPl name="center">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#f3f1ea" />
		{[-760, 100, 960].map((x) => <g key={x}><rect x={x} y={300} width={700} height={1000} fill="#cfd6d6" /><rect x={x + 16} y={316} width={668} height={968} fill="#cde3ef" />
			<path d={`M${x + 16},900 Q${x + 200},760 ${x + 380},840 T${x + 684},800 L${x + 684},1284 L${x + 16},1284 Z`} fill="#9fbe8c" />
			<path d={`M${x + 16},1000 Q${x + 300},900 ${x + 684},980 L${x + 684},1284 L${x + 16},1284 Z`} fill="#86a874" />
			{Array.from({length: 6}).map((_, i) => <g key={i} transform={`translate(${x + 60 + i * 115},${960 + rnd(i, x) * 80})`}><path d="M0,0 L-40,40 L40,40 Z M0,-40 L-32,10 L32,10 Z M0,-80 L-24,-20 L24,-20 Z" fill="#5f7f58" /></g>)}
			{Array.from({length: 7}).map((_, i) => <rect key={'b' + i} x={x + 40 + i * 92} y={1120 + rnd(i, 9) * 40} width={50} height={60} fill="#efe8dc" />)}
			<line x1={x + 350} y1={316} x2={x + 350} y2={1284} stroke="#cfd6d6" strokeWidth={12} /></g>)}
		<rect x={-1000} y={1300} width={3100} height={150} fill="#e2ded4" />
		<rect x={-1000} y={1450} width={3100} height={900} fill="#e9e6df" />
		{Array.from({length: 9}).map((_, i) => <line key={i} x1={-1000} y1={1470 + i * i * 10} x2={2100} y2={1470 + i * i * 10} stroke="#d8d4ca" strokeWidth={3} />)}
		{[-380, 1340].map((x) => <g key={x} transform={`translate(${x},1450)`}><rect x={-160} y={-230} width={320} height={60} rx={20} fill="#b8c9c4" /><rect x={-170} y={-180} width={340} height={70} rx={20} fill="#a5b8b2" /><rect x={-150} y={-110} width={14} height={110} fill="#9a9a96" /><rect x={136} y={-110} width={14} height={110} fill="#9a9a96" /></g>)}
	</HPl>
	<Dyn><Shaft x1={100} x2={800} y={300} dx={-500} len={1500} c="#fffbe8" a={0.22} t={t} /></Dyn>
</g>);

export const HDSetFor: React.FC<{name: string}> = ({name}) => {
	if (name === 'street_am') return <Street t={0} m="am" />;
	if (name === 'street_pm') return <Street t={0} m="pm" />;
	if (name === 'yard') return <Yard t={0} />;
	if (name === 'hosp') return <Hosp t={0} />;
	if (name === 'wait') return <Wait t={0} />;
	return <Center t={0} />;
};
