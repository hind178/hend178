// «Sofi World» — props and close-up inserts (note, sandwiches, water bottle, pencil cases, old schoolbag, wardrobe, sewing).
import React from 'react';
import {k, L} from '../zahraa/Common';

export const PINK = '#c25f78', PINK_S = '#a34d63', PINK_L = '#d97e94', FLOWER = '#f2c23a';
const INK = '#5a3b2e';
type V2 = [number, number];

/* ---------------- big cartoon hand for inserts (palm-down, fingers toward +x when rot=0) ---------------- */
export const BigHand: React.FC<{x: number; y: number; rot?: number; s?: number; skin?: string; shade?: string; cuff?: string; grip?: number; flip?: boolean}> = ({x, y, rot = 0, s = 1, skin = '#f4d3b6', shade = '#e2b394', cuff = '#f7f4ee', grip = 0, flip}) => (
	<g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
		<rect x={-330} y={-58} width={250} height={116} rx={40} fill={cuff} stroke={INK} strokeWidth={3} strokeOpacity={0.35} />
		<rect x={-110} y={-48} width={70} height={96} rx={20} fill={skin} />
		<path d="M-60,-62 C10,-80 70,-66 96,-44 L96,44 C70,66 10,78 -60,62 Z" fill={skin} stroke={INK} strokeWidth={3} strokeOpacity={0.3} />
		{[-40, -14, 12, 38].map((fy, i) => <rect key={i} x={70} y={fy - 13} width={L(78 - Math.abs(i - 1.5) * 8, 30, grip)} height={26} rx={13} fill={skin} stroke={INK} strokeWidth={2.5} strokeOpacity={0.28} />)}
		<path d={`M-20,-58 Q30,-110 ${L(84, 60, grip)},-96`} stroke={skin} strokeWidth={30} strokeLinecap="round" fill="none" />
		<path d="M-30,30 Q20,46 70,40" stroke={shade} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
	</g>);

/* ---------------- the folded note ---------------- */
/** paper note, open 0..1 (0 = folded in half), text drawn in handwriting */
export const Note: React.FC<{open: number; w?: number; h?: number; text?: string; write?: number; seed?: number}> = ({open, w = 560, h = 380, text = 'باچر لا تجيبين وياچ فطور!', write = 1}) => {
	const fold = Math.cos(open * Math.PI); // top half: 1 = folded over, -1 = flat
	const lines = Array.from({length: 6}, (_, i) => -h / 2 + 60 + i * 52);
	return (<g>
		<ellipse cx={0} cy={h / 2 + 22} rx={w * 0.5} ry={20} fill="#000" opacity={0.12} />
		{/* bottom half (always flat) */}
		<rect x={-w / 2} y={0} width={w} height={h / 2} fill="#fbf6e9" stroke="#d9cdb2" strokeWidth={3} />
		{lines.filter((ly) => ly > 0).map((ly) => <line key={ly} x1={-w / 2 + 24} x2={w / 2 - 24} y1={ly} y2={ly} stroke="#a9c2dc" strokeWidth={2} opacity={0.6} />)}
		{/* top half, flipping around the fold line y=0 */}
		<g transform={`scale(1,${Math.max(0.02, Math.abs(fold))})`}>
			{fold < 0 ? <g>
				<rect x={-w / 2} y={-h / 2} width={w} height={h / 2} fill="#fdf9ee" stroke="#d9cdb2" strokeWidth={3} />
				{lines.filter((ly) => ly < 0).map((ly) => <line key={ly} x1={-w / 2 + 24} x2={w / 2 - 24} y1={ly} y2={ly} stroke="#a9c2dc" strokeWidth={2} opacity={0.6} />)}
				<line x1={-w / 2 + 70} x2={-w / 2 + 70} y1={-h / 2} y2={0} stroke="#e7a0a0" strokeWidth={2} opacity={0.6} />
			</g> : <g transform="scale(1,-1)"><rect x={-w / 2} y={-h / 2} width={w} height={h / 2} fill="#f6efdc" stroke="#d9cdb2" strokeWidth={3} />
				<text x={0} y={-h / 4 + 18} textAnchor="middle" direction="rtl" fontFamily="Aref Ruqaa" fontWeight={700} fontSize={56} fill="#2f3f7a" opacity={0.13} transform="scale(-1,1)">{text}</text></g>}
		</g>
		<line x1={-w / 2} x2={w / 2} y1={0} y2={0} stroke="#cdbf9f" strokeWidth={3} opacity={0.7 * (1 - k(open, 0.85, 1) * 0.5)} />
		{open > 0.92 && <g opacity={k(open, 0.92, 1)}>
			<defs><clipPath id="noteW"><rect x={L(w / 2, -w / 2, write)} y={-h / 2} width={w} height={h} /></clipPath></defs>
			<text clipPath="url(#noteW)" x={0} y={-6} textAnchor="middle" direction="rtl" fontFamily="Aref Ruqaa" fontWeight={700} fontSize={64} fill="#2f3f7a">{text}</text>
			<path d={`M${-w * 0.3},40 q40,-14 80,0`} stroke="#2f3f7a" strokeWidth={4} fill="none" opacity={0.0} />
		</g>}
	</g>);
};
/** small folded note held in a rig hand */
export const NoteSmall: React.FC<{open?: number; rot?: number}> = ({open = 0, rot = -8}) => (<g transform={`rotate(${rot}) scale(0.17)`}><Note open={open} /></g>);

