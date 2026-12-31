/* Body rig for «شمس وآدم — سبع سنوات من الحب الصامت».
   Origin = floor between the feet; y grows downward (negative = up). Limbs keep fixed bone lengths
   (IK), so arms never stretch; joints are hidden inside tapered sleeve / trouser outlines. */
import React from 'react';
import {P, add, sub, mul, norm, ik, reach, limb, seg, smooth, shade, f, pt, len} from './Geo';
import {Head, FACES, Face, HeadState, INK} from './Heads';

export type Who = 'shams8' | 'shams10' | 'shams14' | 'shams17' | 'adam11' | 'adam17' | 'adam20' | 'bro12' | 'bro16' | 'bro19' | 'fiance' | 'sister' | 'cousin';
type Top = 'tee' | 'sweater' | 'blouse' | 'openShirt' | 'jacket' | 'shirt' | 'dress' | 'pajama';
type Bottom = 'jeans' | 'wide' | 'trousers' | 'cargo' | 'none';
type Spec = {face: Face; female: boolean; H: number; heads: number; sw: number; hw: number; ww: number; top: Top; topC: string; top2?: string; bottom: Bottom; botC: string; shoe: 'sneaker' | 'loafer' | 'flat'; shoeC: string; pack?: string; belt?: string; watch?: boolean; kid?: boolean};

export const CAST: Record<Who, Spec> = {
	shams8: {face: FACES.shams8, female: true, kid: true, H: 400, heads: 5.3, sw: 0.74, hw: 0.62, ww: 0.6, top: 'tee', topC: '#f2a27c', bottom: 'jeans', botC: '#4c6c9c', shoe: 'sneaker', shoeC: '#f4f0e8', pack: '#dca73c'},
	shams10: {face: FACES.shams10, female: true, kid: true, H: 440, heads: 5.6, sw: 0.75, hw: 0.62, ww: 0.6, top: 'tee', topC: '#ef9a78', bottom: 'jeans', botC: '#4c6c9c', shoe: 'sneaker', shoeC: '#f4f0e8', pack: '#dca73c'},
	shams14: {face: FACES.shams14, female: true, H: 505, heads: 6.5, sw: 0.86, hw: 0.72, ww: 0.62, top: 'sweater', topC: '#3f7d72', bottom: 'jeans', botC: '#5a7aa8', shoe: 'sneaker', shoeC: '#f4f0e8'},
	shams17: {face: FACES.shams17, female: true, H: 530, heads: 6.9, sw: 0.86, hw: 0.78, ww: 0.6, top: 'blouse', topC: '#a63c4c', bottom: 'wide', botC: '#efe2c6', shoe: 'loafer', shoeC: '#6b3e26', belt: '#6b3e26'},
	adam11: {face: FACES.adam11, female: false, kid: true, H: 445, heads: 5.6, sw: 0.8, hw: 0.64, ww: 0.66, top: 'tee', topC: '#9c3434', bottom: 'trousers', botC: '#2f3b5c', shoe: 'sneaker', shoeC: '#e8e6e2', pack: '#3a3f4f'},
	adam17: {face: FACES.adam17, female: false, H: 565, heads: 7.0, sw: 1.02, hw: 0.7, ww: 0.74, top: 'jacket', topC: '#2b3654', top2: '#f4f1ea', bottom: 'trousers', botC: '#8b8f97', shoe: 'sneaker', shoeC: '#f4f0e8'},
	adam20: {face: FACES.adam20, female: false, H: 580, heads: 7.2, sw: 1.04, hw: 0.7, ww: 0.74, top: 'openShirt', topC: '#3d617e', top2: '#f1e9d6', bottom: 'trousers', botC: '#3c3c42', shoe: 'sneaker', shoeC: '#f4f0e8', belt: '#3a2a20', watch: true},
	bro12: {face: FACES.bro12, female: false, kid: true, H: 460, heads: 5.8, sw: 0.86, hw: 0.7, ww: 0.74, top: 'tee', topC: '#6c7442', bottom: 'cargo', botC: '#4a4642', shoe: 'sneaker', shoeC: '#efece6', pack: '#5b4a3a'},
	bro16: {face: FACES.bro, female: false, H: 550, heads: 6.8, sw: 1.12, hw: 0.8, ww: 0.86, top: 'tee', topC: '#6c7442', bottom: 'cargo', botC: '#4a4642', shoe: 'sneaker', shoeC: '#efece6'},
	bro19: {face: FACES.bro, female: false, H: 572, heads: 7.0, sw: 1.15, hw: 0.82, ww: 0.88, top: 'tee', topC: '#6c7442', bottom: 'cargo', botC: '#4a4642', shoe: 'sneaker', shoeC: '#efece6'},
	fiance: {face: FACES.fiance, female: false, H: 590, heads: 7.2, sw: 1.06, hw: 0.74, ww: 0.8, top: 'shirt', topC: '#e8d5af', bottom: 'trousers', botC: '#6c4a30', shoe: 'loafer', shoeC: '#5a3620', belt: '#4a2e1c'},
	sister: {face: FACES.sister, female: true, H: 540, heads: 7.0, sw: 0.84, hw: 0.76, ww: 0.58, top: 'dress', topC: '#b99bc7', bottom: 'none', botC: '#b99bc7', shoe: 'flat', shoeC: '#efe6d6'},
	cousin: {face: FACES.cousin, female: true, H: 520, heads: 6.8, sw: 0.86, hw: 0.78, ww: 0.62, top: 'blouse', topC: '#f1d77c', bottom: 'trousers', botC: '#2f3752', shoe: 'sneaker', shoeC: '#f4f0e8', belt: '#3a2a20'},
};

