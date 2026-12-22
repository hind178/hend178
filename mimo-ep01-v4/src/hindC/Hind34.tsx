import React from 'react';
// @ts-ignore
import {HIND} from './parts.js';
// @ts-ignore
import {hairDefs, strand, smoothOpen, sample} from './hairAdult.js';
import {Seg} from '../kit';

/*
 * Adult Hind, three-quarter view (turned toward the viewer's right), waist-up.
 * Same identity and drawing code as the approved front design: Hind's own eye drawing, gradients,
 * cream hijab with the woven-border fringe, burgundy cable cardigan, cream blouse.
 * Local units: head centre ≈ (566,300); near shoulder (392,560); far shoulder (652,552); waist at y≈1160.
 */
const C = HIND.C;
/** «Mimo» YouTube cut: Hind without hijab — long wavy brown hair, side part (set false for the original look) */
export const HAIR34 = true;
const HA = {base: '#4b2c1b', light: '#8a5634', dark: '#2a160c', line: '#1f1008'};
const H = (html: string) => <g dangerouslySetInnerHTML={{__html: html}} />;
const CAP34 = 'M 472,330 C 458,232 470,150 532,114 C 602,102 672,150 682,250 C 684,282 676,302 664,312 C 660,266 646,232 622,212 C 598,204 562,206 532,216 C 508,226 492,252 484,330 Z';
const HAIR34_FRONT = [
	strand([[480,250],[462,330],[460,420],[470,510],[460,610],[470,720]], 30, 46, {amp: 13, freq: 2.2, ph: 0.4, fill: 'url(#hA)'}),
	strand([[494,240],[478,330],[478,420],[490,510],[484,620],[494,730]], 24, 38, {amp: 15, freq: 2.0, ph: 2.0, fill: 'url(#hAl)'}),
	strand([[470,280],[452,350],[446,440],[446,540],[456,640]], 22, 30, {amp: 10, freq: 2.4, ph: 3.4, fill: 'url(#hAd)'}),
	strand([[664,300],[674,370],[672,450],[678,520]], 20, 26, {amp: 7, freq: 1.8, ph: 1.0, fill: 'url(#hA)'}),
].join('');
const HAIR34_CAP = `<path d="${CAP34}" fill="url(#hA)" stroke="${HA.line}" stroke-width="1.8"/><path d="${CAP34}" fill="url(#hAs)"/>` +
	[[[600,206],[620,160],[660,170]], [[580,206],[570,150],[530,122]], [[560,210],[520,170],[480,180]], [[620,214],[656,230],[676,280]]].map((cl) => `<path d="${smoothOpen(sample(cl, 8))}" fill="none" stroke="${HA.dark}" stroke-width="1.8" opacity="0.5" stroke-linecap="round"/>`).join('') +
	strand([[606,200],[570,212],[532,236],[500,272],[486,318]], 26, 18, {amp: 3, freq: 1, ph: 0, fill: 'url(#hAl)'});
const HAIR34_BACK = [
	strand([[440,330],[410,480],[396,640],[404,800],[396,890]], 70, 88, {amp: 15, freq: 2.2, ph: 0.6, fill: 'url(#hAd)'}),
	strand([[650,330],[682,480],[694,640],[688,800]], 64, 80, {amp: 14, freq: 2.3, ph: 2.6, fill: 'url(#hAd)'}),
].join('');
const DEFS = HIND.defs();
const CARD = '#7b2232', CARD_SH = '#5a1622', CARD_DEEP = '#3f0d17', CARD_LINE = '#2c0810', CARD_HI = '#9c3c4d';

export type Pose34 = {
	t: number;
	gx?: number; gy?: number; // gaze
	blink?: number; // 1 open
	happyEyes?: number; // 0..1 eyes closed in a smile
	smile?: number; laugh?: number; // laugh opens the mouth
	browUp?: number; browIn?: number;
	headTilt?: number; // + tilts toward her far shoulder (viewer right)
	near?: [number, number, number]; // her right arm (viewer left): [shoulder, elbow, wrist] degrees
	far?: [number, number, number]; // her left arm (viewer right)
	nearHand?: 'relaxed' | 'flat' | 'offer';
	farHand?: 'relaxed' | 'flat' | 'offer';
	farInFront?: boolean;
	breathe?: number;
};
export const LIMB = {upper: 230, fore: 205};
export const SHOULDER_NEAR = [392, 560], SHOULDER_FAR = [652, 552];

