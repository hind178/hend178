// YouTube 16:9 film, two vertical teasers, covers + thumbnail
import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {WindowRoom} from '../zahraa/Sets';
import {OldStreet} from '../hh/Sets';
import {OCtx, useO, useHHFonts} from '../hh/Core';
import {Shot} from '../zahraa/Common';
import {SA7Test} from './Test';
import {EP1B} from './Ep1';
import {EP2} from './Ep2';
import {EP3, EP3_END} from './Ep3';
import {Frame7, Part, SFX1, SFX2, SFX3, Sfx} from './Epi';
import {C, F, Cam, k, Memory, MemEdge, Warm, Night, Sunset, NightRoom, PhoneB, PhonePOV, ThePhoto, Card, Tree} from './Kit7';
import {Z} from '../zahraa/Rig';

const fr = (s: number) => Math.round(s * 30);
/* ---------- the 16:9 film ---------- */
const HOOK = 795, C1 = 65.8, C2 = 85.1, END = 20;
const cut = (l: Sfx[], c: number) => l.filter(([, a]) => a < c - 0.3);
const EndScene: React.FC = () => {
	useHHFonts();
	const t = useCurrentFrame() / 30;
	return <OCtx.Provider value="l"><AbsoluteFill style={{background: '#000'}}>
		<Frame7 t={t} list={[{a: 0, b: 99, x: 0, f: (tt: number) => <g><Cam fx={540} fy={1000} z={0.9} l={{fx: 760, fy: 980, z: 0.62}}><OldStreet t={tt} />
			<C w="saSh17" id="end1" t={tt} x={420 + Math.min(tt, 6) * 40} y={1330} s={0.6} turn={0.5} walkAmt={tt < 6 ? 1 : 0} mouth="smile" look={[0.4, -0.1]} /><Sunset a={1.2} /></Cam>
			<rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.25 * k(tt, 2, 5)} /></g>} as Shot]} />
		<AbsoluteFill style={{background: '#000', opacity: Math.max(0, 1 - t * 2)}} />
		<Audio src={staticFile('sa7/vo_end.mp3')} />
		<Audio src={staticFile('sa7/birds.mp3')} volume={0.12} loop />
	</AbsoluteFill></OCtx.Provider>;
};
export const filmFrames = HOOK + fr(C1) + fr(C2) + fr(EP3_END + 0.6) + fr(END);
export const SA7Film: React.FC = () => {
	let at = 0; const seg = (d: number) => {const a = at; at += d; return a;};
	return <OCtx.Provider value="l"><AbsoluteFill style={{background: '#000'}}>
		<Sequence from={seg(HOOK)} durationInFrames={HOOK}><SA7Test /></Sequence>
		<Sequence from={seg(fr(C1))} durationInFrames={fr(C1)}><Part o="l" list={EP1B} vo="vo_ep1b.mp3" sfx={cut(SFX1, C1)} end={C1} /></Sequence>
		<Sequence from={seg(fr(C2))} durationInFrames={fr(C2)}><Part o="l" list={EP2} vo="vo_ep2.mp3" sfx={cut(SFX2, C2)} end={C2} /></Sequence>
		<Sequence from={seg(fr(EP3_END + 0.6))} durationInFrames={fr(EP3_END + 0.6)}><Part o="l" list={EP3} vo="vo_ep3.mp3" sfx={SFX3} end={EP3_END} /></Sequence>
		<Sequence from={seg(fr(END))} durationInFrames={fr(END)}><EndScene /></Sequence>
	</AbsoluteFill></OCtx.Provider>;
};

