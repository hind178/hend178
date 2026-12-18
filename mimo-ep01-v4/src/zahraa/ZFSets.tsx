// «زهراء وصديقتها زهراء» — new painted sets: classroom, school hallway, bridal prep room, wedding hall.
// Static parts are baked once as watercolour plates (Plate), live parts (light, bokeh, petals) stay dynamic (Dyn).
import React from 'react';
import {rnd} from '../kit';
import {Plate, Dyn, Plaster, Shaft, Dust, Curtain} from './Sets';
import {Z} from './Rig';

const FLOOR = 1450;
const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- shared bits ---------- */
const SkyWin: React.FC<{x: number; y: number; w: number; h: number; frame: string; sky?: string; tree?: boolean; id: string}> = ({x, y, w, h, frame, sky = '#d6e8ef', tree = true, id}) => (<g>
	<clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
	<rect x={x} y={y} width={w} height={h} fill={sky} />
	<g clipPath={`url(#${id})`}>
		<rect x={x} y={y + h * 0.55} width={w} height={h * 0.45} fill="#eef0dc" opacity={0.7} />
		{tree && <><circle cx={x + w * 0.7} cy={y + h * 0.55} r={w * 0.32} fill="#9fb889" /><circle cx={x + w * 0.42} cy={y + h * 0.66} r={w * 0.24} fill="#b2c79a" /><rect x={x + w * 0.66} y={y + h * 0.6} width={w * 0.06} height={h * 0.4} fill="#8a6a4a" /></>}
	</g>
	<rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={16} />
	<line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={frame} strokeWidth={10} />
	<line x1={x} y1={y + h * 0.5} x2={x + w} y2={y + h * 0.5} stroke={frame} strokeWidth={10} />
	<rect x={x - 24} y={y + h} width={w + 48} height={20} rx={6} fill={frame} />
</g>);

const TileFloor: React.FC<{y?: number; a: string; b: string; line: string}> = ({y = FLOOR, a, b, line}) => (<g>
	<rect x={-1000} y={y} width={3100} height={1300} fill={a} />
	{Array.from({length: 7}).map((_, r) => Array.from({length: 22}).map((_, c) => (r + c) % 2 ? <rect key={r + '-' + c} x={-1000 + c * 150 - r * 30} y={y + r * r * 30 + r * 40} width={150 + r * 10} height={40 + r * 32} fill={b} opacity={0.55} /> : null))}
	<rect x={-1000} y={y - 22} width={3100} height={26} fill={line} />
</g>);

/* ---------------- classroom ---------------- */
export const Classroom: React.FC<{t: number}> = ({t}) => (<g>
	<Plate name="zf_class">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#ebe6cf" />
		<Plaster x={-1000} y={0} w={3100} h={1400} c="#ddd6b8" seed={21} />
		<rect x={-1000} y={1010} width={3100} height={440} fill="#b8c6a6" />
		<rect x={-1000} y={1000} width={3100} height={18} fill="#8f9e7e" />
		{/* chalkboard with abstract chalk marks (no readable text) */}
		<rect x={50} y={310} width={980} height={470} rx={10} fill="#8a6040" />
		<rect x={72} y={330} width={936} height={430} fill="#3e5a4b" />
		{[[140, 420, 300], [140, 480, 220], [520, 410, 330], [520, 470, 260], [160, 600, 180]].map(([x, y, w], i) => <path key={i} d={`M${x},${y} q${w * 0.25},-14 ${w * 0.5},0 t${w * 0.5},0`} stroke="#e8efe6" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />)}
		<circle cx={820} cy={620} r={60} fill="none" stroke="#e8efe6" strokeWidth={5} opacity={0.4} />
		<path d="M760,620 L880,620 M820,560 L820,680" stroke="#e8efe6" strokeWidth={4} opacity={0.35} />
		<ellipse cx={560} cy={700} rx={300} ry={40} fill="#ffffff" opacity={0.06} />
		<rect x={60} y={772} width={960} height={16} rx={4} fill="#7a5236" /><rect x={300} y={762} width={50} height={12} rx={3} fill="#f4f0e6" /><rect x={380} y={764} width={36} height={10} rx={3} fill="#f1c8c0" />
		{/* clock + windows */}
		<circle cx={1250} cy={260} r={58} fill="#f7f3ea" stroke="#8a6040" strokeWidth={10} /><path d="M1250,260 L1250,222 M1250,260 L1276,270" stroke="#4a3a30" strokeWidth={6} strokeLinecap="round" />
		<SkyWin x={1180} y={420} w={420} h={520} frame="#9a7452" id="cw1" />
		<SkyWin x={-640} y={420} w={420} h={520} frame="#9a7452" id="cw2" />
		<TileFloor a="#c9b493" b="#b9a27e" line="#8f7a5a" />
		{/* back row of desks (far) */}
		{[-560, -120, 1180, 1620].map((x) => <g key={x}><rect x={x - 150} y={1215} width={300} height={22} rx={6} fill="#b48a5c" /><rect x={x - 140} y={1237} width={280} height={150} fill="#9e764c" opacity={0.85} /><rect x={x - 70} y={1110} width={140} height={110} rx={10} fill="#7d8f6a" opacity={0.7} /></g>)}
	</Plate>
	<Dyn><Shaft x1={1200} x2={1590} y={440} dx={-520} len={1200} c="#fff4d6" a={0.35} t={t} /></Dyn>
	<Dyn><Dust t={t} x={500} y={500} w={800} h={900} n={22} c="#fff6dc" a={0.5} /></Dyn>
</g>);

