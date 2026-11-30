import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import sizesJson from './sizes.json';
import rigsJson from './rigs.json';

export const FPS = 30;
export const S = (s: number) => Math.round(s * FPS);
const sizes = sizesJson as Record<string, [number, number]>;
const rigs = rigsJson as Record<string, {w: number; h: number; parts: Record<string, {pivot: [number, number]}>}>;

// eased, clamped interpolation in seconds of local scene time
export const ez = (t: number, a: number, b: number, x: number, y: number) =>
	interpolate(t, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
export const useT = () => useCurrentFrame() / FPS;
const TAU = Math.PI * 2;
export const wave = (t: number, hz: number, ph = 0) => Math.sin(t * TAU * hz + ph);

export const Bg: React.FC<{name: string; s?: number; dx?: number; filter?: string}> = ({name, s = 1, dx = 0, filter}) => (
	<Img src={staticFile(`bg/${name}.jpg`)} style={{position: 'absolute', width: 1080, height: 1920, transform: `translateX(${dx}px) scale(${s})`, filter}} />
);

type PartProps = {src: string; x: number; y: number; w: number; rot?: number; ox?: number; oy?: number; op?: number; flip?: boolean; sx?: number; sy?: number; filter?: string; style?: React.CSSProperties};
// x,y = screen position of the anchor point (ox, oy are fractions of the image box)
export const Part: React.FC<PartProps> = ({src, x, y, w, rot = 0, ox = 0.5, oy = 0.5, op = 1, flip, sx = 1, sy = 1, filter, style}) => {
	const [W, H] = sizes[src];
	const h = (w * H) / W;
	return (
		<Img
			src={staticFile(`parts/${src}.png`)}
			style={{position: 'absolute', left: x - w * ox, top: y - h * oy, width: w, height: h, opacity: op, filter,
				transformOrigin: `${ox * 100}% ${oy * 100}%`, transform: `rotate(${rot}deg) scaleX(${(flip ? -1 : 1) * sx}) scaleY(${sy})`, ...style}}
		/>
	);
};

// Articulated cut-out: base + tail/head/paws layers rotating about real joint pivots
export const Rig: React.FC<{name: string; x: number; y: number; w: number; t: number; ox?: number; oy?: number; op?: number;
	tail?: number; head?: number; headBias?: number; nibble?: number; breathe?: number; rot?: number}> = ({
	name, x, y, w, t, ox = 0.5, oy = 1, op = 1, tail = 2.2, head = 1.6, headBias = 0, nibble = 0, breathe = 0.008, rot = 0}) => {
	const m = rigs[name];
	const s = w / m.w;
	const h = m.h * s;
	const layer = (part: string, transform: string, origin: [number, number]) => (
		<Img key={part} src={staticFile(`rig/${name}__${part}.png`)}
			style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: `${origin[0] * s}px ${origin[1] * s}px`, transform}} />
	);
	const p = m.parts;
	// nibble: quick small up-down of paws plus a matching tiny head dip (chewing rhythm)
	const nib = nibble ? Math.max(0, wave(t, 2.4)) : 0;
	return (
		<div style={{position: 'absolute', left: x - w * ox, top: y - h * oy, width: w, height: h, opacity: op,
			transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scaleY(${1 + breathe * wave(t, 0.38)})`}}>
			{layer('base', 'none', [0, 0])}
			{p.tail && layer('tail', `rotate(${tail * wave(t, 0.42) + tail * 0.4 * wave(t, 1.1, 2)}deg)`, p.tail.pivot)}
			{p.head && layer('head', `rotate(${headBias + head * wave(t, 0.27, 1) + nibble * 0.6 * nib}deg)`, p.head.pivot)}
			{p.paws && layer('paws', `translateY(${-nib * nibble * 2.2}px) rotate(${nib * nibble * 0.25}deg)`, p.paws.pivot)}
		</div>
	);
};

// round watercolour vignette for expression heads (hides the sheet's cell edges)
export const Vig: React.FC<{src: string; x: number; y: number; d: number; op?: number; scale?: number; pos?: string; rot?: number; bg?: string}> = ({
	src, x, y, d, op = 1, scale = 1, pos = 'center 30%', rot = 0, bg = '#f4e8d4'}) => (
	<div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, opacity: op, borderRadius: '50%', overflow: 'hidden', background: bg,
		transform: `scale(${scale}) rotate(${rot}deg)`, WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 60%, rgba(0,0,0,0.6) 66%, transparent 71%)'}}>
		<Img src={staticFile(`parts/${src}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
	</div>
);

// gentle camera: scale around a focus point + drift
export const Cam: React.FC<{t: number; d: number; s0?: number; s1?: number; fx?: number; fy?: number; dx?: number; dy?: number; children: React.ReactNode}> = ({
	t, d, s0 = 1, s1 = 1.06, fx = 540, fy = 960, dx = 0, dy = 0, children}) => {
	const s = ez(t, 0, d, s0, s1);
	const ox = ez(t, 0, d, 0, dx), oy = ez(t, 0, d, 0, dy);
	return <AbsoluteFill style={{transformOrigin: `${fx}px ${fy}px`, transform: `translate(${ox}px, ${oy}px) scale(${s})`}}>{children}</AbsoluteFill>;
};

// floating dust motes / petals, deterministic
export const Motes: React.FC<{t: number; n?: number; color?: string; fall?: number; seed?: number; size?: number; op?: number}> = ({t, n = 22, color = '255,240,210', fall = 30, seed = 1, size = 10, op = 0.7}) => {
	const items = Array.from({length: n}, (_, i) => {
		const r = (k: number) => {const v = Math.sin((i + 1) * 12.9898 * (k + seed) + seed * 78.233) * 43758.5453; return v - Math.floor(v);};
		const x = r(1) * 1080 + 40 * wave(t, 0.1 + r(2) * 0.15, r(3) * 6);
		const y = ((r(4) * 1920 + t * fall * (0.5 + r(5))) % 2000) - 40;
		const sz = size * (0.4 + r(6));
		return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: '50%', background: `rgba(${color},${op * (0.4 + 0.6 * r(7))})`, filter: 'blur(2px)'}} />;
	});
	return <AbsoluteFill>{items}</AbsoluteFill>;
};

