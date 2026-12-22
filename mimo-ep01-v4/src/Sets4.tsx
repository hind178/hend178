import React from 'react';
import {AbsoluteFill} from 'remotion';
import {rnd, wave} from './kit';
import {SetDefs, Window, Sofa, Door, OldTV} from './Sets';

const L = '#4a2812';

/* ---------------- colour & light moods ---------------- */
export type MoodName = 'nostalgia' | 'happy' | 'warm' | 'worry' | 'suspense' | 'night';
const FILTER: Record<MoodName, string> = {
	nostalgia: 'sepia(0.32) saturate(0.88) contrast(0.96) brightness(1.03)',
	happy: 'saturate(1.12) brightness(1.04)',
	warm: 'saturate(1.04)',
	worry: 'saturate(0.55) brightness(0.9) contrast(1.06) hue-rotate(-8deg)',
	suspense: 'brightness(0.82) contrast(1.12) saturate(0.8)',
	night: 'brightness(0.86) saturate(0.92)',
};
export const MLand = React.createContext(false);
const W = (l: boolean): React.CSSProperties => (l ? {left: -1400, width: 3880, right: 'auto'} : {});
export const Mood: React.FC<{mood: MoodName; children: React.ReactNode; fx?: number; fy?: number; k?: number}> = ({mood, children, fx = 540, fy = 900, k = 1}) => {const l = React.useContext(MLand); return (
	<AbsoluteFill>
		<AbsoluteFill style={{filter: FILTER[mood]}}>{children}</AbsoluteFill>
		{mood === 'nostalgia' && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(255,226,170,0.25), rgba(120,70,30,0.35) 100%)', mixBlendMode: 'soft-light', ...W(l)}} />}
		{mood === 'happy' && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 35% 25%, rgba(255,236,190,0.35), transparent 60%)', mixBlendMode: 'screen', ...W(l)}} />}
		{mood === 'worry' && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(70,100,150,0.22), rgba(40,60,90,0.3))', mixBlendMode: 'multiply', ...W(l)}} />}
		{mood === 'night' && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(40,50,110,0.25), rgba(30,30,60,0.2))', mixBlendMode: 'multiply', ...W(l)}} />}
		{mood === 'suspense' && <AbsoluteFill style={{background: `radial-gradient(circle at ${fx}px ${fy}px, transparent ${320 * k}px, rgba(8,4,2,0.55) ${900 * k}px)`, ...(l ? {left: -1400, width: 3880, background: `radial-gradient(circle at ${fx + 1400}px ${fy}px, transparent ${320 * k}px, rgba(8,4,2,0.55) ${900 * k}px)`} : {})}} />}
		{!l && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(60,35,20,0.32))'}} />}
	</AbsoluteFill>
);};