/** school desk drawn IN FRONT of a seated pupil; top surface at y-270 */
export const Desk: React.FC<{x: number; y?: number; w?: number; items?: React.ReactNode; bag?: boolean}> = ({x, y = FLOOR + 40, w = 380, items, bag}) => (<g>
	<rect x={x - w / 2 + 16} y={y - 250} width={18} height={250} fill="#7a5638" />
	<rect x={x + w / 2 - 34} y={y - 250} width={18} height={250} fill="#7a5638" />
	<rect x={x - w / 2 + 6} y={y - 258} width={w - 12} height={150} rx={6} fill="#a87e52" />
	<rect x={x - w / 2 + 6} y={y - 258} width={w - 12} height={18} fill="#946c44" />
	<rect x={x - w / 2} y={y - 282} width={w} height={28} rx={8} fill="#c69a68" />
	<rect x={x - w / 2} y={y - 282} width={w} height={8} rx={4} fill="#d8b082" />
	{items && <g transform={`translate(${x},${y - 282})`}>{items}</g>}
	{bag && <g transform={`translate(${x + w / 2 + 40},${y})`}><path d="M-55,0 L-60,-150 Q-60,-175 -35,-175 L35,-175 Q60,-175 60,-150 L55,0 Z" fill="#6f8aa8" /><rect x={-40} y={-120} width={80} height={60} rx={10} fill="#5c7593" /><path d="M-30,-175 Q0,-230 30,-175" stroke="#4e6580" strokeWidth={10} fill="none" /></g>}
</g>);
/* desk-top items (origin = desk surface centre) */
export const Notebook: React.FC<{open?: boolean; c?: string; x?: number; rot?: number}> = ({open = true, c = '#d98f7a', x = 0, rot = 0}) => (<g transform={`translate(${x},-6) rotate(${rot})`}>
	{open ? <><path d="M-110,0 L-104,-26 L0,-20 L104,-26 L110,0 L0,6 Z" fill={c} /><path d="M-100,-2 L-96,-24 L-2,-18 L-2,2 Z" fill="#fbf7ee" /><path d="M2,2 L2,-18 L96,-24 L100,-2 Z" fill="#f4efe2" />
		{[-80, -60, -40].map((xx, i) => <line key={i} x1={xx} y1={-8 - i * 4} x2={xx + 60} y2={-10 - i * 4} stroke="#9fb3c8" strokeWidth={2} opacity={0.8} />)}</> : <><rect x={-70} y={-14} width={140} height={14} rx={3} fill={c} /><rect x={-66} y={-18} width={132} height={6} rx={2} fill="#f4efe2" /></>}
</g>);
export const Pencil: React.FC<{x?: number; rot?: number}> = ({x = 0, rot = -10}) => (<g transform={`translate(${x},-10) rotate(${rot})`}><rect x={-50} y={-4} width={90} height={8} rx={3} fill="#f0c04a" /><path d="M40,-4 L56,0 L40,4 Z" fill="#e8c9a0" /><rect x={-56} y={-4} width={8} height={8} rx={2} fill="#e88a8a" /></g>);
export const HeldPencil: React.FC<{rot?: number}> = ({rot = -30}) => (<g transform={`rotate(${rot})`}><rect x={-6} y={-60} width={9} height={70} rx={3} fill="#f0c04a" /><path d="M-6,10 L-1.5,26 L3,10 Z" fill="#e8c9a0" /></g>);
export const BooksHeld: React.FC<{c?: string; c2?: string}> = ({c = '#7d93b0', c2 = '#d9a46a'}) => (<g><rect x={-60} y={-34} width={120} height={30} rx={4} fill={c} /><rect x={-56} y={-62} width={112} height={28} rx={4} fill={c2} /><rect x={-60} y={-38} width={120} height={6} fill="#f4efe2" /></g>);

