// «Hind, Zari and Pari» — one living/dining room shared by both episodes (vertical world, floor line y 1450).
// Static parts are baked once as a watercolour plate (hzp_room); lamp glow, dust and props stay live.
import React from 'react';
import {Plate, Dyn, Plaster, Dust} from '../zahraa/Sets';

export const FLOOR = 1450;
/* seating — fixed for both episodes */
export const SEAT = {z: 238, h: 540, p: 842, y: 1446, hy: 1512};
/* table: back edge, front edge, apron bottom */
export const TB = 1196, TF = 1300, TA = 1342, TX0 = -40, TX1 = 1120;

const Frame: React.FC<{x: number; y: number; w: number; h: number; c: string; children?: React.ReactNode}> = ({x, y, w, h, c, children}) => (<g>
	<rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={6} fill={c} />
	<rect x={x} y={y} width={w} height={h} fill="#f6ecd9" />
	{children}
</g>);

export const Room: React.FC<{t: number; lamp?: number}> = ({t, lamp = 1}) => (<g>
	<Plate name="hzp_room">
		{/* walls */}
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#efdcc0" />
		<Plaster x={-1000} y={0} w={3100} h={1400} c="#e3c9a4" seed={33} />
		{/* soft vertical wallpaper stripes */}
		{Array.from({length: 40}).map((_, i) => <rect key={i} x={-1000 + i * 80} y={-200} width={34} height={1220} fill="#e8d1ae" opacity={0.35} />)}
		<rect x={-1000} y={1010} width={3100} height={440} fill="#d9bf98" />
		<rect x={-1000} y={1000} width={3100} height={16} fill="#b8936a" />
		<rect x={-1000} y={1430} width={3100} height={24} fill="#9a7452" />
		{/* front door (left) */}
		<rect x={-620} y={560} width={360} height={880} rx={6} fill="#a8794f" />
		<rect x={-600} y={580} width={320} height={860} fill="#8f6440" />
		<rect x={-570} y={620} width={260} height={330} rx={8} fill="#9b6e47" /><rect x={-570} y={990} width={260} height={400} rx={8} fill="#9b6e47" />
		<circle cx={-310} cy={1010} r={14} fill="#e0c07a" />
		<rect x={-240} y={760} width={70} height={14} rx={6} fill="#7a5638" />{[-226, -196].map((x) => <circle key={x} cx={x} cy={782} r={8} fill="#7a5638" />)}
		{/* coat on hook */}
		<path d="M-232,786 Q-262,860 -250,990 L-190,990 Q-180,860 -206,786 Z" fill="#7d8aa3" opacity={0.9} />
		{/* window with evening sky (centre-left) */}
		<rect x={-110} y={300} width={460} height={560} fill="#4a5f8e" />
		<rect x={-110} y={300} width={460} height={300} fill="#5d6f9c" />
		<rect x={-110} y={600} width={460} height={260} fill="#e9a77a" opacity={0.5} />
		<circle cx={250} cy={400} r={26} fill="#f6eccd" opacity={0.85} />
		{[[30, 360], [120, 330], [300, 520], [-60, 450], [190, 470]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff6dc" opacity={0.8} />)}
		<path d="M-110,760 Q0,700 110,740 T350,720 L350,860 L-110,860 Z" fill="#3c4a6e" opacity={0.7} />
		<rect x={-110} y={300} width={460} height={560} fill="none" stroke="#f2e6d0" strokeWidth={18} />
		<line x1={120} y1={300} x2={120} y2={860} stroke="#f2e6d0" strokeWidth={12} />
		<rect x={-140} y={860} width={520} height={22} rx={6} fill="#f2e6d0" />
		{/* framed pictures — plain shapes only */}
		<Frame x={470} y={360} w={150} h={190} c="#a8794f"><path d="M470,520 Q520,450 560,490 T620,470 L620,550 L470,550 Z" fill="#a9c39a" /><circle cx={585} cy={410} r={18} fill="#f2c98a" /></Frame>
		<Frame x={660} y={410} w={110} h={110} c="#a8794f"><circle cx={715} cy={465} r={30} fill="#e7b7a8" /></Frame>
		{/* shelf with books and a plant (right) */}
		<rect x={880} y={560} width={360} height={18} rx={4} fill="#8a5a3a" />
		{[[900, 70, '#a3443a'], [930, 82, '#d9a35a'], [966, 64, '#6f8aa8'], [996, 76, '#8c9a72'], [1030, 60, '#c98a72']].map(([x, h, c], i) => <rect key={i} x={x as number} y={560 - (h as number)} width={28} height={h as number} rx={3} fill={c as string} />)}
		<path d="M1150,560 L1135,505 L1205,505 L1190,560 Z" fill="#c98a5a" />
		{[[-30, -60], [0, -80], [30, -55], [-15, -40], [18, -38]].map(([dx, dy], i) => <ellipse key={i} cx={1170 + dx} cy={505 + dy / 2} rx={16} ry={34} fill="#7f9e6a" transform={`rotate(${dx * 1.2} ${1170 + dx} ${505 + dy / 2})`} />)}
		{/* sofa (far right) */}
		<rect x={1330} y={1080} width={700} height={300} rx={60} fill="#b98a74" />
		<rect x={1360} y={980} width={640} height={180} rx={60} fill="#c99a82" />
		<rect x={1400} y={1020} width={150} height={120} rx={30} fill="#e2b46a" /><rect x={1580} y={1030} width={140} height={110} rx={30} fill="#8fb0a8" />
		<rect x={1350} y={1370} width={30} height={70} fill="#6e452b" /><rect x={1980} y={1370} width={30} height={70} fill="#6e452b" />
		{/* floor + rug */}
		<rect x={-1000} y={1450} width={3100} height={1300} fill="#c49a6c" />
		{Array.from({length: 18}).map((_, i) => <rect key={i} x={-1000} y={1450 + i * i * 4 + i * 20} width={3100} height={2} fill="#a98052" opacity={0.5} />)}
		<ellipse cx={540} cy={1700} rx={900} ry={190} fill="#a3574a" opacity={0.85} />
		<ellipse cx={540} cy={1700} rx={820} ry={160} fill="none" stroke="#e2b46a" strokeWidth={10} opacity={0.7} />
		{/* floor lamp (right of table) */}
		<rect x={1236} y={640} width={10} height={800} fill="#6e5a48" />
		<ellipse cx={1241} cy={1440} rx={60} ry={12} fill="#6e5a48" />
		<path d="M1170,640 L1312,640 L1282,540 L1200,540 Z" fill="#f4dfb3" />
	</Plate>
	<Dyn>
		{/* pendant lamp over the table + warm pools of light */}
		<line x1={540} y1={-200} x2={540} y2={250} stroke="#5a4636" strokeWidth={5} />
		<path d="M440,330 Q540,200 640,330 Z" fill="#e9c98f" />
		<ellipse cx={540} cy={332} rx={100} ry={12} fill="#fff3d0" />
		<ellipse cx={540} cy={420} rx={360} ry={260} fill="#fff1c6" opacity={0.22 * lamp} filter="url(#soft)" />
		<ellipse cx={540} cy={1160} rx={640} ry={160} fill="#fff1c6" opacity={0.2 * lamp} filter="url(#soft)" />
		<ellipse cx={1241} cy={600} rx={150} ry={120} fill="#fff1c6" opacity={0.35 * lamp} filter="url(#soft)" />
		<Dust t={t} x={200} y={300} w={700} h={800} n={14} c="#fff6dc" a={0.35} />
	</Dyn>
</g>);

/** a dining chair back, drawn behind a seated character */
export const ChairBack: React.FC<{x: number; y?: number; h?: number}> = ({x, y = SEAT.y, h = 640}) => (<g>
	<rect x={x - 112} y={y - h} width={22} height={h - 200} rx={8} fill="#7a4f33" />
	<rect x={x + 90} y={y - h} width={22} height={h - 200} rx={8} fill="#7a4f33" />
	<rect x={x - 118} y={y - h - 14} width={236} height={46} rx={18} fill="#8a5a3a" />
	<rect x={x - 100} y={y - h + 70} width={200} height={16} rx={6} fill="#8a5a3a" />
	<rect x={x - 128} y={y - 236} width={256} height={30} rx={10} fill="#8a5a3a" />
	<rect x={x - 118} y={y - 210} width={18} height={210} fill="#6e452b" /><rect x={x + 100} y={y - 210} width={18} height={210} fill="#6e452b" />
</g>);

/** the table drawn in front of the seated bodies (arms are drawn after it); `items` sit on the surface in world coords */
export const Table: React.FC<{items?: React.ReactNode; cloth?: boolean}> = ({items, cloth}) => (<g>
	{/* legs */}
	<rect x={TX0 + 30} y={TA - 10} width={34} height={560} fill="#7a4f33" />
	<rect x={TX1 - 64} y={TA - 10} width={34} height={560} fill="#7a4f33" />
	<rect x={TX0 + 110} y={TA - 10} width={26} height={250} fill="#6a4329" opacity={0.8} />
	<rect x={TX1 - 136} y={TA - 10} width={26} height={250} fill="#6a4329" opacity={0.8} />
	{/* top surface (seen slightly from above) */}
	<path d={`M${TX0 + 40},${TB} L${TX1 - 40},${TB} L${TX1},${TF} L${TX0},${TF} Z`} fill="#c08a5c" />
	<path d={`M${TX0 + 40},${TB} L${TX1 - 40},${TB} L${TX1 - 30},${TB + 18} L${TX0 + 30},${TB + 18} Z`} fill="#a87448" opacity={0.6} />
	{[0.3, 0.55, 0.8].map((f) => <line key={f} x1={TX0 + 40 - 40 * f} y1={TB + (TF - TB) * f} x2={TX1 - 40 + 40 * f} y2={TB + (TF - TB) * f} stroke="#b07c50" strokeWidth={2} opacity={0.5} />)}
	{cloth && <path d={`M${TX0 + 160},${TB + 4} L${TX1 - 160},${TB + 4} L${TX1 - 120},${TF + 70} L${TX0 + 120},${TF + 70} Z`} fill="#f3ead8" opacity={0.95} />}
	{/* front edge + apron */}
	<rect x={TX0} y={TF} width={TX1 - TX0} height={16} rx={4} fill="#d49e6c" />
	<rect x={TX0 + 6} y={TF + 16} width={TX1 - TX0 - 12} height={TA - TF - 16} fill="#9a6a42" />
	<rect x={TX0 + 6} y={TA - 6} width={TX1 - TX0 - 12} height={6} fill="#7a5034" />
	{/* warm lamp sheen on the surface */}
	<ellipse cx={540} cy={TB + 50} rx={420} ry={40} fill="#fff1c6" opacity={0.18} />
	{items}
</g>);

/* ---------- desk items, drawn on the table surface (world coords, flattened for the slight top view) ---------- */
const SQ = 0.36; // depth squash of the surface
/** open exercise book lying on the table */
export const Book: React.FC<{x: number; y: number; c: string; w?: number; rot?: number; lines?: number; open?: number}> = ({x, y, c, w = 190, rot = 0, lines = 1, open = 1}) => {
	const h = w * 0.72 * SQ;
	const pw = (w / 2) * open;
	return (<g transform={`translate(${x},${y}) rotate(${rot})`}>
		<path d={`M${-pw - 8},${-h / 2 - 3} L${pw + 8},${-h / 2 - 3} L${pw + 12},${h / 2 + 4} L${-pw - 12},${h / 2 + 4} Z`} fill={c} />
		<path d={`M${-pw},${-h / 2} L0,${-h / 2 + 3} L0,${h / 2 + 1} L${-pw - 4},${h / 2} Z`} fill="#fbf7ee" />
		{open > 0.5 && <path d={`M0,${-h / 2 + 3} L${pw},${-h / 2} L${pw + 4},${h / 2} L0,${h / 2 + 1} Z`} fill="#f3eddf" />}
		{open > 0.5 && Array.from({length: 4}).map((_, i) => <g key={i} opacity={0.75}>
			<line x1={-pw + 12} y1={-h / 2 + 9 + i * h * 0.2} x2={-12} y2={-h / 2 + 10 + i * h * 0.2} stroke="#a8bcd2" strokeWidth={1.6} />
			<line x1={12} y1={-h / 2 + 10 + i * h * 0.2} x2={pw - 12} y2={-h / 2 + 9 + i * h * 0.2} stroke="#a8bcd2" strokeWidth={1.6} />
			{i < Math.round(lines * 4) && <path d={`M${-pw + 16},${-h / 2 + 7 + i * h * 0.2} q8,-4 16,0 t16,0 m10,0 q6,-4 12,0`} stroke="#6a5a6e" strokeWidth={1.8} fill="none" />}
		</g>)}
	</g>);
};
/** blank sheet of paper on the table */
export const Sheet: React.FC<{x: number; y: number; w?: number; rot?: number; tri?: number; quad?: number}> = ({x, y, w = 150, rot = 0, tri = 0, quad = 0}) => {
	const h = w * 1.3 * SQ;
	return (<g transform={`translate(${x},${y}) rotate(${rot})`}>
		<path d={`M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2 + 4},${h / 2} L${-w / 2 - 4},${h / 2} Z`} fill="#fffdf8" />
		<path d={`M${-w / 2 - 4},${h / 2} L${w / 2 + 4},${h / 2} L${w / 2 + 4},${h / 2 + 3} L${-w / 2 - 4},${h / 2 + 3} Z`} fill="#d8cfc0" />
		{tri > 0 && <path d={`M${-w * 0.38},${h * 0.32} L${-w * 0.2},${-h * 0.3} L${-w * 0.02},${h * 0.32} Z`} fill="none" stroke="#5a4a40" strokeWidth={2} strokeDasharray="200" strokeDashoffset={200 * (1 - tri)} />}
		{quad > 0 && <path d={`M${w * 0.08},${-h * 0.26} L${w * 0.36},${-h * 0.22} L${w * 0.4},${h * 0.3} L${w * 0.06},${h * 0.28} Z`} fill="none" stroke="#5a4a40" strokeWidth={2} strokeDasharray="220" strokeDashoffset={220 * (1 - quad)} />}
	</g>);
};
export const LoosePencil: React.FC<{x: number; y: number; rot?: number; c?: string}> = ({x, y, rot = -8, c = '#f0c04a'}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}>
	<rect x={-46} y={-3.5} width={80} height={7} rx={3} fill={c} /><path d={`M34,-3.5 L48,0 L34,3.5 Z`} fill="#e8c9a0" /><path d="M44,-1 L48,0 L44,1 Z" fill="#3a2a22" />
	<rect x={-52} y={-3.5} width={8} height={7} rx={2} fill="#e88a8a" />
</g>);
export const PenCup: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x},${y})`}>
	{[[-10, -70, '#f0c04a', -10], [4, -78, '#6f8aa8', 6], [12, -66, '#e88a8a', 14]].map(([dx, h, c, r], i) => <rect key={i} x={dx as number} y={h as number} width={7} height={70} rx={3} fill={c as string} transform={`rotate(${r} ${dx} 0)`} />)}
	<path d="M-26,-38 L26,-38 L22,6 L-22,6 Z" fill="#8fb0a8" /><ellipse cx={0} cy={-38} rx={26} ry={6} fill="#a9c6be" />
</g>);
export const Eraser: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x},${y})`}><rect x={-14} y={-6} width={28} height={12} rx={3} fill="#f4b6b0" /><rect x={-14} y={-6} width={10} height={12} rx={3} fill="#8fb0d8" /></g>);
export const Mug: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x},${y})`}><path d="M-20,-44 L20,-44 L18,0 L-18,0 Z" fill="#f3ead8" /><path d="M20,-34 q18,4 0,24" stroke="#f3ead8" strokeWidth={7} fill="none" /><ellipse cx={0} cy={-44} rx={20} ry={5} fill="#a0623a" /></g>);
export const DinnerPlate: React.FC<{x: number; y: number; food?: boolean}> = ({x, y, food = true}) => (<g transform={`translate(${x},${y})`}>
	<ellipse rx={58} ry={18} fill="#fbf7ee" /><ellipse rx={42} ry={12} fill="#ece4d4" />
	{food && <><ellipse cx={-10} cy={-2} rx={22} ry={7} fill="#e8c27a" /><ellipse cx={14} cy={0} rx={14} ry={6} fill="#8fb06a" /></>}
</g>);

/** a pencil held in the fingers: origin = grip point; the tip sits `tip` px beyond the grip so it can touch the paper */
export const GripPencil: React.FC<{rot?: number; len?: number; tip?: number}> = ({rot = -30, len = 92, tip = 44}) => (<g transform={`rotate(${rot})`}>
	<rect x={-4.5} y={tip - len} width={9} height={len - 16} rx={3} fill="#f0c04a" />
	<rect x={-4.5} y={tip - len} width={9} height={9} rx={2} fill="#e88a8a" />
	<path d={`M-4.5,${tip - 16} L0,${tip} L4.5,${tip - 16} Z`} fill="#e8c9a0" />
	<path d={`M-1.4,${tip - 5} L0,${tip} L1.4,${tip - 5} Z`} fill="#3a2a22" />
</g>);
/** tip offset of a GripPencil (to place the hand so the tip lands on a given point) */
export const tipOff = (rot: number, tip = 44): [number, number] => {const a = (rot * Math.PI) / 180; return [-Math.sin(a) * tip, Math.cos(a) * tip];};