/* ---------------- shared pieces ---------------- */
const Wainscot: React.FC<{y?: number}> = ({y = 1130}) => (
	<g>
		<rect x={-1400} y={y} width={3880} height={1420 - y} fill="#b98a5e" />
		<rect x={-1400} y={y} width={3880} height={14} fill="#8c5a33" />
		{Array.from({length: 22}, (_, i) => <rect key={i} x={24 + (i - 8) * 178} y={y + 40} width={150} height={1420 - y - 80} rx={6} fill="none" stroke="#8c5a33" strokeWidth={3} opacity={0.7} />)}
		<rect x={-1400} y={y} width={3880} height={1420 - y} fill="#000" opacity={0.08} />
	</g>
);
const Lamp: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => (
	<g>
		<circle cx={x} cy={y} r={360} fill="#ffcf8a" opacity={0.35 * on} filter="url(#sB30)" />
		<rect x={x - 70} y={y + 150} width={140} height={150} rx={6} fill="url(#sWood)" stroke={L} strokeWidth={1.4} />
		<rect x={x - 10} y={y + 40} width={20} height={110} fill="#c9a46a" stroke="#6e4a1e" strokeWidth={1.2} />
		<ellipse cx={x} cy={y + 150} rx={40} ry={10} fill="#a8823e" />
		<path d={`M ${x - 70},${y + 40} L ${x - 44},${y - 50} L ${x + 44},${y - 50} L ${x + 70},${y + 40} Z`} fill="#f6e2b8" stroke="#a88a5a" strokeWidth={1.4} />
		<path d={`M ${x - 70},${y + 40} L ${x - 44},${y - 50} L ${x + 44},${y - 50} L ${x + 70},${y + 40} Z`} fill="#ffd98f" opacity={0.6 * on} />
		<ellipse cx={x} cy={y + 300} rx={160} ry={30} fill="#ffcf8a" opacity={0.25 * on} filter="url(#sB12)" />
	</g>
);
const Plant: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<ellipse cx={0} cy={6} rx={90} ry={14} fill="#2a160a" opacity={0.3} filter="url(#sB12)" />
		{Array.from({length: 9}, (_, i) => {
			const a = -150 + i * 15 + 3 * wave(t, 0.2, i), len = 260 + (i % 3) * 70;
			const r = (a * Math.PI) / 180, ex = Math.cos(r) * len * 0.55, ey = Math.sin(r) * len - 120;
			return (<g key={i}>
				<path d={`M 0,-110 Q ${ex * 0.4},${ey * 0.5 - 40} ${ex},${ey}`} stroke="#4f6b2e" strokeWidth={5} fill="none" />
				<path transform={`translate(${ex},${ey}) rotate(${a + 90})`} d="M 0,0 C 40,-10 60,-60 0,-110 C -60,-60 -40,-10 0,0 Z" fill={i % 2 ? '#5f8a3a' : '#4d7a30'} stroke="#2f4a1c" strokeWidth={1.4} />
				<path transform={`translate(${ex},${ey}) rotate(${a + 90})`} d="M 0,-6 L 0,-100" stroke="#8fb866" strokeWidth={2} opacity={0.7} />
			</g>);
		})}
		<path d="M -70,-120 L 70,-120 L 56,0 L -56,0 Z" fill="#c4704a" stroke="#7a3a1e" strokeWidth={1.6} />
		<path d="M -76,-130 L 76,-130 L 76,-112 L -76,-112 Z" fill="#a85a36" stroke="#7a3a1e" strokeWidth={1.4} />
		<path d="M -60,-90 C -20,-80 20,-80 60,-90" stroke="#e8a27a" strokeWidth={3} fill="none" opacity={0.6} />
	</g>
);
const Clock: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
	<g transform={`translate(${x},${y})`}>
		<circle r={54} fill="#f6ecd8" stroke="#6b4529" strokeWidth={9} />
		{Array.from({length: 12}, (_, i) => {const a = (i * Math.PI) / 6; return <path key={i} d={`M ${Math.cos(a) * 40},${Math.sin(a) * 40} L ${Math.cos(a) * 46},${Math.sin(a) * 46}`} stroke="#6b4529" strokeWidth={3} />;})}
		<path d={`M 0,0 L ${Math.sin(t * 0.05) * 26},${-Math.cos(t * 0.05) * 26}`} stroke="#3a2412" strokeWidth={5} strokeLinecap="round" />
		<path d={`M 0,0 L ${Math.sin(t * 0.6) * 38},${-Math.cos(t * 0.6) * 38}`} stroke="#3a2412" strokeWidth={3} strokeLinecap="round" />
		<circle r={5} fill="#3a2412" />
	</g>
);
/* Persian rug in perspective */
export const PersianRug: React.FC<{y?: number}> = ({y = 1540}) => (
	<g>
		<path d={`M 70,${y} L 1010,${y} L 1090,1930 L -10,1930 Z`} fill="#8e2f2a" stroke="#5a1a16" strokeWidth={2} />
		<path d={`M 110,${y + 26} L 970,${y + 26} L 1040,1900 L 40,1900 Z`} fill="none" stroke="#e6c88e" strokeWidth={10} />
		<path d={`M 140,${y + 54} L 940,${y + 54} L 1000,1874 L 80,1874 Z`} fill="#a63b33" stroke="#2f3a5c" strokeWidth={8} />
		{Array.from({length: 22}, (_, i) => <circle key={i} cx={130 + i * 40} cy={y + 26} r={5} fill="#2f3a5c" />)}
		<ellipse cx={540} cy={y + 220} rx={230} ry={110} fill="#2f3a5c" stroke="#e6c88e" strokeWidth={6} />
		<ellipse cx={540} cy={y + 220} rx={150} ry={70} fill="#c9704f" stroke="#e6c88e" strokeWidth={4} />
		<path d={`M 540,${y + 160} L 600,${y + 220} L 540,${y + 280} L 480,${y + 220} Z`} fill="#e6c88e" />
		{[-1, 1].map((k) => <path key={k} d={`M ${540 + k * 330},${y + 120} l ${k * 50},40 l ${-k * 50},40 l ${-k * 50},-40 Z`} fill="#2f3a5c" stroke="#e6c88e" strokeWidth={3} />)}
		<path d={`M 70,${y} L 1010,${y} L 1090,1930 L -10,1930 Z`} fill="#000" opacity={0.1} />
	</g>
);
const TeaTable: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x},${y})`}>
		<ellipse cx={0} cy={110} rx={250} ry={22} fill="#2a160a" opacity={0.35} filter="url(#sB12)" />
		<path d="M -220,0 L 220,0 L 240,30 L -240,30 Z" fill="#a8693c" stroke={L} strokeWidth={1.6} />
		<rect x={-240} y={30} width={480} height={22} fill="#7a4724" stroke={L} strokeWidth={1.4} />
		<rect x={-210} y={52} width={20} height={60} fill="#5a341a" /><rect x={190} y={52} width={20} height={60} fill="#5a341a" />
		{/* teapot */}
		<g transform="translate(-90,-8)">
			<path d="M -40,0 C -46,-50 46,-50 40,0 Z" fill="#d9dfe6" stroke="#6a7a88" strokeWidth={1.4} />
			<path d="M 38,-20 C 62,-24 70,-40 76,-52" stroke="#6a7a88" strokeWidth={7} fill="none" strokeLinecap="round" />
			<path d="M -40,-24 C -64,-30 -64,-6 -40,-8" stroke="#6a7a88" strokeWidth={5} fill="none" />
			<ellipse cx={0} cy={-42} rx={16} ry={5} fill="#b8c4ce" /><circle cx={0} cy={-48} r={5} fill="#b8c4ce" />
		</g>
		{/* istikan tea glasses on saucers */}
		{[20, 90].map((gx) => (<g key={gx} transform={`translate(${gx},-4)`}>
			<ellipse cx={0} cy={2} rx={22} ry={6} fill="#e9e4da" stroke="#9a8f7e" strokeWidth={1} />
			<path d="M -12,-38 C -8,-24 -12,-10 -9,0 L 9,0 C 12,-10 8,-24 12,-38 Z" fill="#b5502c" opacity={0.85} stroke="#7a2e18" strokeWidth={1} />
			<path d="M -9,-34 L -7,-6" stroke="#fff" strokeWidth={2} opacity={0.5} />
		</g>))}
		{/* plate of dates */}
		<ellipse cx={160} cy={-4} rx={44} ry={12} fill="#e9e4da" stroke="#9a8f7e" strokeWidth={1.2} />
		{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={140 + i * 10} cy={-10 - (i % 2) * 4} rx={9} ry={5} fill="#5a2a14" />)}
	</g>
);

/* ---------------- rooms ---------------- */
export const LivingRoom4: React.FC<{t: number; evening?: number; door?: number; tv?: boolean; tvImg?: string; sofa?: boolean; teaTable?: boolean; curtainPull?: number}> = ({t, evening = 0, door = 0, tv = true, tvImg, sofa = true, teaTable = true, curtainPull = 0}) => (
	<g>
		<SetDefs />
		<rect x={-1400} width={3880} height={1430} fill="url(#sWall)" />
		<rect x={-1400} width={3880} height={1430} fill="url(#sSprig)" opacity={0.5} />
		<Wainscot />
		{/* window: day sky or dusk */}
		<g>
			<Window x={110} y={300} />
			<rect x={117} y={307} width={286} height={436} rx={8} fill="#f0a070" opacity={0.55 * evening} />
			<rect x={117} y={307} width={286} height={220} rx={8} fill="#5a5a9a" opacity={0.5 * evening} />
			<path d={`M 120,300 C ${150 + 40 * curtainPull},500 ${130 + 60 * curtainPull},650 ${150 + 90 * curtainPull},760 L 120,760 Z`} fill="#fffaf0" opacity={0.45} />
			<path d="M 400,300 C 370,500 390,650 370,760 L 400,760 Z" fill="#fffaf0" opacity={0.45} />
			<path d="M 52,560 C 70,572 100,572 118,560 M 402,560 C 420,572 450,572 468,560" stroke="#c9a46a" strokeWidth={8} strokeLinecap="round" />
		</g>
		<path d="M 120,760 L 400,760 L 760,1600 L 160,1600 Z" fill="#fff4d6" opacity={0.16 * (1 - evening)} filter="url(#sB12)" />
		<Clock x={470} y={330} t={t} />
		{[[560, 420, 96, 120], [680, 400, 120, 150]].map(([px, py, w, h]) => (
			<g key={px}><rect x={px + 6} y={py + 6} width={w} height={h} fill="#2a160a" opacity={0.25} filter="url(#sB4)" />
				<rect x={px} y={py} width={w} height={h} rx={4} fill="#efe3cc" stroke="#6b4a2f" strokeWidth={8} />
				<circle cx={px + w / 2} cy={py + h * 0.42} r={w * 0.18} fill="#c9a38a" /><path d={`M ${px + w * 0.25},${py + h - 12} C ${px + w * 0.3},${py + h * 0.62} ${px + w * 0.7},${py + h * 0.62} ${px + w * 0.75},${py + h - 12} Z`} fill="#b08a74" /></g>
		))}
		<Door x={820} y={560} open={door} />
		<rect x={-1400} y={1420} width={3880} height={1300} fill="url(#sFloor)" />
		<rect x={-1400} y={1404} width={3880} height={18} fill="#8c5a33" />
		<PersianRug />
		<Plant x={70} y={1430} s={1.05} t={t} />
		<Lamp x={720} y={1000} on={0.35 + 0.65 * evening} />
		{sofa && <Sofa x={200} y={1140} />}
		{sofa && <path d="M 640,1150 C 690,1200 700,1300 690,1440 L 760,1440 C 770,1300 740,1190 700,1140 Z" fill="#d9b48a" stroke="#8a6a46" strokeWidth={1.4} opacity={0.95} />}
		{tv && <OldTV x={130} y={1270} s={0.8} t={t} img={tvImg} />}
		{teaTable && <TeaTable x={520} y={1600} />}
		<rect x={-1400} width={3880} height={1920} fill="#1a1440" opacity={0.18 * evening} />
	</g>
);

export const DiningRoom: React.FC<{t: number}> = ({t}) => (
	<g>
		<SetDefs />
		<rect x={-1400} width={3880} height={1500} fill="url(#sWall)" />
		<rect x={-1400} width={3880} height={1500} fill="url(#sSprig)" opacity={0.45} />
		<Wainscot y={1150} />
		<Window x={70} y={360} w={240} h={380} />
		{/* vitrine with plates */}
		<g>
			<rect x={640} y={520} width={360} height={780} rx={8} fill="url(#sWood)" stroke={L} strokeWidth={1.8} />
			<rect x={664} y={548} width={312} height={430} rx={4} fill="#d9e6ea" opacity={0.6} stroke="#5a341a" strokeWidth={2} />
			{[0, 1].map((r) => <rect key={r} x={664} y={690 + r * 140} width={312} height={8} fill="#7a4724" />)}
			{Array.from({length: 4}, (_, i) => <g key={i}><ellipse cx={704 + i * 78} cy={650} rx={30} ry={30} fill="#f6f2ea" stroke="#3f6a9a" strokeWidth={4} /><circle cx={704 + i * 78} cy={650} r={12} fill="#3f6a9a" opacity={0.4} /></g>)}
			{Array.from({length: 6}, (_, i) => <path key={i} d={`M ${690 + i * 50},830 l -10,-50 l 24,0 Z`} fill="#cfe3ea" stroke="#7a9aa8" strokeWidth={1.2} />)}
			<rect x={664} y={1000} width={312} height={280} rx={4} fill="none" stroke="#5a341a" strokeWidth={2} />
			<path d="M 820,1000 V 1280" stroke="#5a341a" strokeWidth={2} />
			<path d="M 664,548 L 760,548 L 664,700 Z" fill="#fff" opacity={0.25} />
		</g>
		{/* framed calligraphy-style art */}
		<rect x={360} y={420} width={220} height={150} rx={4} fill="#efe3cc" stroke="#6b4a2f" strokeWidth={8} />
		<path d="M 390,520 C 420,460 450,540 480,480 C 500,450 530,520 550,470" stroke="#6b3a20" strokeWidth={6} fill="none" strokeLinecap="round" />
		{/* pendant lamp with warm pool */}
		<path d="M 540,0 V 300" stroke="#3a2412" strokeWidth={4} />
		<path d="M 440,380 C 450,320 630,320 640,380 Z" fill="#c78a3a" stroke="#6e4a1e" strokeWidth={1.6} />
		<ellipse cx={540} cy={380} rx={100} ry={14} fill="#ffe6a8" />
		<path d="M 440,380 L 120,1500 L 960,1500 L 640,380 Z" fill="#ffd98f" opacity={0.13 + 0.02 * wave(t, 0.3)} filter="url(#sB12)" />
	</g>
);

export const Hallway4: React.FC<{t: number}> = ({t}) => (
	<g>
		<SetDefs />
		<rect x={-1400} width={3880} height={1430} fill="url(#sWallCool)" />
		<rect x={-1400} width={3880} height={1430} fill="url(#sSprig)" opacity={0.3} />
		<Wainscot y={1100} />
		<g><rect x={90} y={360} width={240} height={360} rx={120} fill="#c9dbe6" stroke="#8a6a46" strokeWidth={10} /><ellipse cx={180} cy={480} rx={50} ry={90} fill="#fff" opacity={0.35} filter="url(#sB12)" /></g>
		{/* wall sconce: the only warm light */}
		<circle cx={470} cy={560} r={300} fill="#ffcf8a" opacity={0.28 + 0.03 * wave(t, 0.7)} filter="url(#sB30)" />
		<path d="M 450,600 L 490,600 L 500,540 L 440,540 Z" fill="#f6e2b8" stroke="#a88a5a" strokeWidth={1.4} />
		<rect x={462} y={600} width={16} height={40} fill="#6e4a1e" />
		{[[560, 300], [650, 330]].map(([px, py]) => <g key={px}><rect x={px} y={py} width={70} height={90} rx={3} fill="#efe3cc" stroke="#6b4a2f" strokeWidth={6} /><circle cx={px + 35} cy={py + 40} r={14} fill="#c9a38a" /></g>)}
		<rect x={-1400} y={1420} width={3880} height={1300} fill="url(#sFloor)" />
		<rect x={-1400} y={1404} width={3880} height={18} fill="#8c5a33" />
		<path d="M 300,1460 L 780,1460 L 900,1930 L 180,1930 Z" fill="#7a3a34" stroke="#4a1e1a" strokeWidth={2} />
		<path d="M 330,1480 L 750,1480 L 860,1910 L 220,1910 Z" fill="none" stroke="#e6c88e" strokeWidth={5} strokeDasharray="14 8" />
		{/* shoe rack */}
		<rect x={40} y={1300} width={200} height={130} fill="url(#sWood)" stroke={L} strokeWidth={1.4} />
		<path d="M 40,1366 H 240" stroke="#5a341a" strokeWidth={3} />
		{[60, 120, 180].map((x) => <path key={x} d={`M ${x},1356 c 0,-20 40,-20 46,0 Z`} fill={x === 120 ? '#2e2a28' : '#7a4a2c'} />)}
	</g>
);

/* brother's room extras layered over RoomWide: poster, bookshelf, desk lamp glow, plant */
export const BrotherRoomExtras: React.FC<{t: number}> = ({t}) => (
	<g>
		<g transform="translate(468,306)">
			<rect width={118} height={168} rx={3} fill="#2f5f8a" stroke="#1d3a55" strokeWidth={3} />
			<circle cx={59} cy={70} r={30} fill="#fbfaf6" /><path d="M 49,62 L 69,62 L 74,76 L 59,86 L 44,76 Z" fill="#333" />
			<rect x={14} y={120} width={90} height={14} fill="#f2c94c" /><rect x={14} y={142} width={60} height={8} fill="#fbfaf6" opacity={0.8} />
		</g>
		<g transform="translate(420,860)">
			<rect width={170} height={14} fill="#7a4724" />
			{['#c9473f', '#3f6a9a', '#d9a35c', '#5f8a3a', '#7a4a8a'].map((c, i) => <rect key={i} x={10 + i * 22} y={-70 + (i % 2) * 8} width={18} height={70 - (i % 2) * 8} fill={c} stroke="#2a160a" strokeWidth={1} />)}
			<g transform="translate(130,-24)"><rect x={-16} y={0} width={36} height={16} rx={6} fill="#d9473f" /><circle cx={-8} cy={18} r={6} fill="#222" /><circle cx={12} cy={18} r={6} fill="#222" /></g>
		</g>
		<Plant x={560} y={1440} s={0.55} t={t} />
	</g>
);
