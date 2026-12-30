/* Animation rig for «شمس وآدم». Same proportions, colours, hands and heads as the approved model sheet (Bodies.tsx SPEC),
 * but with posable limbs: FK/IK arms (fixed upper/fore-arm lengths), thigh+shin legs with a real walk cycle (stance foot
 * planted, swing knee bends, hip drops at double support), breathing, independent body views (front / 3q / side).
 * Origin = between the feet on the ground. Side & 3q views face screen-LEFT; pass flip to face right (whole 3q/side
 * drawing mirrored — the front drawing is never flipped to fake a turn). */
import React from 'react';
import {OL, ShamsHead, AdamHead, BroHead, FianceHead, View} from './Heads';
import {SPEC} from './Bodies';
import {GenHead, CFG, Gen} from './Heads2';

type Spec = (typeof SPEC)[keyof typeof SPEC];
export type Who = keyof typeof SPEC;
type Arm = {a: number; b: number} | {t: [number, number]};
export type Pose = {
	body?: 'f' | '3q' | 'side';
	head?: View;
	armL?: Arm; armR?: Arm;              // L = screen-left arm. FK angles in degrees (0 = hanging, + = clockwise → hand moves screen-left)
	walk?: number;                        // walk phase (radians); side view only
	sit?: boolean;                        // legs hidden (covered by blanket/table in the set)
	breath?: number;                      // frame counter for breathing
	tilt?: number;                        // head tilt (deg)
	propL?: React.ReactNode; propR?: React.ReactNode;  // drawn in the hand's local frame (y down the forearm)
	flip?: boolean;
};
const st = (w = 3) => ({stroke: OL, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
const R = Math.PI / 180;
const dirv = (deg: number): [number, number] => [-Math.sin(deg * R), Math.cos(deg * R)];

/* two-bone IK: returns absolute FK angles that put the wrist on target; elbow bends toward `out` (−1 left / +1 right) */
export const ik = (sx: number, sy: number, tx: number, ty: number, a: number, b: number, out: number) => {
	const dx = tx - sx, dy = ty - sy;
	const d = Math.min(Math.hypot(dx, dy), a + b - 0.5);
	const base = Math.atan2(-dx, dy);                       // angle in our convention
	const off = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
	const ua = base - out * off;                            // bend so elbow goes to `out` side
	const ex = sx - a * Math.sin(ua), ey = sy + a * Math.cos(ua);
	const fb = Math.atan2(-(tx - ex), ty - ey);
	return {a: ua / R, b: fb / R};
};

export const Body: React.FC<{p: Spec; headNode: React.ReactNode; pose: Pose; back?: React.ReactNode; front?: React.ReactNode}> = ({p, headNode, pose, back, front}) => {
	const view = pose.body ?? 'f';
	const side = view === 'side', q3 = view === '3q';
	const br = pose.breath !== undefined ? Math.sin(pose.breath / 24) : 0;
	const ua = p.tl * 0.52, fa = p.tl * 0.46;
	/* ---- legs / walk ---- */
	const A = 21;
	const ph = pose.walk;
	const thN = ph !== undefined ? A * Math.sin(ph) : 0;      // near leg thigh angle
	const thF = -thN;
	const kneeN = ph !== undefined ? 38 * Math.max(0, Math.cos(ph)) : 0;   // near leg swinging forward → bend
	const kneeF = ph !== undefined ? 38 * Math.max(0, -Math.cos(ph)) : 0;
	const stance = ph !== undefined ? (Math.cos(ph) > 0 ? thF : thN) : 0;
	const drop = ph !== undefined ? p.ll * (1 - Math.cos(stance * R)) : 0;
	const hipY = -p.ll + drop;
	const sY = hipY - p.tl + br * 1.6, nTop = sY - p.nl;
	const headY = nTop - (p.chin - 16) * p.hs;
	const swF = side ? 0.64 : q3 ? 0.9 : 1;
	const sw = p.sw * swF, ww = p.ww * swF, hw = p.hw * swF;
	const nx = side ? -6 : q3 ? -5 : 0;
	const leg = (key: string, x: number, th: number, knee: number, far: boolean) => {
		const t = p.ll * 0.52, sh = p.ll - t;
		const col = far ? shade(p.pants) : p.pants;
		const shoe = side
			? `M${p.legW / 2 + 2},${sh} L${p.legW / 2 + 2},${sh - 14} Q${-2},${sh - 30} ${-p.legW / 2 - 16},${sh - 10} L${-p.legW / 2 - 16},${sh}Z`
			: `M${-p.legW / 2 - 2},${sh - 10} Q${4},${sh - 34} ${p.legW / 2 + 10},${sh - 10} L${p.legW / 2 + 10},${sh} L${-p.legW / 2 - 2},${sh}Z`;
		return (<g key={key} transform={`translate(${x},${hipY}) rotate(${th})`}>
			<rect x={-p.legW / 2} y={-12} width={p.legW} height={t + 16} rx={p.legW * 0.3} fill={col} {...st(3)} />
			<g transform={`translate(0,${t}) rotate(${-knee})`}>
				<rect x={-p.legW / 2} y={-p.legW * 0.4} width={p.legW} height={sh + p.legW * 0.4 - 4} rx={p.legW * 0.3} fill={col} {...st(3)} />
				<path d={shoe} fill={far ? shade(p.shoe) : p.shoe} {...st(3)} transform={!side && x < 0 ? 'scale(-1,1)' : undefined} />
				{side && <rect x={-p.legW / 2 + 1.5} y={-p.legW * 0.4 + 2} width={p.legW - 3} height={8} fill={col} />}
			</g>
			{side && <rect x={-p.legW / 2 + 1.5} y={t - 6} width={p.legW - 3} height={12} fill={col} />}
		</g>);
	};
	const legs = side
		? [leg('f', 4, thF, kneeF, true), leg('n', -2, thN, kneeN, false)]
		: [leg('l', -hw * 0.25, 0, 0, false), leg('r', hw * 0.25, 0, 0, false)];
	/* ---- arms ---- */
	const shoulder = (s: number): [number, number] => side ? [s < 0 ? -4 : 6, sY + p.aw * 0.5] : [s * (sw / 2 - p.aw * 0.45), sY + p.aw * 0.5];
	const armAng = (s: number, arm?: Arm) => {
		const [x0, y0] = shoulder(s);
		if (arm && 't' in arm) return ik(x0, y0, arm.t[0], arm.t[1] + drop, ua, fa, s);
		if (arm) return arm;
		if (side && ph !== undefined) {const sw2 = (s < 0 ? thF : thN) * 1.1; return {a: sw2, b: sw2 + 14};}
		return {a: -s * 4, b: -s * 2};
	};
	const arm = (s: number, armSpec: Arm | undefined, prop: React.ReactNode, far: boolean) => {
		const [x0, y0] = shoulder(s);
		const {a, b} = armAng(s, armSpec);
		const [ux, uy] = dirv(a), [fx, fy] = dirv(b);
		const ex = x0 + ua * ux, ey = y0 + ua * uy, wx = ex + fa * fx, wy = ey + fa * fy;
		const shirt = far ? shade(p.shirt) : p.shirt, skin = far ? shade(p.skin) : p.skin;
		const fore = p.sleeve === 'long' ? shirt : skin;
		const ts = side ? 1 : s;   // thumb side
		return (<g key={s}>
			<path d={`M${x0},${y0} L${ex},${ey} L${wx},${wy}`} fill="none" stroke={OL} strokeWidth={p.aw + 6} strokeLinecap="round" strokeLinejoin="round" />
			<path d={`M${ex},${ey} L${wx},${wy}`} fill="none" stroke={fore} strokeWidth={p.aw} strokeLinecap="round" />
			<path d={`M${x0},${y0} L${ex},${ey}`} fill="none" stroke={shirt} strokeWidth={p.aw} strokeLinecap="round" />
			<g transform={`translate(${wx},${wy}) rotate(${b})`}>
				<ellipse cx={0} cy={p.aw * 0.55} rx={p.aw * 0.5} ry={p.aw * 0.68} fill={skin} {...st(2.6)} />
				<path d={`M${-ts * p.aw * 0.42},${p.aw * 0.2} q${-ts * 5},${p.aw * 0.35} ${-ts * 1},${p.aw * 0.7}`} fill={skin} {...st(2.4)} />
				{prop}
			</g>
		</g>);
	};
	const torso = p.girl
		? `M${-sw / 2 + 16},${sY} Q${-sw / 2},${sY + 2} ${-sw / 2},${sY + 26} L${-ww / 2},${hipY - p.tl * 0.28} L${-hw / 2 - 6},${hipY + 6} Q0,${hipY + 14} ${hw / 2 + 6},${hipY + 6} L${ww / 2},${hipY - p.tl * 0.28} L${sw / 2},${sY + 26} Q${sw / 2},${sY + 2} ${sw / 2 - 16},${sY}Z`
		: `M${-sw / 2 + 18},${sY} Q${-sw / 2},${sY + 2} ${-sw / 2},${sY + 28} L${-ww / 2},${hipY + 4} L${ww / 2},${hipY + 4} L${sw / 2},${sY + 28} Q${sw / 2},${sY + 2} ${sw / 2 - 18},${sY}Z`;
	// in side view the far arm (screen-right shoulder, s=+1) goes behind the torso
	const farArm = side ? arm(1, pose.armR, pose.propR, true) : null;
	const nearArms = side ? [arm(-1, pose.armL, pose.propL, false)] : [arm(-1, pose.armL, pose.propL, false), arm(1, pose.armR, pose.propR, false)];
	return (<g transform={pose.flip ? 'scale(-1,1)' : undefined}>
		<g transform={`translate(0,${drop + br * 1.6})`}>{back}</g>
		{farArm}
		{!pose.sit && legs}
		{!pose.sit && 'dress' in p && p.dress && <path d={`M${-hw / 2 - 6},${hipY - 4} L${-hw / 2 - (side ? 14 : 30)},-22 Q0,-12 ${hw / 2 + (side ? 14 : 30)},-22 L${hw / 2 + 6},${hipY - 4}Z`} fill={p.dress} {...st(3.2)} />}
		<rect x={nx - p.nw / 2} y={nTop - 4} width={p.nw} height={p.nl + 20} fill={p.skin} {...st(3)} />
		<path d={torso} fill={p.shirt} {...st(3.2)} />
		<path d={`M${nx - p.nw / 2 - 4},${sY + 1} Q${nx},${sY + p.nw * 0.55} ${nx + p.nw / 2 + 4},${sY + 1}`} fill={p.skin} {...st(2.6)} />
		<g transform={`translate(0,${drop + br * 1.6})`}>{front}</g>
		<g transform={`translate(${nx},${headY}) rotate(${pose.tilt ?? 0},0,${(p.chin - 10)}) scale(${p.hs})`}>{headNode}</g>
		{nearArms}
	</g>);
};
const shade = (hex: string) => {
	const n = parseInt(hex.slice(1), 16);
	const f = (v: number) => Math.round(v * 0.82).toString(16).padStart(2, '0');
	return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`;
};

/* ---- characters ---- */
type Face = {ex?: string; look?: number; blink?: boolean; talk?: number};
export const Char: React.FC<{who: Who} & Face & Pose> = ({who, ex = 'n', look = 0, blink, talk, ...pose}) => {
	const p = SPEC[who] as Spec;
	const hv: View = pose.head ?? (pose.body === 'side' || pose.body === '3q' ? '3q' : 'f');
	const sY = -p.ll - p.tl;
	const fp = {v: hv, look, blink, talk} as const;
	let head: React.ReactNode, back: React.ReactNode, front: React.ReactNode;
	if (who in CFG) {
		head = <GenHead who={who as Gen} ex={ex} {...fp} />;
	} else if (who.startsWith('shams')) {
		const age = who === 'shams8' || who === 'shams11' ? 8 : who === 'shams14' ? 14 : 17;
		head = <ShamsHead age={age} ex={ex as never} {...fp} />;
		if (who === 'shams8') {
			const side = pose.body === 'side';
			back = side ? <rect x={14} y={sY + 18} width={p.sw * 0.46} height={p.tl * 0.74} rx={20} fill="#f2c230" {...st(3)} />
				: <rect x={-p.sw / 2 - 6} y={sY + 14} width={p.sw + 12} height={p.tl * 0.78} rx={22} fill="#f2c230" {...st(3)} />;
			front = side ? <path d={`M8,${sY + 4} L12,${sY + p.tl * 0.6}`} stroke="#d9a21a" strokeWidth={11} strokeLinecap="round" />
				: <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 30},${sY + 2} L${s * 34},${sY + p.tl * 0.62}`} stroke="#d9a21a" strokeWidth={11} strokeLinecap="round" />)}</g>;
		} else if (age === 17) front = <path d={`M-14,${sY + 18} L0,${sY + 38} L14,${sY + 18}`} fill="none" stroke={p.shirtD} strokeWidth={3} />;
	} else if (who.startsWith('adam')) {
		const age = who === 'adam11' ? 11 : who === 'adam15' ? 15 : 20;
		head = <AdamHead age={age} ex={ex as never} {...fp} />;
		if (age === 20) front = <g><path d={`M-20,${sY + 2} L0,${sY + 30} L20,${sY + 2}`} fill="none" stroke={p.shirtD} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={0} cy={sY + 46 + i * 50} r={4} fill={p.shirtD} />)}</g>;
	} else if (who.startsWith('bro')) {
		head = <BroHead ex={ex as never} {...fp} />;
		front = <path d={`M-30,${sY + 4} Q0,${sY + 26} 30,${sY + 4}`} fill="none" stroke={p.shirtD} strokeWidth={5} />;
	} else {
		head = <FianceHead ex={ex as never} {...fp} />;
	}
	return <Body p={p} headNode={head} pose={pose} back={back} front={front} />;
};

