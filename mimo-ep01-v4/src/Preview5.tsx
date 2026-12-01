import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, wave} from './kit';
import {Hind34, handPoint, elbowPoint, Pose34} from './hindC/Hind34';
import {Mimo, Nut} from './Mimo';
import {SetDefs} from './Sets';
import {Mood, LivingRoom4} from './Sets4';

/* V5 preview (15 s, narration 55.24–70.24): Hind and Mimo — affection, food, climbing to her shoulder */
type A3 = [number, number, number];
const mixA = (a: A3, b: A3, k: number): A3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const F_REST: A3 = [-6, 12, 0], F_OFFER: A3 = [-35, -70, 10], F_CARRY: A3 = [-22, -92, 6];
const N_REST: A3 = [6, -10, 0], N_STROKE: A3 = [-54, -92, 4];
const ANCHOR = {x: 290, y: 1148, s: 1.0};
const M = 0.76; // Mimo scale in Hind's local units: sitting, about three-quarters of her head height
const PALM = handPoint('far', F_OFFER, 62);
const PERCH = [PALM[0] + 150, PALM[1] + 78];
const SHOULDER_TOP = [676, 512];
const toScreen = (p: number[]) => [ANCHOR.x + (p[0] - 560) * ANCHOR.s, ANCHOR.y + (p[1] - 700) * ANCHOR.s];

