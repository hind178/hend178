// «زهراء» — painterly 2D character rig. Natural proportions, tapered limbs with elbows/wrists, hands that hold
// things, breathing, auto-blink, hair/hem secondary motion, walk + sit (chair / floor) poses, soft cel shading
// (mask of the figure itself) and per-scene light tint.
import React from 'react';

export type ZWho = 'zKid' | 'zTeen' | 'zAdult' | 'mom' | 'dad' | 'b1' | 'b2' | 'b3' | 'girlB' | 'momB' | 'girlC' | 'momC';
export type ZMouth = 'smile' | 'soft' | 'sad' | 'flat' | 'open' | 'talk' | 'frown' | 'grin';

type Cfg = {
	H: number; head: number; shW: number; hipW: number; kid?: boolean;
	skin: string; skinS: string; hair: string; hairS: string;
	hairStyle: 'kidBob' | 'pony' | 'short' | 'none'; hijab?: [string, string];
	top: string; topS: string; low: string; lowS: string; garment: 'dress' | 'trousers'; hem: number;
	sleeve: 'long' | 'short'; collar?: string; print?: string; shoe: string; cardigan?: [string, string];
	moustache?: string; mark?: boolean; lashes?: boolean; eye: number; clip?: string; older?: boolean;
};

export const ZC: Record<ZWho, Cfg> = {
	// Zahraa — same face at every age: big warm-brown eyes, small beauty mark under the left eye, dark brown hair
	zKid: {H: 760, head: 172, shW: 66, hipW: 60, kid: true, skin: '#f3d3b8', skinS: '#e4b998', hair: '#3a2418', hairS: '#24150e', hairStyle: 'kidBob', top: '#e8a58a', topS: '#cf8a70', low: '#e8a58a', lowS: '#cf8a70', garment: 'dress', hem: 0.24, sleeve: 'short', collar: '#fbf3e6', shoe: '#8a4e3a', mark: true, lashes: true, eye: 1.12, clip: '#f1cf6a'},
	zTeen: {H: 905, head: 160, shW: 74, hipW: 70, skin: '#f3d3b8', skinS: '#e4b998', hair: '#3a2418', hairS: '#24150e', hairStyle: 'pony', top: '#8c9a78', topS: '#76845f', low: '#8c9a78', lowS: '#76845f', garment: 'dress', hem: 0.05, sleeve: 'long', cardigan: ['#e9dcc4', '#d4c3a6'], shoe: '#6e4a36', mark: true, lashes: true, eye: 1.04},
	zAdult: {H: 975, head: 156, shW: 80, hipW: 78, skin: '#f1d0b4', skinS: '#e0b594', hair: '#3a2418', hairS: '#24150e', hairStyle: 'none', hijab: ['#b98c87', '#9f7470'], top: '#a77b52', topS: '#8d6440', low: '#a77b52', lowS: '#8d6440', garment: 'dress', hem: 0.03, sleeve: 'long', shoe: '#4a3428', mark: true, lashes: true, eye: 1.0},
	mom: {H: 965, head: 156, shW: 82, hipW: 86, skin: '#eec7a6', skinS: '#dbab88', hair: '#2a1c16', hairS: '#1a110c', hairStyle: 'none', hijab: ['#ece2cf', '#d6c8ae'], top: '#4f6b73', topS: '#3e575e', low: '#4f6b73', lowS: '#3e575e', garment: 'dress', hem: 0.02, sleeve: 'long', print: '#e7d6b0', shoe: '#3a2a22', lashes: true, eye: 0.98, older: true},
	dad: {H: 1010, head: 158, shW: 92, hipW: 84, skin: '#d6a780', skinS: '#c08f68', hair: '#2b2624', hairS: '#1b1716', hairStyle: 'short', top: '#ebe5da', topS: '#d3cbbd', low: '#ebe5da', lowS: '#d3cbbd', garment: 'dress', hem: 0.03, sleeve: 'long', shoe: '#4a3428', moustache: '#2b2624', eye: 0.92, older: true},
	b1: {H: 880, head: 160, shW: 76, hipW: 64, skin: '#e8bf9c', skinS: '#d5a57f', hair: '#2a1a12', hairS: '#1a100b', hairStyle: 'short', top: '#4f78a0', topS: '#3e6286', low: '#5b5e66', lowS: '#4a4d54', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#e9e4dc', eye: 0.98},
	b2: {H: 830, head: 164, shW: 72, hipW: 60, kid: true, skin: '#ecc4a2', skinS: '#d9aa86', hair: '#2e1c13', hairS: '#1c110b', hairStyle: 'short', top: '#a7563f', topS: '#8c4532', low: '#3d4f6e', lowS: '#2f3f5a', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#d9d2c6', eye: 1.04},
	b3: {H: 780, head: 168, shW: 66, hipW: 56, kid: true, skin: '#efc8a7', skinS: '#ddae8a', hair: '#33201a', hairS: '#1f130e', hairStyle: 'short', top: '#9aa65a', topS: '#808b46', low: '#6b5a48', lowS: '#57493a', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#c94b3c', eye: 1.08},
	girlB: {H: 960, head: 154, shW: 78, hipW: 76, skin: '#e9c09e', skinS: '#d4a57f', hair: '#1e1612', hairS: '#120c09', hairStyle: 'none', hijab: ['#3f4f72', '#2f3c5a'], top: '#d9a441', topS: '#bf8b2c', low: '#5a4a3e', lowS: '#493b31', garment: 'dress', hem: 0.03, sleeve: 'long', shoe: '#3a2a22', lashes: true, eye: 1.0},
	momB: {H: 940, head: 156, shW: 84, hipW: 90, skin: '#e4b894', skinS: '#cf9c76', hair: '#1a1210', hairS: '#100a08', hairStyle: 'none', hijab: ['#2c2a30', '#1d1b20'], top: '#7a3a44', topS: '#622d36', low: '#7a3a44', lowS: '#622d36', garment: 'dress', hem: 0.02, sleeve: 'long', shoe: '#2a2026', lashes: true, eye: 0.96, older: true},
	girlC: {H: 950, head: 154, shW: 76, hipW: 74, skin: '#f2cdb0', skinS: '#e0b190', hair: '#2a1a12', hairS: '#1a100b', hairStyle: 'none', hijab: ['#c9c6c0', '#aeaba4'], top: '#5d7f74', topS: '#4b695f', low: '#5d7f74', lowS: '#4b695f', garment: 'dress', hem: 0.03, sleeve: 'long', shoe: '#3a2a22', lashes: true, eye: 1.0},
	momC: {H: 935, head: 156, shW: 84, hipW: 88, skin: '#eac39f', skinS: '#d6a882', hair: '#1a1210', hairS: '#100a08', hairStyle: 'none', hijab: ['#6e5a7a', '#574663'], top: '#3f3a4a', topS: '#2f2b38', low: '#3f3a4a', lowS: '#2f2b38', garment: 'dress', hem: 0.02, sleeve: 'long', shoe: '#2a2026', lashes: true, eye: 0.96, older: true},
};

export type ZProps = {
	who: ZWho; id: string; t: number; x?: number; y?: number; s?: number; flip?: boolean; opacity?: number;
	armL?: [number, number]; armR?: [number, number]; // character's left/right: [shoulder°, elbow°]; 0 = hanging, + = outward
	handL?: number; handR?: number; // extra wrist rotation
	itemL?: React.ReactNode; itemR?: React.ReactNode; armsFront?: boolean;
	blink?: number; mouth?: ZMouth; talk?: number; look?: [number, number]; tilt?: number; turn?: number; brows?: number;
	tear?: number; blush?: number; pale?: number; lid?: number; // lid: resting eyelid droop 0..1
	walk?: number; walkAmt?: number; sit?: 'chair' | 'floor'; seatY?: number; sitAmt?: number; lean?: number;
	tint?: string; tintA?: number; legsOff?: boolean; front?: React.ReactNode; breathe?: number; seed?: number;
};

const rad = (d: number) => (d * Math.PI) / 180;
const mix = (a: string, b: string, k: number) => {
	const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
	const A = p(a), B = p(b);
	return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
/** tapered capsule from p1 (radius r1) to p2 (radius r2) */
export const limb = (x1: number, y1: number, x2: number, y2: number, r1: number, r2: number) => {
	const dx = x2 - x1, dy = y2 - y1, L = Math.max(0.001, Math.hypot(dx, dy));
	const nx = -dy / L, ny = dx / L;
	return `M${x1 + nx * r1},${y1 + ny * r1} L${x2 + nx * r2},${y2 + ny * r2} A${r2},${r2} 0 0 0 ${x2 - nx * r2},${y2 - ny * r2} L${x1 - nx * r1},${y1 - ny * r1} A${r1},${r1} 0 0 0 ${x1 + nx * r1},${y1 + ny * r1} Z`;
};
const autoBlink = (t: number, seed: number) => {
	const period = 3.1 + (seed % 5) * 0.37;
	const ph = ((t + seed * 0.71) % period) / period;
	const d = 0.045;
	if (ph < d) return Math.sin((ph / d) * Math.PI);
	return 0;
};

const Arm: React.FC<{sx: number; sy: number; side: number; a: [number, number]; wrist: number; cf: Cfg; skin: string; skinS: string; item?: React.ReactNode}> = ({sx, sy, side, a, wrist, cf, skin, skinS, item}) => {
	const UA = cf.H * 0.18, FA = cf.H * 0.16, HL = cf.H * 0.07;
	const a1 = rad(a[0]) * side, a2 = rad(a[0] + a[1]) * side, a3 = rad(a[0] + a[1] + wrist) * side;
	const ex = sx + Math.sin(a1) * UA, ey = sy + Math.cos(a1) * UA;
	const wx = ex + Math.sin(a2) * FA, wy = ey + Math.cos(a2) * FA;
	const r0 = cf.shW * 0.24, r1 = cf.shW * 0.19, r2 = cf.shW * 0.14;
	const sleeveC = cf.cardigan ? (side > 0 ? cf.cardigan[1] : cf.cardigan[0]) : side > 0 ? cf.topS : cf.top;
	const hx = wx + Math.sin(a3) * HL * 0.48, hy = wy + Math.cos(a3) * HL * 0.48;
	const handAng = -(a3 * 180) / Math.PI;
	const sk = side > 0 ? skinS : skin;
	return (<g>
		{cf.sleeve === 'short' ? <>
			<path d={limb(sx, sy, ex, ey, r0, r1)} fill={sk} />
			<path d={limb(sx, sy, sx + (ex - sx) * 0.5, sy + (ey - sy) * 0.5, r0 * 1.12, r1 * 1.14)} fill={sleeveC} />
			<path d={limb(ex, ey, wx, wy, r1 * 0.95, r2)} fill={sk} />
		</> : <>
			<path d={limb(sx, sy, ex, ey, r0, r1)} fill={sleeveC} />
			<path d={limb(ex, ey, wx, wy, r1, r2 * 1.12)} fill={sleeveC} />
			<ellipse cx={wx} cy={wy} rx={r2 * 1.15} ry={r2 * 0.6} fill={side > 0 ? mix(sleeveC, '#000000', 0.15) : mix(sleeveC, '#ffffff', 0.12)} transform={`rotate(${handAng} ${wx} ${wy})`} />
		</>}
		{item && <g transform={`translate(${hx},${hy})`}>{item}</g>}
		<g transform={`translate(${hx},${hy}) rotate(${handAng})`}>
			<ellipse cx={0} cy={0} rx={HL * 0.3} ry={HL * 0.52} fill={sk} />
			<ellipse cx={-side * HL * 0.26} cy={-HL * 0.12} rx={HL * 0.12} ry={HL * 0.26} fill={sk} transform={`rotate(${side * 25} ${-side * HL * 0.26} ${-HL * 0.12})`} />
			<path d={`M${-HL * 0.16},${HL * 0.28} q${HL * 0.16},${HL * 0.12} ${HL * 0.32},0`} stroke={skinS} strokeWidth={2} fill="none" opacity={0.7} />
		</g>
	</g>);
};

const Eye: React.FC<{x: number; y: number; w: number; side: number; open: number; look: [number, number]; brows: number; lashes?: boolean; happy: boolean; skinS: string; pid: string}> = ({x, y, w, side, open, look, brows, lashes, happy, skinS, pid}) => {
	const h = w * 0.62;
	const o = Math.max(0, Math.min(1, open));
	const top = -h * 0.55 * o, bot = h * 0.45 * Math.max(0.25, o);
	const al = `M${-w / 2},0 Q${-w * 0.18},${top - h * 0.18} ${w * 0.08},${top - h * 0.08} Q${w * 0.42},${top} ${w / 2},${-h * 0.04} Q${w * 0.2},${bot} ${-w * 0.1},${bot} Q${-w * 0.4},${bot * 0.8} ${-w / 2},0 Z`;
	const ix = look[0] * w * 0.16, iy = look[1] * h * 0.14 + h * 0.02;
	const clip = `${pid}-eye${side}`;
	return (<g transform={`translate(${x},${y}) scale(${side},1)`}>
		{o > 0.12 ? <>
			<clipPath id={clip}><path d={al} /></clipPath>
			<path d={al} fill="#fbf7f2" />
			<g clipPath={`url(#${clip})`}>
				<circle cx={ix} cy={iy} r={h * 0.5} fill="#7a4a2a" />
				<circle cx={ix} cy={iy - h * 0.12} r={h * 0.44} fill="#5a3118" opacity={0.55} />
				<circle cx={ix} cy={iy + h * 0.02} r={h * 0.24} fill="#1d100a" />
				<circle cx={ix - h * 0.17} cy={iy - h * 0.2} r={h * 0.13} fill="#fff" />
				<circle cx={ix + h * 0.16} cy={iy + h * 0.18} r={h * 0.06} fill="#fff" opacity={0.8} />
				<path d={`M${-w / 2},${top - h * 0.3} L${w / 2},${top - h * 0.3} L${w / 2},${top + h * 0.12} Q0,${top + h * 0.2} ${-w / 2},${top + h * 0.12} Z`} fill="#000" opacity={0.12} />
			</g>
			<path d={`M${-w / 2 - 2},1 Q${-w * 0.18},${top - h * 0.2} ${w * 0.08},${top - h * 0.1} Q${w * 0.42},${top - 2} ${w / 2 + 3},${-h * 0.06}`} fill="none" stroke="#2a1812" strokeWidth={w * 0.075} strokeLinecap="round" />
			{lashes && <path d={`M${w / 2},${-h * 0.06} l${w * 0.12},${-h * 0.16}`} stroke="#2a1812" strokeWidth={w * 0.05} strokeLinecap="round" />}
			<path d={`M${-w * 0.3},${bot + 1} Q${w * 0.05},${bot + 3} ${w * 0.38},${bot * 0.4}`} fill="none" stroke={skinS} strokeWidth={w * 0.04} strokeLinecap="round" opacity={0.8} />
		</> : <path d={happy ? `M${-w / 2},${-h * 0.02} Q0,${-h * 0.42} ${w / 2},${-h * 0.02}` : `M${-w / 2},${-h * 0.05} Q0,${h * 0.18} ${w / 2},${-h * 0.05}`} fill="none" stroke="#2a1812" strokeWidth={w * 0.075} strokeLinecap="round" />}
		{/* brow: brows<0 worried (inner end up), >0 cross (inner end down) */}
		<path d={`M${-w * 0.5},${-h * 1.25 + (brows < 0 ? brows * h * 0.28 : brows * h * 0.22)} Q${0},${-h * 1.55 - Math.abs(brows) * h * 0.05} ${w * 0.55},${-h * 1.22 + (brows < 0 ? -brows * h * 0.12 : -brows * h * 0.08)}`} fill="none" stroke="#3a2418" strokeWidth={w * 0.07} strokeLinecap="round" />
	</g>);
};

export const Z: React.FC<ZProps> = (p) => {
	const cf = ZC[p.who];
	const {t, x = 0, y = 0, s = 1, look = [0, 0], tilt = 0, turn = 0, brows = 0, mouth = 'soft', talk = 0, tear = 0, pale = 0, lid = 0, walk = 0, walkAmt = 0, sitAmt = p.sit ? 1 : 0, lean = 0, seed = 1} = p;
	const id = p.id;
	const H = cf.H, hd = cf.head, w = hd * 0.8;
	const skin = pale ? mix(cf.skin, '#e6dcd4', pale * 0.45) : cf.skin;
	const skinS = pale ? mix(cf.skinS, '#cfc3ba', pale * 0.45) : cf.skinS;
	const br = Math.sin(t * 1.7 + seed) * (p.breathe ?? 1);
	// stand skeleton
	const shoulderY0 = -H + hd * 1.16;
	const hipY0 = -H * (cf.kid ? 0.44 : 0.48);
	// sitting: hips move to seat
	const seatY = p.seatY ?? (p.sit === 'floor' ? -hd * 0.28 : -H * 0.27);
	const dyS = p.sit ? (seatY - hipY0) * sitAmt : 0;
	const bob = walkAmt > 0 ? -Math.abs(Math.cos(walk)) * 7 * walkAmt : 0;
	const up = dyS + bob; // upper-body offset
	const shY = shoulderY0 + up - br * 1.2, hipY = hipY0 + up, waistY = shY + (hipY - shY) * 0.7;
	const sw = cf.shW, hw = cf.hipW;
	const sway = Math.sin(t * 1.3 + seed) * 3 + Math.sin(walk) * 10 * walkAmt;
	const hemY = -H * cf.hem;
	const floorSit = p.sit === 'floor' && sitAmt > 0.5, chairSit = p.sit === 'chair' && sitAmt > 0.5;
	// garment silhouette
	const torsoD = `M${-sw + 14},${shY} Q${-sw - 2},${shY + 4} ${-sw},${shY + 34} L${-sw * 0.82},${waistY} L${-hw},${hipY}` +
		(cf.garment === 'dress' && !floorSit ? (chairSit ? ` L${-hw * 1.3},${hipY + hd * 0.32} Q${-hw * 1.32},${hipY + hd * 0.5} ${-hw * 1.18 + sway * 0.3},${hemY} L${hw * 1.18 + sway * 0.3},${hemY} Q${hw * 1.32},${hipY + hd * 0.5} ${hw * 1.3},${hipY + hd * 0.32}` : ` L${-hw * 1.25 + sway},${hemY} Q0,${hemY + 10} ${hw * 1.25 + sway},${hemY}`) : ` L${-hw},${hipY + 14} L${hw},${hipY + 14}`) +
		` L${hw},${hipY} L${sw * 0.82},${waistY} L${sw},${shY + 34} Q${sw + 2},${shY + 4} ${sw - 14},${shY} Z`;
	// arms
	const swing = Math.sin(walk) * 16 * walkAmt;
	const armL = p.armL ?? [6 - swing, -8], armR = p.armR ?? [6 + swing, -8];
	const asx = sw - sw * 0.14, asy = shY + hd * 0.14;
	const armsEl = (<>
		<Arm sx={-asx} sy={asy} side={-1} a={armR} wrist={p.handR ?? 0} cf={cf} skin={skin} skinS={skinS} item={p.itemR} />
		<Arm sx={asx} sy={asy} side={1} a={armL} wrist={p.handL ?? 0} cf={cf} skin={skin} skinS={skinS} item={p.itemL} />
	</>);
	// legs / feet
	const fl = walkAmt > 0 ? Math.max(0, Math.sin(walk)) * 14 * walkAmt : 0, fr = walkAmt > 0 ? Math.max(0, -Math.sin(walk)) * 14 * walkAmt : 0;
	const fxL = hw * 0.42 + Math.sin(walk) * 6 * walkAmt, fxR = -hw * 0.42 - Math.sin(walk) * 6 * walkAmt;
	const legs = () => {
		if (p.legsOff) return null;
		if (floorSit) {
			const ly = seatY + hd * 0.04;
			const c = cf.garment === 'dress' ? cf.low : cf.low, cs = cf.garment === 'dress' ? cf.lowS : cf.lowS;
			return (<g>
				<ellipse cx={0} cy={ly + hd * 0.1} rx={hw * 2.25} ry={hd * 0.36} fill={c} />
				<ellipse cx={hw * 0.9} cy={ly + hd * 0.08} rx={hw * 1.2} ry={hd * 0.3} fill={cs} opacity={0.6} />
				<ellipse cx={-hw * 1.5} cy={ly + hd * 0.24} rx={hw * 0.42} ry={hd * 0.12} fill={cf.garment === 'dress' ? skin : cf.shoe} />
			</g>);
		}
		if (chairSit) {
			const ky = hipY + hd * 0.38;
			return (<g>
				{cf.garment === 'trousers' && <><path d={limb(-hw * 0.55, hipY, -hw * 0.62, ky, hw * 0.42, hw * 0.36)} fill={cf.low} /><path d={limb(hw * 0.55, hipY, hw * 0.62, ky, hw * 0.42, hw * 0.36)} fill={cf.lowS} />
					<path d={limb(-hw * 0.62, ky, -hw * 0.6, -14, hw * 0.34, hw * 0.26)} fill={cf.low} /><path d={limb(hw * 0.62, ky, hw * 0.6, -14, hw * 0.34, hw * 0.26)} fill={cf.lowS} /></>}
				<ellipse cx={-hw * 0.6} cy={-8} rx={hw * 0.42} ry={13} fill={cf.shoe} /><ellipse cx={hw * 0.6} cy={-8} rx={hw * 0.42} ry={13} fill={mix(cf.shoe, '#000000', 0.15)} />
			</g>);
		}
		return (<g>
			{cf.garment === 'trousers' && <><path d={limb(-hw * 0.48, hipY, fxR, -16 - fr, hw * 0.44, hw * 0.3)} fill={cf.low} /><path d={limb(hw * 0.48, hipY, fxL, -16 - fl, hw * 0.44, hw * 0.3)} fill={cf.lowS} /></>}
			{cf.kid && cf.garment === 'dress' && <><path d={limb(-hw * 0.4, hemY - 10, fxR, -14 - fr, hw * 0.24, hw * 0.2)} fill={skin} /><path d={limb(hw * 0.4, hemY - 10, fxL, -14 - fl, hw * 0.24, hw * 0.2)} fill={skinS} /></>}
			<ellipse cx={fxR} cy={-8 - fr} rx={hw * 0.44} ry={13} fill={cf.shoe} /><ellipse cx={fxL} cy={-8 - fl} rx={hw * 0.44} ry={13} fill={mix(cf.shoe, '#000000', 0.15)} />
		</g>);
	};
	// head
	const hcY = shY - hd * 0.66;
	const tx = turn * w * 0.12;
	const faceD = `M${-w / 2},${-hd * 0.06} C${-w / 2},${-hd * 0.62} ${w / 2},${-hd * 0.62} ${w / 2},${-hd * 0.06} C${w / 2},${hd * 0.22} ${w * 0.2},${hd * 0.46} ${tx * 0.3},${hd * 0.5} C${-w * 0.2},${hd * 0.46} ${-w / 2},${hd * 0.22} ${-w / 2},${-hd * 0.06} Z`;
	const autoB = autoBlink(t, seed);
	const open = Math.max(0, 1 - Math.max(p.blink ?? 0, autoB) - lid * 0.45);
	const happy = mouth === 'smile' || mouth === 'grin';
	const ew = w * 0.27 * cf.eye;
	const mo = talk > 0 ? 0.5 + 0.5 * Math.sin(talk * 19) : 0;
	const mY = hd * 0.31;
	const mouthEl = () => {
		const mx = tx * 0.9;
		const mw = w * 0.13;
		if (mouth === 'open' || (mouth === 'talk' && mo > 0.2)) return <ellipse cx={mx} cy={mY} rx={mw * 0.62} ry={mouth === 'open' ? mw * 0.55 : mw * (0.18 + mo * 0.35)} fill="#8a3a36" />;
		if (mouth === 'grin') return <path d={`M${mx - mw},${mY - 3} Q${mx},${mY + mw * 1.1} ${mx + mw},${mY - 3} Z`} fill="#8a3a36" />;
		if (mouth === 'smile') return <path d={`M${mx - mw},${mY - 2} Q${mx},${mY + mw * 0.7} ${mx + mw},${mY - 2}`} fill="none" stroke="#8a4038" strokeWidth={3.2} strokeLinecap="round" />;
		if (mouth === 'soft') return <path d={`M${mx - mw * 0.7},${mY} Q${mx},${mY + mw * 0.28} ${mx + mw * 0.7},${mY}`} fill="none" stroke="#8a4038" strokeWidth={3} strokeLinecap="round" />;
		if (mouth === 'sad') return <path d={`M${mx - mw * 0.75},${mY + 4} Q${mx},${mY - mw * 0.32} ${mx + mw * 0.75},${mY + 4}`} fill="none" stroke="#8a4038" strokeWidth={3} strokeLinecap="round" />;
		if (mouth === 'frown') return <path d={`M${mx - mw * 0.8},${mY + 3} Q${mx - mw * 0.2},${mY - 3} ${mx + mw * 0.8},${mY + 1}`} fill="none" stroke="#8a4038" strokeWidth={3.4} strokeLinecap="round" />;
		return <path d={`M${mx - mw * 0.6},${mY} L${mx + mw * 0.6},${mY}`} stroke="#8a4038" strokeWidth={3} strokeLinecap="round" />;
	};
	const hairSw = Math.sin(t * 1.4 + seed) * 4 + Math.sin(walk) * 6 * walkAmt;
	const hairBack = () => {
		if (cf.hijab) return <path d={`M${-w * 0.66},${-hd * 0.05} C${-w * 0.7},${-hd * 0.78} ${w * 0.7},${-hd * 0.78} ${w * 0.66},${-hd * 0.05} L${sw * 1.05},${hd * 1.1} Q0,${hd * 1.28} ${-sw * 1.05},${hd * 1.1} Z`} fill={cf.hijab[1]} />;
		if (cf.hairStyle === 'kidBob') return <path d={`M${-w * 0.6},${-hd * 0.1} C${-w * 0.68},${-hd * 0.74} ${w * 0.68},${-hd * 0.74} ${w * 0.6},${-hd * 0.1} L${w * 0.64 + hairSw},${hd * 0.6} Q${w * 0.4},${hd * 0.62} ${w * 0.24},${hd * 0.3} L${-w * 0.24},${hd * 0.3} Q${-w * 0.4},${hd * 0.62} ${-w * 0.64 + hairSw},${hd * 0.6} Z`} fill={cf.hairS} />;
		if (cf.hairStyle === 'pony') return <path d={`M${-w * 0.58},${-hd * 0.1} C${-w * 0.66},${-hd * 0.72} ${w * 0.66},${-hd * 0.72} ${w * 0.58},${-hd * 0.1} L${w * 0.52},${hd * 0.36} L${-w * 0.52},${hd * 0.36} Z`} fill={cf.hairS} />;
		return null;
	};
	const hairFront = () => {
		if (cf.hijab) return (<g>
			<path d={`M${-w * 0.64},${hd * 0.3} C${-w * 0.74},${-hd * 0.76} ${w * 0.74},${-hd * 0.76} ${w * 0.64},${hd * 0.3} L${w * 0.5},${hd * 0.22} C${w * 0.56},${-hd * 0.18} ${w * 0.4},${-hd * 0.5} ${tx * 0.4},${-hd * 0.5} C${-w * 0.4},${-hd * 0.5} ${-w * 0.56},${-hd * 0.18} ${-w * 0.5},${hd * 0.22} Z`} fill={cf.hijab[0]} />
			<path d={`M${-w * 0.2},${-hd * 0.6} Q${w * 0.1},${-hd * 0.66} ${w * 0.4},${-hd * 0.5}`} stroke="#fff" strokeWidth={5} opacity={0.22} fill="none" strokeLinecap="round" />
			<path d={`M${w * 0.5},${-hd * 0.1} Q${w * 0.6},${hd * 0.1} ${w * 0.52},${hd * 0.3}`} stroke={cf.hijab[1]} strokeWidth={4} opacity={0.6} fill="none" />
		</g>);
		if (cf.hairStyle === 'kidBob' || cf.hairStyle === 'pony') return (<g>
			<path d={`M${-w * 0.54},${hd * 0.02} C${-w * 0.62},${-hd * 0.68} ${w * 0.62},${-hd * 0.68} ${w * 0.54},${hd * 0.02} L${w * 0.44},${-hd * 0.18} Q${w * 0.3},${-hd * 0.12} ${w * 0.22},${-hd * 0.3} Q${w * 0.08},${-hd * 0.16} ${-w * 0.06 + tx},${-hd * 0.3} Q${-w * 0.22},${-hd * 0.14} ${-w * 0.36},${-hd * 0.26} Q${-w * 0.44},${-hd * 0.1} ${-w * 0.5},${-hd * 0.12} Z`} fill={cf.hair} />
			<path d={`M${-w * 0.5},${-hd * 0.12} Q${-w * 0.6 + hairSw * 0.3},${hd * 0.2} ${-w * 0.52 + hairSw * 0.5},${hd * 0.42} L${-w * 0.44},${hd * 0.1} Z`} fill={cf.hair} />
			<path d={`M${w * 0.5},${-hd * 0.12} Q${w * 0.6 + hairSw * 0.3},${hd * 0.2} ${w * 0.52 + hairSw * 0.5},${hd * 0.42} L${w * 0.44},${hd * 0.1} Z`} fill={cf.hair} />
			<path d={`M${-w * 0.32},${-hd * 0.5} Q${-w * 0.05},${-hd * 0.6} ${w * 0.22},${-hd * 0.52}`} stroke="#8a5a40" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" />
			{cf.clip && <rect x={w * 0.28} y={-hd * 0.4} width={w * 0.22} height={hd * 0.06} rx={4} fill={cf.clip} transform={`rotate(-24 ${w * 0.38} ${-hd * 0.37})`} />}
		</g>);
		if (cf.hairStyle === 'short') return (<g>
			<path d={`M${-w * 0.53},${-hd * 0.02} C${-w * 0.6},${-hd * 0.66} ${w * 0.6},${-hd * 0.66} ${w * 0.53},${-hd * 0.02} L${w * 0.47},${-hd * 0.2} Q${w * 0.2},${-hd * 0.34} ${tx},${-hd * 0.3} Q${-w * 0.25},${-hd * 0.36} ${-w * 0.47},${-hd * 0.2} Z`} fill={cf.hair} />
			<path d={`M${-w * 0.26},${-hd * 0.52} Q${0},${-hd * 0.58} ${w * 0.24},${-hd * 0.5}`} stroke="#ffffff" strokeWidth={4} opacity={0.12} fill="none" strokeLinecap="round" />
		</g>);
		return null;
	};
	const pony = cf.hairStyle === 'pony' ? <path d={`M${w * 0.34},${hcY + hd * 0.3} Q${w * 0.62 + hairSw},${hcY + hd * 0.9} ${w * 0.44 + hairSw * 1.6},${hcY + hd * 1.5} Q${w * 0.22 + hairSw},${hcY + hd * 1.0} ${w * 0.12},${hcY + hd * 0.36} Z`} fill={cf.hair} /> : null;
	const tintA = p.tintA ?? 0;
	const fig = (<g>
		<g transform={`translate(0,${hcY}) rotate(${tilt} 0 ${hd * 0.5})`}>{hairBack()}</g>
		{legs()}
		{/* body */}
		<path d={torsoD} fill={cf.top} />
		{cf.print && Array.from({length: 26}).map((_, i) => {const r1 = Math.sin(i * 91.7) * 4375.5, r2 = Math.sin(i * 47.3) * 2342.1; const fx = r1 - Math.floor(r1), fy = r2 - Math.floor(r2); return <circle key={i} cx={-sw + 10 + fx * (sw * 2 - 20)} cy={shY + 40 + fy * (Math.max(40, hemY - shY - 60))} r={3.2} fill={cf.print} opacity={0.55} />;})}
		{cf.collar && <path d={`M${-w * 0.34},${shY - 2} Q0,${shY + hd * 0.26} ${w * 0.34},${shY - 2} L${w * 0.18},${shY - 2} Q0,${shY + hd * 0.12} ${-w * 0.18},${shY - 2} Z`} fill={cf.collar} />}
		{cf.cardigan && <><path d={`M${-sw + 14},${shY} Q${-sw - 4},${shY + 4} ${-sw - 2},${shY + 34} L${-sw * 0.86},${hipY + hd * 0.2} L${-sw * 0.28},${hipY + hd * 0.2} L${-sw * 0.2},${shY + 6} Z`} fill={cf.cardigan[0]} />
			<path d={`M${sw - 14},${shY} Q${sw + 4},${shY + 4} ${sw + 2},${shY + 34} L${sw * 0.86},${hipY + hd * 0.2} L${sw * 0.28},${hipY + hd * 0.2} L${sw * 0.2},${shY + 6} Z`} fill={cf.cardigan[1]} /></>}
		{/* neck */}
		{!cf.hijab && <path d={limb(0, hcY + hd * 0.36, 0, shY + 8, w * 0.17, w * 0.19)} fill={skinS} />}
		{cf.hijab && <path d={`M${-w * 0.62},${hcY + hd * 0.18} Q${-sw * 1.12},${shY + hd * 0.2} ${-sw * 1.02},${shY + hd * 0.62} Q0,${shY + hd * 0.92 + br} ${sw * 1.02},${shY + hd * 0.62} Q${sw * 1.12},${shY + hd * 0.2} ${w * 0.62},${hcY + hd * 0.18} Q0,${hcY + hd * 0.78} ${-w * 0.62},${hcY + hd * 0.18} Z`} fill={cf.hijab[0]} />}
		{cf.hijab && <path d={`M${-sw * 0.5},${shY + hd * 0.35} Q0,${shY + hd * 0.62} ${sw * 0.55},${shY + hd * 0.3}`} stroke={cf.hijab[1]} strokeWidth={4} fill="none" opacity={0.55} />}
		{pony}
		{p.front}
		{!p.armsFront && armsEl}
		{/* head */}
		<g transform={`translate(0,${hcY}) rotate(${tilt} 0 ${hd * 0.5})`}>
			{!cf.hijab && <><ellipse cx={-w * 0.5} cy={hd * 0.02} rx={w * 0.07} ry={hd * 0.1} fill={skin} /><ellipse cx={w * 0.5} cy={hd * 0.02} rx={w * 0.07} ry={hd * 0.1} fill={skinS} /></>}
			<path d={faceD} fill={skin} />
			<clipPath id={`${id}-fc`}><path d={faceD} /></clipPath>
			<g clipPath={`url(#${id}-fc)`}>
				<ellipse cx={w * 0.55} cy={hd * 0.05} rx={w * 0.32} ry={hd * 0.7} fill={skinS} opacity={0.45} />
				<ellipse cx={0} cy={-hd * 0.18} rx={w * 0.6} ry={hd * 0.12} fill={skinS} opacity={0.25} />
			</g>
			<ellipse cx={-w * 0.28 + tx} cy={hd * 0.16} rx={w * 0.11} ry={hd * 0.05} fill="#e98f84" opacity={(cf.kid ? 0.42 : 0.26) + (p.blush ?? 0) * 0.3} />
			<ellipse cx={w * 0.28 + tx} cy={hd * 0.16} rx={w * 0.11} ry={hd * 0.05} fill="#e98f84" opacity={(cf.kid ? 0.42 : 0.26) + (p.blush ?? 0) * 0.3} />
			<Eye x={-w * 0.21 + tx} y={hd * 0.03} w={ew} side={-1} open={open} look={look} brows={brows} lashes={cf.lashes} happy={happy} skinS={skinS} pid={id} />
			<Eye x={w * 0.21 + tx} y={hd * 0.03} w={ew} side={1} open={open} look={look} brows={brows} lashes={cf.lashes} happy={happy} skinS={skinS} pid={id} />
			{cf.mark && <circle cx={-w * 0.3 + tx} cy={hd * 0.14} r={2.6} fill="#6a3f2c" />}
			{cf.older && <path d={`M${-w * 0.3 + tx},${hd * 0.24} q${w * 0.04},${hd * 0.05} ${w * 0.02},${hd * 0.09} M${w * 0.3 + tx},${hd * 0.24} q${-w * 0.04},${hd * 0.05} ${-w * 0.02},${hd * 0.09}`} stroke={skinS} strokeWidth={2.4} fill="none" opacity={0.8} />}
			<path d={`M${tx * 1.1 - 2},${hd * 0.12} q${-4},${hd * 0.08} ${3},${hd * 0.1}`} fill="none" stroke={skinS} strokeWidth={3} strokeLinecap="round" />
			{cf.moustache && <path d={`M${tx - w * 0.17},${hd * 0.27} Q${tx},${hd * 0.2} ${tx + w * 0.17},${hd * 0.27} Q${tx},${hd * 0.3} ${tx - w * 0.17},${hd * 0.27} Z`} fill={cf.moustache} />}
			{mouthEl()}
			{tear > 0 && <path d={`M${-w * 0.25 + tx},${hd * 0.1} q-3,${hd * 0.1 * tear} 1,${hd * 0.18 * tear}`} stroke="#bfe0f2" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85} />}
			{hairFront()}
		</g>
		{p.armsFront && armsEl}
	</g>);
	return (<g transform={`translate(${x},${y}) rotate(${lean} 0 0) scale(${(p.flip ? -1 : 1) * s},${s})`} opacity={p.opacity ?? 1}>
		<ellipse cx={0} cy={2} rx={(floorSit ? hw * 2.4 : hw * 1.4)} ry={14} fill="#2a1a10" opacity={0.14} />
		<defs><g id={`${id}-fig`}>{fig}</g>
			<mask id={`${id}-m`} style={{maskType: 'alpha'}}><use href={`#${id}-fig`} /></mask>
			<linearGradient id={`${id}-sh`} x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stopColor="#3a2030" stopOpacity="0" /><stop offset="1" stopColor="#3a2030" stopOpacity="0.28" /></linearGradient>
			<linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3dc" stopOpacity="0.35" /><stop offset="0.12" stopColor="#fff3dc" stopOpacity="0" /></linearGradient>
		</defs>
		<use href={`#${id}-fig`} />
		<g mask={`url(#${id}-m)`}>
			<rect x={-sw * 2.6} y={-H - 60} width={sw * 5.2} height={H + 80} fill={`url(#${id}-sh)`} />
			<rect x={-sw * 2.6} y={-H - 60} width={sw * 5.2} height={H + 80} fill={`url(#${id}-rim)`} />
			{tintA > 0 && <rect x={-sw * 3} y={-H - 60} width={sw * 6} height={H + 80} fill={p.tint ?? '#3a4a70'} opacity={tintA} style={{mixBlendMode: 'multiply'}} />}
		</g>
	</g>);
};
