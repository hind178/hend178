/* Shared shot kit: orientation-aware frame & camera, people placement helpers, light overlays, titles, CTA. */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Char, SeatLegs, Who, blinkAt, Pose} from './Rig';
import {OL} from './Heads';

export const ease = Easing.inOut(Easing.cubic);
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const st = (w = 3) => ({stroke: OL, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
export const sec = (s: number) => Math.round(s * 30);

/* ---- orientation: 'p' = 1080×1920 reels, 'l' = 1920×1080 YouTube ---- */
export const Orient = React.createContext<'p' | 'l'>('p');
export const Frame: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#000'}) => {
	const o = React.useContext(Orient);
	return (<AbsoluteFill style={{background: bg}}><svg viewBox={o === 'p' ? '0 0 1080 1920' : '0 0 1920 1080'} width="100%" height="100%">{children}</svg></AbsoluteFill>);
};
/* camera: (x,y) world point at frame centre; z = zoom in portrait. Landscape keeps 70% of the vertical coverage. */
export const Cam: React.FC<{x: number; y: number; z: number; children: React.ReactNode}> = ({x, y, z, children}) => {
	const o = React.useContext(Orient);
	return o === 'p' ? <g transform={`translate(540,960) scale(${z}) translate(${-x},${-y})`}>{children}</g>
		: <g transform={`translate(960,540) scale(${z * 0.8}) translate(${-x},${-y})`}>{children}</g>;
};
/* screen-space overlay that is centred in either orientation (designed on a 1080×1920 canvas) */
export const Screen: React.FC<{children: React.ReactNode}> = ({children}) => {
	const o = React.useContext(Orient);
	return o === 'p' ? <g>{children}</g> : <g transform="translate(960,540) scale(0.5625) translate(-540,-960)">{children}</g>;
};

/* ---- people ---- */
type Face = {ex?: string; look?: number; blink?: boolean; talk?: number};
export type PersonProps = {who: Who; x: number; y: number; s?: number; seed?: number; f?: number} & Face & Pose;
/* standing / walking: (x,y) = feet on the ground */
export const Stand: React.FC<PersonProps> = ({x, y, s = 1, seed = 0, f = 0, blink, ...r}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}><Char blink={blink ?? blinkAt(f, seed)} breath={f + seed * 13} {...r} /></g>);
/* seated: (x,y) = hip / seat line. Returns upper body; draw <SitLegs> after the seat front. */
export const Sit: React.FC<PersonProps> = ({x, y, s = 1, seed = 0, f = 0, blink, who, ...r}) => {
	const ll = (specLL as Record<string, number>)[who];
	return <g transform={`translate(${x},${y + ll * s}) scale(${s})`}><Char who={who} sit blink={blink ?? blinkAt(f, seed)} breath={f + seed * 13} {...r} /></g>;
};
export const SitLegs: React.FC<{who: Who; x: number; y: number; s?: number; side?: boolean; flip?: boolean}> = ({who, x, y, s = 1, side, flip}) => {
	const ll = (specLL as Record<string, number>)[who];
	return <g transform={`translate(${x},${y + ll * s}) scale(${s})`}><SeatLegs who={who} side={side} flip={flip} /></g>;
};
import {SPEC} from './Bodies';
const specLL = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, v.ll]));

/* walking helper: returns x and phase for a character walking at a speed matched to its stride (no foot sliding) */
export const walkX = (who: Who, s: number, f: number, w = 0.2) => {
	const ll = (specLL as Record<string, number>)[who];
	return {dx: f * w * ll * 1.43 / (2 * Math.PI) * s, ph: f * w};
};
/* talk envelope: mouth flaps during [a,b] frames */
export const talkEnv = (f: number, a: number, b: number) => (f >= a && f <= b ? Math.max(0, Math.abs(Math.sin((f - a) * 0.85)) * 0.95 - ((f - a) % 23 > 19 ? 0.9 : 0)) : 0);

/* ---- light ---- */
export const Tint: React.FC<{c: string; o: number}> = ({c, o}) => <rect x={-6000} y={-6000} width={14000} height={14000} fill={c} opacity={o} />;
export const Glow: React.FC<{x: number; y: number; r: number; o: number; c?: string; id?: string}> = ({x, y, r, o, c = '#a9c9f0', id = 'g'}) => (
	<g style={{mixBlendMode: 'screen'}}><defs><radialGradient id={`rg${id}`}><stop offset="0" stopColor={c} stopOpacity={0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
		<circle cx={x} cy={y} r={r} fill={`url(#rg${id})`} opacity={o} /></g>);
export const Fade: React.FC<{d: number; i?: number; o?: number; c?: string}> = ({d, i = 8, o = 8, c = '#000'}) => {
	const f = useCurrentFrame();
	const a = Math.max(lerp(f, 0, i, 1, 0), lerp(f, d - o, d, 0, 1));
	return a > 0 ? <AbsoluteFill style={{background: c, opacity: a}} /> : null;
};
/* memory vignette (soft warm edges) */
export const Memory: React.FC<{o?: number}> = ({o = 1}) => (
	<AbsoluteFill style={{pointerEvents: 'none', opacity: o, background: 'radial-gradient(ellipse at center, rgba(255,246,228,0) 55%, rgba(255,240,215,0.55) 100%)'}} />);

/* ---- titles ---- */
export const EpTitle: React.FC<{title: string; n: string; d?: number}> = ({title, n, d = 90}) => {
	const f = useCurrentFrame();
	const o = React.useContext(Orient);
	const a = lerp(f, 6, 18, 0, 1) * lerp(f, d - 16, d, 1, 0);
	return (<AbsoluteFill style={{alignItems: 'center', paddingTop: o === 'p' ? 230 : 70, opacity: a}}>
		<div style={{fontFamily: 'Aref Ruqaa', fontSize: o === 'p' ? 92 : 76, color: '#fff6e4', textShadow: '0 4px 18px rgba(0,0,0,.65)', direction: 'rtl'}}>{title}</div>
		<div style={{fontFamily: 'Alexandria', fontSize: o === 'p' ? 40 : 34, color: '#f0c67c', marginTop: 6, direction: 'rtl', textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>{n}</div>
	</AbsoluteFill>);
};
export const CTA: React.FC<{text: string; d: number}> = ({text, d}) => {
	const f = useCurrentFrame();
	const a = lerp(f, 4, 16, 0, 1) * lerp(f, d - 10, d, 1, 0);
	return (<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 330, opacity: a}}>
		<div style={{fontFamily: 'Alexandria', fontWeight: 700, fontSize: 50, color: '#fff', background: 'rgba(40,24,34,.72)', padding: '22px 46px', borderRadius: 40, direction: 'rtl', transform: `translateY(${(1 - a) * 30}px)`, textAlign: 'center', lineHeight: 1.5}}>{text}</div>
	</AbsoluteFill>);
};
