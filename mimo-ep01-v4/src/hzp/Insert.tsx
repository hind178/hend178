// «Hind, Zari and Pari» — top-down close-up of the sheet on the table: Zari's hand, the pencil, and the drawings.
// Geometry is exact: the triangle has 3 straight edges, the four-sided shape 4 — they never morph into each other.
import React from 'react';
import {limb} from '../zahraa/Rig';
import {k, L, ZLand} from '../zahraa/Common';
import {MoodGrade} from '../zahraa/ZahraaEP01';

type V2 = [number, number];
export const TRI: V2[] = [[232, 1130], [404, 812], [576, 1130]];
export const QUAD: V2[] = [[650, 840], [906, 866], [936, 1132], [636, 1112]];
const per = (pts: V2[]) => pts.reduce((s, p, i) => {const q = pts[(i + 1) % pts.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]);}, 0);
/** point at fraction f along a closed polygon */
export const along = (pts: V2[], f: number): V2 => {
	let d = Math.max(0, Math.min(1, f)) * per(pts);
	for (let i = 0; i < pts.length; i++) {
		const p = pts[i], q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
		if (d <= l) return [p[0] + ((q[0] - p[0]) * d) / l, p[1] + ((q[1] - p[1]) * d) / l];
		d -= l;
	}
	return pts[0];
};
const polyD = (pts: V2[]) => 'M' + pts.map((p) => p.join(',')).join(' L') + ' Z';
const edgeD = (pts: V2[], i: number) => {const p = pts[i], q = pts[(i + 1) % pts.length]; return `M${p[0]},${p[1]} L${q[0]},${q[1]}`;};

/** Zari's right hand seen from above, holding a pencil; origin = pencil tip */
export const TopHand: React.FC<{x: number; y: number; rot?: number; lift?: number; sc?: number; sleeve?: string; sleeveS?: string; stripe?: string; skin?: string; skinS?: string}> = ({x, y, rot = -28, lift = 0, sc = 2.1, sleeve = '#bba5dc', sleeveS = '#a690c8', stripe = '#faf6fd', skin = '#f5d4b8', skinS = '#e4b394'}) => {
	const s = sc * (1 + lift * 0.05);
	return (<g>
		{/* soft shadow on the paper, offset more as the hand lifts */}
		<g transform={`translate(${x + 18 + lift * 40},${y + 22 + lift * 46}) rotate(${rot}) scale(${s})`} opacity={0.16}>
			<ellipse cx={50} cy={150} rx={80} ry={100} fill="#3a2a20" /><rect x={-6} y={0} width={12} height={150} fill="#3a2a20" />
		</g>
		<g transform={`translate(${x},${y - lift * 22}) rotate(${rot}) scale(${s})`}>
			<path d={limb(66, 210, 130, 760, 70, 92)} fill={sleeve} />
			<path d={limb(60, 214, 72, 260, 72, 76)} fill={sleeveS} />
			<path d={`M128,240 L176,700`} stroke={stripe} strokeWidth={12} strokeLinecap="round" />
			<ellipse cx={48} cy={136} rx={62} ry={80} fill={skin} />
			<ellipse cx={86} cy={88} rx={22} ry={26} fill={skinS} /><ellipse cx={100} cy={116} rx={20} ry={24} fill={skinS} /><ellipse cx={104} cy={146} rx={18} ry={22} fill={skinS} />
			<path d="M78,118 q10,-6 18,2 M84,148 q10,-4 16,4" stroke="#c99a7c" strokeWidth={3} fill="none" />
			{/* the pencil passes between the palm and the gripping fingers */}
			<rect x={-7} y={32} width={14} height={220} rx={5} fill="#f0c04a" /><rect x={-7} y={32} width={5} height={220} fill="#d9a632" />
			<rect x={-7} y={236} width={14} height={18} rx={3} fill="#e88a8a" />
			<path d="M-7,32 L0,0 L7,32 Z" fill="#e8c9a0" /><path d="M-2.4,10 L0,0 L2.4,10 Z" fill="#3a2a22" />
			{/* thumb (left of pencil) and index finger (over it) */}
			<path d={limb(-14, 150, -18, 66, 18, 15)} fill={skin} /><path d="M-30,72 q10,-10 22,0" stroke={skinS} strokeWidth={3} fill="none" />
			<path d={limb(40, 112, 8, 56, 17, 14)} fill={skin} /><ellipse cx={8} cy={56} rx={9} ry={7} fill="#f8e0cc" />
			<path d="M10,70 q12,4 22,18" stroke={skinS} strokeWidth={3} fill="none" opacity={0.7} />
		</g>
	</g>);
};