export const Glow: React.FC<{x: number; y: number; r: number; color: string; op: number}> = ({x, y, r, color, op}) => (
	<div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', opacity: op,
		background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, mixBlendMode: 'screen'}} />
);

export const Bubble: React.FC<{x: number; y: number; d: number; op: number; from: [number, number]; children: React.ReactNode}> = ({x, y, d, op, from, children}) => (
	<AbsoluteFill style={{opacity: op}}>
		{[0.25, 0.5, 0.75].map((k, i) => (
			<div key={i} style={{position: 'absolute', left: from[0] + (x - from[0]) * k * 0.8 - (12 + i * 10), top: from[1] + (y - from[1]) * k * 0.8 - (12 + i * 10),
				width: 24 + i * 20, height: 24 + i * 20, borderRadius: '50%', background: 'rgba(252,246,236,0.95)', boxShadow: '0 0 18px rgba(150,110,70,0.25)'}} />
		))}
		<div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: '50%', background: 'rgba(252,246,236,0.97)',
			boxShadow: '0 0 40px rgba(150,110,70,0.3), inset 0 0 30px rgba(200,170,130,0.35)', overflow: 'hidden'}}>{children}</div>
	</AbsoluteFill>
);

// crossfade wrapper: each scene fades in over the previous scene's tail
export const Fade: React.FC<{t: number; inS?: number; children: React.ReactNode}> = ({t, inS = 0.35, children}) => (
	<AbsoluteFill style={{opacity: ez(t, 0, inS, 0, 1)}}>{children}</AbsoluteFill>
);