export type ArmMode = 'hang' | 'pocket' | 'strap' | 'phone' | 'clasp' | 'wave' | 'chin' | 'ik' | 'cross' | 'lap' | 'mouth' | 'none';
export type Arm = {m: ArmMode; tgt?: P; hand?: HandPose; front?: boolean; rot?: number};
export type HandPose = 'relax' | 'fist' | 'open' | 'hold' | 'point' | 'hidden';
export type Legs = {m: 'stand' | 'walk' | 'sit' | 'sitFloor' | 'none'; ph?: number; seat?: number; spread?: number};
export type Pose = {view?: 'f' | '3q'; face?: 1 | -1; l?: Arm; r?: Arm; legs?: Legs; head?: HeadState; breathe?: number; lean?: number; phone?: boolean; phoneLit?: number; phoneH?: number};

/* ───────────── hand ───────────── */
export const Hand: React.FC<{w: P; dir: number; u: number; side: 1 | -1; pose: HandPose; skin: string}> = ({w, dir, u, side, pose, skin}) => {
	if (pose === 'hidden') return null;
	const sh = shade(skin, -0.16);
	const tr = `translate(${f(w[0])},${f(w[1])}) rotate(${f(dir * 180 / Math.PI)}) scale(${f(u / 100)},${f(side * u / 100)})`;
	let body: React.ReactNode;
	if (pose === 'fist' || pose === 'hold') {
		body = <g>
			<path d="M-6 -20 Q20 -27 44 -24 Q62 -20 64 -2 Q65 18 48 24 Q24 28 -6 20 Z" fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			<path d="M44 -22 Q52 -2 46 22 M30 -24 Q36 -2 32 24" stroke={sh} strokeWidth={3.4} fill="none" strokeLinecap="round" />
			<path d="M12 -22 Q30 -40 46 -30 Q50 -24 40 -18 Q28 -16 18 -12" fill={skin} stroke={INK} strokeWidth={4.6} strokeLinejoin="round" />
		</g>;
	} else if (pose === 'open') {
		body = <g>
			<path d="M-6 -22 Q26 -30 50 -28 L92 -30 Q100 -26 92 -21 L56 -16 L96 -12 Q104 -6 96 -2 L56 -2 L92 6 Q99 12 90 15 L54 12 L82 22 Q86 28 78 30 L44 24 Q20 30 -6 22 Z" fill={skin} stroke={INK} strokeWidth={4.6} strokeLinejoin="round" />
			<path d="M16 -24 Q30 -52 48 -54 Q56 -52 50 -44 Q38 -36 32 -20" fill={skin} stroke={INK} strokeWidth={4.6} strokeLinejoin="round" />
		</g>;
	} else if (pose === 'point') {
		body = <g>
			<path d="M-6 -20 Q20 -26 44 -22 L94 -20 Q102 -14 94 -9 L58 -8 Q64 6 54 22 Q26 28 -6 20 Z" fill={skin} stroke={INK} strokeWidth={4.6} strokeLinejoin="round" />
			<path d="M40 -6 Q48 6 44 20" stroke={sh} strokeWidth={3.4} fill="none" />
		</g>;
	} else {
		body = <g>
			<path d="M-4 -19 Q20 -24 40 -22 Q56 -21 66 -16 Q84 -10 92 0 Q97 9 90 15 Q84 19 76 15 Q66 22 54 23 Q30 26 -4 19 Z" fill={skin} stroke={INK} strokeWidth={4.6} strokeLinejoin="round" />
			<path d="M58 -8 Q74 -4 86 4 M56 6 Q68 9 77 13" stroke={sh} strokeWidth={3.2} fill="none" strokeLinecap="round" />
			<path d="M16 -20 Q30 -36 48 -36 Q60 -34 54 -26 Q44 -22 32 -13" fill={skin} stroke={INK} strokeWidth={4.4} strokeLinejoin="round" />
		</g>;
	}
	return <g transform={tr}>{body}</g>;
};

/* ───────────── phone ───────────── */
export const Phone: React.FC<{c: P; s: number; rot?: number; lit?: number; back?: boolean}> = ({c, s, rot = 0, lit = 1, back = false}) => (
	<g transform={`translate(${f(c[0])},${f(c[1])}) rotate(${rot}) scale(${s})`}>
		<rect x={-14} y={-26} width={28} height={52} rx={5} fill={back ? '#2a2d36' : '#1b1d24'} stroke={INK} strokeWidth={1.6} />
		{!back && <rect x={-12} y={-23} width={24} height={46} rx={3} fill={`rgba(190,220,255,${0.35 + 0.6 * lit})`} />}
		{back && <circle cx={-7} cy={-18} r={3} fill="#111" stroke="#555" strokeWidth={1} />}
	</g>
);

/* ───────────── garments helpers ───────────── */
const OL = 2.6;
const Fill: React.FC<{d: string; c: string; sw?: number}> = ({d, c, sw = OL}) => <path d={d} fill={c} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />;

