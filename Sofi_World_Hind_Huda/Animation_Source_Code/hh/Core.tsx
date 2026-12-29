// «حكاية هند وهدى» remake — core: orientation-aware camera, audio-driven lip sync, subtitles, episode/full shells.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, delayRender, continueRender, staticFile} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {k, L} from '../zahraa/Common';
import {HHDefs} from './Sets';
import ENV from './env.json';
import TR from './tr.json';
import CUES from './cues.json';
import CUTS from './cuts.json';

export type Seg = {i: number; a: number; b: number; t: string; sp?: string; ta?: number; tb?: number};
export const S = TR as Seg[];
export const CUT = CUTS as number[];
export const TOTAL = 602.07;
/** start / end of transcript segment i */
export const sa = (i: number) => S[i].a, sb = (i: number) => S[i].b;

/* ---- orientation ---- */
export const OCtx = React.createContext<'p' | 'l'>('p');
export const useO = () => React.useContext(OCtx);
export type CamV = {fx: number; fy: number; z: number};
/** camera: portrait frames 1080×1920 around (fx,fy); landscape reframes the same world for 1920×1080 (wider, a bit closer to faces) */
export const Cam: React.FC<CamV & {l?: Partial<CamV>; rot?: number; children: React.ReactNode}> = ({fx, fy, z, l, rot = 0, children}) => {
	const o = useO();
	if (o === 'l') {
		const lz = l?.z ?? z * 0.62, lfx = l?.fx ?? fx, lfy = l?.fy ?? fy + 40 / z;
		return <g transform={`translate(960,540) rotate(${rot}) scale(${lz}) translate(${-lfx},${-lfy})`}>{children}</g>;
	}
	return <g transform={`translate(540,960) rotate(${rot}) scale(${z}) translate(${-fx},${-fy})`}>{children}</g>;
};
/** interpolate two cameras */
export const cl = (a: CamV, b: CamV, x: number): CamV => ({fx: L(a.fx, b.fx, x), fy: L(a.fy, b.fy, x), z: L(a.z, b.z, x)});

/* ---- lip sync from the original audio envelope ---- */
const E = ENV as number[];
export const env = (t: number) => {const i = Math.max(0, Math.min(E.length - 1, Math.round(t * 30))); return E[i];};
/** mouth-open amount for a character at absolute time t: only while that character's quoted line is being spoken */
export const talkOf = (who: string, t: number) => {
	const s = S.find((x) => x.sp === who && t >= (x.ta ?? x.a) - 0.02 && t <= (x.tb ?? x.b) + 0.05);
	if (!s) return 0;
	return Math.min(1, env(t) * 1.15);
};
export const speaking = (who: string, t: number) => talkOf(who, t) > 0.12;

/* ---- fonts ---- */
let loaded: Promise<void> | null = null;
export const useHHFonts = () => {
	const [h] = React.useState(() => delayRender('hh-fonts'));
	React.useEffect(() => {
		loaded = loaded ?? Promise.all([
			new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-arabic-wght-normal.woff2')})`, {weight: '100 900'}).load().then((f) => {document.fonts.add(f);}),
			new FontFace('Aref Ruqaa', `url(${staticFile('fonts/aref-ruqaa-arabic-700-normal.woff2')})`, {weight: '700'}).load().then((f) => {document.fonts.add(f);}),
			new FontFace('Fredoka', `url(${staticFile('fonts/fredoka-latin-700-normal.woff2')})`, {weight: '700'}).load().then((f) => {document.fonts.add(f);}),
		]).then(() => undefined);
		loaded.then(() => continueRender(h)).catch(() => continueRender(h));
	}, [h]);
};