export const Preview5: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	/* ---- Hind's arms ---- */
	let far: A3 = mixA(F_REST, F_OFFER, ez(t, 1.0, 2.2, 0, 1));
	far = mixA(far, F_CARRY, ez(t, 7.9, 8.7, 0, 1));
	far = mixA(far, F_REST, ez(t, 9.4, 10.4, 0, 1));
	far = [far[0] + 1.2 * wave(t, 0.4) * (t > 2.2 && t < 7.8 ? 1 : 0), far[1], far[2]];
	const strokeK = ez(t, 9.6, 10.4, 0, 1) * (1 - ez(t, 12.8, 13.6, 0, 1));
	let near: A3 = mixA(N_REST, N_STROKE, strokeK);
	near = [near[0] + 3 * strokeK * Math.sin(t * 5), near[1] + 6 * strokeK * Math.sin(t * 5), near[2] + 8 * strokeK * Math.sin(t * 5 + 0.6)];
	const palm = handPoint('far', far, 62);
	/* ---- Mimo's path ---- */
	let mp = PERCH, tilt = 0, run = 0, hold = 0.9, nibble = 0.25, headTurn = 0, food: 'pistachio' | 'bread' | null = null, flip = true, ear = 0;
	if (t < 2.6) {hold = 0.9; nibble = 0.35; headTurn = 4 * wave(t, 0.3);}
	else if (t < 5.8) {tilt = 10 + 6 * Math.max(0, wave(t, 1.4)); hold = 0.2; nibble = 0; headTurn = -6;}
	else if (t < 6.6) {mp = [PERCH[0] - 36, PERCH[1]]; hold = 1; nibble = 1; food = 'pistachio'; ear = 1;}
	else if (t < 7.8) {mp = [PERCH[0] - 36, PERCH[1]]; hold = 0.3; tilt = t < 6.9 ? 12 : 0; headTurn = t < 6.9 ? -4 : 26 * ez(t, 6.9, 7.1, 0, 1); ear = 1;}
	else if (t < 8.1) {const k = (t - 7.8) / 0.3; mp = [lerp(PERCH[0] - 36, palm[0], k), lerp(PERCH[1], palm[1] - 6, k) - Math.sin(k * Math.PI) * 60]; tilt = 20; hold = 0;}
	else if (t < 8.9) {mp = [palm[0], palm[1] - 6]; hold = 0.3; headTurn = -10;}
	else if (t < 9.5) {
		const k = (t - 8.9) / 0.6, el = elbowPoint('far', far);
		const a = k < 0.5 ? [lerp(palm[0], el[0], k * 2), lerp(palm[1], el[1] - 30, k * 2)] : [lerp(el[0], SHOULDER_TOP[0], (k - 0.5) * 2), lerp(el[1] - 30, SHOULDER_TOP[1], (k - 0.5) * 2)];
		mp = [a[0], a[1] - Math.abs(Math.sin(k * Math.PI * 4)) * 10]; tilt = 28; run = 1; hold = 0;
	} else if (t < 12.4) {mp = SHOULDER_TOP; tilt = 8 + 7 * Math.max(0, Math.sin(t * 3)); headTurn = -8 + 6 * Math.sin(t * 3); hold = 0.3; ear = 1;}
	else {mp = SHOULDER_TOP; hold = 1; nibble = 1; food = 'pistachio'; headTurn = 4;}
	/* ---- Hind's face: she looks at Mimo the whole time ---- */
	const laugh = ez(t, 7.0, 7.2, 0, 1) * (1 - ez(t, 7.6, 7.9, 0, 1)) + ez(t, 10.0, 10.2, 0, 0.8) * (1 - ez(t, 10.9, 11.2, 0, 1));
	const happyEyes = ez(t, 7.0, 7.15, 0, 1) * (1 - ez(t, 7.6, 7.8, 0, 1)) + ez(t, 9.7, 9.9, 0, 1) * (1 - ez(t, 11.6, 11.9, 0, 1));
	const onShoulder = t > 9.4;
	const P: Pose34 = {
		t, near, far, farInFront: t > 0.9 && t < 10.2, nearHand: strokeK > 0.3 ? 'flat' : 'relaxed', farHand: t > 1.2 && t < 9.4 ? 'offer' : 'relaxed',
		gx: onShoulder ? 7 : 6 + Math.sin(t * 0.7), gy: onShoulder ? -1 : 5, smile: 0.55 + 0.35 * ez(t, 0.4, 1.2, 0, 1), laugh, happyEyes,
		headTilt: onShoulder ? 4 + 4 * ez(t, 9.6, 10.2, 0, 1) * (1 - ez(t, 12.2, 12.8, 0, 0.5)) : 1.5, blink: (t + 0.4) % 3.3 < 0.12 ? 0.1 : 1,
	};
	/* ---- camera: centres on what matters (local focus point → frame centre) ---- */
	const k1 = ez(t, 8.0, 9.8, 0, 1), k2 = ez(t, 12.2, 15, 0, 1);
	const focus = [lerp(760, 640, k1), lerp(560, 380, k1)];
	const zoom = lerp(1, 1.06, ez(t, 0, 7.8, 0, 1)) + 0.6 * k1 + 0.16 * k2;
	const fp = toScreen(focus);
	const cam = `translate(540,${lerp(960, 900, k1)}) scale(${zoom}) translate(${-fp[0]},${-fp[1]})`;
	return (
		<AbsoluteFill style={{background: '#20140c'}}>
			<Mood mood="warm">
				<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
					<Defs /><SetDefs />
					<g transform={cam}>
						<g style={{filter: 'blur(9px)'}}><g transform="translate(-120,-120) scale(1.2)"><LivingRoom4 t={t} teaTable={false} sofa={false} /></g></g>
						<rect width={1080} height={1920} fill="#fff1d6" opacity={0.12} />
						<Hind34 x={ANCHOR.x} y={ANCHOR.y} s={ANCHOR.s} P={P} mimoOnShoulder={
							<g>
								{/* the sofa arm Mimo sits on, in Hind's local space */}
								<rect x={PERCH[0] - 90} y={PERCH[1] - 6} width={420} height={900} rx={70} fill="url(#sSofa)" stroke="#2f4a4a" strokeWidth={2} />
								<path d={`M ${PERCH[0] - 70},${PERCH[1] + 20} H ${PERCH[0] + 300}`} stroke="#a8c6c6" strokeWidth={5} opacity={0.5} />
								<ellipse cx={mp[0]} cy={mp[1] + 4} rx={60} ry={8} fill="#2a160a" opacity={t > 9.4 || (t > 7.8 && t < 9.5) ? 0 : 0.25} />
								{t > 3.1 && t < 5.8 && <g transform={`translate(${palm[0] - 10},${palm[1] - 22}) rotate(-80) scale(1.5)`}><Nut kind="pistachio" /></g>}
								{t > 6.5 && t < 7.9 && <g transform={`translate(${palm[0] - 6},${palm[1] - 22}) rotate(-20) scale(1.7)`}><Nut kind="bread" /></g>}
								<Mimo x={mp[0]} y={mp[1]} scale={M} flip={flip} pose={{t, age: 1, tilt, run, runPh: t * 26, hold, nibble, food, headTurn, ear, tailFlick: run ? 1 : 0.35, turnNut: 10 * wave(t, 0.5)}} />
							</g>
						} />
					</g>
				</svg>
			</Mood>
			<Img src={staticFile('grain.png')} style={{position: 'absolute', width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.1}} />
			<Audio src={staticFile('audio/Mimo_EP01.mp3')} startFrom={Math.round(55.24 * FPS)} endAt={Math.round(70.24 * FPS)} />
		</AbsoluteFill>
	);
};