/* ---------- hands (wrist at origin, pointing +y) ---------- */
const nail = (x: number, y: number, r = 4) => <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill="#fbe1d8" stroke={C.skinShade} strokeWidth={0.7} />;
const Hand: React.FC<{kind: 'relaxed' | 'flat' | 'offer'}> = ({kind}) => {
	if (kind === 'offer') return (
		// side view, palm up, fingers softly curled at the tips; thumb on top (local +x)
		<g transform="rotate(90)">
			<path d="M -4,-14 C 24,-17 56,-16 84,-13 C 98,-12 108,-6 106,2 C 104,9 94,12 76,12 C 50,14 22,15 -4,14 Z" fill="url(#handGrad)" stroke={C.skinLine} strokeWidth={1.4} />
			<path d="M 56,-14 C 70,-16 84,-14 92,-8 M 60,12 C 74,12 86,10 96,6" stroke={C.skinShade} strokeWidth={1.4} fill="none" />
			<path d="M 70,-12 L 98,-6 M 66,-4 L 100,-1 M 66,4 L 98,5" stroke={C.skinShade} strokeWidth={1.1} opacity={0.7} />
			<path d="M 14,-14 C 26,-30 46,-34 58,-28 C 62,-22 52,-17 36,-15 Z" fill={C.skin} stroke={C.skinLine} strokeWidth={1.3} />
			{nail(102, -1, 3.2)}
			<path d="M 10,-6 C 30,-8 54,-8 70,-6" stroke="#fff4ec" strokeWidth={4} opacity={0.5} fill="none" />
		</g>
	);
	if (kind === 'flat') return (
		// back of the hand, fingers together and gently extended (stroking)
		<g>
			<path d="M -22,0 C -26,18 -27,36 -25,52 C -24,70 -22,88 -16,104 C -12,112 -4,116 4,114 C 12,112 18,104 20,94 C 23,78 24,58 24,40 C 25,24 24,10 22,0 Z" fill="url(#handGrad)" stroke={C.skinLine} strokeWidth={1.4} />
			<path d="M -12,58 C -11,76 -9,92 -6,108 M -1,58 C 0,78 1,94 3,112 M 10,56 C 11,74 12,88 13,102" stroke={C.skinShade} strokeWidth={1.4} fill="none" />
			<g fill={C.skinLight} opacity={0.8}><ellipse cx={-14} cy={50} rx={4} ry={2.6} /><ellipse cx={-3} cy={51} rx={4} ry={2.6} /><ellipse cx={8} cy={50} rx={4} ry={2.6} /></g>
			<path d="M 20,12 C 32,24 36,40 33,54 C 31,60 26,62 22,58 C 21,46 19,30 16,20 Z" fill={C.skin} stroke={C.skinLine} strokeWidth={1.3} />
			{nail(-10, 104, 3.4)}{nail(1, 108, 3.6)}{nail(12, 99, 3.2)}
		</g>
	);
	// relaxed (the approved generator's hand, slightly larger)
	return (
		<g transform="scale(1.22)">
			<path d="M-19,0 C-21,18 -22,36 -21,50 C-21,62 -19,74 -15,84 C-12,92 -6,98 0,100 C6,100 10,96 12,90 C14,84 14,76 15,68 C16,60 17,52 18,44 C19,30 19,14 18,0 Z" fill="url(#handGrad)" stroke={C.skinLine} strokeWidth={1.2} />
			<path d="M-11,56 C-11,70 -9,84 -6,95 M-2,56 C-1,70 1,84 3,97 M7,54 C8,66 9,78 10,90" stroke={C.skinShade} strokeWidth={1.4} fill="none" strokeLinecap="round" />
			<path d="M12,12 C21,22 25,36 23,50 C22,58 18,62 14,59 C12,50 10,38 8,26 Z" fill={C.skin} stroke={C.skinLine} strokeWidth={1.1} />
			{nail(-10, 88, 2.4)}{nail(0, 93, 2.6)}
		</g>
	);
};