type IP = {t: number; lt: number; triP?: number; quadP?: number; hlT?: number[]; hlQ?: number[]; hand?: V2; lift?: number; handOn?: number; fx?: number; fy?: number; z?: number; blank?: boolean};
/** hlT / hlQ: highlight strength per edge (0..1) */
export const SheetClose: React.FC<IP> = ({t, triP = 0, quadP = 0, hlT = [], hlQ = [], hand = [470, 1040], lift = 0, handOn = 1, fx = 540, fy = 980, z: z0 = 1}) => {
	const pt = per(TRI), pq = per(QUAD);
	const land = React.useContext(ZLand), z = land ? z0 * 1.5 : z0; // 16:9: fill the wider frame with the sheet
	return (<g transform={`translate(540,960) scale(${z}) translate(${-fx},${-(land ? fy + 20 : fy)})`}>
		{/* table top with wood grain */}
		<rect x={-1600} y={-500} width={4300} height={3000} fill="#c08a5c" />
		{Array.from({length: 26}).map((_, i) => <path key={i} d={`M-1600,${-200 + i * 96} Q300,${-180 + i * 96 + Math.sin(i) * 30} 2700,${-210 + i * 96}`} stroke="#ad784c" strokeWidth={4 + (i % 3) * 2} fill="none" opacity={0.45} />)}
		<ellipse cx={560} cy={700} rx={700} ry={500} fill="#fff1c6" opacity={0.16} filter="url(#soft)" />
		{/* exercise book edge + loose pencil at the side, for continuity */}
		<g transform="rotate(4 1000 1600)"><rect x={700} y={1430} width={620} height={420} rx={10} fill="#a78bd0" /><rect x={712} y={1440} width={596} height={400} fill="#fbf7ee" />
			{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={740} y1={1480 + i * 60} x2={1280} y2={1480 + i * 60} stroke="#a8bcd2" strokeWidth={3} />)}</g>
		{/* the sheet */}
		<g transform="rotate(-3 584 970)">
			<rect x={176} y={442} width={820} height={1060} fill="#c9b9a0" opacity={0.5} transform="translate(10,14)" />
			<rect x={176} y={442} width={820} height={1060} fill="#fffdf8" />
		</g>
		{/* highlights under the graphite */}
		{TRI.map((_, i) => (hlT[i] ?? 0) > 0 && <path key={'ht' + i} d={edgeD(TRI, i)} stroke="#f2b55e" strokeWidth={26} strokeLinecap="round" opacity={0.6 * hlT[i]} />)}
		{QUAD.map((_, i) => (hlQ[i] ?? 0) > 0 && <path key={'hq' + i} d={edgeD(QUAD, i)} stroke="#7fc0b6" strokeWidth={26} strokeLinecap="round" opacity={0.6 * hlQ[i]} />)}
		{/* graphite lines (drawn progressively) */}
		{triP > 0 && <path d={polyD(TRI)} fill="none" stroke="#4a4440" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={pt} strokeDashoffset={pt * (1 - triP)} />}
		{quadP > 0 && <path d={polyD(QUAD)} fill="none" stroke="#4a4440" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={pq} strokeDashoffset={pq * (1 - quadP)} />}
		{triP >= 1 && TRI.map((p, i) => <circle key={'vt' + i} cx={p[0]} cy={p[1]} r={6} fill="#4a4440" opacity={0.85} />)}
		{quadP >= 1 && QUAD.map((p, i) => <circle key={'vq' + i} cx={p[0]} cy={p[1]} r={6} fill="#4a4440" opacity={0.85} />)}
		{handOn > 0 && <g opacity={handOn}><TopHand x={hand[0]} y={hand[1]} lift={lift} /></g>}
		<MoodGrade m="warm" a={0.7} />
	</g>);
};
/** hand position while drawing: follows the line being drawn, rests/hovers otherwise */
export const handAt = (triP: number, quadP: number, rest: V2, lt: number, drawingTri: boolean, drawingQuad: boolean): V2 => {
	if (drawingTri) return along(TRI, triP);
	if (drawingQuad) return along(QUAD, quadP);
	return [rest[0] + Math.sin(lt * 1.3) * 6, rest[1] + Math.sin(lt * 1.9) * 4];
};
export {k, L};
