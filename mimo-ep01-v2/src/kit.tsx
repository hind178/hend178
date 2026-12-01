import React from 'react';
import {Easing, interpolate} from 'remotion';

export const FPS = 30;
export const TAU = Math.PI * 2;
export const wave = (t: number, hz: number, ph = 0) => Math.sin(t * TAU * hz + ph);
export const ez = (t: number, a: number, b: number, x: number, y: number) =>
	interpolate(t, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// natural blink: quick close/open every few seconds, deterministic per seed
export const blink = (t: number, seed = 0) => {
	const period = 3.1 + (seed % 3) * 0.7;
	const ph = (t + seed * 1.37) % period;
	return ph < 0.07 ? 1 - ph / 0.07 : ph < 0.15 ? (ph - 0.07) / 0.08 : 1; // 1 = open
};

// tapered capsule from (0,0) straight down to (0,L): rounded ends keep joints smooth
export const capsule = (L: number, w1: number, w2: number) =>
	`M ${-w1 / 2},0 L ${-w2 / 2},${L} A ${w2 / 2} ${w2 / 2} 0 0 0 ${w2 / 2},${L} L ${w1 / 2},0 A ${w1 / 2} ${w1 / 2} 0 0 0 ${-w1 / 2},0 Z`;

// one articulated bone: rotates about its root, children attach at its tip
export const Seg: React.FC<{a: number; L: number; w1: number; w2: number; fill: string; stroke: string; sw?: number; joint?: boolean; ink?: boolean; children?: React.ReactNode; detail?: React.ReactNode}> = ({
	a, L, w1, w2, fill, stroke, sw = 3, joint, ink, children, detail}) => (
	<g transform={`rotate(${a})`}>
		{/* two-pass limbs: ink pass draws a fat outline, fill pass covers the inner half, so joints show no seams */}
		{ink ? <path d={capsule(L, w1, w2)} fill={stroke} stroke={stroke} strokeWidth={sw * 2} strokeLinejoin="round" />
			: <path d={capsule(L, w1, w2)} fill={fill} />}
		{!ink && detail}
		<g transform={`translate(0,${L})`}>{children}</g>
	</g>
);

// deterministic pseudo-random
export const rnd = (i: number, k = 1) => {const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v);};

// shared SVG defs: soft watercolour edge + fur edge + paper grain
export const Defs: React.FC = () => (
	<defs>
		<filter id="wc" x="-5%" y="-5%" width="110%" height="110%">
			<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n" />
			<feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
		</filter>
		<filter id="fur" x="-10%" y="-10%" width="120%" height="120%">
			<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="7" result="n" />
			<feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
		</filter>
		<filter id="soft"><feGaussianBlur stdDeviation="6" /></filter>
		<filter id="blur18"><feGaussianBlur stdDeviation="18" /></filter>
	</defs>
);