/* ---- overlays ---- */
const CL = CUES as [number, number, string][];
export const Subs: React.FC<{t: number}> = ({t}) => {
	const o = useO();
	const c = CL.find(([a, b]) => t >= a - 0.05 && t < b + 0.2);
	if (!c) return null;
	const op = k(t, c[0] - 0.05, c[0] + 0.1) * (1 - k(t, c[1] + 0.05, c[1] + 0.2));
	return (<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: o === 'l' ? 70 : 380, opacity: op}}>
		<div dir="rtl" style={{maxWidth: o === 'l' ? 1400 : 880, padding: '10px 30px 16px', borderRadius: 22, background: 'rgba(28,20,16,0.58)', fontFamily: 'Alexandria', fontWeight: 600, fontSize: o === 'l' ? 44 : 48, lineHeight: 1.42, color: '#fffaf0', textAlign: 'center', textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>{c[2]}</div>
	</AbsoluteFill>);
};
const Mark: React.FC = () => {const o = useO(); return (<AbsoluteFill style={{alignItems: 'flex-start', justifyContent: 'flex-start', padding: o === 'l' ? '40px 0 0 56px' : '150px 0 0 64px'}}>
	<div style={{opacity: 0.7, fontFamily: 'Fredoka', fontWeight: 700, fontSize: o === 'l' ? 30 : 34, color: '#fff8ec', letterSpacing: 1, textShadow: '0 2px 8px rgba(0,0,0,0.55)'}}>Sofi World</div>
</AbsoluteFill>);};
const AR = ['', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨'];
export const TITLES = ['', 'امتحان ما يتأجل', 'باب الطبيب', 'هدى ما سكتت', 'قرار هند', 'الحروف تدور', 'وراء باب القاعة', 'سؤال بالطريق', 'لأنچ أختي'];
/** hook title card for the first seconds of an episode */
const TitleCard: React.FC<{t: number; n: number; title?: string}> = ({t, n, title}) => {
	const o = k(t, 0.05, 0.35) * (1 - k(t, 2.6, 3.1));
	if (o <= 0) return null;
	return (<AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 300, opacity: o}}>
		<div dir="rtl" style={{transform: `translateY(${(1 - k(t, 0.05, 0.5)) * -30}px)`, textAlign: 'center'}}>
			<div style={{display: 'inline-block', padding: '8px 26px', borderRadius: 40, background: '#c25f78', color: '#fff', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 36}}>حكاية هند وهدى • الحلقة {AR[n]}</div>
			<div style={{marginTop: 18, fontFamily: 'Alexandria', fontWeight: 900, fontSize: 92, color: '#fffaf0', textShadow: '0 4px 18px rgba(0,0,0,0.6)'}}>{title ?? TITLES[n]}</div>
		</div>
	</AbsoluteFill>);
};
/** end card: on-screen text only (original audio untouched) */
const EndCard: React.FC<{t: number; a: number}> = ({t, a}) => {
	const o = k(t, a, a + 0.5);
	if (o <= 0) return null;
	return (<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: o, background: `rgba(20,14,12,${0.35 * o})`}}>
		<div dir="rtl" style={{transform: `scale(${L(0.92, 1, k(t, a, a + 0.6))})`, maxWidth: 900, padding: '34px 50px 42px', borderRadius: 40, background: 'rgba(255,249,238,0.95)', boxShadow: '0 14px 50px rgba(0,0,0,0.4)', textAlign: 'center'}}>
			<div style={{fontFamily: 'Alexandria', fontWeight: 800, fontSize: 60, lineHeight: 1.45, color: '#3a2a22'}}>تابعوا حتى تعرفون شنو صار بالحلقة الجاية</div>
			<div style={{marginTop: 14, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 34, color: '#c25f78'}}>Sofi World</div>
		</div>
	</AbsoluteFill>);
};
const Vign: React.FC = () => {const o = useO(); return <rect x={0} y={0} width={o === 'l' ? 1920 : 1080} height={o === 'l' ? 1080 : 1920} fill="url(#zvig)" opacity={0.42} />;};

/** renders the story world at absolute time `ta` */
export type World = React.FC<{t: number}>;
export const Frame: React.FC<{W: World; ta: number}> = ({W, ta}) => {
	const o = useO();
	return (<svg width={o === 'l' ? 1920 : 1080} height={o === 'l' ? 1080 : 1920} viewBox={o === 'l' ? '0 0 1920 1080' : '0 0 1080 1920'} style={{position: 'absolute'}}>
		<SetDefs /><HHDefs />
		<W t={ta} />
		<Vign />
	</svg>);
};
export const TAIL = 2.4;
/** one vertical episode: [a,b) of the story + title hook + end card (freeze on last frame while the card shows) */
export const HHEpisode: React.FC<{W: World; n: number}> = ({W, n}) => {
	useHHFonts();
	const a = CUT[n - 1], b = CUT[n], last = n === 8;
	const t = useCurrentFrame() / 30, ta = Math.min(a + t, b - 1 / 30);
	const fade = last ? k(t, b - a - 1.2, b - a) : 0;
	return (<OCtx.Provider value="p"><AbsoluteFill style={{background: '#000'}}>
		<Frame W={W} ta={ta} />
		<Subs t={a + t} />
		<Mark />
		<TitleCard t={t} n={n} />
		{!last && <EndCard t={t} a={b - a - 0.6} />}
		<AbsoluteFill style={{background: '#000', opacity: fade}} />
	</AbsoluteFill></OCtx.Provider>);
};
export const epFrames = (n: number) => Math.round((CUT[n] - CUT[n - 1] + (n === 8 ? 0 : TAIL)) * 30);
/** the full landscape film */
export const HHFullFilm: React.FC<{W: World}> = ({W}) => {
	useHHFonts();
	const t = useCurrentFrame() / 30;
	const fade = k(t, TOTAL - 1.4, TOTAL - 0.1) + (1 - k(t, 0, 0.6));
	return (<OCtx.Provider value="l"><AbsoluteFill style={{background: '#000'}}>
		<Frame W={W} ta={Math.min(t, TOTAL - 0.04)} />
		<Subs t={t} />
		<Mark />
		<AbsoluteFill style={{background: '#000', opacity: Math.min(1, fade)}} />
	</AbsoluteFill></OCtx.Provider>);
};

/* ---- 4-episode edition (each = two of the 8 parts joined) ---- */
export const CUT4 = [CUT[0], CUT[2], CUT[4], CUT[6], CUT[8]];
export const TITLES4 = ['', 'امتحان ما يتأجل', 'هدى ما سكتت', 'وراء باب القاعة', 'لأنچ أختي'];
export const HHEpisode4: React.FC<{W: World; n: number}> = ({W, n}) => {
	useHHFonts();
	const a = CUT4[n - 1], b = CUT4[n], last = n === 4;
	const t = useCurrentFrame() / 30, ta = Math.min(a + t, b - 1 / 30);
	const fade = last ? k(t, b - a - 1.2, b - a) : 0;
	return (<OCtx.Provider value="p"><AbsoluteFill style={{background: '#000'}}>
		<Frame W={W} ta={ta} />
		<Subs t={a + t} />
		<Mark />
		<TitleCard t={t} n={n} title={TITLES4[n]} />
		{!last && <EndCard t={t} a={b - a - 0.6} />}
		<AbsoluteFill style={{background: '#000', opacity: fade}} />
	</AbsoluteFill></OCtx.Provider>);
};
export const ep4Frames = (n: number) => Math.round((CUT4[n] - CUT4[n - 1] + (n === 4 ? 0 : TAIL)) * 30);