/* ---------------- breakfast ---------------- */
/** samoon-style sandwich wrapped in paper */
export const Sandwich: React.FC<{s?: number; wrap?: number; rot?: number}> = ({s = 1, wrap = 1, rot = 0}) => (
	<g transform={`rotate(${rot}) scale(${s})`}>
		<path d="M-120,0 Q-110,-58 0,-62 Q110,-58 120,0 Q110,30 0,32 Q-110,30 -120,0 Z" fill="#e4a95e" stroke="#b47a3a" strokeWidth={4} />
		<path d="M-100,-14 Q0,-6 100,-14" stroke="#86b85a" strokeWidth={14} fill="none" strokeLinecap="round" />
		<path d="M-80,-6 Q0,2 80,-6" stroke="#d9583c" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
		<path d="M-70,-40 Q0,-54 70,-40" stroke="#f3cf8c" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
		{wrap > 0 && <g opacity={wrap}>
			<path d="M-140,-12 L-70,-70 L80,-74 L150,-8 L120,46 L-110,48 Z" fill="#f6f1e4" stroke="#d6ccb6" strokeWidth={3} opacity={0.92} />
			<path d="M-70,-70 L-30,40 M80,-74 L40,44" stroke="#e2d8c2" strokeWidth={3} />
		</g>}
	</g>);
export const WaterBottle: React.FC<{s?: number; rot?: number; level?: number}> = ({s = 1, rot = 0, level = 0.7}) => (
	<g transform={`rotate(${rot}) scale(${s})`}>
		<rect x={-34} y={-200} width={68} height={200} rx={20} fill="#cfe6f2" opacity={0.85} stroke="#7aa6c0" strokeWidth={4} />
		<rect x={-30} y={-200 * level} width={60} height={200 * level - 6} rx={16} fill="#8cc4e6" opacity={0.7} />
		<rect x={-22} y={-236} width={44} height={40} rx={8} fill="#3d7fb0" />
		<rect x={-20} y={-180} width={10} height={140} rx={5} fill="#fff" opacity={0.5} />
	</g>);
export const Lunchbox: React.FC<{c?: string; s?: number}> = ({c = '#e67e6b', s = 1}) => (<g transform={`scale(${s})`}>
	<rect x={-70} y={-60} width={140} height={60} rx={14} fill={c} /><rect x={-70} y={-60} width={140} height={18} rx={9} fill="#fff" opacity={0.25} /><rect x={-22} y={-74} width={44} height={16} rx={6} fill={c} />
</g>);

