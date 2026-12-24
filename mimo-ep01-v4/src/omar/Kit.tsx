// «عمر — لازم أرجّعهن» — shared sets, props and close-up inserts (vertical 1080×1920 world, floor y 1450).
// Flat painted look, warm→cool tone progression. No broker names, no invented prices; balances shown only
// where the script states them (20,000 / 160,000 / 30,000 / 0).
import React from 'react';
import {Grade} from '../zahraa/Common';
import {k, L, cl} from '../hd/Kit';

export const FLOOR = 1450;
export {k, L, cl};
const W0 = -1100, WW = 3300;

/* ---------- tone: 0 warm … 1 cool (never dark) ---------- */
export const Tone: React.FC<{v: number}> = ({v}) => (<>
	<Grade c="#ffcf8a" a={0.17 * (1 - v)} mode="soft-light" />
	<Grade c="#fff0d0" a={0.06 * (1 - v)} mode="screen" />
	<Grade c="#6f8aa6" a={0.24 * v} mode="color" />
	<Grade c="#d4dee8" a={0.1 * v} mode="multiply" />
</>);

/* ---------- props ---------- */
export const CarKey: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => (<g transform={`rotate(${r}) scale(${s})`}>
	<circle cx={0} cy={-34} r={13} fill="none" stroke="#b9b4aa" strokeWidth={5} />
	<rect x={-20} y={-22} width={40} height={62} rx={18} fill="#24282e" />
	<circle cx={0} cy={-2} r={7} fill="#4a525c" /><circle cx={0} cy={18} r={7} fill="#4a525c" />
	<rect x={-12} y={-20} width={10} height={56} rx={5} fill="#fff" opacity={0.12} />
</g>);
export const HouseKey: React.FC<{s?: number; r?: number; c?: string; tag?: string}> = ({s = 1, r = 0, c = '#d8b45a', tag = '#c98a5a'}) => (<g transform={`rotate(${r}) scale(${s})`}>
	<circle cx={0} cy={-30} r={13} fill="none" stroke="#b9b4aa" strokeWidth={5} />
	<circle cx={0} cy={-6} r={16} fill={c} /><circle cx={0} cy={-8} r={5} fill="#7a6430" />
	<rect x={-5} y={8} width={10} height={46} fill={c} />
	<path d="M5,30 h8 v6 h-8 M5,42 h10 v6 h-10" stroke={c} strokeWidth={6} />
	<rect x={18} y={-40} width={26} height={34} rx={5} fill={tag} transform="rotate(18)" />
</g>);
export const Phone: React.FC<{s?: number; r?: number; glow?: number; ring?: number}> = ({s = 1, r = 0, glow = 0.8, ring = 0}) => (<g transform={`rotate(${r + Math.sin(ring * 60) * ring * 6}) scale(${s})`}>
	<rect x={-24} y={-44} width={48} height={88} rx={9} fill="#1d2026" />
	<rect x={-20} y={-38} width={40} height={76} rx={5} fill={ring > 0 ? '#3d8a6a' : '#cfe3ef'} opacity={0.35 + glow * 0.65} />
	{ring === 0 && <polyline points="-14,22 -6,8 2,14 14,-14" stroke="#2f8a5a" strokeWidth={3} fill="none" opacity={glow} />}
</g>);
export const Box: React.FC<{open?: number}> = ({open = 1}) => (<g>
	<rect x={-110} y={-150} width={220} height={150} fill="#c9a06a" /><rect x={-110} y={-150} width={220} height={24} fill="#b88f5a" />
	<path d={`M-110,-150 l${-40 * open},${-50 * open} l110,0 l40,${50 * open} Z`} fill="#d9b27a" />
	<path d={`M110,-150 l${40 * open},${-50 * open} l-110,0 l-40,${50 * open} Z`} fill="#d1a870" />
	<rect x={-60} y={-90} width={120} height={20} fill="#efe6d4" opacity={0.6} />
</g>);
export const Laptop: React.FC<{glow?: number}> = ({glow = 0.8}) => (<g>
	<path d="M-120,0 L120,0 L104,-14 L-104,-14 Z" fill="#7d838c" />
	<rect x={-96} y={-150} width={192} height={136} rx={8} fill="#2a2e35" />
	<rect x={-86} y={-140} width={172} height={116} rx={4} fill="#d9e9f2" opacity={0.4 + glow * 0.6} />
	<polyline points="-70,-50 -40,-70 -10,-60 20,-96 60,-110" stroke="#2f8a5a" strokeWidth={5} fill="none" opacity={glow} />
</g>);
export const Plant: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s})`}>
	<path d="M-50,0 L50,0 L40,-90 L-40,-90 Z" fill="#c4794e" />
	{[-60, -30, 0, 30, 60].map((a, i) => <ellipse key={i} cx={Math.sin(a * 0.0175) * 70} cy={-170 - Math.cos(a * 0.0175) * 60} rx={26} ry={78} fill={i % 2 ? '#5f8d5a' : '#6e9e66'} transform={`rotate(${a} ${Math.sin(a * 0.0175) * 70} ${-170 - Math.cos(a * 0.0175) * 60})`} />)}
</g>);
export const Car: React.FC<{c?: string; s?: number}> = ({c = '#4f6f78', s = 1}) => (<g transform={`scale(${s})`}>
	<path d="M-380,-70 Q-380,-140 -300,-150 L-200,-160 Q-150,-250 -40,-258 L120,-258 Q210,-250 270,-160 L350,-150 Q400,-140 400,-80 L400,-40 L-380,-40 Z" fill={c} />
	<path d="M-170,-165 Q-130,-236 -40,-240 L40,-240 L40,-165 Z" fill="#cfe1ea" /><path d="M60,-165 L60,-240 L115,-240 Q190,-234 240,-165 Z" fill="#cfe1ea" />
	<path d="M-150,-170 L-90,-236 L-60,-236 L-120,-170 Z" fill="#fff" opacity={0.4} />
	<rect x={-380} y={-100} width={780} height={10} fill="#000" opacity={0.08} />
	<rect x={340} y={-130} width={50} height={22} rx={8} fill="#f6e6b0" /><rect x={-382} y={-128} width={36} height={22} rx={8} fill="#c9584a" />
	{[-230, 240].map((x) => <g key={x}><circle cx={x} cy={-40} r={64} fill="#24262a" /><circle cx={x} cy={-40} r={30} fill="#9aa0a8" /><circle cx={x} cy={-40} r={10} fill="#5a5f66" /></g>)}
	<rect x={-30} y={-140} width={46} height={8} rx={4} fill="#000" opacity={0.25} />
</g>);
const Win: React.FC<{x: number; y: number; w: number; h: number; sky?: string; city?: boolean; f?: string}> = ({x, y, w, h, sky = '#cfe3ef', city = true, f = '#efe6d6'}) => (<g>
	<rect x={x - 16} y={y - 16} width={w + 32} height={h + 32} rx={6} fill={f} />
	<rect x={x} y={y} width={w} height={h} fill={sky} />
	{city && [0.05, 0.2, 0.33, 0.5, 0.64, 0.8].map((fx, i) => <rect key={i} x={x + fx * w} y={y + h * (0.45 + ((i * 37) % 30) / 100)} width={w * 0.13} height={h} fill={i % 2 ? '#a9bccb' : '#b8c9d4'} />)}
	{city && [0.12, 0.42, 0.7].map((fx, i) => <g key={'w' + i}>{[0, 1, 2, 3].map((j) => <rect key={j} x={x + fx * w + 10} y={y + h * 0.66 + j * 30} width={12} height={16} fill="#eef3f6" opacity={0.7} />)}</g>)}
	<path d={`M${x},${y + h} L${x + w * 0.55},${y} L${x + w * 0.8},${y} L${x + w * 0.25},${y + h} Z`} fill="#fff" opacity={0.18} />
	<rect x={x + w / 2 - 5} y={y} width={10} height={h} fill={f} />
	<rect x={x - 26} y={y + h + 10} width={w + 52} height={18} rx={4} fill={f} />
</g>);

/* ---------- sets ---------- */
export const Office: React.FC<{t: number; empty?: number; desk?: boolean; light?: number}> = ({empty = 0, desk = true, light = 1}) => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill="#e9e1d0" />
	<rect x={W0} y={1080} width={WW} height={370} fill="#d6cbb5" /><rect x={W0} y={1072} width={WW} height={12} fill="#c2b49b" />
	<Win x={560} y={360} w={560} h={600} />
	<rect x={-200} y={420} width={300} height={200} rx={6} fill="#c9b79a" opacity={1 - empty} /><rect x={-186} y={434} width={272} height={172} fill="#b6cbbf" opacity={1 - empty} />
	{empty > 0 && <rect x={-200} y={420} width={300} height={200} fill="#e1d8c6" opacity={empty} />}
	<g opacity={1 - empty}>
		<rect x={-40} y={700} width={360} height={16} fill="#8a6440" /><rect x={-40} y={880} width={360} height={16} fill="#8a6440" />
		{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-20 + i * 34} y={630 + (i % 2) * 6} width={28} height={70 - (i % 2) * 6} fill={['#3f6f6c', '#c98a5a', '#2a3350', '#d9c79a', '#7a5a48'][i]} />)}
		<rect x={170} y={820} width={110} height={60} rx={6} fill="#c4794e" />
		<g transform="translate(1260,1450)"><Plant s={1.3} /></g>
	</g>
	<rect x={W0} y={FLOOR} width={WW} height={900} fill="#b89c78" />
	{Array.from({length: 18}).map((_, i) => <line key={i} x1={-1100 + i * 190} y1={FLOOR} x2={-1600 + i * 230} y2={2300} stroke="#a88c68" strokeWidth={4} />)}
	<path d={`M560,${FLOOR} L1120,${FLOOR} L1500,2100 L300,2100 Z`} fill="#fff4dc" opacity={0.18 * light} />
	{desk && <OfficeDesk />}
</g>);
/** big desk, front edge at y 1450 (top surface y ≈ 1130) */
export const OfficeDesk: React.FC<{x?: number}> = ({x = 540}) => (<g transform={`translate(${x},0)`}>
	<rect x={-330} y={1120} width={660} height={34} rx={6} fill="#7a5638" /><rect x={-330} y={1150} width={660} height={10} fill="#5e4129" />
	<rect x={-310} y={1160} width={180} height={290} fill="#6a4a30" /><rect x={130} y={1160} width={180} height={290} fill="#6a4a30" />
	{[1210, 1300, 1390].map((y) => <rect key={y} x={-290} y={y} width={140} height={6} rx={3} fill="#4e3622" />)}
	<rect x={-130} y={1160} width={260} height={290} fill="#4e3622" />
</g>);
export const OfficeChair: React.FC<{x: number; c?: string}> = ({x, c = '#2a3350'}) => (<g transform={`translate(${x},${FLOOR})`}>
	<rect x={-90} y={-560} width={180} height={300} rx={40} fill={c} /><rect x={-100} y={-250} width={200} height={50} rx={20} fill={c} />
	<rect x={-10} y={-200} width={20} height={150} fill="#555" /><path d="M-110,-20 L110,-20 M0,-50 L0,-20" stroke="#555" strokeWidth={14} />
	{[-110, 0, 110].map((cx) => <circle key={cx} cx={cx} cy={-8} r={10} fill="#333" />)}
</g>);

export const Flat: React.FC<{t: number; empty?: number}> = ({empty = 0}) => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill="#efe3cf" />
	<rect x={W0} y={1150} width={WW} height={300} fill="#e2d3b9" /><rect x={W0} y={1142} width={WW} height={10} fill="#cdbb9c" />
	<Win x={620} y={420} w={420} h={560} sky="#d8e8ef" />
	<rect x={20} y={500} width={220} height={170} rx={6} fill="#a87e52" opacity={1 - empty} /><rect x={34} y={514} width={192} height={142} fill="#e8c89a" opacity={1 - empty} />
	{empty > 0 && <rect x={20} y={500} width={220} height={170} fill="#e6d8bf" opacity={empty} />}
	<g opacity={1 - empty}>
		<rect x={-60} y={1180} width={540} height={170} rx={40} fill="#6f8a86" /><rect x={-60} y={1060} width={540} height={150} rx={40} fill="#7d9a95" />
		<rect x={-80} y={1150} width={70} height={210} rx={28} fill="#6a8380" /><rect x={430} y={1150} width={70} height={210} rx={28} fill="#6a8380" />
		<rect x={-40} y={1350} width={20} height={100} fill="#4a3a2a" /><rect x={440} y={1350} width={20} height={100} fill="#4a3a2a" />
		<ellipse cx={540} cy={1560} rx={520} ry={90} fill="#c98a5a" opacity={0.55} />
		<g transform="translate(1180,1450)"><rect x={-6} y={-520} width={12} height={520} fill="#4a3a2a" /><path d="M-70,-520 L70,-520 L50,-620 L-50,-620 Z" fill="#f2deb0" /></g>
	</g>
	<rect x={W0} y={FLOOR} width={WW} height={900} fill="#c9ab84" />
	{Array.from({length: 18}).map((_, i) => <line key={i} x1={-1100 + i * 190} y1={FLOOR} x2={-1600 + i * 230} y2={2300} stroke="#b89a72" strokeWidth={4} />)}
	<path d={`M620,${FLOOR} L1040,${FLOOR} L1400,2100 L380,2100 Z`} fill="#fff4dc" opacity={0.16} />
	{/* doorway at the left wall for the hand-over */}
	<rect x={-330} y={760} width={260} height={690} fill="#a07a56" /><rect x={-310} y={780} width={220} height={670} fill="#5c4634" />
</g>);

/** small old room: table, chair, window — before the money */
export const Room: React.FC<{t: number; m?: 'day' | 'night' | 'morning'; bed?: boolean}> = ({m = 'day', bed}) => {
	const night = m === 'night';
	return (<g>
		<rect x={W0} y={-200} width={WW} height={1700} fill={night ? '#5d6680' : '#e6dcc8'} />
		<rect x={W0} y={1120} width={WW} height={330} fill={night ? '#525a72' : '#d9cdb4'} />
		<Win x={640} y={420} w={380} h={460} sky={night ? '#2c3552' : m === 'morning' ? '#f6e2bd' : '#d4e6ee'} city={false} f={night ? '#8a8fa0' : '#efe6d6'} />
		{night && <circle cx={760} cy={540} r={34} fill="#f3ecd2" opacity={0.85} />}
		<rect x={W0} y={FLOOR} width={WW} height={900} fill={night ? '#4a4a5a' : '#bfa684'} />
		{bed ? <g>
			<rect x={-120} y={1190} width={760} height={150} rx={20} fill={night ? '#7a86a6' : '#e9ecef'} /><rect x={-120} y={1330} width={760} height={120} fill={night ? '#4e5670' : '#8a6a4a'} />
			<rect x={-160} y={980} width={60} height={470} rx={10} fill={night ? '#4e5670' : '#8a6a4a'} />
			<rect x={-90} y={1130} width={220} height={90} rx={36} fill={night ? '#a3adc6' : '#fbfbf8'} />
			<g transform="translate(830,1450)"><rect x={-90} y={-250} width={180} height={250} fill={night ? '#4e5670' : '#a07a56'} />
				<rect x={-8} y={-370} width={16} height={120} fill="#555" /><path d="M-60,-370 L60,-370 L40,-450 L-40,-450 Z" fill={night ? '#f3d98a' : '#efe1bf'} /></g>
			{night && <circle cx={830} cy={1060} r={260} fill="#ffd98a" opacity={0.18} />}
		</g> : <g>
			<rect x={120} y={1180} width={720} height={26} rx={6} fill="#9a7450" />
			<rect x={150} y={1206} width={22} height={244} fill="#7a5a3e" /><rect x={788} y={1206} width={22} height={244} fill="#7a5a3e" />
		</g>}
		{night && <Grade c="#3a4a7a" a={0.18} mode="multiply" />}
	</g>);
};

export const StreetSet: React.FC<{t: number}> = () => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill="#dbe8ef" />
	{[-700, -300, 100, 520, 900, 1300].map((x, i) => <g key={x}><rect x={x} y={500 + (i % 3) * 80} width={360} height={1000} fill={['#e6d8c0', '#d8c6aa', '#e9ddc8'][i % 3]} />
		{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={r + '' + c} x={x + 40 + c * 105} y={560 + (i % 3) * 80 + r * 150} width={64} height={90} fill="#b9ccd6" />))}</g>)}
	<rect x={W0} y={1330} width={WW} height={120} fill="#cfc4b0" />
	<rect x={W0} y={FLOOR} width={WW} height={60} fill="#b9b2a6" /><rect x={W0} y={1510} width={WW} height={700} fill="#77777c" />
	{Array.from({length: 10}).map((_, i) => <rect key={i} x={-1000 + i * 340} y={1720} width={160} height={14} fill="#e8e4da" />)}
</g>);

export const Cell: React.FC<{t: number}> = () => (<g>
	<rect x={W0} y={-200} width={WW} height={1700} fill="#c9ccc8" />
	<rect x={W0} y={1000} width={WW} height={450} fill="#b9bcb8" />
	<rect x={600} y={420} width={260} height={180} fill="#9aa0a0" /><rect x={614} y={434} width={232} height={152} fill="#e4ecef" />
	{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={630 + i * 48} y={434} width={10} height={152} fill="#6a7070" />)}
	<path d="M614,586 L846,586 L1100,1450 L700,1450 Z" fill="#fff" opacity={0.1} />
	<rect x={W0} y={FLOOR} width={WW} height={900} fill="#a8aaa6" />
	<rect x={180} y={1180} width={600} height={40} fill="#8f928e" /><rect x={200} y={1220} width={30} height={230} fill="#7d807c" /><rect x={730} y={1220} width={30} height={230} fill="#7d807c" />
</g>);

/* ---------- inserts ---------- */
const Bg: React.FC<{c: string}> = ({c}) => <rect x={W0} y={-200} width={WW} height={2400} fill={c} />;
/** hand (seen from above) — sleeve colour, skin tone */
export const Hand: React.FC<{x: number; y: number; r?: number; s?: number; sleeve?: string; skin?: string; grip?: number}> = ({x, y, r = 0, s = 1, sleeve = '#f3e7d1', skin = '#dcae86', grip = 0}) => (
	<g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
		<path d="M-70,40 L70,40 L90,700 L-90,700 Z" fill={sleeve} /><rect x={-74} y={30} width={148} height={40} rx={10} fill={sleeve} stroke="#00000014" strokeWidth={6} />
		<path d="M-62,40 Q-80,-60 -50,-130 L50,-130 Q80,-60 62,40 Z" fill={skin} />
		{[-38, -13, 12, 37].map((fx, i) => <rect key={i} x={fx - 11} y={-130 - [90, 110, 104, 80][i] * (1 - grip * 0.55)} width={22} height={[90, 110, 104, 80][i] * (1 - grip * 0.55) + 10} rx={11} fill={skin} />)}
		<rect x={52} y={-70} width={22} height={86} rx={11} fill={skin} transform={`rotate(${-30 + grip * 40} 62 10)`} />
		<path d="M-40,-20 q40,14 80,0" stroke="#00000018" strokeWidth={4} fill="none" />
	</g>);

const Grip: React.FC = () => (<g>
	{[60, 170, 280].map((y) => <ellipse key={y} cx={-372} cy={y} rx={34} ry={46} fill="#dcae86" stroke="#c59670" strokeWidth={4} />)}
	<ellipse cx={376} cy={260} rx={36} ry={92} fill="#dcae86" stroke="#c59670" strokeWidth={4} transform="rotate(-14 376 260)" />
</g>);
type Screen = {bal?: string; label?: string; trend?: number; up?: number; masked?: boolean; deposit?: number; withdraw?: number; empty?: boolean};
/** close-up of the phone in Omar's hand; generic trading screen, no brand */
export const PhoneClose: React.FC<{t: number; lt: number; sc: Screen; tilt?: number; cool?: number; zoom?: number; buzz?: number}> = ({t, lt, sc, tilt = -4, cool = 0, zoom = 1, buzz = 0}) => {
	const up = sc.up ?? 1, tr = sc.trend ?? 0; // tr: -1 falling … 1 rising
	const N = 26, pts = Array.from({length: N}).map((_, i) => {
		const f = i / (N - 1), vis = cl(up * 1.15 - f * 1.0);
		const y = sc.empty ? 440 + Math.sin(i * 2.3) * 4 : 430 - (tr >= 0 ? f * tr * 300 : (1 - f) * -tr * 300) + Math.sin(i * 1.7 + 0.6) * 34 + Math.sin(i * 0.6) * 20;
		return vis > 0 ? `${-300 + f * 600},${y}` : null;
	}).filter(Boolean).join(' ');
	const green = '#2f8a5a', red = '#c0483a', col = tr < 0 || sc.empty ? red : green;
	const shake = buzz * Math.sin(t * 90) * 6;
	return (<g>
		<Bg c={L(0, 1, cool) > 0.5 ? '#8e9aa6' : '#b59776'} />
		<circle cx={300} cy={300} r={900} fill="#fff" opacity={0.08} />
		<g transform={`translate(${540 + shake},${1010 + Math.sin(t * 1.3) * 6}) rotate(${tilt + Math.sin(t * 0.9) * 0.8}) scale(${zoom})`}>
			<Hand x={60} y={720} r={-6} s={1.45} grip={0.9} />
			<rect x={-370} y={-700} width={740} height={1400} rx={70} fill="#1d2026" />
			<rect x={-340} y={-660} width={680} height={1320} rx={44} fill="#f6f7f8" />
			<rect x={-80} y={-652} width={160} height={26} rx={13} fill="#1d2026" />
			<rect x={-340} y={-600} width={680} height={110} fill="#eef1f3" />
			<circle cx={260} cy={-545} r={26} fill="#d0d6dc" /><rect x={-300} y={-560} width={120} height={28} rx={14} fill="#d0d6dc" />
			<text x={0} y={-410} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontSize={44} fill="#6a7480" direction="rtl">{sc.label ?? 'الرصيد'}</text>
			{sc.bal && <text x={0} y={-300} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontWeight={700} fontSize={118} fill={sc.empty ? red : '#1d2630'} style={{fontVariantNumeric: 'tabular-nums'}}>{sc.bal}</text>}
			{sc.masked && <g>{[-150, -75, 0, 75, 150].map((x) => <circle key={x} cx={x} cy={-340} r={22} fill="#c4ccd4" />)}</g>}
			{(tr !== 0 || sc.empty) && <g>
				<rect x={-300} y={40} width={600} height={430} fill="#f0f3f5" />
				{[120, 220, 320, 420].map((y) => <line key={y} x1={-300} y1={y} x2={300} y2={y} stroke="#e1e6ea" strokeWidth={3} />)}
				<polyline points={pts} stroke={col} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
				<path d={tr < 0 ? 'M0,-200 l-40,-50 h24 v-60 h32 v60 h24 Z' : 'M0,-250 l-40,50 h24 v60 h32 v-60 h24 Z'} fill={col} transform="translate(0,40)" opacity={tr !== 0 ? 1 : 0} />
			</g>}
			{sc.deposit !== undefined && <g opacity={cl(sc.deposit * 2)}>
				<circle cx={0} cy={80} r={110 * (0.6 + 0.4 * cl(sc.deposit * 2))} fill={green} /><path d="M-50,80 l34,36 l66,-74" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - cl(sc.deposit * 2 - 0.4))} />
				<text x={0} y={300} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontWeight={700} fontSize={60} fill="#1d2630">تم الإيداع</text>
			</g>}
			{sc.withdraw !== undefined && <g opacity={cl(sc.withdraw * 2)}>
				<circle cx={0} cy={80} r={110} fill="#2a3350" /><path d="M0,30 v90 M-40,80 l40,40 l40,-40" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
				<text x={0} y={300} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontWeight={700} fontSize={60} fill="#1d2630">تم السحب</text>
			</g>}
			<rect x={-300} y={520} width={280} height={84} rx={42} fill={green} opacity={0.9} /><rect x={20} y={520} width={280} height={84} rx={42} fill={red} opacity={0.9} />
			<path d="M-340,-660 L-120,-660 L-340,-200 Z" fill="#fff" opacity={0.18} />
			<Grip />
		</g>
	</g>);
};
/** incoming call (no name shown) */
export const CallClose: React.FC<{t: number; lt: number; ring?: number; cool?: number; n?: number}> = ({t, lt, ring = 1, cool = 1, n = 1}) => {
	const sh = ring * Math.sin(t * 70) * 5 * (Math.sin(t * 6) > 0 ? 1 : 0.2);
	return (<g>
		<Bg c={cool > 0.5 ? '#7f8c98' : '#a88f74'} />
		<g transform={`translate(${540 + sh},1010) rotate(${-3 + sh * 0.3})`}>
			<Hand x={60} y={720} r={-6} s={1.45} grip={0.9} />
			<rect x={-370} y={-700} width={740} height={1400} rx={70} fill="#1d2026" />
			<rect x={-340} y={-660} width={680} height={1320} rx={44} fill="#2c3440" />
			<circle cx={0} cy={-300} r={130 + ring * Math.abs(Math.sin(t * 4)) * 26} fill="#fff" opacity={0.08} />
			<circle cx={0} cy={-300} r={110} fill="#6a7684" /><circle cx={0} cy={-330} r={40} fill="#9aa6b4" /><path d="M-66,-230 q66,-80 132,0" fill="#9aa6b4" />
			<text x={0} y={-90} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontWeight={700} fontSize={64} fill="#eef2f6">مكالمة واردة</text>
			{n > 1 && <text x={0} y={0} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontSize={44} fill="#c2ccd6">{`مكالمات فائتة (${n})`}</text>}
			<circle cx={-190} cy={440} r={70} fill="#c0483a" /><circle cx={190} cy={440} r={70} fill="#2f8a5a" />
			<path d="M-230,450 q40,-34 80,0" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M160,420 q30,40 60,40" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />
			<Grip />
		</g>
	</g>);
};
/** chat screen: Omar types a request; bubbles carry no readable words */
export const ChatClose: React.FC<{t: number; lt: number; typed: number; replies?: number}> = ({t, lt, typed, replies = 0}) => (<g>
	<Bg c="#9a948a" />
	<g transform={`translate(540,1010) rotate(-3)`}>
		<rect x={-370} y={-700} width={740} height={1400} rx={70} fill="#1d2026" />
		<rect x={-340} y={-660} width={680} height={1320} rx={44} fill="#eef0ec" />
		{[0, 1, 2].map((i) => {const f = cl(typed * 3 - i); return f > 0 && <g key={i} opacity={f}>
			<rect x={300 - 420 * (0.6 + i * 0.15)} y={-300 + i * 150} width={420 * (0.6 + i * 0.15)} height={110} rx={40} fill="#cfe8d4" />
			{[0, 1].map((j) => <rect key={j} x={330 - 420 * (0.6 + i * 0.15)} y={-272 + i * 150 + j * 40} width={(420 * (0.6 + i * 0.15) - 60) * (j ? 0.6 : 1) * f} height={18} rx={9} fill="#8fb39a" />)}
		</g>;})}
		{Array.from({length: 4}).map((_, i) => {const f = cl(replies * 4 - i); return f > 0 && <g key={'r' + i} opacity={f} transform={`translate(0,${i * 120})`}>
			<rect x={-300} y={170} width={300 + (i % 2) * 60} height={90} rx={36} fill="#fff" /><rect x={-270} y={200} width={200 + (i % 2) * 50} height={18} rx={9} fill="#b9c0c6" />
		</g>;})}
		<rect x={-300} y={560} width={600} height={70} rx={35} fill="#fff" />
		<Hand x={-60} y={760} r={8} s={1.1} grip={0.8} />
		<g transform={`translate(${-40 + Math.sin(t * 22) * 14 * (typed < 1 ? 1 : 0)},${640 - Math.abs(Math.sin(t * 22)) * 18 * (typed < 1 ? 1 : 0)})`}><ellipse cx={0} cy={0} rx={24} ry={30} fill="#dcae86" /></g>
	</g>
</g>);

/** desk top from above with keys; `keys` = which keys are on the desk; optional phone and reaching hand */
export const DeskTop: React.FC<{t: number; lt: number; car?: number; flat?: number; office?: number; phone?: number; phoneGlow?: number; reach?: [number, number] | null; hold?: 'car' | 'flat' | null; cool?: number; place?: number; holdOther?: [number, number] | null}> = ({t, car = 1, flat = 1, office = 1, phone = 0, phoneGlow = 0.6, reach = null, hold = null, cool = 0, place = 1, holdOther = null}) => {
	const pos = {car: [300, 880], flat: [560, 960], office: [800, 880]} as const;
	return (<g>
		<Bg c={L(0, 1, cool) > 0.5 ? '#6f6258' : '#7a5638'} />
		{Array.from({length: 9}).map((_, i) => <path key={i} d={`M-1100,${300 + i * 210} q1000,${(i % 2 ? 1 : -1) * 30} 3300,0`} stroke="#5e4129" strokeWidth={4} fill="none" opacity={0.35} />)}
		<circle cx={900} cy={300} r={1000} fill="#fff4dc" opacity={0.1 * (1 - cool)} />
		{phone > 0 && <g opacity={phone} transform="translate(600,1380) rotate(-8) scale(4.0)"><Phone glow={phoneGlow} /></g>}
		{car > 0 && hold !== 'car' && <g opacity={car} transform={`translate(${pos.car[0]},${pos.car[1] - (1 - place) * 60}) scale(3.2)`}><CarKey r={-18} /></g>}
		{flat > 0 && hold !== 'flat' && <g opacity={flat} transform={`translate(${pos.flat[0]},${pos.flat[1] - (1 - place) * 60}) scale(3.2)`}><HouseKey r={12} /></g>}
		{office > 0 && <g opacity={office} transform={`translate(${pos.office[0]},${pos.office[1] - (1 - place) * 60}) scale(3.2)`}><HouseKey r={34} c="#b9b4aa" tag="#3f6f6c" /></g>}
		{reach && <g><Hand x={reach[0]} y={reach[1]} r={-8} s={1.15} sleeve="#3f6f6c" grip={hold ? 0.7 : 0.1} />
			{hold === 'car' && <g transform={`translate(${reach[0] - 10},${reach[1] - 150}) scale(3.2)`}><CarKey r={-6} /></g>}
			{hold === 'flat' && <g transform={`translate(${reach[0] - 10},${reach[1] - 150}) scale(3.2)`}><HouseKey r={6} /></g>}</g>}
		{holdOther && <Hand x={holdOther[0]} y={holdOther[1]} r={-160} s={1.1} sleeve="#8a9aa8" skin="#e3b693" grip={0.5} />}
	</g>);
};
/** two hands: Omar's (cream sleeve, from right) hands a key to the buyer (grey sleeve, from left) */
export const HandOver: React.FC<{t: number; lt: number; p: number; which?: 'car' | 'flat'; cool?: number}> = ({t, p, which = 'car', cool = 0}) => {
	const give = k(p, 0, 0.55), take = k(p, 0.5, 0.75), pull = k(p, 0.75, 1);
	const kx = L(L(700, 560, give), 300, pull), ky = L(980, 1000, give) + Math.sin(t * 2) * 4;
	return (<g>
		<Bg c={cool > 0.5 ? '#9aa4ae' : '#c8b08e'} />
		<circle cx={540} cy={900} r={700} fill="#fff" opacity={0.1} />
		<Hand x={L(L(860, 700, give), 820, pull)} y={L(1080, 1100, give) + 140} r={-62} s={1.25} grip={take > 0.5 ? 0.2 : 0.7} />
		<g transform={`translate(${kx},${ky}) scale(3.4)`}>{which === 'car' ? <CarKey r={L(-20, 10, give)} /> : <HouseKey r={L(-20, 10, give)} />}</g>
		<Hand x={L(L(160, 360, give), 160, pull)} y={1120} r={70} s={1.25} sleeve="#8a9aa8" skin="#e3b693" grip={L(0.1, 0.7, take)} />
	</g>);
};
