// «Sofi World» — episode shell: shots + vignette + paper grain, Arabic subtitles (RTL, joined), small watermark,
// "fictional animated story" tag, and the closing engagement question card.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, delayRender, continueRender, staticFile} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Shots, Shot, Vig, Paper, FadeBlack, k} from '../zahraa/Common';
import VO from './vo.json';

export type Seg = {id: string; who: string; a: number; b: number; sub: string};
export const SEGS = VO as unknown as Record<'a' | 'b', {total: number; segs: Seg[]}>;
/** segment start/end by id, for timing shots to the voice */
export const at = (story: 'a' | 'b', id: string) => {const s = SEGS[story].segs.find((x) => x.id === id)!; return s;};

let loaded: Promise<void> | null = null;
export const useSWFonts = () => {
	const [h] = React.useState(() => delayRender('sw-fonts'));
	React.useEffect(() => {
		loaded = loaded ?? Promise.all([
			new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-arabic-wght-normal.woff2')})`, {weight: '100 900'}).load().then((f) => {document.fonts.add(f);}),
			new FontFace('Aref Ruqaa', `url(${staticFile('fonts/aref-ruqaa-arabic-700-normal.woff2')})`, {weight: '700'}).load().then((f) => {document.fonts.add(f);}),
			new FontFace('Fredoka', `url(${staticFile('fonts/fredoka-latin-700-normal.woff2')})`, {weight: '700'}).load().then((f) => {document.fonts.add(f);}),
		]).then(() => undefined);
		loaded.then(() => continueRender(h)).catch(() => continueRender(h));
	}, [h]);
};

/** subtitle cues from the voice segments: a segment with several lines ('|') is split in proportion to the characters */
export const cues = (story: 'a' | 'b'): [number, number, string][] => {
	const out: [number, number, string][] = [];
	for (const s of SEGS[story].segs) {
		if (s.id.endsWith('_q')) continue; // the question has its own card
		const parts = s.sub.split('|'), tot = parts.reduce((n, p) => n + p.length, 0);
		let a = s.a;
		parts.forEach((p) => {const d = ((s.b - s.a) * p.length) / tot; out.push([a, a + d, p]); a += d;});
	}
	return out;
};
const Subs: React.FC<{t: number; list: [number, number, string][]}> = ({t, list}) => {
	const c = list.find(([a, b]) => t >= a - 0.05 && t < b + 0.25);
	if (!c) return null;
	const o = k(t, c[0] - 0.05, c[0] + 0.12) * (1 - k(t, c[1] + 0.1, c[1] + 0.25));
	return (<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 360, opacity: o}}>
		<div dir="rtl" style={{maxWidth: 820, padding: '10px 28px 16px', borderRadius: 22, background: 'rgba(30,22,18,0.55)', fontFamily: 'Alexandria', fontWeight: 600, fontSize: 46, lineHeight: 1.42, color: '#fffaf0', textAlign: 'center', textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>{c[2]}</div>
	</AbsoluteFill>);
};
/** small watermark + fiction tag, top-left inside the safe area */
const Mark: React.FC = () => (<AbsoluteFill style={{alignItems: 'flex-start', justifyContent: 'flex-start', padding: '150px 0 0 64px'}}>
	<div style={{opacity: 0.72}}>
		<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 34, color: '#fff8ec', letterSpacing: 1, textShadow: '0 2px 8px rgba(0,0,0,0.55)'}}>Sofi World</div>
		<div dir="rtl" style={{marginTop: 2, fontFamily: 'Alexandria', fontWeight: 500, fontSize: 22, color: '#fff3df', textShadow: '0 2px 6px rgba(0,0,0,0.6)', textAlign: 'left'}}>قصة خيالية • رسوم متحركة</div>
	</div>
</AbsoluteFill>);
export const QCard: React.FC<{t: number; a: number; b: number; text: string}> = ({t, a, b, text}) => {
	const o = k(t, a, a + 0.5) * (1 - k(t, b - 0.4, b));
	if (o <= 0) return null;
	return (<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: o, paddingBottom: 260}}>
		<div dir="rtl" style={{transform: `translateY(${(1 - k(t, a, a + 0.6)) * 24}px)`, maxWidth: 880, padding: '30px 44px 38px', borderRadius: 36, background: 'rgba(255,249,238,0.93)', boxShadow: '0 14px 50px rgba(0,0,0,0.35)', textAlign: 'center'}}>
			<div style={{fontFamily: 'Alexandria', fontWeight: 800, fontSize: 30, color: '#c25f78', marginBottom: 10}}>💬 شاركونا بالتعليقات</div>
			<div style={{fontFamily: 'Alexandria', fontWeight: 700, fontSize: 54, lineHeight: 1.4, color: '#3a2a22'}}>{text}</div>
		</div>
	</AbsoluteFill>);
};

export const SWEp: React.FC<{list: Shot[]; frames: number; story: 'a' | 'b'; q: string; vig?: number}> = ({list, frames, story, q, vig = 0.4}) => {
	useSWFonts();
	const t = useCurrentFrame() / 30, end = frames / 30;
	const qs = at(story, story + '_q');
	const fade = k(t, end - 0.9, end - 0.05);
	return (<AbsoluteFill style={{background: '#000'}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
			<SetDefs />
			<Shots t={t} list={list} />
			<Vig a={vig} />
		</svg>
		<Paper a={0.26} />
		<Subs t={t} list={cues(story)} />
		<QCard t={t} a={qs.a - 0.3} b={end - 0.2} text={q} />
		<Mark />
		<FadeBlack o={fade} />
	</AbsoluteFill>);
};
