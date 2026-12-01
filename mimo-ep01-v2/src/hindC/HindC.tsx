import React from 'react';
// @ts-ignore — plain JS generator module (approved design C, original Hind drawing code)
import {HIND} from './parts.js';

const DEFS = HIND.defs();
const MIRROR = 'translate(1000,0) scale(-1,1)';
const S = (html: string, transform?: string) => <g transform={transform} dangerouslySetInnerHTML={{__html: html}} />;

// static pieces are generated once
const LEG_L = HIND.trousers('L'), LEG_R = HIND.trousers('R');
const SHOE_L = HIND.sneakers('L'), SHOE_R = HIND.sneakers('R'), SHADOW = HIND.sneakers('shadow');
const TORSO = HIND.blouseStrip(1130) + HIND.cardigan(1130, true);
const ARM_L_UP = HIND.armUpper('aL'), ARM_L_LO = HIND.armLower('aL');
const ARM_R_UP = HIND.armUpper('aR'), ARM_R_LO = HIND.armLower('aR');
const WATCH = HIND.watch();
const HIJAB = HIND.hijabFront() + HIND.hijabWrap();
const TAIL = HIND.hijabTail() + HIND.tailBorder();
const BACK = HIND.hijabBack();
const CAP = HIND.underCap();

export type HindCPose = {
	t: number;
	p?: number; // walk phase (radians)
	walk?: number; // 0..1
	look?: number; // 0..1 looking up to the right (toward Mimo)
	smile?: number; // 0..1
	wave?: number; // 0..1 her left hand raised, waving
};

const blinkAt = (t: number) => {
	const ph = (t + 0.7) % 3.4;
	return ph < 0.06 ? 1 - ph / 0.06 : ph < 0.14 ? (ph - 0.06) / 0.08 : 1;
};

// x, y = point between her feet on the floor; scale 1 = 1735 px tall
export const HindC: React.FC<{x: number; y: number; scale: number; pose: HindCPose}> = ({x, y, scale, pose}) => {
	const {t, p = 0, walk = 0, look = 0, smile = 0, wave = 0} = pose;
	const s = Math.sin(p);
	const liftL = Math.max(0, s) * walk, liftR = Math.max(0, -s) * walk;
	const bob = -7 * Math.abs(s) * walk, sway = 5 * s * walk, lean = 0.8 * s * walk;
	const breathe = 1 + 0.005 * Math.sin(t * 2 * Math.PI * 0.3);
	// arms: gentle counter-swing while walking; her left arm (viewer right) waves
	const armL = -3 * s * walk + 1.5;
	const upR = (3 * s * walk - 1.5) * (1 - wave) + -42 * wave;
	const foreR = -102 * wave + 12 * wave * Math.sin(t * 2 * Math.PI * 1.6);
	const head = 3.5 * look + 0.8 * Math.sin(t * 2 * Math.PI * 0.21) - 1.2 * s * walk;
	const face = HIND.face({gx: 3.5 * look, gy: -4 * look, open: blinkAt(t), browUp: 3 * look, smile});
	const tailSwing = 1.6 * s * walk + 0.6 * Math.sin(t * 2 * Math.PI * 0.4);
	return (
		<g transform={`translate(${x},${y}) scale(${scale}) translate(-500,-1860)`}>
			{S(DEFS)}
			{S(SHADOW)}
			{S(SHOE_L, `translate(0,${-16 * liftL}) translate(452,1820) scale(${1 + 0.05 * liftL}) translate(-452,-1820)`)}
			{S(SHOE_R, `translate(0,${-16 * liftR}) translate(548,1820) scale(${1 + 0.05 * liftR}) translate(-548,-1820)`)}
			<g transform={`translate(${sway},${bob})`}>
				{S(LEG_L, `translate(0,${-16 * liftL - bob})`)}
				{S(LEG_R, `translate(0,${-16 * liftR - bob})`)}
				<g transform={`rotate(${lean} 500 950) translate(0,950) scale(1,${breathe}) translate(0,-950)`}>
					{S(BACK)}
					{S(TORSO)}
					{/* her right arm (viewer left): shoulder (338,505), elbow (320,760) */}
					<g transform={`rotate(${armL} 338 505)`}>{S(ARM_L_LO)}{S(ARM_L_UP)}</g>
					{/* her left arm (viewer right): shoulder (662,505), elbow (680,760) — waves toward Mimo */}
					<g transform={`rotate(${upR} 662 505)`}>
						<g transform={`rotate(${foreR} 680 760)`}>{S(ARM_R_LO, MIRROR)}{S(WATCH)}</g>
						{S(ARM_R_UP, MIRROR)}
					</g>
					<g transform={`rotate(${head} 500 470) translate(0,${-3 * look})`}>
						{S(face)}
						{S(CAP)}
						{S(HIJAB, MIRROR)}
					</g>
					<g transform={`rotate(${tailSwing} 390 470)`}>{S(TAIL, MIRROR)}</g>
				</g>
			</g>
		</g>
	);
};