/* ---------------- school hallway ---------------- */
export const Hallway: React.FC<{t: number}> = ({t}) => (<g>
	<Plate name="zf_hall">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#efe1c6" />
		<Plaster x={-1000} y={0} w={3100} h={1400} c="#e2d0ae" seed={33} />
		<rect x={-1000} y={980} width={3100} height={470} fill="#a8b996" /><rect x={-1000} y={968} width={3100} height={18} fill="#879876" />
		{/* high windows */}
		{[-700, -120, 460, 1040, 1620].map((x, i) => <SkyWin key={x} x={x} y={190} w={360} h={250} frame="#a27a56" tree={i % 2 === 0} id={'hw' + i} />)}
		{/* classroom doors */}
		{[-420, 860, 2000].map((x) => <g key={x}><rect x={x - 130} y={560} width={260} height={890} rx={6} fill="#8a5e3e" /><rect x={x - 112} y={578} width={224} height={872} fill="#a06e48" /><rect x={x - 70} y={640} width={140} height={200} rx={6} fill="#cfe1ea" /><rect x={x + 70} y={1000} width={18} height={60} rx={6} fill="#d9b25a" /></g>)}
		{/* notice board with plain coloured papers */}
		<rect x={150} y={560} width={460} height={330} rx={8} fill="#a67c52" /><rect x={166} y={576} width={428} height={298} fill="#c99c6a" />
		{[[190, 600, 120, 150, '#f6efd8', -4], [330, 596, 110, 90, '#bfd8e6', 3], [460, 610, 110, 130, '#f2c9c2', -2], [340, 710, 120, 140, '#e9e1a8', 4], [200, 770, 110, 90, '#d5e6c4', 2]].map(([x, y, w, h, c, r], i) => <g key={i} transform={`rotate(${r} ${Number(x) + Number(w) / 2} ${y})`}><rect x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} /><circle cx={(x as number) + (w as number) / 2} cy={(y as number) + 8} r={6} fill="#c0392b" /></g>)}
		<TileFloor a="#d4c3a3" b="#c3ae8a" line="#97805e" />
		{/* bench */}
		<rect x={1150} y={1185} width={560} height={30} rx={10} fill="#b48252" /><rect x={1150} y={1100} width={560} height={22} rx={8} fill="#a3744a" />
		<rect x={1180} y={1215} width={22} height={235} fill="#7d5638" /><rect x={1660} y={1215} width={22} height={235} fill="#7d5638" />
	</Plate>
	<Dyn><Shaft x1={480} x2={800} y={210} dx={-300} len={1250} c="#fff4d6" a={0.3} t={t} /></Dyn>
	<Dyn><Shaft x1={1060} x2={1380} y={210} dx={-300} len={1250} c="#fff4d6" a={0.3} t={t + 2} /></Dyn>
</g>);