/* blink helper: closed for 4 frames every ~3.5 s, de-synchronised per character */
export const blinkAt = (f: number, seed = 0) => ((f + seed * 37) % 107) < 4;

/* seated legs, drawn AFTER the seat front so the thighs rest on the seat and the shins hang in front of it.
 * Same transform as the Char (origin = standing feet). Thighs foreshortened toward camera; length fixed by the spec. */
export const SeatLegs: React.FC<{who: Who; side?: boolean; flip?: boolean}> = ({who, side, flip}) => {
	const p = SPEC[who] as Spec;
	const hipY = -p.ll, hw = p.hw * (side ? 0.64 : 1);
	const shin = p.ll * 0.5, th = p.ll * 0.2;
	if (side) {
		// thighs horizontal toward screen-left, shins down
		const tl = p.ll * 0.48;
		return (<g transform={flip ? 'scale(-1,1)' : undefined}>
			{[8, -2].map((x, i) => <g key={i}>
				<rect x={-tl + x} y={hipY - p.legW / 2} width={tl + 10} height={p.legW} rx={p.legW * 0.4} fill={i ? p.pants : shadeHex(p.pants)} {...st(3)} />
				<rect x={-tl + x - p.legW / 2} y={hipY - p.legW / 3} width={p.legW} height={shin} rx={p.legW * 0.3} fill={i ? p.pants : shadeHex(p.pants)} {...st(3)} />
				<path d={`M${-tl + x + p.legW / 2 + 2},${hipY - p.legW / 3 + shin} l0,-14 q-${p.legW * 0.6},-16 -${p.legW + 16},4 l0,10Z`} fill={p.shoe} {...st(3)} />
			</g>)}
			{'dress' in p && p.dress && <path d={`M${p.hw * 0.4},${hipY - 20} L${-tl - 10},${hipY - 26} L${-tl - 30},${hipY + shin * 0.85} L${-tl + 30},${hipY + shin * 0.85} L${-tl + 40},${hipY + p.legW / 2} L${p.hw * 0.4},${hipY + p.legW / 2}Z`} fill={p.dress} {...st(3)} />}
		</g>);
	}
	return (<g>
		{[-1, 1].map((s) => {
			const x = s * hw * 0.25;
			return (<g key={s}>
				<rect x={x - p.legW / 2} y={hipY + th - p.legW * 0.3} width={p.legW} height={shin} rx={p.legW * 0.3} fill={shadeHex(p.pants)} {...st(3)} />
				<path d={`M${x - p.legW / 2 - 2},${hipY + th + shin - 10 - p.legW * 0.3} Q${x + s * 4},${hipY + th + shin - 30 - p.legW * 0.3} ${x + p.legW / 2 + s * 8 + 2},${hipY + th + shin - 10 - p.legW * 0.3} l0,10 L${x - p.legW / 2 - 2},${hipY + th + shin - p.legW * 0.3}Z`} fill={p.shoe} {...st(3)} />
				<rect x={x - p.legW / 2 - 2} y={hipY - 10} width={p.legW + 4} height={th + 10} rx={p.legW * 0.45} fill={p.pants} {...st(3)} />
			</g>);
		})}
		{'dress' in p && p.dress && <path d={`M${-hw / 2 - 8},${hipY - 10} L${-hw / 2 - 22},${hipY + th + shin * 0.8} Q0,${hipY + th + shin * 0.86} ${hw / 2 + 22},${hipY + th + shin * 0.8} L${hw / 2 + 8},${hipY - 10}Z`} fill={p.dress} {...st(3.2)} />}
	</g>);
};
const shadeHex = (hex: string) => {
	const n = parseInt(hex.slice(1), 16);
	const f = (v: number) => Math.round(v * 0.85).toString(16).padStart(2, '0');
	return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`;
};