export const Body: React.FC<{who: Who; pose?: Pose; time?: number}> = ({who, pose = {}, time = 0}) => {
	const S = CAST[who];
	const hh = S.H / S.heads;
	const k = hh / 106;
	const view = pose.view || 'f';
	const q = view === '3q';
	const fc = pose.face || 1;
	const br = Math.sin(time / 30 * 2 * Math.PI / 3.6) * (pose.breathe ?? 1);
	const legs: Legs = pose.legs || {m: 'stand'};
	const sitting = legs.m === 'sit' || legs.m === 'sitFloor';
	const fx = (x: number) => x; // already mirrored by parent
	// ── skeleton
	const footH = hh * 0.12;
	const legLen = S.H * (S.kid ? 0.45 : 0.48);
	let hipY = -footH - legLen;
	let bob = 0;
	if (legs.m === 'walk') bob = -Math.abs(Math.cos((legs.ph || 0))) * hh * 0.035 + hh * 0.02;
	if (legs.m === 'sit') hipY = -(legs.seat ?? hh * 2.3);
	if (legs.m === 'sitFloor') hipY = -hh * 0.35;
	hipY += bob;
	const torsoLen = S.H - legLen - footH; // hip → crown
	const crownY = hipY - torsoLen;
	const chinY = crownY + hh;
	const shY = chinY + hh * (S.kid ? 0.3 : 0.36) + br * 0.6;
	const waistY = shY + hh * (S.kid ? 1.15 : 1.42);
	const lean = (pose.lean || 0) * hh;
	const qs = q ? 0.84 : 1;
	const sw = S.sw * hh * qs, hw = S.hw * hh * qs, ww = S.ww * hh * qs;
	const tx = q ? fc * hh * 0.08 : 0; // torso front shift in 3q
	const skin = S.face.skin;
	const skinSh = shade(skin, -0.16);
	// shoulder joints
	const shJ = (s: number): P => [s * (sw - hh * 0.22) + lean * 0.5 + (q && s === fc ? -fc * hh * 0.06 : 0), shY + hh * 0.2];
	const ua = hh * (S.kid ? 1.1 : 1.28), fa = hh * (S.kid ? 0.96 : 1.1), hu = hh * (S.kid ? 0.6 : 0.68);
	// ── arms
	const armJ = (s: 1 | -1, a: Arm | undefined) => {
		const A: Arm = a || {m: 'hang'};
		const sj = shJ(s);
		let tgt: P; let bend: 1 | -1 = s === 1 ? -1 : 1; let hand: HandPose = A.hand || 'relax'; let dirOverride: number | null = null; let front = A.front ?? true;
		const swing = Math.sin(time / 30 * 2 * Math.PI / 4.2 + s) * hh * 0.02;
		switch (A.m) {
			case 'pocket': tgt = [s * (hw * 0.62), hipY + hh * 0.26]; hand = 'hidden'; bend = s === 1 ? -1 : 1; break;
			case 'strap': tgt = [s * sw * 0.42, shY + hh * 0.72]; hand = 'fist'; bend = s === 1 ? -1 : 1; dirOverride = -Math.PI / 2; break;
			case 'phone': tgt = [s * hh * 0.2 + tx, shY + hh * (pose.phoneH ?? 1.42)]; hand = 'hold'; bend = s === 1 ? 1 : -1; dirOverride = s === 1 ? -Math.PI * 0.75 : -Math.PI * 0.25; break;
			case 'clasp': tgt = [s * hh * 0.08, waistY + hh * 0.25]; hand = 'relax'; dirOverride = s === 1 ? Math.PI * 0.95 : Math.PI * 0.05; break;
			case 'lap': tgt = [s * hh * 0.35, hipY - hh * 0.1]; hand = 'relax'; break;
			case 'chin': tgt = [s * hh * 0.05, chinY - hh * 0.05]; hand = 'fist'; dirOverride = -Math.PI / 2; break;
			case 'mouth': tgt = [s * hh * 0.1, chinY - hh * 0.25]; hand = 'fist'; dirOverride = -Math.PI * 0.55; break;
			case 'wave': tgt = [s * (sw + hh * 0.5), shY - hh * 0.9 + Math.sin(time / 4) * hh * 0.06]; hand = 'open'; bend = s === 1 ? 1 : -1; dirOverride = -Math.PI / 2 + s * 0.2; break;
			case 'cross': tgt = [-s * sw * 0.55, shY + hh * 0.95]; hand = 'relax'; break;
			case 'ik': tgt = A.tgt || [s * sw, waistY]; break;
			default: { const a = 0.1 + Math.abs(swing) * 0; tgt = [sj[0] + s * Math.sin(a) * (ua + fa) * 0.995 + swing, sj[1] + Math.cos(a) * (ua + fa) * 0.995]; bend = s === 1 ? 1 : -1; }
		}
		if (A.m === 'hang' && legs.m === 'walk') {
			const ph = (legs.ph || 0) + (s === 1 ? 0 : Math.PI);
			tgt = [s * (sw + hh * 0.02) + (q ? fc : 0) * Math.sin(ph) * hh * 0.55, shY + ua + fa - hh * 0.16 - Math.abs(Math.sin(ph)) * hh * 0.08];
		}
		let el: P;
		if ((A.m === 'phone' && (pose.phoneH ?? 1.42) > 0.95) || A.m === 'clasp' || A.m === 'strap' || A.m === 'lap') {
			el = [sj[0] + s * hh * (A.m === 'strap' ? 0.14 : 0.2), sj[1] + ua * 0.95];
			tgt = reach(el, tgt, fa * 0.98, 0.01);
		} else {
			if (A.m === 'phone') bend = s === 1 ? -1 : 1;
			tgt = reach(sj, tgt, ua, fa);
			el = ik(sj, tgt, ua, fa, bend);
		}
		const dir = dirOverride ?? Math.atan2(tgt[1] - el[1], tgt[0] - el[0]);
		return {sj, el, wr: tgt, dir, hand, front, s};
	};
	const L = armJ(-1, pose.l), R = armJ(1, pose.r);
	// ── legs
	const legJ = (s: 1 | -1) => {
		const hj: P = [s * hw * 0.5 + (q ? fc * hh * 0.02 : 0), hipY + hh * 0.22];
		const th = legLen * 0.5, sh = legLen * 0.5 - footH * 0.3;
		let kn: P, an: P;
		if (legs.m === 'walk') {
			const ph = (legs.ph || 0) + (s === 1 ? 0 : Math.PI);
			const a = Math.sin(ph) * 0.42;
			const b = Math.max(0, Math.sin(ph + 1.25)) * 0.75 + 0.04;
			const dirx = q ? fc : 0;
			kn = [hj[0] + Math.sin(a) * th * dirx * 0.95 + s * hh * 0.04, hj[1] + Math.cos(a) * th];
			an = [kn[0] + Math.sin(a - b) * sh * dirx * 0.95, kn[1] + Math.cos(a - b) * sh];
		} else if (legs.m === 'sit') {
			const sp = legs.spread ?? 0.55;
			kn = [s * hw * sp + (q ? fc * hh * 0.35 : 0), hipY + hh * 0.28];
			an = [kn[0] + (q ? fc * hh * 0.05 : 0), -footH];
		} else if (legs.m === 'sitFloor') {
			kn = [s * hw * 1.6, hipY + hh * 0.05];
			an = [-s * hw * 0.45, hipY + hh * 0.3];
		} else {
			const sp = legs.spread ?? 1;
			an = [s * hw * 0.5 * sp + (q ? fc * hh * 0.04 * s : 0), -footH];
			kn = [(hj[0] + an[0]) / 2 - s * hh * 0.015, (hj[1] + an[1]) / 2];
		}
		return {hj, kn, an, s};
	};
	const LL = legJ(-1), RL = legJ(1);
	const crotchY = hipY + hh * 0.42;

	// ── drawing pieces
	const head = <g transform={`translate(${f(tx * 1.2 + lean)},${f(crownY + 60 * k)}) scale(${f(k)})`}><Head face={S.face} female={S.female} layer="front" st={{...pose.head, t: pose.head?.t ?? (q ? 0.55 * fc : 0), time}} /></g>;
	const headBack = <g transform={`translate(${f(tx * 1.2 + lean)},${f(crownY + 60 * k)}) scale(${f(k)})`}><Head face={S.face} female={S.female} layer="back" st={{...pose.head, t: pose.head?.t ?? (q ? 0.55 * fc : 0), time}} /></g>;
	const neckW = hh * (S.female ? 0.3 : 0.38);
	const neck = <g><path d={`M${f(tx - neckW / 2 + lean)} ${f(chinY - hh * 0.25)} L${f(tx - neckW / 2 * 1.05 + lean * 0.7)} ${f(shY + hh * 0.12)} L${f(tx + neckW / 2 * 1.05 + lean * 0.7)} ${f(shY + hh * 0.12)} L${f(tx + neckW / 2 + lean)} ${f(chinY - hh * 0.25)} Z`} fill={skin} stroke={INK} strokeWidth={OL} />
		<path d={`M${f(tx - neckW / 2 + lean)} ${f(chinY - hh * 0.06)} Q${f(tx + lean)} ${f(chinY + hh * 0.14)} ${f(tx + neckW / 2 + lean)} ${f(chinY - hh * 0.06)} L${f(tx + neckW / 2 + lean)} ${f(chinY - hh * 0.2)} L${f(tx - neckW / 2 + lean)} ${f(chinY - hh * 0.2)} Z`} fill={skinSh} opacity={0.7} /></g>;

	// torso outline
	const hemY = S.top === 'dress' ? -footH - hh * 0.25 : (S.top === 'blouse' || S.top === 'shirt' || (S.top === 'pajama')) ? waistY + hh * 0.05 : hipY + hh * (S.top === 'sweater' ? 0.32 : 0.24);
	const ls = lean * 0.7;
	const torsoPts: P[] = [
		[-sw + hh * 0.24 + ls, shY - hh * 0.01], [-sw + hh * 0.1 + ls, shY + hh * 0.22], [-sw * 0.9 + ls * 0.8, shY + hh * 0.85],
		[-ww * (S.female ? 0.98 : 1.02) + ls * 0.5, waistY - hh * 0.1], [-(S.top === 'blouse' || S.top === 'shirt' ? ww : hw * 1.02) + ls * 0.3, hemY],
		[(S.top === 'blouse' || S.top === 'shirt' ? ww : hw * 1.02) + ls * 0.3, hemY], [ww * (S.female ? 0.98 : 1.02) + ls * 0.5, waistY - hh * 0.1],
		[sw * 0.9 + ls * 0.8, shY + hh * 0.85], [sw - hh * 0.1 + ls, shY + hh * 0.22], [sw - hh * 0.24 + ls, shY - hh * 0.01],
		[tx + hh * 0.3 + ls, shY - hh * 0.06], [tx - hh * 0.3 + ls, shY - hh * 0.06],
	];
	const torsoD = smooth(torsoPts, true, 0.35);
	const tC = S.topC, tSh = shade(tC, -0.22), tHi = shade(tC, 0.12);
	const clipId = `t_${who}_${q ? 'q' : 'f'}`;
	const shadowSide = q ? -fc : 1;

	const torso = (() => {
		if (S.top === 'dress') {
			const skirt: P[] = [[-ww, waistY], [ww, waistY], [hw * 1.55, -footH - hh * 0.3], [hw * 0.5, -footH - hh * 0.22], [-hw * 0.5, -footH - hh * 0.22], [-hw * 1.55, -footH - hh * 0.3]];
			const bod: P[] = torsoPts.slice(0, 4).concat([[-ww, waistY + hh * 0.05], [ww, waistY + hh * 0.05]], torsoPts.slice(6));
			return <g>
				<Fill d={smooth(skirt, true, 0.2)} c={tC} />
				<path d={`M${f(hw * 0.2)} ${f(waistY + hh * 0.3)} L${f(hw * 0.5)} ${f(-footH - hh * 0.4)} M${f(-hw * 0.5)} ${f(waistY + hh * 0.4)} L${f(-hw * 1.0)} ${f(-footH - hh * 0.45)} M${f(hw * 0.9)} ${f(waistY + hh * 0.5)} L${f(hw * 1.3)} ${f(-footH - hh * 0.4)}`} stroke={tSh} strokeWidth={2} fill="none" />
				<path d={`M${f(shadowSide * hw * 0.6)} ${f(waistY)} L${f(shadowSide * ww)} ${f(waistY)} L${f(shadowSide * hw * 1.55)} ${f(-footH - hh * 0.3)} L${f(shadowSide * hw * 0.9)} ${f(-footH - hh * 0.25)} Z`} fill={tSh} opacity={0.5} />
				<Fill d={smooth(bod, true, 0.35)} c={tC} />
				<path d={`M${f(-ww)} ${f(waistY + hh * 0.03)} L${f(ww)} ${f(waistY + hh * 0.03)}`} stroke={tSh} strokeWidth={4} />
				{[0, 1, 2, 3].map((i) => <circle key={i} cx={tx} cy={shY + hh * (0.25 + i * 0.28)} r={hh * 0.035} fill={shade(tC, 0.4)} stroke={INK} strokeWidth={1} />)}
				<path d={`M${f(tx - hh * 0.28)} ${f(shY - hh * 0.04)} Q${f(tx)} ${f(shY + hh * 0.22)} ${f(tx + hh * 0.28)} ${f(shY - hh * 0.04)}`} stroke={INK} strokeWidth={2} fill="none" />
			</g>;
		}
		const clip = <defs><clipPath id={clipId}><path d={torsoD} /></clipPath></defs>;
		const shadowD = `M${f(shadowSide * sw * 0.35)} ${f(shY - hh)} Q${f(shadowSide * sw * 0.55)} ${f(waistY)} ${f(shadowSide * hw * 0.45)} ${f(hemY + hh)} L${f(shadowSide * sw * 2)} ${f(hemY + hh)} L${f(shadowSide * sw * 2)} ${f(shY - hh)} Z`;
		let inner: React.ReactNode = null;
		if (S.top === 'openShirt' || S.top === 'jacket') {
			const open = S.top === 'jacket' ? 0.3 : 0.36;
			inner = <g>
				<path d={`M${f(tx - hh * open)} ${f(shY - hh * 0.05)} L${f(tx - hh * open * 0.8)} ${f(hemY)} L${f(tx + hh * open * 0.8)} ${f(hemY)} L${f(tx + hh * open)} ${f(shY - hh * 0.05)} Z`} fill={S.top2} />
				<path d={`M${f(tx - hh * 0.26)} ${f(shY - hh * 0.05)} Q${f(tx)} ${f(shY + hh * 0.16)} ${f(tx + hh * 0.26)} ${f(shY - hh * 0.05)}`} stroke={shade(S.top2 || '#fff', -0.25)} strokeWidth={2} fill="none" />
			</g>;
		}
		return <g>
			{clip}
			<path d={torsoD} fill={tC} />
			<g clipPath={`url(#${clipId})`}>
				{inner}
				<path d={shadowD} fill={tSh} opacity={0.55} />
				{S.top === 'sweater' && <g><path d={`M${f(-hw * 1.1)} ${f(hemY - hh * 0.14)} L${f(hw * 1.1)} ${f(hemY - hh * 0.14)}`} stroke={tSh} strokeWidth={2} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${f(-hw + i * hw * 0.18)} ${f(hemY - hh * 0.13)} l0 ${f(hh * 0.12)}`} stroke={tSh} strokeWidth={1.2} />)}
					<path d={`M${f(-sw * 0.6)} ${f(shY + hh * 0.9)} Q${f(0)} ${f(shY + hh * 1.1)} ${f(sw * 0.3)} ${f(shY + hh * 0.85)}`} stroke={tSh} strokeWidth={1.6} fill="none" /></g>}
				{S.top === 'tee' && <path d={`M${f(-sw * 0.5)} ${f(waistY)} Q${f(-sw * 0.1)} ${f(waistY + hh * 0.18)} ${f(sw * 0.2)} ${f(waistY + hh * 0.05)}`} stroke={tSh} strokeWidth={1.6} fill="none" />}
			</g>
			<path d={torsoD} fill="none" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
			{/* collars / plackets */}
			{S.top === 'tee' && <path d={`M${f(tx - hh * 0.26 + ls)} ${f(shY - hh * 0.05)} Q${f(tx + ls)} ${f(shY + hh * 0.2)} ${f(tx + hh * 0.26 + ls)} ${f(shY - hh * 0.05)}`} stroke={INK} strokeWidth={2.2} fill={skin} />}
			{S.top === 'sweater' && <g><path d={`M${f(tx - hh * 0.27)} ${f(shY - hh * 0.06)} Q${f(tx)} ${f(shY + hh * 0.2)} ${f(tx + hh * 0.27)} ${f(shY - hh * 0.06)}`} stroke={INK} strokeWidth={2.2} fill={skin} />
				<path d={`M${f(tx - hh * 0.32)} ${f(shY - hh * 0.05)} Q${f(tx)} ${f(shY + hh * 0.28)} ${f(tx + hh * 0.32)} ${f(shY - hh * 0.05)}`} stroke={tSh} strokeWidth={4} fill="none" /></g>}
			{(S.top === 'blouse' || S.top === 'shirt' || S.top === 'pajama') && <g>
				<path d={`M${f(tx - hh * 0.2)} ${f(shY - hh * 0.04)} L${f(tx)} ${f(shY + hh * 0.3)} L${f(tx + hh * 0.2)} ${f(shY - hh * 0.04)} Z`} fill={skin} stroke={INK} strokeWidth={2} />
				<path d={`M${f(tx - hh * 0.32)} ${f(shY - hh * 0.07)} L${f(tx - hh * 0.06)} ${f(shY + hh * 0.34)} L${f(tx - hh * 0.36)} ${f(shY + hh * 0.2)} Z`} fill={tHi} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
				<path d={`M${f(tx + hh * 0.32)} ${f(shY - hh * 0.07)} L${f(tx + hh * 0.06)} ${f(shY + hh * 0.34)} L${f(tx + hh * 0.36)} ${f(shY + hh * 0.2)} Z`} fill={tHi} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
				<path d={`M${f(tx)} ${f(shY + hh * 0.32)} L${f(tx)} ${f(hemY)}`} stroke={tSh} strokeWidth={1.8} />
				{[0, 1, 2].map((i) => <circle key={i} cx={tx + hh * 0.04} cy={shY + hh * (0.55 + i * 0.32)} r={hh * 0.03} fill={tHi} stroke={INK} strokeWidth={0.9} />)}
				{S.top === 'shirt' && <path d={`M${f(tx - sw * 0.62)} ${f(shY + hh * 0.42)} l${f(hh * 0.3)} 0 l0 ${f(hh * 0.3)} l${f(-hh * 0.3)} 0 Z`} fill="none" stroke={tSh} strokeWidth={1.8} />}
			</g>}
			{S.top === 'openShirt' && <g>
				<path d={`M${f(tx - hh * 0.36)} ${f(shY - hh * 0.07)} L${f(tx - hh * 0.2)} ${f(shY + hh * 0.42)} L${f(tx - hh * 0.3)} ${f(hemY)}`} stroke={INK} strokeWidth={2.2} fill="none" />
				<path d={`M${f(tx + hh * 0.36)} ${f(shY - hh * 0.07)} L${f(tx + hh * 0.2)} ${f(shY + hh * 0.42)} L${f(tx + hh * 0.3)} ${f(hemY)}`} stroke={INK} strokeWidth={2.2} fill="none" />
				<path d={`M${f(tx - hh * 0.38)} ${f(shY - hh * 0.08)} L${f(tx - hh * 0.2)} ${f(shY + hh * 0.42)} L${f(tx - hh * 0.5)} ${f(shY + hh * 0.24)} Z M${f(tx + hh * 0.38)} ${f(shY - hh * 0.08)} L${f(tx + hh * 0.2)} ${f(shY + hh * 0.42)} L${f(tx + hh * 0.5)} ${f(shY + hh * 0.24)} Z`} fill={tHi} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
			</g>}
			{S.top === 'jacket' && <g>
				<path d={`M${f(tx - hh * 0.3)} ${f(shY - hh * 0.06)} L${f(tx - hh * 0.24)} ${f(hemY)} M${f(tx + hh * 0.3)} ${f(shY - hh * 0.06)} L${f(tx + hh * 0.24)} ${f(hemY)}`} stroke={INK} strokeWidth={2.2} fill="none" />
				<path d={`M${f(tx - hh * 0.42)} ${f(shY - hh * 0.12)} Q${f(tx)} ${f(shY - hh * 0.22)} ${f(tx + hh * 0.42)} ${f(shY - hh * 0.12)} L${f(tx + hh * 0.3)} ${f(shY + hh * 0.04)} Q${f(tx)} ${f(shY - hh * 0.06)} ${f(tx - hh * 0.3)} ${f(shY + hh * 0.04)} Z`} fill={tHi} stroke={INK} strokeWidth={2} />
				<path d={`M${f(-sw * 0.7)} ${f(hemY - hh * 0.12)} L${f(sw * 0.7)} ${f(hemY - hh * 0.12)}`} stroke={tSh} strokeWidth={2.4} />
				<path d={`M${f(-sw * 0.62)} ${f(waistY - hh * 0.1)} l${f(hh * 0.25)} ${f(hh * 0.05)} M${f(sw * 0.62)} ${f(waistY - hh * 0.1)} l${f(-hh * 0.25)} ${f(hh * 0.05)}`} stroke={INK} strokeWidth={1.8} />
			</g>}
			{S.belt && <g><rect x={-ww - 1} y={waistY - hh * 0.03} width={ww * 2 + 2} height={hh * 0.08} fill={S.belt} stroke={INK} strokeWidth={1.6} />
				<rect x={tx - hh * 0.06} y={waistY - hh * 0.04} width={hh * 0.12} height={hh * 0.1} rx={1} fill="none" stroke="#c9a24a" strokeWidth={1.8} /></g>}
			{S.pack && <g>
				<path d={`M${f(-sw * 0.55)} ${f(shY - hh * 0.02)} Q${f(-sw * 0.5)} ${f(shY + hh * 0.6)} ${f(-sw * 0.62)} ${f(shY + hh * 1.0)}`} stroke={shade(S.pack, -0.25)} strokeWidth={hh * 0.12} fill="none" strokeLinecap="round" />
				<path d={`M${f(sw * 0.55)} ${f(shY - hh * 0.02)} Q${f(sw * 0.5)} ${f(shY + hh * 0.6)} ${f(sw * 0.62)} ${f(shY + hh * 1.0)}`} stroke={shade(S.pack, -0.25)} strokeWidth={hh * 0.12} fill="none" strokeLinecap="round" />
			</g>}
		</g>;
	})();

	// sleeves & arms
	const sleeve = (A: ReturnType<typeof armJ>, pass: 'back' | 'front' | 'full' = 'full') => {
		const {sj, el, wr, dir, hand, s} = A;
		const tc = S.topC;
		const longSl0 = S.top === 'sweater' || S.top === 'jacket' || S.top === 'pajama';
		const rolled0 = S.top === 'blouse' || S.top === 'shirt' || S.top === 'openShirt' || S.top === 'dress';
		const slW0 = hh * (S.top === 'sweater' ? 0.46 : 0.42);
		const longSl = S.top === 'sweater' || S.top === 'jacket' || S.top === 'pajama';
		const rolled = S.top === 'blouse' || S.top === 'shirt' || S.top === 'openShirt' || S.top === 'dress';
		const aw = hh * (S.female ? 0.25 : 0.3);
		const parts: React.ReactNode[] = [];
		const SL = (key: string, mk: (m: 'closed' | 'cap' | 'open') => string, c: string) => {
			if (pass === 'back' || pass === 'full') parts.push(<Fill key={key} d={mk('cap')} c={c} />);
			else { parts.push(<path key={key} d={mk('closed')} fill={c} />); parts.push(<path key={key + 'o'} d={mk('open')} fill="none" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />); }
		};
		if (pass === 'back') {
			if (longSl0) SL('s', (m) => limb(sj, el, wr, slW0, slW0 * 0.86, slW0 * 0.72, m), tc);
			else if (rolled0) SL('s', (m) => limb(sj, el, add(el, mul(sub(wr, el), 0.2)), slW0, slW0 * 0.86, slW0 * 0.8, m), tc);
			else SL('s', (m) => seg(sj, add(sj, mul(sub(el, sj), 0.5)), slW0, slW0 * 0.9, false, m), tc);
			return <g key={'b' + s}>{parts}</g>;
		}
		// skin arm
		if (!longSl) parts.push(<Fill key="a" d={limb(sj, el, wr, aw * 1.15, aw * 0.95, aw * 0.78)} c={skin} />);
		const slW = hh * (S.top === 'sweater' ? 0.46 : 0.42);
		if (longSl) {
			const cuff = add(wr, mul(norm(sub(el, wr)), hh * 0.04));
			SL('s', (m) => limb(sj, el, cuff, slW, slW * 0.86, slW * 0.72, m, true), tc);
			parts.push(<path key="c" d={seg(add(cuff, mul(norm(sub(el, wr)), hh * 0.1)), cuff, slW * 0.74, slW * 0.72, false)} fill={shade(tc, -0.12)} stroke={INK} strokeWidth={1.8} />);
		} else if (rolled) {
			const m = add(el, mul(sub(wr, el), S.top === 'dress' ? 0.15 : 0.28));
			SL('s', (mm) => limb(sj, el, m, slW, slW * 0.86, slW * 0.8, mm, true), tc);
			parts.push(<path key="r" d={seg(add(m, mul(norm(sub(el, m)), hh * 0.14)), m, slW * 0.86, slW * 0.84, false)} fill={shade(tc, 0.1)} stroke={INK} strokeWidth={1.8} />);
		} else {
			const m = add(sj, mul(sub(el, sj), 0.5));
			SL('s', (mm) => seg(sj, m, slW, slW * 0.9, false, mm), tc);
		}
		// fold shading on sleeve
		parts.push(<path key="f" d={`M${pt(add(el, [s * 2, -hh * 0.05]))} q${f(s * hh * 0.06)} ${f(hh * 0.04)} ${f(s * hh * 0.02)} ${f(hh * 0.1)}`} stroke={shade(tc, -0.3)} strokeWidth={1.4} fill="none" />);
		if (S.watch && s === -1) parts.push(<path key="w" d={seg(add(wr, mul(norm(sub(el, wr)), hh * 0.12)), add(wr, mul(norm(sub(el, wr)), hh * 0.05)), aw * 0.9, aw * 0.88, false)} fill="#2a2a2e" stroke={INK} strokeWidth={1.2} />);
		parts.push(<Hand key="h" w={wr} dir={dir} u={hu} side={s === 1 ? 1 : -1} pose={hand} skin={skin} />);
		if (hand === 'hidden') { const a = add(wr, [-s * hh * 0.2, -hh * 0.12]), b = add(wr, [s * hh * 0.16, -hh * 0.02]); parts.push(<g key="p"><path d={`M${pt(a)} L${pt(b)} L${pt(add(b, [0, hh * 0.3]))} L${pt(add(a, [0, hh * 0.34]))} Z`} fill={S.botC} /><path d={`M${pt(a)} Q${pt(add(wr, [0, -hh * 0.02]))} ${pt(b)}`} stroke={INK} strokeWidth={2} fill="none" /></g>); }
		return <g key={s}>{parts}</g>;
	};

	// legs/trousers
	const bc = S.botC, bSh = shade(bc, -0.22);
	const legW = S.bottom === 'wide' ? [0.6, 0.56, 0.62] : S.bottom === 'cargo' ? [0.56, 0.44, 0.38] : S.bottom === 'jeans' ? [0.5, 0.36, 0.32] : [0.52, 0.42, 0.36];
	const legOut = (G: ReturnType<typeof legJ>) => { const d = norm(sub(G.kn, G.hj)); const n: P = [-d[1], d[0]]; const t = (hipY + hh * 0.6 - G.hj[1]) / (G.kn[1] - G.hj[1] || 1); const w = (legW[0] + (legW[1] - legW[0]) * t) * hh * qs / 2; const c: P = [G.hj[0] + (G.kn[0] - G.hj[0]) * t, 0]; return c[0] + G.s * Math.abs(n[0]) * w; };
	const legPath = (G: ReturnType<typeof legJ>) => limb(G.hj, G.kn, G.an, legW[0] * hh * qs, legW[1] * hh * qs, legW[2] * hh * qs, 'closed', true);
	const shoe = (G: ReturnType<typeof legJ>) => {
		const a = G.an;
		const dirx = q || legs.m === 'walk' ? fc : 0;
		const sl = hh * (S.kid ? 0.42 : 0.5), sh = hh * 0.18;
		const toe = dirx === 0 ? G.s * hh * 0.06 : dirx * sl * 0.95;
		const sc = S.shoeC;
		const d = dirx === 0
			? `M${f(a[0] - sl * 0.3 + toe * 0.3)} ${f(a[1] - sh * 0.35)} Q${f(a[0] - sl * 0.56 + toe)} ${f(a[1] + footH * 0.2)} ${f(a[0] - sl * 0.52 + toe)} ${f(a[1] + footH)} L${f(a[0] + sl * 0.52 + toe)} ${f(a[1] + footH)} Q${f(a[0] + sl * 0.56 + toe)} ${f(a[1] + footH * 0.2)} ${f(a[0] + sl * 0.3 + toe * 0.3)} ${f(a[1] - sh * 0.35)} Z`
			: `M${f(a[0] - dirx * sl * 0.35)} ${f(a[1] - sh * 0.5)} L${f(a[0] - dirx * sl * 0.38)} ${f(a[1] + footH)} L${f(a[0] + toe)} ${f(a[1] + footH)} Q${f(a[0] + toe + dirx * sl * 0.15)} ${f(a[1] + footH * 0.4)} ${f(a[0] + toe * 0.55)} ${f(a[1] - sh * 0.1)} Z`;
		return <g key={`s${G.s}`}><Fill d={d} c={sc} />
			{S.shoe === 'sneaker' && <path d={dirx === 0 ? `M${f(a[0] - sl * 0.52)} ${f(a[1] + footH * 0.7)} L${f(a[0] + sl * 0.52)} ${f(a[1] + footH * 0.7)}` : `M${f(a[0] - dirx * sl * 0.38)} ${f(a[1] + footH * 0.7)} L${f(a[0] + toe + dirx * 2)} ${f(a[1] + footH * 0.7)}`} stroke={shade(sc, -0.25)} strokeWidth={2} />}
		</g>;
	};
	const trousers = S.bottom === 'none' ? null : <g>
		{[LL, RL].map((G) => <Fill key={G.s} d={legPath(G)} c={bc} />)}
		{!sitting && <path d={`M${f(-hw * 1.02)} ${f(waistY - hh * 0.02)} L${f(hw * 1.02)} ${f(waistY - hh * 0.02)} L${f(legOut(RL))} ${f(hipY + hh * 0.6)} L${f(RL.hj[0] - legW[0] * hh * qs * 0.3)} ${f(hipY + hh * 0.6)} L${f(0)} ${f(crotchY)} L${f(LL.hj[0] + legW[0] * hh * qs * 0.3)} ${f(hipY + hh * 0.6)} L${f(legOut(LL))} ${f(hipY + hh * 0.6)} Z`} fill={bc} />}
		{sitting && <path d={`M${f(-hw * 1.05)} ${f(waistY - hh * 0.02)} L${f(hw * 1.05)} ${f(waistY - hh * 0.02)} L${f(hw * 1.1)} ${f(hipY + hh * 0.3)} L${f(-hw * 1.1)} ${f(hipY + hh * 0.3)} Z`} fill={bc} />}
		<path d={sitting ? `M${f(-hw * 1.05)} ${f(waistY - hh * 0.02)} L${f(-hw * 1.1)} ${f(hipY + hh * 0.3)} M${f(hw * 1.05)} ${f(waistY - hh * 0.02)} L${f(hw * 1.1)} ${f(hipY + hh * 0.3)}` : `M${f(-hw * 1.02)} ${f(waistY - hh * 0.02)} L${f(legOut(LL))} ${f(hipY + hh * 0.6)} M${f(hw * 1.02)} ${f(waistY - hh * 0.02)} L${f(legOut(RL))} ${f(hipY + hh * 0.6)}`} stroke={INK} strokeWidth={OL} fill="none" />
		{!sitting && <path d={`M0 ${f(waistY + hh * 0.1)} L0 ${f(crotchY)}`} stroke={bSh} strokeWidth={1.8} />}
		{[LL, RL].map((G) => <path key={`k${G.s}`} d={`M${pt(add(G.kn, [-hh * 0.08, -hh * 0.04]))} q${f(hh * 0.08)} ${f(hh * 0.05)} ${f(hh * 0.16)} 0`} stroke={bSh} strokeWidth={1.5} fill="none" />)}
		{S.bottom === 'cargo' && [LL, RL].map((G) => <rect key={`p${G.s}`} x={(G.hj[0] + G.kn[0]) / 2 + G.s * hh * 0.08 - hh * 0.12} y={(G.hj[1] + G.kn[1]) / 2} width={hh * 0.24} height={hh * 0.3} rx={2} fill={shade(bc, 0.06)} stroke={INK} strokeWidth={1.6} />)}
		{S.bottom === 'jeans' && <path d={`M${f(-hw * 0.9)} ${f(waistY + hh * 0.08)} Q${f(-hw * 0.6)} ${f(waistY + hh * 0.22)} ${f(-hw * 0.35)} ${f(waistY + hh * 0.06)} M${f(hw * 0.9)} ${f(waistY + hh * 0.08)} Q${f(hw * 0.6)} ${f(waistY + hh * 0.22)} ${f(hw * 0.35)} ${f(waistY + hh * 0.06)}`} stroke={bSh} strokeWidth={1.6} fill="none" />}
	</g>;
	const legsSkin = S.bottom === 'none' ? <g>{[LL, RL].map((G) => <Fill key={G.s} d={seg(add(G.an, [0, -hh * 0.5]), G.an, hh * 0.2, hh * 0.16)} c={skin} />)}</g> : null;

	const packBack = S.pack ? <path d={smooth([[-sw * 0.95, shY + hh * 0.05], [sw * 0.95, shY + hh * 0.05], [sw * 1.08, waistY + hh * 0.1], [-sw * 1.08, waistY + hh * 0.1]], true, 0.35)} fill={S.pack} stroke={INK} strokeWidth={OL} /> : null;
	const front = (A: ReturnType<typeof armJ>) => A.front;
	return (<g>
		{headBack}
		{packBack}
		{[L, R].filter((a) => !front(a)).map((a) => sleeve(a, 'full'))}
		{legsSkin}
		{trousers}
		{[LL, RL].map(shoe)}
		{[L, R].filter(front).map((a) => sleeve(a, 'back'))}
		{neck}
		{torso}
		{head}
		{pose.phone && <Phone c={[tx, shY + hh * ((pose.phoneH ?? 1.42) - 0.12)]} s={hh / 70} rot={q ? fc * 8 : 0} lit={pose.phoneLit ?? 1} back />}
		{[L, R].filter(front).map((a) => sleeve(a, 'front'))}
	</g>);
};

/* Character placed in a scene */
export const Char: React.FC<{who: Who; x: number; y: number; s?: number; flip?: boolean; pose?: Pose; time?: number; style?: React.CSSProperties}> = ({who, x, y, s = 1, flip, pose, time = 0}) => (
	<g transform={`translate(${f(x)},${f(y)}) scale(${flip ? -s : s},${s})`}><Body who={who} pose={pose} time={time} /></g>
);
export const headUnit = (who: Who) => CAST[who].H / CAST[who].heads;