/* ---------------- bridal prep room ---------------- */
export const BrideRoom: React.FC<{t: number}> = ({t}) => (<g>
	<Plate name="zf_bride">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#f3e2d6" />
		{Array.from({length: 120}).map((_, i) => <circle key={i} cx={-980 + (i % 15) * 210 + (Math.floor(i / 15) % 2) * 105} cy={-120 + Math.floor(i / 15) * 180} r={9} fill="#e8cbbd" opacity={0.7} />)}
		<rect x={-1000} y={1060} width={3100} height={390} fill="#e6cbbb" /><rect x={-1000} y={1050} width={3100} height={16} fill="#cfa994" />
		{/* tall window with sheer curtains */}
		<SkyWin x={-520} y={260} w={420} h={760} frame="#c9a48a" sky="#e5eef0" id="bw1" />
		<path d="M-560,230 L-380,230 Q-420,700 -440,1080 L-560,1080 Z" fill="#fffaf4" opacity={0.6} />
		<path d="M-60,230 L-240,230 Q-200,700 -180,1080 L-60,1080 Z" fill="#fffaf4" opacity={0.55} />
		{/* vanity + oval mirror */}
		<ellipse cx={1240} cy={640} rx={190} ry={250} fill="#d4af7a" /><ellipse cx={1240} cy={640} rx={168} ry={228} fill="#e9eef0" />
		<ellipse cx={1200} cy={580} rx={70} ry={150} fill="#ffffff" opacity={0.35} transform="rotate(-18 1200 580)" />
		<rect x={1000} y={1010} width={480} height={34} rx={10} fill="#f2e6d8" /><rect x={1020} y={1044} width={440} height={300} rx={8} fill="#e8d6c4" />
		<rect x={1040} y={1064} width={190} height={120} rx={8} fill="#dcc6b0" /><rect x={1250} y={1064} width={190} height={120} rx={8} fill="#dcc6b0" />
		{/* vase of flowers on the vanity */}
		<path d="M1380,1010 L1370,940 Q1395,920 1420,940 L1410,1010 Z" fill="#cfe0e4" opacity={0.85} />
		{[[-30, -40, '#f6d3d0'], [0, -62, '#fffaf4'], [28, -44, '#f2b9b4'], [-12, -80, '#f6d3d0'], [20, -84, '#fffaf4']].map(([dx, dy, c], i) => <circle key={i} cx={1395 + (dx as number)} cy={930 + (dy as number)} r={20} fill={c as string} />)}
		<path d="M1050,1000 l20,-30 l20,30 Z" fill="#e9c8a8" /><circle cx={1120} cy={994} r={14} fill="#f1d4c8" />
		{/* hanging frame + floor rug */}
		<rect x={250} y={330} width={260} height={200} rx={6} fill="#d4af7a" /><rect x={266} y={346} width={228} height={168} fill="#f6efe6" /><circle cx={380} cy={430} r={46} fill="#f2c9c6" opacity={0.7} />
		<rect x={-1000} y={FLOOR} width={3100} height={1300} fill="#d9b8a4" />
		{Array.from({length: 18}).map((_, i) => <line key={i} x1={-1000 + i * 190} y1={FLOOR} x2={-2300 + i * 330} y2={FLOOR + 1300} stroke="#c9a690" strokeWidth={5} opacity={0.6} />)}
		<rect x={-1000} y={FLOOR - 22} width={3100} height={26} fill="#c49a84" />
		<ellipse cx={540} cy={1680} rx={640} ry={160} fill="#f1dcd2" /><ellipse cx={540} cy={1680} rx={580} ry={130} fill="none" stroke="#e2b9aa" strokeWidth={10} />
	</Plate>
	<Dyn><Shaft x1={-500} x2={-110} y={280} dx={560} len={1300} c="#fff6e8" a={0.4} t={t} /></Dyn>
	<Dyn><Dust t={t} x={-200} y={400} w={900} h={1000} n={26} c="#fff6e8" a={0.6} /></Dyn>
</g>);