/* ---------- teasers ---------- */
/** a silent clip of a story part, from world time t0 */
const Clip: React.FC<{list: Shot[]; t0: number}> = ({list, t0}) => {useHHFonts(); const t = t0 + useCurrentFrame() / 30; return <AbsoluteFill style={{background: '#000'}}><Frame7 list={list} t={t} /></AbsoluteFill>;};
const TestClip: React.FC<{f0: number}> = ({f0}) => <Sequence from={-f0}><SA7Test mute /></Sequence>;
type Seg = [number, number, React.ReactNode]; // start s, end s, content
const EndCard: React.FC = () => {useHHFonts(); const t = useCurrentFrame() / 30;
	return <AbsoluteFill style={{background: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920"><Cam fx={540} fy={960} z={1}><PhonePOV t={t}><ThePhoto id="tpe" blur={8} /></PhonePOV></Cam><Card t={t} a={0} text="القصة الكاملة على يوتيوب" sub="Sofi World" size={68} /></svg></AbsoluteFill>;};
const Teaser: React.FC<{segs: Seg[]; vo: string; sfx: Sfx[]}> = ({segs, vo, sfx}) => <OCtx.Provider value="p"><AbsoluteFill style={{background: '#000'}}>
	{segs.map(([a, b, n], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}>{n}</Sequence>)}
	<Audio src={staticFile('sa7/' + vo)} />
	{sfx.map(([f, a, v, d], i) => <Sequence key={'s' + i} from={fr(a)} durationInFrames={fr(d ?? 4)}><Audio src={staticFile('sa7/' + f)} volume={v} loop={!!d && d > 4} /></Sequence>)}
</AbsoluteFill></OCtx.Provider>;
const T1: Seg[] = [[0, 2.2, <TestClip f0={20} />], [2.2, 4.3, <TestClip f0={108} />], [4.3, 6.6, <TestClip f0={171} />], [6.6, 9.44, <TestClip f0={360} />],
	[9.44, 12.5, <TestClip f0={600} />], [12.5, 15.5, <Clip list={EP1B} t0={62.3} />], [15.5, 17.0, <TestClip f0={717} />], [17.0, 23.0, <EndCard />]];
const T2: Seg[] = [[0, 3.92, <Clip list={EP1B} t0={9.6} />], [3.92, 6.76, <Clip list={EP2} t0={41.2} />], [6.76, 9.0, <Clip list={EP2} t0={69.4} />], [9.0, 10.04, <Clip list={EP2} t0={72.32} />],
	[10.04, 12.5, <Clip list={EP2} t0={73.6} />], [12.5, 16.16, <Clip list={EP2} t0={79.6} />], [16.16, 23.0, <EndCard />]];
export const SA7Teaser1: React.FC = () => <Teaser segs={T1} vo="vo_t1.mp3" sfx={[['roomnt.mp3', 0, 0.3, 17], ['pick.wav', 2.9, 0.5], ['rustle.wav', 9.6, 0.5], ['thump.wav', 15.5, 0.5]]} />;
export const SA7Teaser2: React.FC = () => <Teaser segs={T2} vo="vo_t2.mp3" sfx={[['birds.mp3', 0, 0.18, 3.9], ['roomnt.mp3', 3.9, 0.25, 2.9], ['home.mp3', 6.8, 0.22, 3.3], ['birds.mp3', 10.0, 0.15, 2.5], ['ring.mp3', 12.7, 0.5], ['door.mp3', 14.6, 0.45]]} />;

/* ---------- covers ---------- */
const Title: React.FC<{text: string; sub?: string; y?: number; size?: number; x?: number; anchor?: string; c?: string}> = ({text, sub, y, size, x, anchor = 'middle', c = '#ffffff'}) => {
	const o = useO(); const W = o === 'l' ? 1920 : 1080, H = o === 'l' ? 1080 : 1920;
	const fs = size ?? (o === 'l' ? 150 : 118), ty = y ?? (o === 'l' ? 210 : 330), tx = x ?? W / 2;
	return <g>
		<rect x={0} y={0} width={W} height={ty + 120} fill="url(#tgrad)" />
		<defs><linearGradient id="tgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.6} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
		<text x={tx} y={ty} textAnchor={anchor} direction="rtl" fontFamily="Alexandria" fontWeight={900} fontSize={fs} fill={c} stroke="#1a0f14" strokeWidth={fs * 0.12} paintOrder="stroke" strokeLinejoin="round">{text}</text>
		{sub && <text x={tx} y={ty + fs * 0.85} textAnchor={anchor} direction="rtl" fontFamily="Alexandria" fontWeight={700} fontSize={fs * 0.42} fill="#ffd38a" stroke="#1a0f14" strokeWidth={fs * 0.06} paintOrder="stroke">{sub}</text>}
		<text x={W / 2} y={H - 40} textAnchor="middle" fontFamily="Alexandria" fontWeight={500} fontSize={o === 'l' ? 0 : 0} fill="#fff">{''}</text>
	</g>;
};
const Blur: React.FC<{id: string; s: number; children: React.ReactNode}> = ({id, s, children}) => <g><defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={s} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;
const Glow: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0.55}) => <g><defs><radialGradient id={`gl${x}`}><stop offset="0" stopColor="#cfe8ff" stopOpacity={a} /><stop offset="1" stopColor="#cfe8ff" stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#gl${x})`} style={{mixBlendMode: 'screen'}} /></g>;
/* Shams holding the glowing phone at her chest */
const ShPhone: React.FC<{w?: any; x: number; mouth?: any; tear?: number; brows?: number; look?: [number, number]; id: string}> = ({w = 'saSh14', x, mouth = 'sad', tear = 0, brows = -0.5, look = [0, 0.6], id}) => <g>
	<C w={w} id={id} t={0} x={x} turn={0.05} reachR={[x - 12, F - 590]} reachL={[x + 12, F - 590]} mouth={mouth} tear={tear} brows={brows} look={look} noBlink />
	<PhoneB c={[x, F - 620]} /><Glow x={x} y={F - 690} r={210} a={0.3} />
</g>;
const Frame: React.FC<{o: 'p' | 'l'; children: React.ReactNode}> = ({o, children}) => {useHHFonts(); const W = o === 'l' ? 1920 : 1080, H = o === 'l' ? 1080 : 1920;
	return <OCtx.Provider value={o}><AbsoluteFill style={{background: '#000'}}><Frame7 t={0} list={[{a: 0, b: 9, x: 0, f: () => <>{children}</>} as Shot]} /></AbsoluteFill></OCtx.Provider>;};

export const EP01Cover: React.FC = () => <Frame o="p">
	<Cam fx={640} fy={F - 640} z={2.0}><NightRoom fr={0} />
		<Blur id="b1" s={5}><C w="saBro" id="cb" t={0} x={820} turn={-0.3} mouth="flat" brows={-0.3} look={[-0.8, 0]} /></Blur>
		<Night a={0.4} /><ShPhone x={520} id="c1" mouth="soft" brows={0.5} look={[0, 0.55]} /></Cam>
	<Title text="سرّ تلفون أخوها" sub="شمس وآدم • الجزء ١" y={1560} size={104} /></Frame>;
export const EP02Cover: React.FC = () => <Frame o="p">
	<Cam fx={560} fy={F - 760} z={2.7}><WindowRoom t={0} m="loss" />
		<g opacity={0.55}><Blur id="b2" s={9}><C w="saAd17" id="ca" t={0} x={300} y={F + 40} turn={0.3} mouth="smile" look={[0.5, 0]} /></Blur></g><Memory />
		<C w="saSh14" id="c2" t={0} x={640} turn={-0.15} mouth="sad" brows={-0.9} tear={1} lid={0.15} look={[-0.4, 0.1]} noBlink /></Cam>
	<Title text="ليش ما حبني؟" sub="شمس وآدم • الجزء ٢" y={1560} size={110} /></Frame>;
const KidsRow: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x},${y}) scale(${s}) translate(-540,-1450)`}>
	<Z who="saAdB" id="kr4" t={0} x={180} y={1450} mouth="grin" breathe={0} /><Z who="saAd11" id="kr3" t={0} x={420} y={1450} mouth="smile" breathe={0} />
	<Z who="saSh8" id="kr1" t={0} x={660} y={1450} mouth="grin" breathe={0} /><Z who="saBroK" id="kr2" t={0} x={900} y={1450} mouth="grin" breathe={0} /></g>;
export const EP03Cover: React.FC = () => <Frame o="p">
	<Cam fx={560} fy={F - 700} z={2.2}><WindowRoom t={0} m="mem" />
		<g opacity={0.5}><Blur id="b3" s={4}><KidsRow x={560} y={F - 470} s={0.34} /></Blur></g>
		<C w="saSh17" id="c3" t={0} x={560} turn={0.05} mouth="smile" lid={0.12} look={[0.1, -0.1]} blush={0.3} /><Sunset a={1.1} /></Cam>
	<Title text="وأخيرًا… اختاروني" sub="شمس وآدم • الجزء ٣" y={1560} size={96} /></Frame>;
export const Thumb: React.FC = () => <Frame o="l">
	<Cam fx={0} fy={0} z={1} l={{fx: 800, fy: F - 905, z: 1.7}}><NightRoom fr={0} />
		<ShPhone x={1031} id="th1" mouth="sad" tear={1} brows={-0.8} look={[0, 0.5]} /><Night a={0.35} /></Cam>
	<g>{/* childhood memory bubble */}
		<defs><clipPath id="mem"><circle cx={560} cy={640} r={330} /></clipPath><radialGradient id="mg"><stop offset="0.6" stopColor="#ffe9b8" stopOpacity={0.5} /><stop offset="1" stopColor="#ffe9b8" stopOpacity={0} /></radialGradient></defs>
		<circle cx={560} cy={640} r={420} fill="url(#mg)" />
		<g clipPath="url(#mem)"><rect x={190} y={300} width={760} height={700} fill="#cfe6f2" /><rect x={190} y={760} width={760} height={260} fill="#d9c7a0" /><Tree x={860} y={800} s={0.5} t={0} />
			<g transform="translate(560,1000) scale(0.62) translate(-540,-1450)"><Z who="saAd11" id="th2" t={0} x={430} y={1450} mouth="smile" breathe={0} turn={0.2} /><Z who="saSh8" id="th3" t={0} x={660} y={1450} mouth="grin" breathe={0} turn={-0.2} /></g>
			<rect x={190} y={300} width={760} height={700} fill="#f6d9a0" opacity={0.3} /></g>
		<circle cx={560} cy={640} r={330} fill="none" stroke="#fff4dc" strokeWidth={14} />
	</g>
	<Title text="٧ سنوات… وهو ما يدري!" y={170} size={124} />
</Frame>;
export const T1Cover: React.FC = () => <Frame o="p"><Cam fx={540} fy={960} z={1}><PhonePOV t={0}><ThePhoto id="tc1" /></PhonePOV></Cam><Title text="صورة وحدة… كل ليلة" sub="القصة الكاملة على يوتيوب" y={250} size={80} /></Frame>;
export const T2Cover: React.FC = () => <Frame o="p">
	<Cam fx={560} fy={F - 700} z={2.0}><WindowRoom t={0} m="night" /><C w="saSh16" id="tc2" t={0} x={600} turn={0.5} look={[0.9, -0.1]} mouth="sad" brows={-0.4} lid={0.1} /><Night a={0.5} />
		<g opacity={0.45}><Blur id="b4" s={4}><KidsRow x={330} y={F - 300} s={0.42} /></Blur></g></Cam>
	<Title text="٧ سنوات من الحب الصامت" sub="القصة الكاملة على يوتيوب" y={1560} size={68} /></Frame>;

export const SA7FilmComps: React.FC = () => <>
	<Composition id="SA7Film" component={SA7Film} durationInFrames={filmFrames} fps={30} width={1920} height={1080} />
	<Composition id="SA7Teaser1" component={SA7Teaser1} durationInFrames={fr(23)} fps={30} width={1080} height={1920} />
	<Composition id="SA7Teaser2" component={SA7Teaser2} durationInFrames={fr(23)} fps={30} width={1080} height={1920} />
	<Composition id="SA7EP01Cover" component={EP01Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
	<Composition id="SA7EP02Cover" component={EP02Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
	<Composition id="SA7EP03Cover" component={EP03Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
	<Composition id="SA7Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
	<Composition id="SA7T1Cover" component={T1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
	<Composition id="SA7T2Cover" component={T2Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
</>;
