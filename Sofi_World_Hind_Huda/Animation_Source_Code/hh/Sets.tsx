// «حكاية هند وهدى» remake — layered storybook sets. All sets are drawn wide (about x −1800…2900) so the same world
// can be framed for 9:16 and recomposed for 16:9. Floor line y = 1450.
import React from 'react';
import {L} from '../zahraa/Common';
import {Z, ZWho, ZC} from '../zahraa/Rig';

export const F = 1450;
const X0 = -1900, XW = 4900;
const rnd = (i: number, s = 1) => {const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v);};
const INK = '#5a3b2e';

/* ---------- small props ---------- */
export const Shadow: React.FC<{x: number; y?: number; w: number; o?: number}> = ({x, y = F, w, o = 0.16}) => <ellipse cx={x} cy={y + 4} rx={w / 2} ry={w * 0.06} fill="#3a2418" opacity={o} />;
export const Frame: React.FC<{x: number; y: number; w: number; h: number; c?: string; inner?: React.ReactNode}> = ({x, y, w, h, c = '#a87a52', inner}) => (<g>
	<rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={6} fill={c} />
	<rect x={x} y={y} width={w} height={h} fill="#f6ecdc" />{inner}</g>);
export const Win: React.FC<{x: number; y: number; w: number; h: number; sky: [string, string]; night?: number; curtain?: string; out?: React.ReactNode; arch?: boolean}> = ({x, y, w, h, sky, night = 0, curtain, out, arch}) => {
	const id = `w${Math.round(x)}${Math.round(y)}`;
	return (<g>
		<defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
			<clipPath id={id + 'c'}><rect x={x} y={y} width={w} height={h} rx={arch ? w / 2 : 8} /></clipPath></defs>
		<rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} rx={arch ? w / 2 + 18 : 14} fill="#efe4d2" />
		<g clipPath={`url(#${id}c)`}><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />{out}
			{night > 0 && <>{[0.2, 0.55, 0.8, 0.35, 0.7].map((f, i) => <circle key={i} cx={x + w * f} cy={y + h * (0.15 + i * 0.09)} r={3} fill="#fff8d8" opacity={night * 0.9} />)}
				<circle cx={x + w * 0.72} cy={y + h * 0.2} r={w * 0.08} fill="#fdf3cf" opacity={night} /></>}</g>
		<rect x={x + w / 2 - 5} y={y} width={10} height={h} fill="#efe4d2" /><rect x={x} y={y + h * 0.5 - 5} width={w} height={10} fill="#efe4d2" />
		<rect x={x - 30} y={y + h + 14} width={w + 60} height={22} rx={6} fill="#e2d3bc" />
		{curtain && <><path d={`M${x - 70},${y - 50} L${x + w * 0.2},${y - 50} Q${x + w * 0.12},${y + h * 0.5} ${x + w * 0.04},${y + h + 60} L${x - 70},${y + h + 60} Z`} fill={curtain} />
			<path d={`M${x + w + 70},${y - 50} L${x + w * 0.8},${y - 50} Q${x + w * 0.88},${y + h * 0.5} ${x + w * 0.96},${y + h + 60} L${x + w + 70},${y + h + 60} Z`} fill={curtain} />
			<path d={`M${x - 40},${y - 40} Q${x - 20},${y + h * 0.5} ${x - 40},${y + h + 50} M${x + w + 40},${y - 40} Q${x + w + 20},${y + h * 0.5} ${x + w + 40},${y + h + 50}`} stroke="#000" strokeOpacity={0.08} strokeWidth={10} fill="none" />
			<rect x={x - 90} y={y - 66} width={w + 180} height={16} rx={8} fill="#b08860" /></>}
	</g>);
};
const Hills: React.FC<{x: number; y: number; w: number; c: [string, string]; snow?: boolean}> = ({x, y, w, c, snow}) => (<g>
	<path d={`M${x},${y} L${x + w * 0.18},${y - 120} L${x + w * 0.34},${y - 40} L${x + w * 0.52},${y - 170} L${x + w * 0.7},${y - 60} L${x + w * 0.86},${y - 130} L${x + w},${y - 30} L${x + w},${y + 200} L${x},${y + 200} Z`} fill={c[0]} />
	{snow && <path d={`M${x + w * 0.46},${y - 130} L${x + w * 0.52},${y - 170} L${x + w * 0.58},${y - 130} L${x + w * 0.54},${y - 120} Z`} fill="#fbfbfb" />}
	<path d={`M${x},${y + 40} Q${x + w * 0.3},${y - 40} ${x + w * 0.55},${y + 30} T${x + w},${y + 20} L${x + w},${y + 200} L${x},${y + 200} Z`} fill={c[1]} />
</g>);
export const Tree: React.FC<{x: number; y: number; s?: number; t: number; c?: [string, string]}> = ({x, y, s = 1, t, c = ['#7fae62', '#5f9049']}) => (<g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(t * 0.8 + x) * 1.2} 0 0)`}>
	<path d="M-16,0 L-10,-260 L10,-260 L16,0 Z" fill="#8a5d3c" />
	{[[-80, -330, 130], [70, -350, 120], [0, -440, 150], [-40, -260, 100], [60, -250, 100]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? c[1] : c[0]} />)}
	<circle cx={-30} cy={-470} r={60} fill="#a6cf86" opacity={0.5} />
</g>);
export const Chair: React.FC<{x: number; y?: number; c?: string; s?: number; flip?: boolean}> = ({x, y = F, c = '#3d6f9a', s = 1, flip}) => (<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
	<rect x={-70} y={-560} width={20} height={300} rx={8} fill={c} /><rect x={-80} y={-290} width={170} height={34} rx={10} fill={c} />
	<rect x={-72} y={-262} width={12} height={262} fill="#6a6a70" /><rect x={70} y={-262} width={12} height={262} fill="#6a6a70" />
</g>);
export const Lamp: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => (<g>
	{on > 0 && <circle cx={x + 40} cy={y - 150} r={420} fill="url(#hhGlow)" opacity={on} />}
	<ellipse cx={x} cy={y} rx={60} ry={14} fill="#3a3a40" /><path d={`M${x},${y} L${x - 10},${y - 140} L${x + 60},${y - 200}`} stroke="#3a3a40" strokeWidth={10} fill="none" />
	<path d={`M${x + 30},${y - 240} L${x + 120},${y - 180} L${x + 70},${y - 140} Z`} fill="#e9a23b" />
</g>);
export const Book: React.FC<{x: number; y: number; open?: number; c?: string; w?: number}> = ({x, y, open = 0, c = '#4a6fa5', w = 180}) => open > 0.5 ? (<g transform={`translate(${x},${y})`}>
	<path d={`M${-w},0 Q${-w / 2},-24 0,-8 Q${w / 2},-24 ${w},0 L${w},-14 Q${w / 2},-40 0,-22 Q${-w / 2},-40 ${-w},-14 Z`} fill="#fbf6ea" stroke="#d8cbb2" strokeWidth={2} />
	{[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M${-w * 0.9},${-16 - f * 4} L${-w * 0.15},${-14 - f * 4} M${w * 0.15},${-14 - f * 4} L${w * 0.9},${-16 - f * 4}`} stroke="#b6a88f" strokeWidth={2} />)}</g>)
	: <g transform={`translate(${x},${y})`}><rect x={-w / 2} y={-30} width={w} height={30} rx={4} fill={c} /><rect x={-w / 2 + 6} y={-24} width={w - 12} height={8} fill="#fbf6ea" /></g>;
