// «الاتصال الأخير» — the full YouTube film (16:9, 1920×1080). Re-stages the three episodes in wide framing
// (scenes are drawn with overflow so the sets extend past the vertical frame), with chapter cards between them.
import React from 'react';
import {AbsoluteFill, Freeze, Sequence, useCurrentFrame} from 'remotion';
import {FPS} from '../kit';
import {LastCallEP01, WideCtx, useFonts} from './LastCallEP01';
import {LastCallEP02} from './LastCallEP02';
import {LastCallEP03} from './LastCallEP03';

const S_ = (s: number) => Math.round(s * FPS);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const k = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};

// film timeline (seconds). Exported so the audio script mirrors it (progress/film_audio.py).
export const FILM: {kind: 'ep' | 'freeze' | 'card' | 'end'; ep?: 1 | 2 | 3; from?: number; len: number; title?: string; sub?: string}[] = [
	{kind: 'ep', ep: 1, from: 0, len: 20.96},
	{kind: 'freeze', ep: 1, from: 16.5, len: 4.0},
	{kind: 'card', len: 4.5, title: 'الفصل الأول', sub: 'السر'},
	{kind: 'ep', ep: 1, from: 20.96, len: 51.64},
	{kind: 'card', len: 4.5, title: 'الفصل الثاني', sub: 'الاتصال'},
	{kind: 'ep', ep: 2, from: 5.6, len: 87.4},
	{kind: 'card', len: 4.5, title: 'الفصل الثالث', sub: 'الثقة المكسورة'},
	{kind: 'ep', ep: 3, from: 5.74, len: 93.96},
	{kind: 'end', len: 7.0},
];
export const FILM_FRAMES = FILM.reduce((s, x) => s + S_(x.len), 0);

const SC = 0.66; // vertical units → wide pixels
const Wide: React.FC<{children: React.ReactNode; filter?: string}> = ({children, filter}) => (
	<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${960 - 540 * SC}px, ${540 - 950 * SC}px) scale(${SC})`, filter}}>
			<WideCtx.Provider value={true}>{children}</WideCtx.Provider>
		</div>
	</AbsoluteFill>
);
const EP: React.FC<{ep: 1 | 2 | 3}> = ({ep}) => ep === 1 ? <LastCallEP01 /> : ep === 2 ? <LastCallEP02 /> : <LastCallEP03 />;

const Card: React.FC<{title: string; sub: string; len: number}> = ({title, sub, len}) => {
	const t = useCurrentFrame() / FPS;
	const o = k(t, 0.2, 0.9) * (1 - k(t, len - 0.8, len - 0.1));
	return (<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center', opacity: 1}}>
		<div dir="rtl" style={{textAlign: 'center', opacity: o, transform: `scale(${0.96 + 0.04 * k(t, 0, len)})`}}>
			<div style={{fontFamily: 'Tajawal', fontWeight: 700, fontSize: 46, color: '#b9a7c9', letterSpacing: 2}}>{title}</div>
			<div style={{width: 220 * k(t, 0.5, 1.5), height: 2, background: '#7d6a8e', margin: '22px auto'}} />
			<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 130, color: '#fff'}}>{sub}</div>
		</div>
	</AbsoluteFill>);
};
const FreezeShot: React.FC<{from: number; len: number}> = ({from, len}) => {
	const t = useCurrentFrame() / FPS;
	const g = k(t, 0, 0.5);
	return (<AbsoluteFill>
		<Wide filter={`grayscale(${0.85 * g}) brightness(${1 - 0.35 * g})`}><Freeze frame={S_(from)}><LastCallEP01 /></Freeze></Wide>
		<AbsoluteFill style={{background: '#fff', opacity: 0.8 * (1 - k(t, 0, 0.25))}} />
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: k(t, 0.5, 1.1) * (1 - k(t, len - 0.5, len))}}>
			<div dir="rtl" style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 120, color: '#fff', textShadow: '0 6px 40px rgba(0,0,0,0.8)'}}>قبل ست سنوات…</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};
const End: React.FC<{len: number}> = ({len}) => {
	const t = useCurrentFrame() / FPS;
	return (<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
		<div dir="rtl" style={{textAlign: 'center'}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 120, color: '#fff', opacity: k(t, 0.3, 1.0)}}>الاتصال الأخير</div>
			<div style={{fontFamily: 'Tajawal', fontWeight: 700, fontSize: 48, color: '#d8c8e4', marginTop: 30, opacity: k(t, 1.2, 1.9)}}>قصة حقيقية من متابعة… الأسماء مغيّرة</div>
			<div style={{fontFamily: 'Tajawal', fontWeight: 400, fontSize: 38, color: '#e2a3b8', marginTop: 40, opacity: k(t, 2.4, 3.1) * (1 - k(t, len - 0.6, len))}}>إذا عندچ حچاية… ارسليها إلي على الخاص 🤍</div>
		</div>
	</AbsoluteFill>);
};

export const LastCallFilm: React.FC = () => {
	useFonts();
	let at = 0;
	return (<AbsoluteFill style={{background: '#000'}}>
		{FILM.map((x, i) => {
			const from = at, dur = S_(x.len); at += dur;
			return (<Sequence key={i} from={from} durationInFrames={dur}>
				{x.kind === 'ep' ? <Wide><Sequence from={-S_(x.from!)}><EP ep={x.ep!} /></Sequence></Wide>
					: x.kind === 'freeze' ? <FreezeShot from={x.from!} len={x.len} />
					: x.kind === 'card' ? <Card title={x.title!} sub={x.sub!} len={x.len} />
					: <End len={x.len} />}
			</Sequence>);
		})}
	</AbsoluteFill>);
};