/* ---------------- pencil cases ---------------- */
/** the handmade fabric pencil case: pink, stitched edge, small yellow embroidered flower. open 0..1 */
export const PencilCase: React.FC<{s?: number; rot?: number; open?: number; pencils?: number; worn?: boolean}> = ({s = 1, rot = 0, open = 0, pencils = 0}) => (
	<g transform={`rotate(${rot}) scale(${s})`}>
		<ellipse cx={0} cy={66} rx={190} ry={14} fill="#000" opacity={0.1} />
		{pencils > 0 && <g>{[['#e2463f', -90], ['#3f7fd0', -40], ['#f2c23a', 10], ['#55a35a', 60], ['#9a63c9', 110]].map(([c, px], i) => {
			const v = k(pencils, i * 0.16, i * 0.16 + 0.3); if (v <= 0) return null;
			return <g key={i} transform={`translate(${px},${L(-200, -40, v)})`}><rect x={-11} y={-90} width={22} height={150} rx={4} fill={c as string} /><path d="M-11,-90 L0,-120 L11,-90 Z" fill="#f3d6a8" /><path d="M-4,-110 L0,-120 L4,-110 Z" fill="#333" /></g>;
		})}</g>}
		<path d="M-180,-50 Q-186,0 -180,52 Q0,64 180,52 Q186,0 180,-50 Q0,-60 -180,-50 Z" fill={PINK} stroke={PINK_S} strokeWidth={5} />
		<path d="M-164,-38 Q0,-48 164,-38 M-164,40 Q0,50 164,40" stroke="#f7d9e0" strokeWidth={3} strokeDasharray="10 9" fill="none" opacity={0.85} />
		{/* zip */}
		<path d={`M-176,-50 Q0,${-60 - open * 26} 176,-50`} stroke="#8e3d52" strokeWidth={8} fill="none" />
		<g transform="translate(176,-46)"><rect x={-6} y={-6} width={22} height={14} rx={4} fill="#c9a24a" /><path d="M14,2 q30,6 34,36" stroke="#8e3d52" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
		<Flower x={92} y={8} s={1} />
	</g>);