/** dress form with the white wedding gown (feet of the stand at y) */
export const Mannequin: React.FC<{x: number; y?: number; s?: number; t?: number}> = ({x, y = FLOOR + 10, s = 1, t = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-6} y={-200} width={12} height={190} fill="#b09070" /><ellipse cx={0} cy={-6} rx={90} ry={16} fill="#a78462" />
	<path d={`M-62,-830 Q-78,-760 -70,-700 L-46,-600 L-200,-40 Q-100,${-10 + Math.sin(t) * 2} 0,-16 Q100,${-10 - Math.sin(t) * 2} 200,-40 L46,-600 L70,-700 Q78,-760 62,-830 Q0,-850 -62,-830 Z`} fill="#fbf7f0" />
	<path d="M-46,-600 Q0,-588 46,-600" stroke="#e2d6c2" strokeWidth={6} fill="none" />
	{[-120, -60, 0, 60, 120].map((xx, i) => <path key={i} d={`M${xx * 0.25},-590 Q${xx * 0.7},-300 ${xx * 1.3},-40`} stroke="#ece2d2" strokeWidth={5} fill="none" opacity={0.9} />)}
	{Array.from({length: 18}).map((_, i) => <circle key={i} cx={(rnd(i, 7) - 0.5) * 120} cy={-820 + rnd(i, 9) * 220} r={4} fill="#efe4d2" />)}
	<rect x={-34} y={-890} width={68} height={60} rx={20} fill="#e6d9c6" /><rect x={-10} y={-930} width={20} height={44} fill="#b09070" />
</g>);
export const Bouquet: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s})`}>
	<path d="M-14,10 L-6,70 L6,70 L14,10 Z" fill="#9fb889" />
	{[[-28, -6, '#f6d3d0'], [0, -18, '#fffaf4'], [26, -6, '#f2b9b4'], [-14, -32, '#fffaf4'], [14, -32, '#f6d3d0'], [0, 2, '#f2c9c6']].map(([dx, dy, c], i) => <g key={i}><circle cx={dx as number} cy={dy as number} r={17} fill={c as string} /><circle cx={dx as number} cy={dy as number} r={6} fill="#e8c27a" opacity={0.7} /></g>)}
	{[-40, 40].map((dx) => <ellipse key={dx} cx={dx} cy={4} rx={10} ry={20} fill="#8faa78" transform={`rotate(${dx > 0 ? 40 : -40} ${dx} 4)`} />)}
</g>);

/* ---------------- wedding hall ---------------- */
const ArchFlowers: React.FC = () => (<g>
	{Array.from({length: 46}).map((_, i) => {
		const f = i / 45, a = rad(180 + f * 180), cx = 540 + Math.cos(a) * 400, cy = 760 + Math.sin(a) * 440;
		const yy = f < 0.08 ? 760 + (0.08 - f) * 7200 : f > 0.92 ? 760 + (f - 0.92) * 7200 : cy, xx = f < 0.08 ? 140 : f > 0.92 ? 940 : cx;
		return <g key={i}>
			<ellipse cx={xx + (rnd(i, 3) - 0.5) * 40} cy={yy + (rnd(i, 4) - 0.5) * 30} rx={30} ry={18} fill="#9db48a" transform={`rotate(${rnd(i, 5) * 180} ${xx} ${yy})`} />
			<circle cx={xx + (rnd(i, 1) - 0.5) * 30} cy={yy + (rnd(i, 2) - 0.5) * 30} r={22 + rnd(i, 6) * 10} fill={['#fffaf4', '#f6d3d0', '#f2b9b4', '#fdf0e6'][i % 4]} />
			<circle cx={xx + (rnd(i, 1) - 0.5) * 30} cy={yy + (rnd(i, 2) - 0.5) * 30} r={7} fill="#e8c27a" opacity={0.5} />
		</g>;
	})}
</g>);
export const WeddingHall: React.FC<{t: number}> = ({t}) => (<g>
	<Plate name="zf_wed">
		<rect x={-1000} y={-200} width={3100} height={1700} fill="#f1e2cf" />
		<Plaster x={-1000} y={0} w={3100} h={1400} c="#e6d2b8" seed={41} />
		{/* draped fabric swags */}
		{Array.from({length: 7}).map((_, i) => <path key={i} d={`M${-1000 + i * 460},120 Q${-770 + i * 460},330 ${-540 + i * 460},120`} stroke="#fbf3ea" strokeWidth={46} fill="none" opacity={0.9} />)}
		{Array.from({length: 8}).map((_, i) => <path key={'d' + i} d={`M${-1000 + i * 460},100 Q${-1020 + i * 460},600 ${-990 + i * 460},1100`} stroke="#fbf3ea" strokeWidth={34} fill="none" opacity={0.75} />)}
		{/* soft panel behind the couple */}
		<path d="M200,1450 L200,700 Q540,380 880,700 L880,1450 Z" fill="#f8eee2" />
		<path d="M230,1450 L230,720 Q540,430 850,720 L850,1450 Z" fill="#fdf7ef" />
		<ArchFlowers />
		{/* flower stands */}
		{[-300, 1380].map((x) => <g key={x}><rect x={x - 12} y={1050} width={24} height={400} fill="#d4af7a" /><ellipse cx={x} cy={1050} rx={60} ry={14} fill="#d4af7a" />{Array.from({length: 9}).map((_, i) => <circle key={i} cx={x + (rnd(i, x) - 0.5) * 120} cy={990 - rnd(i, x + 1) * 90} r={26} fill={['#fffaf4', '#f6d3d0', '#f2b9b4'][i % 3]} />)}</g>)}
		{/* stage + glossy floor */}
		<rect x={-1000} y={FLOOR} width={3100} height={1300} fill="#e4d0b8" />
		<rect x={-1000} y={FLOOR} width={3100} height={1300} fill="#fff" opacity={0.0} />
		<path d={`M-1000,${FLOOR + 80} L2100,${FLOOR + 80}`} stroke="#d4bca0" strokeWidth={6} />
		<rect x={-80} y={FLOOR - 26} width={1240} height={90} rx={14} fill="#f4e6d4" /><rect x={-80} y={FLOOR + 50} width={1240} height={16} fill="#d8c0a2" />
		<ellipse cx={540} cy={FLOOR + 300} rx={500} ry={90} fill="#fff6e8" opacity={0.35} />
		{/* far guest tables (silhouetted, simplified) */}
		{[-700, -420, 1500, 1780].map((x) => <g key={x}><ellipse cx={x} cy={1290} rx={150} ry={34} fill="#fbf6ee" /><path d={`M${x - 150},1290 L${x - 160},1450 L${x + 160},1450 L${x + 150},1290 Z`} fill="#f4ece0" /><circle cx={x} cy={1250} r={22} fill="#f2c9c6" /></g>)}
	</Plate>
	<Dyn>
		{/* fairy lights + bokeh */}
		{Array.from({length: 4}).map((_, r) => Array.from({length: 26}).map((_, i) => {const x = -900 + i * 120 + r * 40, y = 80 + r * 50 + Math.sin(i * 0.9 + r) * 26; return <circle key={r + '-' + i} cx={x} cy={y} r={5} fill="#fff0c4" opacity={0.6 + 0.4 * Math.sin(t * 2 + i * 1.3 + r)} />;}))}
		{Array.from({length: 22}).map((_, i) => <circle key={'b' + i} cx={-800 + rnd(i, 11) * 2700} cy={150 + rnd(i, 12) * 900} r={30 + rnd(i, 13) * 50} fill="#fff1d0" opacity={0.12 + 0.08 * Math.sin(t * 0.8 + i)} filter="url(#bokeh)" />)}
		<circle cx={540} cy={820} r={520} fill="#fff4dc" opacity={0.22} filter="url(#soft)" />
	</Dyn>
</g>);
/** slow falling petals in front of everything */
export const Petals: React.FC<{t: number; n?: number; a?: number}> = ({t, n = 26, a = 0.85}) => (<g>
	{Array.from({length: n}).map((_, i) => {
		const sp = 40 + rnd(i, 3) * 50, x = -200 + rnd(i, 1) * 1500 + Math.sin(t * 0.9 + i) * 40, y = ((rnd(i, 2) * 2400 + t * sp) % 2400) - 300;
		return <ellipse key={i} cx={x} cy={y} rx={9} ry={5} fill={i % 3 ? '#f6d3d0' : '#fffaf4'} opacity={a} transform={`rotate(${t * 60 + i * 40} ${x} ${y})`} />;
	})}
</g>);
/** a round guest table drawn IN FRONT of seated guests (top at y-260) */
export const GuestTable: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M-300,-250 L-320,0 L320,0 L300,-250 Z" fill="#f6eee2" />
	{[-200, -80, 40, 160].map((xx) => <path key={xx} d={`M${xx},-240 Q${xx + 10},-120 ${xx - 8},0`} stroke="#e6d8c4" strokeWidth={6} fill="none" />)}
	<ellipse cx={0} cy={-252} rx={305} ry={40} fill="#fffaf2" />
	<g transform="translate(0,-262)"><path d="M-10,0 L-6,-40 L6,-40 L10,0 Z" fill="#dfe8ea" opacity={0.8} />{[[-20, -50], [0, -64], [20, -50]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={16} fill={i === 1 ? '#fffaf4' : '#f2b9b4'} />)}</g>
	{[-200, 190].map((xx) => <g key={xx} transform={`translate(${xx},-262)`}><path d="M-12,0 L-14,-36 L14,-36 L12,0 Z" fill="#eef4f6" opacity={0.7} /></g>)}
</g>);
/** seated guests behind a table, smiling / gently clapping */
export const GuestGroup: React.FC<{t: number; x: number; y: number; s: number; who: [string, string, string]; turn: number; clap?: number; id: string}> = ({t, x, y, s, who, turn, clap = 0, id}) => (<g>
	{who.map((w, i) => {
		const gx = x + (i - 1) * 190 * s, c = clap * Math.max(0, Math.sin(t * 9 + i * 1.7));
		return <Z key={i} id={`${id}${i}`} who={w as never} t={t} x={gx} y={y - 40 * s} s={s} sit="chair" legsOff mouth={i === 1 ? 'grin' : 'smile'} turn={turn} look={[turn, 0]} seed={i + 4}
			armL={clap > 0 ? [-40 + c * 8, -100] : [10, -40]} armR={clap > 0 ? [-40 + c * 8, -100] : [10, -40]} handL={clap > 0 ? -30 : 0} handR={clap > 0 ? -30 : 0} />;
	})}
	<GuestTable x={x} y={y + 70 * s} s={s} />
</g>);

export {Curtain};