/* ---------- an arm: ONE continuous anatomical outline (no ball joints) ---------- */
const rotv = (p: number[], deg: number) => {const r = (deg * Math.PI) / 180; return [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)];};
const f1 = (n: number) => n.toFixed(1);
const Arm: React.FC<{a: [number, number, number]; hand: 'relaxed' | 'flat' | 'offer'; far?: boolean}> = ({a, hand, far}) => {
	const E = rotv([0, LIMB.upper], a[0]);
	const d2 = rotv([0, 1], a[0] + a[1]);
	const W = [E[0] + d2[0] * LIMB.fore, E[1] + d2[1] * LIMB.fore];
	const d1 = rotv([0, 1], a[0]);
	const n1 = [-d1[1], d1[0]], n2 = [-d2[1], d2[0]];
	let nE = [n1[0] + n2[0], n1[1] + n2[1]]; const ln = Math.hypot(nE[0], nE[1]) || 1; nE = [nE[0] / ln, nE[1] / ln];
	const bend = Math.abs(((a[1] % 360) + 540) % 360 - 180); // 180 = straight
	const elbowW = 33 / Math.max(0.55, Math.sin((bend * Math.PI) / 360)); // keep sleeve thickness through the bend
	const side = (k: number) => {
		// shoulder (puffy knit sleeve) -> elbow (smooth) -> wrist
		const s0 = [n1[0] * 46 * k, n1[1] * 46 * k];
		const s1 = [d1[0] * LIMB.upper * 0.45 + n1[0] * 44 * k, d1[1] * LIMB.upper * 0.45 + n1[1] * 44 * k];
		const e = [E[0] + nE[0] * Math.min(elbowW, 60) * k, E[1] + nE[1] * Math.min(elbowW, 60) * k];
		const w0 = [E[0] + d2[0] * LIMB.fore * 0.5 + n2[0] * 31 * k, E[1] + d2[1] * LIMB.fore * 0.5 + n2[1] * 31 * k];
		const w = [W[0] + n2[0] * 28 * k, W[1] + n2[1] * 28 * k];
		return {s0, s1, e, w0, w};
	};
	const L = side(1), Rr = side(-1);
	const outline = `M ${f1(L.s0[0])},${f1(L.s0[1])} Q ${f1(L.s1[0])},${f1(L.s1[1])} ${f1((L.s1[0] + L.e[0]) / 2)},${f1((L.s1[1] + L.e[1]) / 2)} Q ${f1(L.e[0])},${f1(L.e[1])} ${f1((L.e[0] + L.w0[0]) / 2)},${f1((L.e[1] + L.w0[1]) / 2)} Q ${f1(L.w0[0])},${f1(L.w0[1])} ${f1(L.w[0])},${f1(L.w[1])}
		L ${f1(Rr.w[0])},${f1(Rr.w[1])} Q ${f1(Rr.w0[0])},${f1(Rr.w0[1])} ${f1((Rr.e[0] + Rr.w0[0]) / 2)},${f1((Rr.e[1] + Rr.w0[1]) / 2)} Q ${f1(Rr.e[0])},${f1(Rr.e[1])} ${f1((Rr.s1[0] + Rr.e[0]) / 2)},${f1((Rr.s1[1] + Rr.e[1]) / 2)} Q ${f1(Rr.s1[0])},${f1(Rr.s1[1])} ${f1(Rr.s0[0])},${f1(Rr.s0[1])}
		C ${f1(Rr.s0[0] - d1[0] * 40)},${f1(Rr.s0[1] - d1[1] * 40)} ${f1(L.s0[0] - d1[0] * 40)},${f1(L.s0[1] - d1[1] * 40)} ${f1(L.s0[0])},${f1(L.s0[1])} Z`;
	const inner = bend < 150 ? (((a[1] % 360) + 360) % 360 < 180 ? Rr : L) : null; // crease on the inside of the bend
	const ang2 = a[0] + a[1];
	const id = far ? 'armF' : 'armN';
	return (
		<g>
			<path d={outline} fill={far ? 'url(#h34SleeveFar)' : 'url(#h34Sleeve)'} stroke={CARD_LINE} strokeWidth={2.2} strokeLinejoin="round" />
			<clipPath id={`${id}c`}><path d={outline} /></clipPath>
			<g clipPath={`url(#${id}c)`} fill="none" strokeLinecap="round">
				<rect x={-400} y={-400} width={800} height={800} fill="url(#knit)" opacity={0.45} />
				<path d={`M ${f1(L.s0[0] * 0.4)},${f1(L.s0[1] * 0.4 + 20)} Q ${f1(L.s1[0] * 0.6)},${f1(L.s1[1] * 0.6)} ${f1(E[0] + nE[0] * 14)},${f1(E[1] + nE[1] * 14)} Q ${f1(L.w0[0] * 0.5 + W[0] * 0.5 - n2[0] * 6)},${f1(L.w0[1] * 0.5 + W[1] * 0.5 - n2[1] * 6)} ${f1(W[0] + n2[0] * 12)},${f1(W[1] + n2[1] * 12)}`} stroke={CARD_HI} strokeWidth={9} opacity={0.45} />
				<path d={`M ${f1(Rr.s1[0])},${f1(Rr.s1[1])} Q ${f1(Rr.e[0])},${f1(Rr.e[1])} ${f1(Rr.w[0])},${f1(Rr.w[1])}`} stroke={CARD_DEEP} strokeWidth={16} opacity={0.35} />
				{inner && <path d={`M ${f1(E[0] - d1[0] * 28 + (inner.e[0] - E[0]) * 0.5)},${f1(E[1] - d1[1] * 28 + (inner.e[1] - E[1]) * 0.5)} Q ${f1(E[0])},${f1(E[1])} ${f1(E[0] + d2[0] * 28 + (inner.e[0] - E[0]) * 0.5)},${f1(E[1] + d2[1] * 28 + (inner.e[1] - E[1]) * 0.5)}`} stroke={CARD_DEEP} strokeWidth={2.6} opacity={0.6} />}
			</g>
			<g transform={`translate(${f1(W[0])},${f1(W[1])}) rotate(${ang2})`}>
				<rect x={-30} y={-26} width={60} height={34} rx={10} fill={CARD_SH} stroke={CARD_LINE} strokeWidth={1.8} />
				{Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-24 + i * 7},-24 L ${-24 + i * 7},6`} stroke={CARD_DEEP} strokeWidth={1.2} opacity={0.7} />)}
				<g transform={`rotate(${a[2]}) translate(0,4)`}><Hand kind={hand} /></g>
			</g>
		</g>
	);
};

/* forward kinematics in local space: palm centre of an arm */
const R = (p: number[], deg: number) => {const a = (deg * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];};
export const handPoint = (side: 'near' | 'far', a: [number, number, number], reach = 70) => {
	const sh = side === 'near' ? SHOULDER_NEAR : SHOULDER_FAR;
	const elbow = R([0, LIMB.upper], a[0]);
	const wrist = R([0, LIMB.fore], a[0] + a[1]);
	const palm = R([0, reach], a[0] + a[1] + a[2]);
	return [sh[0] + elbow[0] + wrist[0] + palm[0], sh[1] + elbow[1] + wrist[1] + palm[1]];
};
export const elbowPoint = (side: 'near' | 'far', a: [number, number, number]) => {
	const sh = side === 'near' ? SHOULDER_NEAR : SHOULDER_FAR;
	const e = R([0, LIMB.upper], a[0]);
	return [sh[0] + e[0], sh[1] + e[1]];
};

/* ---------- three-quarter head ---------- */
const HEAD_OUT = 'M 532,112 C 446,108 390,158 378,226 C 366,294 370,362 386,414 C 398,456 422,488 450,508 L 650,504 C 668,474 676,434 672,394 C 684,350 688,300 680,250 C 670,166 614,114 532,112 Z';
const FACE_OPEN = 'M 562,196 C 520,196 490,222 486,262 C 480,306 488,344 504,372 C 522,400 548,414 580,414 C 608,412 630,398 642,374 C 654,350 660,312 660,276 C 658,226 616,196 562,196 Z';
const FACE = 'M 562,190 C 516,190 484,220 480,262 C 474,308 484,348 502,376 C 520,404 550,420 582,420 C 610,418 634,402 646,376 C 654,358 658,336 658,318 C 664,308 666,300 662,290 C 666,240 620,190 562,190 Z';

const Head34: React.FC<{P: Pose34}> = ({P}) => {
	const gx = P.gx ?? 0, gy = P.gy ?? 0, o = P.blink ?? 1, he = P.happyEyes ?? 0, sm = P.smile ?? 0.4, la = P.laugh ?? 0, bu = P.browUp ?? 0;
	const eyesOpen = he < 0.5;
	const eyeP = {gx, gy, open: o * (1 - 0.35 * he)};
	return (
		<g>
			{HAIR34 && H(hairDefs())}
			{HAIR34 && <defs>
				<linearGradient id="h34hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={HA.light} /><stop offset="0.45" stopColor={HA.base} /><stop offset="1" stopColor={HA.dark} /></linearGradient>
				<linearGradient id="h34neck" x1="0" x2="1"><stop offset="0" stopColor={C.skinShade} /><stop offset="0.6" stopColor={C.skin} /><stop offset="1" stopColor={C.skinShade} /></linearGradient>
			</defs>}
			{HAIR34 ? <g>
				<path d={HEAD_OUT} transform="translate(0,8)" fill="#3a2518" opacity={0.3} filter="url(#blur8)" />
				<path d={HEAD_OUT} fill="url(#hAd)" stroke={HA.line} strokeWidth={2} />
				<path d="M 540,384 L 538,520 L 614,520 L 614,380 Z" fill="url(#h34neck)" stroke={C.skinLine} strokeWidth={1.2} />
				<path d="M 532,500 C 556,496 574,508 584,530 C 596,506 616,496 646,502 L 654,526 C 628,528 610,542 590,572 C 576,546 556,534 526,528 Z" fill="#fbf5ea" stroke="#c4b08f" strokeWidth={1.6} />
				<path d="M 544,404 C 566,426 594,428 612,410" stroke={C.skinShade} strokeWidth={10} fill="none" opacity={0.55} filter="url(#blur4)" />
				<path d="M 492,300 C 478,292 470,306 474,326 C 478,344 486,352 498,352" fill={C.skin} stroke={C.skinLine} strokeWidth={1.4} />
				<path d={FACE} fill="url(#faceGrad)" stroke={C.skinLine} strokeWidth={1.4} />
			</g> : <g>
			{/* hijab back mass */}
			<path d={HEAD_OUT} transform="translate(0,8)" fill="#4a3524" opacity={0.3} filter="url(#blur8)" />
			<path d={HEAD_OUT} fill="url(#hijabGrad)" stroke={C.hijLine} strokeWidth={2.2} />
			<g fill="none" strokeLinecap="round">
				<path d="M 400,200 C 384,270 386,350 410,430" stroke={C.hijDeep} strokeWidth={8} opacity={0.35} filter="url(#blur4)" />
				<path d="M 430,170 C 410,240 410,330 430,420" stroke={C.hijDeep} strokeWidth={2.4} opacity={0.5} filter="url(#blur2)" />
				<path d="M 470,140 C 444,200 440,280 452,360" stroke={C.hijLight} strokeWidth={6} opacity={0.6} filter="url(#blur4)" />
				<path d="M 520,128 C 600,124 650,170 668,240" stroke={C.hijLight} strokeWidth={7} opacity={0.55} filter="url(#blur4)" />
				<path d="M 416,440 C 450,470 500,490 560,494" stroke={C.hijDeep} strokeWidth={2.4} opacity={0.5} filter="url(#blur2)" />
			</g>
			</g>}
			{/* face */}
			<clipPath id="h34Open"><path d={FACE_OPEN} /></clipPath>
			<g clipPath={HAIR34 ? undefined : 'url(#h34Open)'}>
				{!HAIR34 && <path d={FACE} fill="url(#faceGrad)" />}
				{!HAIR34 && <path d={FACE_OPEN} fill="none" stroke={C.skinDeep} strokeWidth={14} opacity={0.45} filter="url(#blur4)" />}
				<path d="M 492,280 C 488,330 500,370 526,396" stroke={C.skinShade} strokeWidth={16} fill="none" opacity={0.4} filter="url(#blur8)" />
				<ellipse cx={546} cy={346} rx={28} ry={15} fill={C.blush} opacity={0.42 + 0.15 * sm} filter="url(#blur8)" />
				<ellipse cx={640} cy={344} rx={13} ry={10} fill={C.blush} opacity={0.4} filter="url(#blur8)" />
				<ellipse cx={556} cy={322} rx={14} ry={7} fill="#fff6ef" opacity={0.5} filter="url(#blur4)" />
				<g fill="#c98a6e" opacity={0.45}>{[[566, 332], [574, 338], [560, 340], [580, 328], [622, 332], [628, 338], [548, 352]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.1} />)}</g>
			</g>
			{/* brows */}
			<g transform={`translate(0,${-bu})`}>
				<path transform={`rotate(${-(P.browIn ?? 0)} 508 264)`} d="M 508,264 C 518,250 546,244 574,252 C 562,252 540,254 520,266 Z" fill={C.brow} />
				<path transform={`rotate(${(P.browIn ?? 0)} 650 256)`} d="M 606,254 C 618,246 638,246 650,256 C 640,253 624,253 608,260 Z" fill={C.brow} />
			</g>
			{/* eyes: near eye full width, far eye foreshortened — Hind's own eye drawing */}
			{eyesOpen ? (
				<g>
					<g dangerouslySetInnerHTML={{__html: HIND.eye(546, 300, false, eyeP)}} />
					<g transform="translate(624,298) scale(0.68,1) translate(-624,-298)" dangerouslySetInnerHTML={{__html: HIND.eye(624, 298, true, eyeP)}} />
					<g fill="#fff" opacity={o < 0.5 ? 0 : 1}>
						<ellipse cx={542 + gx * 1.06} cy={292 + gy} rx={4.2} ry={3.6} /><circle cx={552 + gx} cy={304 + gy} r={1.6} opacity={0.85} />
						<ellipse cx={621 + gx * 0.7} cy={291 + gy} rx={3} ry={3} />
					</g>
				</g>
			) : (
				<g fill="none" stroke={C.lash} strokeLinecap="round">
					<path d="M 520,304 C 532,290 556,288 574,300" strokeWidth={4} />
					<path d="M 520,304 L 512,298 M 528,296 L 522,288" strokeWidth={1.6} />
					<path d="M 608,300 C 616,291 630,291 640,298" strokeWidth={3.4} />
				</g>
			)}
			{/* nose (3/4): side shadow, tip, nostril */}
			<path d="M 606,306 C 604,324 606,338 612,348" stroke={C.skinShade} strokeWidth={5} fill="none" opacity={0.45} filter="url(#blur2)" />
			<path d="M 626,336 C 632,344 632,351 624,353" stroke={C.skinLine} strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={0.7} />
			<path d="M 612,352 C 615,355 619,355 622,353" stroke={C.skinLine} strokeWidth={1.1} fill="none" opacity={0.6} />
			<ellipse cx={624} cy={342} rx={4} ry={2.5} fill="#fff4ec" opacity={0.6} filter="url(#blur2)" />
			{/* mouth (3/4) */}
			{la > 0.3 ? (
				<g>
					<path d="M 574,378 C 590,374 618,374 634,376 C 628,398 612,408 598,408 C 584,408 576,396 574,378 Z" fill="#9c4545" stroke={C.lipDeep} strokeWidth={2} />
					<path d="M 578,380 C 594,378 618,378 630,379 L 628,386 C 612,387 592,387 580,386 Z" fill="#fff" />
					<path d="M 586,400 C 596,404 608,404 618,400" stroke="#d36a66" strokeWidth={4} fill="none" />
				</g>
			) : (
				<g>
					<path d={`M 576,${378 - 2 * sm} C 588,373 598,371 606,373 C 614,371 624,373 634,${377 - 2 * sm} C 620,380 590,381 576,${378 - 2 * sm} Z`} fill={C.lipDeep} />
					<path d="M 580,380 C 590,390 618,390 630,380 C 616,382 594,382 580,380 Z" fill="url(#lipGrad)" />
					<path d={`M 572,${375 - 3 * sm} C 586,${382 + 2 * sm} 616,${382 + 2 * sm} 636,${374 - 3 * sm}`} stroke="#9c4f4c" strokeWidth={1.6} fill="none" strokeLinecap="round" />
				</g>
			)}
			{HAIR34 ? <g>
				{H(HAIR34_FRONT)}
				{H(HAIR34_CAP)}
			</g> : <g>
			{/* white under-cap and hijab front edge */}
			<path d="M 488,268 C 490,224 526,200 566,200 C 610,200 644,224 652,262 C 634,240 604,228 566,228 C 530,228 504,244 488,268 Z" fill="url(#capGrad)" stroke={C.capShade} strokeWidth={1.2} />
			<path d={FACE_OPEN} fill="none" stroke={C.hijLine} strokeWidth={2} />
			{/* wrap under the chin, sweeping to her far shoulder */}
			<path d="M 488,338 C 492,394 522,430 570,434 C 614,436 642,414 654,382 L 668,402 C 654,462 604,494 542,496 C 482,494 440,470 420,440 Z" fill="url(#hijabGrad)" stroke={C.hijLine} strokeWidth={2} />
			<path d="M 500,400 C 530,436 590,446 640,414 M 470,440 C 520,476 600,480 652,440" stroke={C.hijDeep} strokeWidth={2.4} fill="none" opacity={0.5} filter="url(#blur2)" />
			<path d="M 492,420 C 530,456 596,462 648,428" stroke={C.hijLight} strokeWidth={6} fill="none" opacity={0.5} filter="url(#blur4)" />
			</g>}
		</g>
	);
};

export const Hind34: React.FC<{x: number; y: number; s: number; P: Pose34; flip?: boolean; mimoOnShoulder?: React.ReactNode}> = ({x, y, s, P, flip, mimoOnShoulder}) => {
	const near = P.near ?? [6, -10, 0], far = P.far ?? [-6, 12, 0];
	const br = 1 + 0.006 * Math.sin(P.t * 2 * Math.PI * 0.3) * (P.breathe ?? 1);
	const tilt = (P.headTilt ?? 0) + 0.8 * Math.sin(P.t * 2 * Math.PI * 0.2);
	const lift = (a: number[]) => Math.max(0, Math.min(1, (-a[0] - 20) / 80)) * 12;
	const breathY = 2 * Math.sin(P.t * 2 * Math.PI * 0.3);
	const farArm = <g transform={`translate(${SHOULDER_FAR[0]},${SHOULDER_FAR[1] - lift(far) - breathY})`}><Arm a={far} hand={P.farHand ?? 'relaxed'} far /></g>;
	return (
		<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) translate(-560,-700)`}>
			<g dangerouslySetInnerHTML={{__html: DEFS}} />
			<defs>
				<linearGradient id="h34Card" x1="0" x2="1"><stop offset="0" stopColor={CARD_DEEP} /><stop offset="0.25" stopColor={CARD_HI} /><stop offset="0.55" stopColor={CARD} /><stop offset="1" stopColor={CARD_DEEP} /></linearGradient>
				<linearGradient id="h34Sleeve" x1="0" x2="1"><stop offset="0" stopColor={CARD_SH} /><stop offset="0.4" stopColor={CARD_HI} /><stop offset="1" stopColor={CARD} /></linearGradient>
				<linearGradient id="h34SleeveFar" x1="0" x2="1"><stop offset="0" stopColor={CARD_DEEP} /><stop offset="0.5" stopColor={CARD_SH} /><stop offset="1" stopColor={CARD} /></linearGradient>
			</defs>
			{HAIR34 && <g>
				{H(hairDefs())}{H(HAIR34_BACK)}
			</g>}
			{!HAIR34 && <>
			{/* hijab tail with woven border, falling behind her near shoulder */}
			<g transform={`rotate(${0.8 * Math.sin(P.t * 1.4)} 430 470)`}>
				<path d="M 420,470 C 404,560 396,680 400,820 C 402,860 404,890 406,910 C 428,918 452,918 470,910 C 468,800 466,680 462,560 Z" fill="url(#hijabTailGrad)" stroke={C.hijLine} strokeWidth={2} />
				<path d="M 452,540 C 456,660 458,780 462,906" stroke={C.hijDeep} strokeWidth={3} strokeDasharray="6 4" fill="none" opacity={0.6} />
				{Array.from({length: 11}, (_, i) => <path key={i} d={`M ${408 + i * 6},${910} l 0.5,16`} stroke={C.hijDeep} strokeWidth={1.4} />)}
			</g>
			</>}
			<defs><linearGradient id="h34Tr" x1="0" x2="1"><stop offset="0" stopColor="#37527c" /><stop offset="0.35" stopColor="#7593c2" /><stop offset="0.65" stopColor="#4e6e9f" /><stop offset="1" stopColor="#253c5e" /></linearGradient></defs>
			<path d="M 348,1040 L 704,1040 C 706,1300 704,1550 698,1780 L 556,1780 C 552,1500 546,1300 530,1150 C 516,1300 508,1500 504,1780 L 364,1780 C 358,1550 352,1300 348,1040 Z" fill="url(#h34Tr)" stroke="#1c2c47" strokeWidth={2} />
			<path d="M 430,1100 C 432,1350 434,1560 436,1780 M 630,1100 C 632,1350 632,1560 630,1780" stroke="#253c5e" strokeWidth={2} opacity={0.6} fill="none" />
			<path d="M 520,1160 C 520,1400 516,1600 514,1780" stroke="#1c2c47" strokeWidth={10} opacity={0.35} fill="none" filter="url(#blur4)" />
			{!P.farInFront && farArm}
			{/* torso, turned three-quarter */}
			<g transform={`translate(0,1010) scale(1,${br}) translate(0,-1010)`}>
				<path d="M 366,540 C 330,604 326,720 340,830 C 346,880 346,980 338,1086 L 710,1086 C 706,980 700,880 702,830 C 710,720 700,604 668,536 C 604,504 440,506 366,540 Z" fill="url(#h34Card)" stroke={CARD_LINE} strokeWidth={2.2} />
				<clipPath id="h34Torso"><path d="M 366,540 C 330,604 326,720 340,830 C 346,880 346,980 338,1086 L 710,1086 C 706,980 700,880 702,830 C 710,720 700,604 668,536 C 604,504 440,506 366,540 Z" /></clipPath>
				<g clipPath="url(#h34Torso)">
					<rect x={320} y={500} width={400} height={980} fill="url(#knit)" opacity={0.55} />
					{[452, 492, 532].map((cx) => <path key={cx} d={Array.from({length: 26}, (_, i) => `M ${cx},${560 + i * 24} c 8,6 8,18 0,24 M ${cx},${560 + i * 24} c -8,6 -8,18 0,24`).join(' ')} stroke={CARD_DEEP} strokeWidth={2} fill="none" opacity={0.55} />)}
					<path d="M 584,520 C 590,700 596,900 600,1090 L 650,1090 C 646,900 640,700 632,520 Z" fill="url(#blouseGrad)" stroke={C.blLine} strokeWidth={1.6} />
					<path d="M 612,560 L 616,1090" stroke={C.blDeep} strokeWidth={1.4} />
					{[680, 780, 880, 980].map((yy) => <circle key={yy} cx={614 + (yy - 680) * 0.01} cy={yy} r={4} fill="#fbf6ec" stroke={C.blDeep} strokeWidth={1} />)}
					<path d="M 584,520 C 590,700 596,900 600,1090" stroke={CARD_SH} strokeWidth={14} fill="none" />
					{[640, 740, 840, 940].map((yy) => <circle key={yy} cx={584 + (yy - 520) * 0.02} cy={yy} r={7} fill="#c69a62" stroke="#6e4a25" strokeWidth={1.3} />)}
					<path d="M 340,600 C 330,760 340,960 346,1460" stroke={CARD_DEEP} strokeWidth={30} opacity={0.45} filter="url(#blur8)" fill="none" />
					<path d="M 690,580 C 700,760 702,960 702,1460" stroke={CARD_DEEP} strokeWidth={24} opacity={0.5} filter="url(#blur8)" fill="none" />
					<path d="M 420,720 C 470,760 540,762 580,740" stroke={CARD_DEEP} strokeWidth={10} opacity={0.4} filter="url(#blur4)" fill="none" />
					<rect x={320} y={1048} width={420} height={40} fill={CARD_SH} />
					{Array.from({length: 52}, (_, i) => <path key={i} d={`M ${330 + i * 7.4},1050 L ${330 + i * 7.4},1088`} stroke={CARD_DEEP} strokeWidth={1.2} opacity={0.6} />)}
				</g>
				{HAIR34 ? null : <>
				{/* shoulders covered by the hijab */}
				<path d="M 372,522 C 420,536 470,520 520,500 C 580,500 640,506 694,512 C 704,540 690,566 664,584 C 620,640 560,668 512,664 C 456,660 404,620 374,580 C 360,560 360,540 372,522 Z" fill="url(#hijabGrad)" stroke={C.hijLine} strokeWidth={2} />
				<path d="M 392,560 C 440,610 520,632 600,610 M 420,590 C 470,630 540,646 620,620" stroke={C.hijDeep} strokeWidth={2.2} fill="none" opacity={0.5} filter="url(#blur2)" />
				<path d="M 400,575 C 450,622 530,640 610,615" stroke={C.hijLight} strokeWidth={6} fill="none" opacity={0.5} filter="url(#blur4)" />
				</>}
			</g>
			{P.farInFront && farArm}
			<g transform={`rotate(${tilt} 566 470)`}><Head34 P={P} /></g>
			{mimoOnShoulder}
			<g transform={`translate(${SHOULDER_NEAR[0]},${SHOULDER_NEAR[1] - lift(near) - breathY})`}><Arm a={near} hand={P.nearHand ?? 'relaxed'} /></g>
		</g>
	);
};