export const Flower: React.FC<{x: number; y: number; s?: number; stitch?: number}> = ({x, y, s = 1, stitch = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d={`M0,8 Q-4,${L(8, 48, stitch)} 2,${L(8, 52, stitch)}`} stroke="#5f9a4a" strokeWidth={5} fill="none" strokeLinecap="round" />
	{stitch > 0.6 && <path d="M2,36 q16,-10 22,-2 q-12,10 -22,2" fill="#6faa55" opacity={k(stitch, 0.6, 0.8)} />}
	{[0, 72, 144, 216, 288].map((a, i) => {const v = k(stitch, i * 0.1, i * 0.1 + 0.2); return v > 0 ? <ellipse key={a} cx={Math.cos((a - 90) * Math.PI / 180) * 13 * v} cy={Math.sin((a - 90) * Math.PI / 180) * 13 * v} rx={10 * v} ry={8 * v} transform={`rotate(${a} ${Math.cos((a - 90) * Math.PI / 180) * 13 * v} ${Math.sin((a - 90) * Math.PI / 180) * 13 * v})`} fill={FLOWER} stroke="#d49a1c" strokeWidth={2} /> : null;})}
	{stitch > 0.5 && <circle r={7} fill="#e07a2a" />}
</g>);
/** classmates' shop-bought pencil cases: glossy, printed */
export const FancyCase: React.FC<{v: 0 | 1 | 2 | 3; s?: number; rot?: number}> = ({v, s = 1, rot = 0}) => {
	const C = [['#9b7ee0', '#7d62c6'], ['#4fa3e0', '#3a86c4'], ['#ff9fc2', '#e07aa3'], ['#5cc9a7', '#3fae8b']][v];
	return (<g transform={`rotate(${rot}) scale(${s})`}>
		<ellipse cx={0} cy={58} rx={170} ry={12} fill="#000" opacity={0.1} />
		<rect x={-165} y={-55} width={330} height={110} rx={26} fill={C[0]} stroke={C[1]} strokeWidth={5} />
		<rect x={-150} y={-46} width={300} height={26} rx={13} fill="#fff" opacity={0.3} />
		{v === 0 && [-90, -20, 50, 120].map((sx, i) => <path key={i} d={`M${sx},${4 + (i % 2) * 14} l8,16 18,2 -13,12 4,18 -17,-9 -17,9 4,-18 -13,-12 18,-2 Z`} fill="#ffe36a" />)}
		{v === 1 && <g><path d="M-60,30 L-20,-30 L20,30 Z" fill="#fff" /><circle cx={-20} cy={4} r={9} fill={C[1]} /><path d="M-36,30 l-10,18 M-4,30 l10,18" stroke="#ff8a3a" strokeWidth={8} /><circle cx={90} cy={0} r={22} fill="#ffe36a" /></g>}
		{v === 2 && <g><path d="M-40,20 q-30,-50 0,-40 q30,-10 0,40" fill="#fff" opacity={0.9} /><circle cx={70} cy={8} r={26} fill="#fff" opacity={0.85} /><circle cx={60} cy={2} r={4} fill="#333" /><circle cx={80} cy={2} r={4} fill="#333" /></g>}
		{v === 3 && [-110, -50, 10, 70, 120].map((sx, i) => <circle key={i} cx={sx} cy={14 - (i % 2) * 20} r={12} fill="#fff" opacity={0.7} />)}
		<rect x={150} y={-50} width={14} height={30} rx={5} fill="#d9d9d9" />
	</g>);
};

/* ---------------- the old schoolbag (mother's): same pink cloth, a rectangle cut out of the front flap ---------------- */
export const OldBag: React.FC<{s?: number; rot?: number; cut?: boolean; fresh?: boolean}> = ({s = 1, rot = 0, cut = true, fresh = false}) => {
	const c = fresh ? PINK : '#b56478', cs = fresh ? PINK_S : '#93505f';
	return (<g transform={`rotate(${rot}) scale(${s})`}>
		<ellipse cx={0} cy={210} rx={200} ry={18} fill="#000" opacity={0.1} />
		<path d="M-80,-200 Q0,-290 80,-200" stroke={cs} strokeWidth={22} fill="none" strokeLinecap="round" />
		<rect x={-200} y={-200} width={400} height={410} rx={50} fill={c} stroke={cs} strokeWidth={6} />
		<path d="M-200,-120 Q0,-160 200,-120 L200,60 Q0,90 -200,60 Z" fill={fresh ? PINK_L : '#c27387'} stroke={cs} strokeWidth={5} />
		<path d="M-180,-110 Q0,-146 180,-110 M-180,52 Q0,80 180,52" stroke="#f3d2da" strokeWidth={3} strokeDasharray="10 9" fill="none" opacity={0.7} />
		<rect x={-26} y={40} width={52} height={60} rx={10} fill="#c9a24a" stroke="#9a7a30" strokeWidth={4} />
		{!fresh && <g opacity={0.35}><circle cx={-130} cy={150} r={26} fill="#7a3a48" /><circle cx={140} cy={-30} r={16} fill="#7a3a48" /><path d="M-170,180 q40,-10 80,6" stroke="#7a3a48" strokeWidth={6} fill="none" /></g>}
		{cut && <g>
			<path d="M40,-100 L150,-100 L150,10 L40,10 Z" fill="#e9dfcf" stroke={cs} strokeWidth={4} />
			<path d="M40,-100 l6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 M40,10 l6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8 6,-8 6,8" stroke={cs} strokeWidth={2.5} fill="none" />
			<path d="M60,-80 L130,-80 M60,-50 L130,-50 M60,-20 L130,-20" stroke="#d3c6b0" strokeWidth={3} />
		</g>}
	</g>);
};

/* ---------------- wardrobe (mother's room) ---------------- */
export const Wardrobe: React.FC<{x: number; y: number; open: number; bag?: number; s?: number}> = ({x, y, open, bag = 1, s = 1}) => {
	const W = 520, H = 820, dw = (W / 2) * (1 - open * 0.82);
	return (<g transform={`translate(${x},${y}) scale(${s})`}>
		<rect x={-W / 2 - 16} y={-H - 30} width={W + 32} height={H + 30} rx={10} fill="#8a5a3a" />
		<rect x={-W / 2} y={-H - 14} width={W} height={H - 4} fill="#4a3426" />
		{/* inside: rail, clothes, shelf with folded clothes and the old bag */}
		<rect x={-W / 2 + 10} y={-H + 40} width={W - 20} height={8} rx={4} fill="#c9b49a" />
		{[['#6b7a46', -190], ['#b6866a', -120], ['#7e3f58', -50], ['#d9c4a6', 20], ['#5d6b80', 90]].map(([c, cx]) => <g key={cx as number}><path d={`M${cx},${-H + 44} l0,14`} stroke="#c9b49a" strokeWidth={4} /><path d={`M${(cx as number) - 34},${-H + 62} L${(cx as number) + 34},${-H + 62} L${(cx as number) + 44},${-H + 420} L${(cx as number) - 44},${-H + 420} Z`} fill={c as string} opacity={0.95} /></g>)}
		<rect x={-W / 2 + 6} y={-H + 440} width={W - 12} height={16} fill="#8a5a3a" />
		{[['#e8d6c0', -170], ['#9fb0c8', -80]].map(([c, fx]) => <g key={fx as number}>{[0, 1, 2].map((j) => <rect key={j} x={(fx as number) - 50} y={-H + 380 - j * 20 + 60} width={100} height={20} rx={4} fill={c as string} stroke="#00000022" />)}</g>)}
		{bag > 0 && <g transform={`translate(110,${-H + 330 + 60})`} opacity={bag}><OldBag s={0.26} /></g>}
		<rect x={-W / 2 + 6} y={-H + 620} width={W - 12} height={16} fill="#8a5a3a" />
		{[-150, -40, 80, 170].map((bx, i) => <rect key={bx} x={bx - 40} y={-H + 560} width={80} height={60} rx={6} fill={['#c9a46a', '#a37b5a', '#d8b48a', '#8f6a50'][i]} />)}
		{/* doors */}
		<g><rect x={-W / 2} y={-H - 14} width={dw} height={H - 4} fill="#a06c48" stroke="#7a5236" strokeWidth={4} /><rect x={-W / 2 + dw - 26} y={-H / 2 - 60} width={10} height={80} rx={5} fill="#d9b36a" opacity={dw > 40 ? 1 : 0} /></g>
		<g><rect x={W / 2 - dw} y={-H - 14} width={dw} height={H - 4} fill="#a06c48" stroke="#7a5236" strokeWidth={4} /><rect x={W / 2 - dw + 16} y={-H / 2 - 60} width={10} height={80} rx={5} fill="#d9b36a" opacity={dw > 40 ? 1 : 0} /></g>
		{open > 0.05 && <><rect x={-W / 2 - 60 * open} y={-H - 14} width={60 * open} height={H - 4} fill="#8e5e3e" /><rect x={W / 2} y={-H - 14} width={60 * open} height={H - 4} fill="#8e5e3e" /></>}
		<rect x={-W / 2 - 16} y={-14} width={W + 32} height={14} fill="#6f4a30" />
	</g>);
};
/** wall shelf with books + optional pencil case */
export const Shelf: React.FC<{x: number; y: number; caseA?: number}> = ({x, y, caseA = 1}) => (<g transform={`translate(${x},${y})`}>
	<rect x={-220} y={0} width={440} height={22} rx={5} fill="#a87a52" /><path d="M-180,22 l20,40 M180,22 l-20,40" stroke="#8a6040" strokeWidth={10} />
	{[['#5f86b8', -190, 120], ['#d07a6a', -160, 104], ['#7fae7a', -132, 128], ['#e2b95a', -104, 96]].map(([c, bx, h]) => <rect key={bx as number} x={bx as number} y={-(h as number)} width={26} height={h as number} rx={3} fill={c as string} />)}
	<g transform="translate(-30,-30)"><circle r={26} fill="#f1e2c6" /><circle r={18} fill="#9cc6a2" /></g>
	{caseA > 0 && <g transform="translate(110,-26)" opacity={caseA}><PencilCase s={0.3} /></g>}
</g>);

/* ---------------- school details ---------------- */
export const SchoolBell: React.FC<{t: number; ring: number}> = ({t, ring}) => {
	const j = ring * Math.sin(t * 90) * 6;
	return (<g>
		<rect x={-70} y={-150} width={140} height={40} rx={10} fill="#8a8f96" />
		<g transform={`translate(${j},0)`}>
			<path d="M-110,40 Q-110,-110 0,-110 Q110,-110 110,40 Z" fill="#d43c34" stroke="#9a2a24" strokeWidth={6} />
			<path d="M-80,-40 Q-60,-90 -10,-96" stroke="#fff" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />
			<circle cx={0} cy={40} r={26} fill="#c9c4bc" />
		</g>
		{ring > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${140 + i * 36},${-60} q24,60 0,120 M${-140 - i * 36},${-60} q-24,60 0,120`} stroke="#f2c23a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={ring * (0.9 - i * 0.25) * (0.6 + 0.4 * Math.sin(t * 20 + i))} />)}
	</g>);
};
export const Palm: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => {
	const sw = Math.sin(t * 0.9) * 2.5;
	return (<g transform={`translate(${x},${y}) scale(${s})`}>
		<path d="M-22,0 Q-40,-380 6,-760 L30,-760 Q-10,-380 22,0 Z" fill="#9a7450" />
		{Array.from({length: 14}, (_, i) => <path key={i} d={`M${-20},${-50 - i * 50} l40,-12`} stroke="#7e5c3c" strokeWidth={8} />)}
		<g transform={`translate(18,-770) rotate(${sw})`}>
			{[-160, -125, -90, -55, -20, 15, 45, 75].map((a, i) => <path key={i} d={`M0,0 Q${Math.cos(a * Math.PI / 180) * 160},${Math.sin(a * Math.PI / 180) * 160 - 60} ${Math.cos(a * Math.PI / 180) * 300},${Math.sin(a * Math.PI / 180) * 300 + 40}`} stroke={i % 2 ? '#5f9a4a' : '#4e8a3e'} strokeWidth={34} fill="none" strokeLinecap="round" />)}
			{[[-20, 20], [10, 30], [30, 14]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={16} fill="#b8742a" />)}
		</g>
	</g>);
};
/** Iraqi school water cooler (برّادة) */
export const Cooler: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-150} y={-330} width={300} height={330} rx={14} fill="#c7ccd2" stroke="#9aa1a8" strokeWidth={5} />
	<rect x={-150} y={-330} width={300} height={60} rx={14} fill="#dfe3e7" />
	{[-90, 0, 90].map((tx) => <g key={tx}><rect x={tx - 12} y={-250} width={24} height={30} rx={6} fill="#8a9096" /><path d={`M${tx},-220 l0,16`} stroke="#9cc7e6" strokeWidth={5} opacity={0.6} /></g>)}
	<rect x={-130} y={-120} width={260} height={16} rx={8} fill="#9aa1a8" />
</g>);
/** low concrete ledge along the courtyard wall — Rawan's usual spot. Seat top at y-200 */
export const Ledge: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 700}) => (<g transform={`translate(${x},${y})`}>
	<ellipse cx={0} cy={6} rx={w / 2 + 20} ry={16} fill="#000" opacity={0.1} />
	<rect x={-w / 2} y={-200} width={w} height={200} rx={10} fill="#d9c7a8" />
	<rect x={-w / 2 - 10} y={-214} width={w + 20} height={28} rx={8} fill="#e8dabf" />
	{Array.from({length: Math.floor(w / 140)}, (_, i) => <line key={i} x1={-w / 2 + 140 * (i + 1)} x2={-w / 2 + 140 * (i + 1)} y1={-186} y2={0} stroke="#c4b192" strokeWidth={3} />)}
</g>);
export const Tree: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M-28,0 Q-20,-200 -10,-380 L20,-380 Q30,-200 34,0 Z" fill="#8a6446" />
	<g transform={`rotate(${Math.sin(t * 0.7) * 1.2} 0 -400)`}>
		{[[-120, -470, 150], [90, -480, 160], [0, -590, 170], [-60, -400, 120], [110, -390, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#7fae6a' : '#6d9c5a'} />)}
		{[[-60, -560], [60, -520], [-120, -440]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={40} fill="#9cc684" opacity={0.6} />)}
	</g>
</g>);
/** small kids' ball game (background life) */
export const Ball: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 30}) => (<g transform={`translate(${x},${y})`}><circle r={r} fill="#f4f0e8" /><path d={`M${-r},0 Q0,${-r * 0.6} ${r},0`} stroke="#d0473b" strokeWidth={6} fill="none" /><path d={`M0,${-r} Q${r * 0.5},0 0,${r}`} stroke="#3f7fd0" strokeWidth={6} fill="none" /></g>);

/* ---------------- sewing insert ---------------- */
/** needle + thread path between two points; progress pulls the thread */
export const Needle: React.FC<{x: number; y: number; rot: number; thread: V2}> = ({x, y, rot, thread}) => (<g>
	<path d={`M${x},${y} Q${(x + thread[0]) / 2 - 40},${Math.min(y, thread[1]) - 120} ${thread[0]},${thread[1]}`} stroke={FLOWER} strokeWidth={4} fill="none" />
	<g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-4} y={-120} width={8} height={130} rx={4} fill="#d7dbe0" stroke="#9aa1a8" strokeWidth={2} /><ellipse cx={0} cy={-108} rx={2} ry={8} fill="#7a8088" /></g>
</g>);