export const Clock: React.FC<{x: number; y: number; r?: number; h: number}> = ({x, y, r = 50, h}) => (<g transform={`translate(${x},${y})`}>
	<circle r={r + 6} fill="#6a4a36" /><circle r={r} fill="#fbf7ee" />
	{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-r * 0.82} x2={0} y2={-r * 0.95} stroke={INK} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
	<line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${h * 30})`} />
	<line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={INK} strokeWidth={3} strokeLinecap="round" transform={`rotate(${(h % 1) * 360})`} />
</g>);
export const Bag: React.FC<{x: number; y: number; s?: number; c?: [string, string]}> = ({x, y, s = 1, c = ['#7a4a2c', '#5e3820']}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M-50,-110 Q0,-190 50,-110" stroke={c[1]} strokeWidth={12} fill="none" />
	<rect x={-90} y={-110} width={180} height={120} rx={22} fill={c[0]} /><rect x={-90} y={-110} width={180} height={50} rx={22} fill={c[1]} /><rect x={-14} y={-70} width={28} height={20} rx={4} fill="#d9a441" />
</g>);
export const Glass: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M-26,-90 L26,-90 L20,0 L-20,0 Z" fill="#dff0fb" opacity={0.7} stroke="#a9c8dc" strokeWidth={3} /><path d="M-22,-50 L22,-50 L19,-2 L-19,-2 Z" fill="#9fd0ef" opacity={0.6} />
</g>);
/** a door in a flat wall (side-view sets) */
export const Door: React.FC<{x: number; y?: number; w?: number; open?: number; c?: string; sign?: React.ReactNode}> = ({x, y = F, w = 300, open = 0, c = '#a8774e', sign}) => (<g>
	<rect x={x - w / 2 - 20} y={y - 720} width={w + 40} height={720} rx={8} fill="#e8dccb" />
	<rect x={x - w / 2} y={y - 700} width={w} height={700} fill="#3a2a22" />
	<g transform={`translate(${x - w / 2},0) scale(${1 - open * 0.75},1) translate(${-(x - w / 2)},0)`}>
		<rect x={x - w / 2} y={y - 700} width={w} height={700} fill={c} />
		<rect x={x - w / 2 + 30} y={y - 660} width={w - 60} height={260} rx={8} fill="#000" opacity={0.07} /><rect x={x - w / 2 + 30} y={y - 360} width={w - 60} height={300} rx={8} fill="#000" opacity={0.07} />
		<circle cx={x + w / 2 - 36} cy={y - 340} r={12} fill="#d9b870" /></g>
	{sign}
</g>);
const Plate: React.FC<{x: number; y: number; t: string; c?: string; w?: number; icon?: boolean}> = ({x, y, t, c = '#2f5f8a', w = 300, icon}) => (<g>
	<rect x={x - w / 2} y={y - 40} width={w} height={80} rx={14} fill={c} /><rect x={x - w / 2 + 6} y={y - 34} width={w - 12} height={68} rx={10} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
	{icon && <path d={`M${x + w / 2 - 60},${y - 22} a24,24 0 1,0 0.1,44 a19,19 0 1,1 0,-44 Z`} fill="#e23b3b" />}
	<text x={icon ? x - 22 : x} y={y + 13} textAnchor="middle" fontFamily="Alexandria" fontWeight={700} fontSize={34} fill="#fff" direction="rtl">{t}</text>
</g>);
export const HHDefs: React.FC = () => (<defs>
	<radialGradient id="hhGlow"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" /><stop offset="0.5" stopColor="#ffc46a" stopOpacity="0.25" /><stop offset="1" stopColor="#ffc46a" stopOpacity="0" /></radialGradient>
	<linearGradient id="hhFloorW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c49a70" /><stop offset="1" stopColor="#a87e58" /></linearGradient>
	<linearGradient id="hhFloorT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9d2c6" /><stop offset="1" stopColor="#bfb6a8" /></linearGradient>
	<radialGradient id="hhSpot" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
</defs>);
/** wooden floor planks seen slightly from above */
const Wood: React.FC<{y?: number; c?: string}> = ({y = F - 40, c = 'url(#hhFloorW)'}) => (<g>
	<rect x={X0} y={y} width={XW} height={1400} fill={c} />
	{Array.from({length: 10}).map((_, i) => <line key={i} x1={X0} y1={y + 30 + i * i * 9} x2={X0 + XW} y2={y + 30 + i * i * 9} stroke="#7a5236" strokeOpacity={0.18} strokeWidth={3} />)}
</g>);
const Tiles: React.FC<{y?: number}> = ({y = F - 40}) => (<g>
	<rect x={X0} y={y} width={XW} height={1400} fill="url(#hhFloorT)" />
	{Array.from({length: 26}).map((_, i) => <line key={i} x1={X0 + i * 200} y1={y} x2={X0 + i * 200 + (i * 200 + X0 - 540) * 0.9} y2={y + 900} stroke="#8a8074" strokeOpacity={0.18} strokeWidth={3} />)}
	{Array.from({length: 7}).map((_, i) => <line key={'h' + i} x1={X0} y1={y + 20 + i * i * 16} x2={X0 + XW} y2={y + 20 + i * i * 16} stroke="#8a8074" strokeOpacity={0.15} strokeWidth={3} />)}
</g>);

/* ---------- characters lying in bed ---------- */
export const BedSide: React.FC<{x: number; y?: number; w?: number; c?: [string, string]; who?: ZWho; t: number; id: string; c2?: Partial<React.ComponentProps<typeof Z>>; flip?: boolean; up?: number}> = ({x, y = F, w = 820, c = ['#f1b3c0', '#e293a6'], who, t, id, c2 = {}, flip, up = 0}) => (<g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
	<rect x={-w / 2 - 30} y={-430} width={40} height={430} rx={14} fill="#9b6b45" /><rect x={w / 2 - 10} y={-250} width={36} height={250} rx={12} fill="#9b6b45" />
	<rect x={-w / 2} y={-250} width={w} height={150} rx={18} fill="#f6efe4" />
	<ellipse cx={-w / 2 + 120} cy={-270} rx={110} ry={46} fill="#fbf7f0" stroke="#e6dccb" strokeWidth={3} />
	{who && <g transform={`translate(${-w / 2 + 120},${-300 - up * 150}) rotate(${-90 + up * 70})`}><Z who={who} id={id} t={t} x={0} y={(ZC[who].H - 60) * 0.82} s={0.82} breathe={0.4} legsOff {...c2} /></g>}
	<path d={`M${-w / 2 + 190 + up * 60},-300 Q${0},-345 ${w / 2},-280 L${w / 2 + 10},-100 L${-w / 2 + 170 + up * 60},-100 Z`} fill={c[0]} />
	{[0.2, 0.45, 0.7].map((f) => <circle key={f} cx={-w / 2 + 200 + (w - 200) * f} cy={-230} r={20} fill={c[1]} opacity={0.6} />)}
	<path d={`M${-w / 2 + 190 + up * 60},-300 Q${0},-345 ${w / 2},-280`} stroke={c[1]} strokeWidth={8} fill="none" />
	<rect x={-w / 2} y={-110} width={w} height={26} rx={8} fill="#8a5d3c" />
</g>);

/* ---------- SETS ---------- */
export type Mood = 'night' | 'morning' | 'day' | 'dusk';
/** the sisters' bedroom: window + curtains, shelf, frames, two beds, a study desk with a lamp */
export const Room: React.FC<{t: number; m: Mood; lamp?: number; children?: React.ReactNode}> = ({t, m, lamp = 0, children}) => {
	const wall = m === 'night' ? '#4a4c6c' : m === 'dusk' ? '#ecc9b6' : '#f3dfd2';
	const sky: [string, string] = m === 'night' ? ['#1d2547', '#3c4775'] : m === 'dusk' ? ['#f2a97a', '#f7d4a2'] : ['#bfe0f2', '#eef7fb'];
	return (<g>
		<rect x={X0} y={-800} width={XW} height={3000} fill={wall} />
		<rect x={X0} y={F - 300} width={XW} height={300} fill="#000" opacity={0.05} /><rect x={X0} y={F - 304} width={XW} height={10} fill="#fff" opacity={0.25} />
		<Win x={160} y={330} w={460} h={560} sky={sky} night={m === 'night' ? 1 : 0} curtain={m === 'night' ? '#8a5f7a' : '#f0a5b4'} out={<Hills x={140} y={830} w={500} c={m === 'night' ? ['#2c3458', '#253050'] : ['#9cbf88', '#7fa96c']} snow />} />
		{/* shelf with books and a plant */}
		<g><rect x={-760} y={360} width={620} height={30} rx={6} fill="#9b6b45" />
			{Array.from({length: 11}).map((_, i) => <rect key={i} x={-740 + i * 46} y={250 + (i % 3) * 10} width={38} height={110 - (i % 3) * 10} rx={4} fill={['#d77a7a', '#6f8fb8', '#e2b55a', '#7fae7f', '#b27fb8'][i % 5]} />)}
			<path d="M-230,360 L-210,290 L-160,290 L-140,360 Z" fill="#c9785a" /><circle cx={-185} cy={260} r={42} fill="#7fae62" /><circle cx={-215} cy={240} r={30} fill="#5f9049" /></g>
		<Frame x={760} y={380} w={150} h={190} inner={<><circle cx={835} cy={450} r={28} fill="#e8b5a5" /><rect x={800} y={480} width={70} height={70} rx={20} fill="#9cbf88" /></>} />
		<Frame x={960} y={430} w={130} h={130} c="#c9a26e" inner={<path d="M970,550 L1010,480 L1040,520 L1060,500 L1080,550 Z" fill="#7fa9c8" />} />
		<Frame x={-1040} y={420} w={180} h={140} inner={<><circle cx={-990} cy={480} r={22} fill="#e8b5a5" /><circle cx={-920} cy={485} r={22} fill="#e8b5a5" /></>} />
		<Wood />
		<rect x={-500} y={F - 10} width={1500} height={150} rx={40} fill="#c25f5f" opacity={0.85} /><rect x={-460} y={F + 10} width={1420} height={110} rx={30} fill="none" stroke="#f1c27a" strokeWidth={8} opacity={0.8} />
		{/* desk with lamp (study corner) */}
		<g><rect x={1350} y={1080} width={720} height={36} rx={8} fill="#9b6b45" /><rect x={1380} y={1116} width={30} height={334} fill="#8a5d3c" /><rect x={2010} y={1116} width={30} height={334} fill="#8a5d3c" />
			<rect x={1820} y={1116} width={200} height={200} fill="#8a5d3c" /><rect x={1835} y={1140} width={170} height={70} rx={6} fill="#9b6b45" /><circle cx={1920} cy={1175} r={7} fill="#d9b870" />
			<Lamp x={1980} y={1080} on={lamp} /><Book x={1540} y={1080} c="#6f8fb8" /><Book x={1540} y={1050} c="#d77a7a" w={160} /></g>
		{children}
		{m === 'night' && <rect x={X0} y={-800} width={XW} height={3000} fill="#1e2448" opacity={0.28} style={{mixBlendMode: 'multiply'}} />}
		{m === 'morning' && <path d={`M${160},${330} L${620},${330} L${1100},${F + 200} L${-300},${F + 200} Z`} fill="#fff6d8" opacity={0.18} />}
	</g>);
};
/** university campus: sky, mountains, the faculty building with the sign, trees, lawn and path */
export const Campus: React.FC<{t: number; walkers?: boolean}> = ({t, walkers = true}) => (<g>
	<defs><linearGradient id="hhSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ec8ec" /><stop offset="1" stopColor="#e6f4fb" /></linearGradient></defs>
	<rect x={X0} y={-800} width={XW} height={2400} fill="url(#hhSky)" />
	{[[-900, 180], [300, 120], [1500, 220], [2400, 150]].map(([x, y], i) => <g key={i} transform={`translate(${x + ((t * 8) % 400)},${y})`} opacity={0.9}><ellipse cx={0} cy={0} rx={130} ry={40} fill="#fff" /><ellipse cx={60} cy={-24} rx={80} ry={40} fill="#fff" /></g>)}
	<Hills x={X0} y={900} w={XW} c={['#a9bfa0', '#9db893']} />
	<rect x={X0} y={1000} width={XW} height={1400} fill="#9cc878" />
	{/* building */}
	<g><rect x={-520} y={420} width={1700} height={720} fill="#ead8bd" /><rect x={-520} y={400} width={1700} height={40} fill="#d9c3a2" />
		<rect x={150} y={330} width={420} height={810} fill="#efdfc6" /><rect x={130} y={310} width={460} height={40} fill="#d9c3a2" />
		<rect x={210} y={400} width={300} height={90} rx={10} fill="#f8efe0" stroke="#c9b08a" strokeWidth={4} />
		<text x={360} y={462} textAnchor="middle" fontFamily="Alexandria" fontWeight={800} fontSize={52} fill="#6a4a30" direction="rtl">الجامعة</text>
		<rect x={210} y={560} width={300} height={580} fill="#7fb2cf" /><rect x={210} y={560} width={300} height={580} fill="url(#hhSpot)" />
		{[0, 1, 2, 3].map((i) => <rect key={i} x={210 + i * 75} y={560} width={6} height={580} fill="#e9dcc6" />)}
		{[-440, -260, -80, 640, 820, 1000].map((x) => [500, 700, 900].map((y) => <g key={x + '' + y}><rect x={x} y={y} width={110} height={130} rx={6} fill="#8fbfd9" /><rect x={x + 52} y={y} width={6} height={130} fill="#e9dcc6" /></g>))}
		<rect x={-560} y={1120} width={1780} height={30} fill="#cdb895" /></g>
	<path d={`M${180},1150 L${540},1150 L${1100},2300 L${-400},2300 Z`} fill="#e2d3b8" />
	<Tree x={-760} y={1160} s={1.15} t={t} /><Tree x={1420} y={1170} s={1.25} t={t} /><Tree x={2200} y={1200} s={1.1} t={t} /><Tree x={-1500} y={1180} s={1.2} t={t} />
	{walkers && [0, 1, 2].map((i) => {const x = ((t * 40 + i * 600) % 2400) - 900; return <g key={i} transform={`translate(${x},1180) scale(0.22)`} opacity={0.85}><Z who={(['hhSt1', 'hhSt2', 'hhSt3'] as ZWho[])[i]} id={'cw' + i} t={t} x={0} y={0} turn={0.7} walk={t * 1.4 + i} walkAmt={1} walkFree breathe={0} /></g>;})}
</g>);
/** long university corridor in one-point perspective (characters walk towards / away from camera) */
export const Corridor: React.FC<{t: number; vy?: number}> = ({t, vy = 760}) => {
	const vx = 540, w0 = 2600;
	return (<g>
		<rect x={X0} y={-800} width={XW} height={3000} fill="#efe6d6" />
		<path d={`M${vx - 120},${vy - 150} L${vx + 120},${vy - 150} L${vx + 120},${vy + 130} L${vx - 120},${vy + 130} Z`} fill="#fbf4e2" />
		{/* floor */}
		<path d={`M${vx - 120},${vy + 130} L${vx + 120},${vy + 130} L${vx + w0},${F + 900} L${vx - w0},${F + 900} Z`} fill="#d6cdbd" />
		{Array.from({length: 9}).map((_, i) => {const f = Math.pow((i + 1) / 9, 2.2); const y = L(vy + 130, F + 900, f); return <line key={i} x1={L(vx - 120, vx - w0, f)} y1={y} x2={L(vx + 120, vx + w0, f)} y2={y} stroke="#a89c88" strokeOpacity={0.35} strokeWidth={3} />;})}
		<path d={`M${vx},${vy + 130} L${vx},${F + 900}`} stroke="#a89c88" strokeOpacity={0.25} strokeWidth={3} />
		{/* ceiling + lights */}
		<path d={`M${vx - 120},${vy - 150} L${vx + 120},${vy - 150} L${vx + w0},${-600} L${vx - w0},${-600} Z`} fill="#f7f1e6" />
		{Array.from({length: 6}).map((_, i) => {const f = Math.pow((i + 1) / 7, 2); const y = L(vy - 150, -600, f), hw = L(30, 500, f); return <rect key={i} x={vx - hw} y={y - 6 - f * 20} width={hw * 2} height={10 + f * 30} rx={6} fill="#fffbe8" opacity={0.95} />;})}
		{/* side walls with doors */}
		{[-1, 1].map((sd) => <g key={sd}>
			<path d={`M${vx + sd * 120},${vy - 150} L${vx + sd * w0},${-600} L${vx + sd * w0},${F + 900} L${vx + sd * 120},${vy + 130} Z`} fill={sd < 0 ? '#ebdfca' : '#e3d6bf'} />
			<path d={`M${vx + sd * 120},${vy + 80} L${vx + sd * w0},${F + 400} L${vx + sd * w0},${F + 900} L${vx + sd * 120},${vy + 130} Z`} fill="#7fa4bf" opacity={0.6} />
			{[0.18, 0.36, 0.58, 0.85].map((f, i) => {const ff = f * f; const x1 = L(vx + sd * 120, vx + sd * w0, ff), x2 = L(vx + sd * 120, vx + sd * w0, Math.min(1, ff + 0.05 + f * 0.08)); const top1 = L(vy - 60, 200, ff), bot1 = L(vy + 130, F + 650, ff), top2 = L(vy - 60, 200, Math.min(1, ff + 0.05 + f * 0.08)), bot2 = L(vy + 130, F + 650, Math.min(1, ff + 0.05 + f * 0.08));
				return <g key={i}><path d={`M${x1},${top1} L${x2},${top2} L${x2},${bot2} L${x1},${bot1} Z`} fill="#a8774e" />{i === 1 && sd > 0 && <path d={`M${x1 + (x2 - x1) * 0.2},${top1 - 50 - f * 40} L${x1 + (x2 - x1) * 0.8},${top2 - 50 - f * 60}`} stroke="#e23b3b" strokeWidth={10 + f * 10} />}</g>;})}
		</g>)}
	</g>);
};
/** side-view corridor: cream wall, blue dado, windows, waiting chairs, the clinic door (x=1500) and the exam hall door (x=−700) */
export const Hall: React.FC<{t: number; clinic?: number; exam?: number; chairs?: boolean}> = ({t, clinic = 0, exam = 0, chairs = true}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#efe6d6" />
	<rect x={X0} y={F - 330} width={XW} height={330} fill="#8fb3c9" /><rect x={X0} y={F - 340} width={XW} height={14} fill="#6f97b0" />
	{[-1400, 150, 2300].map((x) => <Win key={x} x={x} y={260} w={420} h={420} sky={['#bfe0f2', '#eef7fb']} out={<Hills x={x - 20} y={620} w={460} c={['#9cbf88', '#7fa96c']} />} />)}
	{/* notice board */}
	<g><rect x={700} y={420} width={420} height={300} rx={10} fill="#c49a6c" /><rect x={716} y={436} width={388} height={268} fill="#d8b384" />
		{[[740, 460, '#fff6cf'], [880, 470, '#cfe6f6'], [990, 455, '#f6d0d6'], [760, 590, '#e0f0d0'], [900, 600, '#fff']].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width={100} height={90} fill={c as string} transform={`rotate(${(i % 2 ? 4 : -3)} ${x} ${y})`} /><circle cx={(x as number) + 50} cy={(y as number) + 8} r={7} fill="#d94a4a" /></g>)}</g>
	<Door x={1600} open={clinic} c="#f4f6f8" sign={<Plate x={1600} y={640} t="عيادة الجامعة" icon w={340} c="#ffffff" />} />
	<g>{/* clinic sign text colour fix: draw dark text on white plate */}
		<rect x={1430} y={600} width={340} height={80} rx={14} fill="#fff" stroke="#d9dde2" strokeWidth={3} />
		<path d="M1720,618 a24,24 0 1,0 0.1,44 a19,19 0 1,1 0,-44 Z" fill="#e23b3b" />
		<text x={1575} y={653} textAnchor="middle" fontFamily="Alexandria" fontWeight={700} fontSize={32} fill="#3a4a5a" direction="rtl">عيادة الجامعة</text></g>
	<Door x={-700} w={420} open={exam} c="#a8774e" sign={<Plate x={-700} y={640} t="قاعة الامتحانات" w={360} c="#6a4a30" />} />
	<Tiles />
	{chairs && [180, 360, 540].map((x) => <Chair key={x} x={x} c="#3d6f9a" s={0.95} flip />)}
	<g transform="translate(2100,1450)"><rect x={-40} y={-120} width={80} height={120} fill="#c9785a" /><circle cx={0} cy={-200} r={90} fill="#7fae62" /><circle cx={-40} cy={-250} r={60} fill="#5f9049" /></g>
</g>);
/** the university doctor's office: anatomy poster, framed certificate, window, cabinet, exam couch with blue curtain, desk */
export const Clinic: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#eef1f2" />
	<rect x={X0} y={F - 300} width={XW} height={300} fill="#dfe7ea" />
	<Win x={-900} y={300} w={420} h={520} sky={['#bfe0f2', '#eef7fb']} out={<><Hills x={-920} y={760} w={460} c={['#9cbf88', '#7fa96c']} /><Tree x={-640} y={900} s={0.6} t={t} /></>} curtain="#7fa9c8" />
	<g><rect x={-180} y={300} width={220} height={340} rx={6} fill="#fbfbf9" stroke="#c8ced3" strokeWidth={4} />
		<circle cx={-70} cy={370} r={34} fill="#f0c4a8" /><path d="M-110,410 L-30,410 L-20,560 L-50,560 L-60,620 L-80,620 L-90,560 L-120,560 Z" fill="#f0c4a8" />
		<path d="M-80,430 Q-70,470 -60,430 M-90,480 L-50,480" stroke="#c75a5a" strokeWidth={4} fill="none" /></g>
	<Frame x={180} y={330} w={260} h={180} c="#b08860" inner={<><rect x={210} y={360} width={200} height={10} fill="#c9b08a" /><rect x={230} y={390} width={160} height={8} fill="#d8c7a8" /><circle cx={310} cy={460} r={24} fill="#d9a441" /></>} />
	{/* cabinet */}
	<g><rect x={560} y={560} width={420} height={890} rx={10} fill="#e8ecee" stroke="#c8ced3" strokeWidth={4} /><rect x={580} y={580} width={380} height={400} fill="#cfe3ec" opacity={0.6} />
		{[640, 720, 800, 880].map((y) => <rect key={y} x={580} y={y} width={380} height={8} fill="#c8ced3" />)}
		{[600, 660, 720, 780, 840, 900].map((x, i) => <rect key={x} x={x} y={600 + (i % 2) * 80} width={36} height={36} rx={6} fill={['#e9a23b', '#fff', '#7fa9c8', '#d77a7a', '#7fae7f', '#fff'][i]} />)}</g>
	{/* exam couch + curtain */}
	<g><rect x={1250} y={1150} width={700} height={60} rx={20} fill="#9fc2d6" /><rect x={1270} y={1210} width={20} height={240} fill="#8a9298" /><rect x={1910} y={1210} width={20} height={240} fill="#8a9298" />
		<ellipse cx={1340} cy={1140} rx={90} ry={30} fill="#fff" />
		<rect x={1150} y={200} width={20} height={1250} fill="#b8c0c6" /><path d="M1150,220 Q1220,700 1180,1300 L1380,1300 Q1300,700 1350,220 Z" fill="#7fa9c8" opacity={0.95} /></g>
	<Tiles />
</g>);
/** the doctor's desk, seen from the patient side (draw it in front of the seated doctor) */
export const DocDesk: React.FC<{x: number; y?: number; w?: number}> = ({x, y = F, w = 760}) => (<g>
	<rect x={x - w / 2} y={y - 470} width={w} height={40} rx={8} fill="#f4f5f2" stroke="#c8ced3" strokeWidth={3} />
	<rect x={x - w / 2 + 20} y={y - 430} width={w - 40} height={430} fill="#e6e9e6" /><rect x={x - w / 2 + 20} y={y - 430} width={w - 40} height={40} fill="#000" opacity={0.06} />
	<rect x={x - 240} y={y - 540} width={170} height={70} rx={4} fill="#fff" /><rect x={x - 230} y={y - 530} width={150} height={6} fill="#c8ced3" />
	<rect x={x + 120} y={y - 600} width={30} height={130} rx={6} fill="#7a8a96" /><circle cx={x + 135} cy={y - 610} r={20} fill="#c9cdd2" />
</g>);
/** exam hall: chalkboard, clock, tall windows, rows of desks (students are drawn by the shot) */
export const ExamHall: React.FC<{t: number; clockH?: number}> = ({t, clockH = 9}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#efe3cf" />
	<rect x={X0} y={F - 280} width={XW} height={280} fill="#c9b08a" opacity={0.55} />
	{[-1500, -900, 1700, 2300].map((x) => <Win key={x} x={x} y={240} w={360} h={560} sky={['#bfe0f2', '#eef7fb']} out={<Hills x={x - 20} y={720} w={400} c={['#9cbf88', '#7fa96c']} />} />)}
	<rect x={-260} y={230} width={1600} height={600} rx={14} fill="#7a5a3e" /><rect x={-240} y={250} width={1560} height={560} rx={8} fill="#3f5f4c" />
	<text x={540} y={420} textAnchor="middle" fontFamily="Alexandria" fontWeight={600} fontSize={64} fill="#e9efe6" opacity={0.85} direction="rtl">امتحان: Data Structure</text>
	<g opacity={0.6} stroke="#e9efe6" strokeWidth={5} fill="none"><circle cx={340} cy={560} r={26} /><circle cx={240} cy={680} r={26} /><circle cx={440} cy={680} r={26} /><path d="M325,580 L255,660 M355,580 L425,660" />
		{[0, 1, 2, 3].map((i) => <rect key={i} x={620 + i * 130} y={620} width={100} height={60} />)}<path d="M720,650 L750,650 M850,650 L880,650 M980,650 L1010,650" /></g>
	<Clock x={1460} y={330} r={58} h={clockH} />
	<Wood c="#c4a27a" />
</g>);
/** a classroom desk + chair seen from the front (draw in front of a seated character) */
export const ExamDesk: React.FC<{x: number; y?: number; w?: number; items?: React.ReactNode; s?: number}> = ({x, y = F, w = 520, items, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
	<rect x={x - w / 2} y={y - 520} width={w} height={34} rx={8} fill="#b78a5c" /><rect x={x - w / 2} y={y - 486} width={w} height={14} fill="#000" opacity={0.12} />
	<rect x={x - w / 2 + 20} y={y - 486} width={w - 40} height={200} fill="#a67b50" /><rect x={x - w / 2 + 30} y={y - 286} width={16} height={286} fill="#6a6a70" /><rect x={x + w / 2 - 46} y={y - 286} width={16} height={286} fill="#6a6a70" />
	{items}
</g>);
/** close-up of the exam paper on the desk, seen from above */
export const PaperClose: React.FC<{t: number; swim?: number; writ?: number}> = ({t, swim = 0, writ = 0}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#b78a5c" />
	{Array.from({length: 14}).map((_, i) => <path key={i} d={`M${X0},${i * 200 - 300} Q${540},${i * 200 - 260 + Math.sin(i) * 40} ${X0 + XW},${i * 200 - 300}`} stroke="#9a6e44" strokeOpacity={0.25} strokeWidth={6} fill="none" />)}
	<g transform={`rotate(-3 540 960)`}>
		<rect x={150} y={330} width={780} height={1100} fill="#000" opacity={0.15} transform="translate(14,16)" />
		<rect x={150} y={330} width={780} height={1100} fill="#fdfbf6" />
		<g transform={swim > 0 ? `translate(${Math.sin(t * 5) * 10 * swim},${Math.cos(t * 4) * 6 * swim})` : undefined} filter={swim > 0.3 ? 'url(#soft6)' : undefined}>
			<text x={860} y={420} textAnchor="end" fontFamily="Alexandria" fontWeight={700} fontSize={40} fill="#3a3a3a" direction="rtl">امتحان مادة Data Structure</text>
			<rect x={220} y={450} width={640} height={6} fill="#c8c0b0" />
			<text x={860} y={530} textAnchor="end" fontFamily="Alexandria" fontWeight={600} fontSize={32} fill="#3a3a3a" direction="rtl">السؤال الأول:</text>
			{[570, 610, 650].map((y, i) => <rect key={y} x={260 + i * 40} y={y} width={600 - i * 60} height={10} rx={5} fill="#9a9488" />)}
			<g stroke="#3a3a3a" strokeWidth={4} fill="#fff"><path d="M540,730 L440,830 M540,730 L640,830 M440,830 L390,920 M440,830 L490,920 M640,830 L590,920 M640,830 L690,920" />
				{[[540, 730], [440, 830], [640, 830], [390, 920], [490, 920], [590, 920], [690, 920]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={30} />)}</g>
			<g stroke="#3a3a3a" strokeWidth={4} fill="#fff">{[0, 1, 2, 3].map((i) => <rect key={i} x={250 + i * 160} y={1000} width={110} height={60} />)}<path d="M360,1030 L410,1030 M520,1030 L570,1030 M680,1030 L730,1030" /></g>
			<text x={860} y={1140} textAnchor="end" fontFamily="Alexandria" fontWeight={600} fontSize={32} fill="#3a3a3a" direction="rtl">السؤال الثاني:</text>
			{[1180, 1220].map((y, i) => <rect key={y} x={300 + i * 60} y={y} width={560 - i * 80} height={10} rx={5} fill="#9a9488" />)}
		</g>
		{writ > 0 && <g>{[1270, 1320, 1370].map((y, i) => {const w = Math.max(0, Math.min(1, writ * 3 - i)) * 560; return <path key={y} d={`M${860},${y} ${Array.from({length: 14}).map((_, j) => `q-${20},${(j % 2 ? -12 : 12)} -40,0`).join(' ')}`} stroke="#2a4a8a" strokeWidth={4} fill="none" strokeDasharray={`${w * 1.3} 2000`} />;})}</g>}
	</g>
</g>);
/** car interior seen through the windscreen: the two front seats, wheel, dashboard; a moving road scene behind */
export const CarFront: React.FC<{t: number; children?: React.ReactNode; dusk?: number}> = ({t, children, dusk = 0}) => {
	const sh = (t * 260) % 900;
	return (<g>
		<defs><linearGradient id="hhCarSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#f2b48a' : '#9fd0ef'} /><stop offset="1" stopColor={dusk ? '#f9dcb0' : '#e8f5fb'} /></linearGradient></defs>
		<rect x={X0} y={-800} width={XW} height={3000} fill="url(#hhCarSky)" />
		<Hills x={X0} y={760} w={XW} c={['#a9bfa0', '#8fb07f']} snow />
		<rect x={X0} y={900} width={XW} height={600} fill="#9cc878" />
		{Array.from({length: 7}).map((_, i) => {const x = ((i * 900 - sh) % (900 * 7)) - 2000; return <Tree key={i} x={x} y={1000} s={0.7} t={t} />;})}
		<rect x={X0} y={1010} width={XW} height={90} fill="#8a8a8e" />
		{/* rear window frame + cabin */}
		<path d={`M${X0},-800 L${X0 + XW},-800 L${X0 + XW},2200 L${X0},2200 Z M${-560},420 L${1640},420 Q${1720},420 ${1740},500 L${1820},1150 L${-740},1150 L${-660},500 Q${-640},420 ${-560},420 Z`} fill="#2f3440" fillRule="evenodd" />
		<rect x={-760} y={1150} width={2600} height={1200} fill="#3a404c" />
		{/* seats */}
		{[100, 980].map((x) => <g key={x}><rect x={x - 230} y={720} width={460} height={760} rx={90} fill="#5a6070" /><rect x={x - 130} y={560} width={260} height={210} rx={60} fill="#5a6070" /><rect x={x - 200} y={760} width={400} height={30} rx={14} fill="#4a5060" /></g>)}
		{children}
		{/* dashboard + wheel */}
		<path d={`M${X0},1500 Q${540},1380 ${X0 + XW},1500 L${X0 + XW},2600 L${X0},2600 Z`} fill="#262a33" />
		<path d={`M${-300},1460 Q${540},1360 ${1380},1460`} stroke="#3c4250" strokeWidth={14} fill="none" />
		<g transform="translate(980,1330)"><ellipse cx={0} cy={0} rx={250} ry={140} fill="none" stroke="#1d2027" strokeWidth={34} /><rect x={-40} y={-10} width={80} height={140} fill="#1d2027" /></g>
	</g>);
};
/** flashback street of their childhood: old Iraqi houses with wooden shanasheel, palm, cars passing (warm sepia) */
export const OldStreet: React.FC<{t: number; car?: number}> = ({t, car = 0}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#f3e1c0" />
	{[-1700, -900, -100, 700, 1500, 2300].map((x, i) => <g key={x}><rect x={x} y={300 + (i % 2) * 60} width={760} height={900} fill={['#e6c89c', '#dcb98a', '#e9d0a8'][i % 3]} />
		<rect x={x + 140} y={480 + (i % 2) * 60} width={480} height={220} fill="#8a5d3c" />{[0, 1, 2, 3].map((j) => <rect key={j} x={x + 160 + j * 116} y={500 + (i % 2) * 60} width={96} height={180} fill="#a7764c" />)}
		<rect x={x + 300} y={900} width={160} height={300} rx={80} fill="#6a4a30" /></g>)}
	<g transform="translate(1200,1220)"><path d="M-14,0 L-8,-620 L8,-620 L14,0 Z" fill="#8a6a44" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0,-620 Q120,-700 240,-600" stroke="#6f9a4f" strokeWidth={30} fill="none" transform={`rotate(${a - 150 + Math.sin(t) * 3} 0 -620)`} strokeLinecap="round" />)}</g>
	<rect x={X0} y={1200} width={XW} height={120} fill="#d9c7a8" /><rect x={X0} y={1320} width={XW} height={1000} fill="#a9a29a" />
	{Array.from({length: 12}).map((_, i) => <rect key={i} x={X0 + i * 420} y={1700} width={200} height={20} fill="#f4efe6" />)}
	{car > 0 && <g transform={`translate(${L(2900, -1900, car)},1840)`}><rect x={-300} y={-200} width={600} height={140} rx={40} fill="#c25f4a" /><path d="M-180,-200 L-120,-300 L140,-300 L200,-200 Z" fill="#c25f4a" /><path d="M-150,-205 L-105,-280 L0,-280 L0,-205 Z M20,-205 L20,-280 L125,-280 L170,-205 Z" fill="#cfe6f6" />
		<circle cx={-170} cy={-50} r={60} fill="#2a2a2e" /><circle cx={170} cy={-50} r={60} fill="#2a2a2e" /></g>}
</g>);
/** flashback school yard */
export const OldSchool: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#cfe6f2" />
	<rect x={-1100} y={300} width={2800} height={900} fill="#e9d6b0" /><rect x={-1100} y={280} width={2800} height={40} fill="#c9a87a" />
	{Array.from({length: 9}).map((_, i) => <g key={i}><rect x={-1000 + i * 300} y={420} width={180} height={220} rx={8} fill="#8fbfd9" /><rect x={-1000 + i * 300} y={760} width={180} height={220} rx={8} fill="#8fbfd9" /></g>)}
	<rect x={340} y={900} width={400} height={300} fill="#6a8a5a" />
	<rect x={X0} y={1200} width={XW} height={1200} fill="#d9c7a0" />
	<Tree x={-1300} y={1250} t={t} s={1.2} /><Tree x={2000} y={1250} t={t} s={1.1} />
	<g transform="translate(1500,1300)"><rect x={-300} y={-160} width={600} height={30} rx={8} fill="#8a5d3c" /><rect x={-280} y={-130} width={20} height={130} fill="#6a4a30" /><rect x={260} y={-130} width={20} height={130} fill="#6a4a30" /></g>
</g>);
/** close-up: two hands holding (Hind's cream sleeve from the left, Huda's brown coat sleeve from the right) */
export const Hands: React.FC<{t: number; grip?: number; bg?: string; kids?: boolean}> = ({t, grip = 1, bg = '#efe3cf', kids}) => {
	const sk = '#f5d6bd', sk2 = '#f2d0b4', sl1 = kids ? '#f7f4ee' : '#efe1c4', sl2 = kids ? '#f7f4ee' : '#8a5530';
	const g = L(80, 0, grip);
	return (<g>
		<rect x={X0} y={-800} width={XW} height={3000} fill={bg} />
		<rect x={X0} y={-800} width={XW} height={3000} fill="url(#hhSpot)" />
		<g transform={`translate(${-g},${Math.sin(t * 2) * 3})`}><path d={`M${-1200},900 L${330},880 L${360},1060 L${-1200},1090 Z`} fill={sl1} /><path d={`M${330},880 Q${420},860 ${500},900 Q${560},940 ${560},990 Q${520},1060 ${420},1070 L${360},1060 Z`} fill={sk} stroke="#d9a888" strokeWidth={3} />
			{[0, 1, 2, 3].map((i) => <path key={i} d={`M${470 + i * 8},${910 + i * 34} q${50},${-6} ${70},${18}`} stroke="#d9a888" strokeWidth={22} strokeLinecap="round" fill="none" />)}</g>
		<g transform={`translate(${g},${-Math.sin(t * 2) * 3})`}><path d={`M${2300},880 L${760},920 L${740},1100 L${2300},1110 Z`} fill={sl2} /><path d={`M${760},920 Q${660},910 ${590},950 Q${540},1000 ${560},1050 Q${620},1100 ${700},1100 L${740},1100 Z`} fill={sk2} stroke="#d4a382" strokeWidth={3} />
			{[0, 1, 2, 3].map((i) => <path key={i} d={`M${640 - i * 6},${950 + i * 32} q${-60},${4} ${-86},${-16}`} stroke="#e8bf9f" strokeWidth={24} strokeLinecap="round" fill="none" />)}
			<path d="M600,960 q-40,-30 -90,-20" stroke="#e8bf9f" strokeWidth={26} strokeLinecap="round" fill="none" /></g>
	</g>);
};
/** opening: polaroid photo of the two sisters as little girls, on a wooden table */
export const Photo: React.FC<{t: number; id: string}> = ({t, id}) => (<g>
	<rect x={X0} y={-800} width={XW} height={3000} fill="#a87e58" />
	{Array.from({length: 14}).map((_, i) => <path key={i} d={`M${X0},${i * 200 - 300} Q${540},${i * 200 - 250} ${X0 + XW},${i * 200 - 300}`} stroke="#8a6040" strokeOpacity={0.3} strokeWidth={6} fill="none" />)}
	<g transform={`rotate(${-6 + Math.sin(t * 0.5)} 540 900)`}>
		<rect x={170} y={430} width={740} height={860} fill="#000" opacity={0.2} transform="translate(16,18)" />
		<rect x={170} y={430} width={740} height={860} rx={8} fill="#fbf8f1" />
		<defs><clipPath id={id + 'pc'}><rect x={220} y={480} width={640} height={640} /></clipPath></defs>
		<g clipPath={`url(#${id}pc)`}><rect x={220} y={480} width={640} height={640} fill="#cfe6f2" /><rect x={220} y={900} width={640} height={300} fill="#9cc878" /><Tree x={760} y={960} s={0.6} t={0} />
			<g transform="translate(540,1180) scale(0.62) translate(-540,-1450)"><Z who="hhHudaK" id={id + 'k1'} t={0} x={640} y={1450} mouth="smile" breathe={0} armR={[30, -10]} /><Z who="hhHindK" id={id + 'k2'} t={0} x={430} y={1450} mouth="grin" breathe={0} armL={[30, -10]} /></g></g>
		<rect x={220} y={480} width={640} height={640} fill="#f6d9a0" opacity={0.2} />
		<text x={540} y={1220} textAnchor="middle" fontFamily="Aref Ruqaa" fontWeight={700} fontSize={54} fill="#6a4a30" direction="rtl">هند وهدى</text>
		<rect x={460} y={400} width={160} height={60} fill="#f1e2bf" opacity={0.85} transform="rotate(4 540 430)" />
	</g>
</g>);
