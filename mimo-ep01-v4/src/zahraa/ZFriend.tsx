// «زهراء وصديقتها زهراء» — EP1 «الأخت اللي تمنّيتها» (70.53 s audio) and EP2 «صديقتي وأختي» (78.03 s audio).
// No captions, no titles, no logos. Narration (unchanged) + soft bed are pre-mixed into public/zf/mixN.wav.
import React from 'react';
import {AbsoluteFill, Audio, Series, staticFile, useCurrentFrame} from 'remotion';
import {SetDefs} from './Sets';
import {Shots, Shot, Vig, Paper, FadeBlack, LandFrame, k, L} from './Common';
import {WedTwo, BX, FX, KidWatch, KidListen, SisClothes, SisUpset, SisHair, KidWindow, ClassMeet, ClassName, ClassClose, ClassNotes, ClassHelp, ClassLaugh, HallWalk, HallBench, HallTwo, DressLook, VanityPrep} from './ZFScenes';

export const ZF1_FRAMES = 2148; // 71.6 s
export const ZF2_FRAMES = 2373; // 79.1 s

/** a soft cream flash used when the story steps into a memory */
const Flash: React.FC<{t: number; at: number[]; d?: number}> = ({t, at, d = 0.45}) => {
	const o = Math.max(0, ...at.map((a) => 1 - Math.abs(t - a) / d));
	return o > 0 ? <rect x={-1600} y={-200} width={4300} height={2400} fill="#fff6e2" opacity={o * o * 0.85} /> : null;
};
const BF = BX + 8, BFY = 560; // bride face centre (world)

const EP1: Shot[] = [
	/* hook: close on the bride, widen to reveal the girl beside her; they look at each other and smile */
	{a: 0, b: 6.38, f: (t, lt) => {const w = k(lt, 0.3, 3.6), turn = k(lt, 3.3, 3.9);
		return <WedTwo t={t} lt={lt} id="h0" fx={L(BF, 550, w)} fy={L(BFY, 880, w)} z={L(2.6, 1.1, w)} bTurn={L(0.05, 0.45, turn)} bLook={[L(0, 1, turn), L(0.05, 0, turn)]} bMouth={turn > 0.6 ? 'smile' : 'soft'}
			fTurn={L(-0.1, -0.45, k(lt, 3.6, 4.1))} fLook={[L(-0.2, -1, k(lt, 3.6, 4.1)), 0]} fMouth={lt > 4.0 ? 'smile' : 'soft'} />;}},
	/* she never had a sister */
	{a: 6.38, b: 9.44, f: (t, lt) => <WedTwo t={t} lt={lt} id="h1" fx={BF + 6} fy={BFY + 10} z={L(2.3, 2.5, k(lt, 0, 3))} bTurn={0.15} bLook={[0.2, 0.55]} bMouth="soft" bTilt={L(0, -3, k(lt, 0.5, 2.5))} bLid={0.2} fTurn={-0.4} fLook={[-1, 0]} fMouth="smile" />},
	/* childhood: watching sisters together */
	{a: 9.44, b: 13.16, x: 0.3, f: (t, lt) => <KidWatch t={t} lt={lt} id="k0" fx={L(560, 520, k(lt, 0, 3.7))} fy={1080} z={L(1.0, 1.06, k(lt, 0, 3.7))} />},
	{a: 13.16, b: 16.54, f: (t, lt) => <KidWatch t={t} lt={lt + 3.7} id="k1" fx={L(300, 230, k(lt, 0, 3.4))} fy={L(960, 860, k(lt, 0, 3.4))} z={L(1.45, 1.9, k(lt, 0, 3.4))} wish={k(lt, 0.6, 1.4)} />},
	{a: 16.54, b: 19.44, f: (t, lt) => <KidListen t={t} lt={lt} id="k2" />},
	/* wish vignettes */
	{a: 19.44, b: 21.42, f: (t, lt) => <SisClothes t={t} lt={lt} id="v0" />},
	{a: 21.42, b: 24.14, f: (t, lt) => <SisUpset t={t} lt={lt} id="v1" />},
	{a: 24.14, b: 25.62, f: (t, lt) => <SisHair t={t} lt={lt} id="v2" />},
	{a: 25.62, b: 28.08, f: (t, lt) => <KidWindow t={t} lt={lt} id="k3" />},
	/* school: the classmate called Zahraa */
	{a: 28.08, b: 32.46, x: 0.8, f: (t, lt) => <ClassMeet t={t} lt={lt} id="c0" />},
	{a: 32.46, b: 34.78, f: (t, lt) => <ClassName t={t} lt={lt} id="c1" />},
	{a: 34.78, b: 38.9, f: (t, lt) => <ClassClose t={t} lt={lt} id="c2" />},
	{a: 38.9, b: 42.78, f: (t, lt) => <ClassNotes t={t} lt={lt} id="c3" />},
	{a: 42.78, b: 45.48, f: (t, lt) => <HallWalk t={t} lt={lt} id="c4" />},
	{a: 45.48, b: 48.52, f: (t, lt) => <HallBench t={t} lt={lt} id="c5" />},
	{a: 48.52, b: 51.42, f: (t, lt) => <ClassHelp t={t} lt={lt} id="c6" />},
	{a: 51.42, b: 55.68, f: (t, lt) => <ClassLaugh t={t} lt={lt} id="c7" />},
	/* the wedding approaches: the dress, a flash of the old wish */
	{a: 55.68, b: 59.5, x: 0.5, f: (t, lt) => <DressLook t={t} lt={lt} id="d0" />},
	{a: 59.5, b: 60.6, x: 0.15, f: (t, lt) => <KidWatch t={t} lt={lt + 2} id="d1" fx={300} fy={950} z={1.5} wish={1} />},
	{a: 60.6, b: 61.4, x: 0.15, f: (t, lt) => <DressLook t={t} lt={lt + 4} id="d2" fx={520} fy={690} z={2.3} />},
	/* wedding day: she turns to her friend… and understands */
	{a: 61.4, b: 64.34, f: (t, lt) => {const turn = k(lt, 0.5, 1.3);
		return <WedTwo t={t} lt={lt} id="w0" fx={550} fy={L(840, 800, k(lt, 0, 3))} z={L(1.35, 1.45, k(lt, 0, 3))} bTurn={L(0, 0.45, turn)} bLook={[L(0, 1, turn), 0]} bMouth="soft" fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />;}},
	{a: 64.34, b: 66.7, f: (t, lt) => <WedTwo t={t} lt={lt} id="w1" fx={BF + 10} fy={BFY} z={L(2.4, 2.55, k(lt, 0, 2.4))} bTurn={0.45} bLook={[1, 0]} bBrows={lt < 1.2 ? -0.35 : 0} bMouth={lt > 1.3 ? 'smile' : 'soft'} fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />},
	{a: 66.7, b: 71.6, f: (t, lt) => <WedTwo t={t} lt={lt} id="w2" fx={BF + 12} fy={BFY + 4} z={L(2.55, 3.15, k(lt, 0, 4.2))} bTurn={0.45} bLook={[1, 0.02]} bMouth="smile" bTilt={L(0, 3, k(lt, 0.5, 3))} fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />},
];

const EP2: Shot[] = [
	/* continues the exact wedding frame where EP1 ended, then opens to both girls */
	{a: 0, b: 3.42, f: (t, lt) => {const w = k(lt, 0.4, 3.0);
		return <WedTwo t={t} lt={lt} id="e0" fx={L(BF + 12, 550, w)} fy={L(BFY + 4, 880, w)} z={L(3.15, 1.1, w)} bTurn={0.45} bLook={[1, 0]} bMouth="smile" bTilt={L(3, 0, w)} fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />;}},
	/* …as she stood with her every day before (match: same positions, school days) */
	{a: 3.42, b: 6.84, x: 0.6, f: (t, lt) => <HallTwo t={t} lt={lt} id="e1" fx={550} fy={L(880, 860, k(lt, 0, 3.4))} z={L(1.1, 1.18, k(lt, 0, 3.4))} />},
	{a: 6.84, b: 8.36, x: 0.5, f: (t, lt) => <WedTwo t={t} lt={lt} id="e2" fx={BF + 10} fy={BFY} z={L(2.4, 2.5, k(lt, 0, 1.5))} bTurn={0.45} bLook={[1, 0]} bBrows={lt < 0.7 ? -0.3 : 0} bMouth={lt > 0.6 ? 'smile' : 'soft'} fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />},
	/* the friend fixes the flowers in her hair (the sister-gesture she once wished for) */
	{a: 8.36, b: 11.92, f: (t, lt) => {const h = k(lt, 0.4, 1.3) * (1 - k(lt, 2.9, 3.5));
		return <WedTwo t={t} lt={lt} id="e3" fx={560} fy={L(760, 720, k(lt, 0, 3.5))} z={L(1.55, 1.65, k(lt, 0, 3.5))} hair={h} bTurn={0.35} bLook={[0.9, -0.35]} bMouth="smile" fTurn={-0.45} fLook={[-0.9, -0.2]} fMouth="smile" />;}},
	{a: 11.92, b: 14.0, f: (t, lt) => <WedTwo t={t} lt={lt} id="e4" fx={555} fy={565} z={L(1.9, 2.0, k(lt, 0, 2))} bTurn={0.45} bLook={[1, 0]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth="grin" fTilt={-3} />},
	/* memories: how they met, grew close */
	{a: 14.0, b: 16.58, f: (t, lt) => <ClassMeet t={t} lt={lt + 1.5} id="e5" g="mem" />},
	{a: 16.58, b: 19.4, f: (t, lt) => <HallWalk t={t} lt={lt} id="e6" g="mem" />},
	{a: 19.4, b: 21.58, f: (t, lt) => <HallBench t={t} lt={lt + 0.6} id="e7" g="mem" />},
	{a: 21.58, b: 24.9, f: (t, lt) => <ClassClose t={t} lt={lt} id="e8" g="mem" mouth="soft" />},
	{a: 24.9, b: 26.6, f: (t, lt) => <ClassHelp t={t} lt={lt + 0.5} id="e9" g="mem" />},
	{a: 26.6, b: 28.12, f: (t, lt) => <VanityPrep t={t} lt={lt} id="e10" />},
	/* the wedding: guests, then the two of them */
	{a: 28.12, b: 30.4, f: (t, lt) => <WedTwo t={t} lt={lt} id="e11" guests fx={540} fy={1000} z={L(0.9, 0.95, k(lt, 0, 2.3))} bTurn={0.2} bLook={[0.3, 0]} bMouth="smile" fTurn={-0.3} fLook={[-0.6, 0]} fMouth="smile" />},
	{a: 30.4, b: 33.28, f: (t, lt) => {const p = k(lt, 0, 2.8);
		return <WedTwo t={t} lt={lt} id="e12" guests fx={L(540, 550, p)} fy={L(1000, 800, p)} z={L(0.95, 1.5, p)} bTurn={0.45} bLook={[1, 0]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />;}},
	{a: 33.28, b: 35.88, f: (t, lt) => <WedTwo t={t} lt={lt} id="e13" fx={FX - 8} fy={572} z={L(2.3, 2.45, k(lt, 0, 2.6))} bTurn={0.45} bLook={[1, 0]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth={lt > 0.8 ? 'grin' : 'smile'} />},
	{a: 35.88, b: 38.2, f: (t, lt) => <ClassLaugh t={t} lt={lt + 0.3} id="e14" g="mem" />},
	{a: 38.2, b: 39.76, f: (t, lt) => <WedTwo t={t} lt={lt} id="e15" guests fx={550} fy={900} z={1.15} bTurn={0.45} bLook={[1, 0]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth="grin" />},
	/* others see a bride and her friend… she sees her sister */
	{a: 39.76, b: 42.86, f: (t, lt) => <WedTwo t={t} lt={lt} id="e16" guests fx={L(560, 540, k(lt, 0, 3))} fy={1010} z={0.92} bTurn={0.1} bLook={[0.2, 0]} bMouth="smile" fTurn={-0.15} fLook={[-0.3, 0]} fMouth="smile" />},
	{a: 42.86, b: 45.66, f: (t, lt) => <WedTwo t={t} lt={lt} id="e17" fx={555} fy={L(640, 610, k(lt, 0, 2.8))} z={L(1.75, 1.9, k(lt, 0, 2.8))} bTurn={0.45} bLook={[1, 0]} bMouth="smile" bTilt={3} fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />},
	/* what she wants to tell her */
	{a: 45.66, b: 47.86, f: (t, lt) => <WedTwo t={t} lt={lt} id="e18" fx={555} fy={L(840, 820, k(lt, 0, 2.2))} z={L(1.35, 1.42, k(lt, 0, 2.2))} hold={k(lt, 0.3, 1.2)} bTurn={0.45} bLook={[1, 0.1]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0.1]} fMouth="smile" />},
	{a: 47.86, b: 51.14, f: (t, lt) => <KidWatch t={t} lt={lt} id="e19" fx={L(480, 300, k(lt, 0, 3.2))} fy={L(1060, 960, k(lt, 0, 3.2))} z={L(1.0, 1.45, k(lt, 0, 3.2))} wish={k(lt, 1.2, 2)} />},
	{a: 51.14, b: 53.88, f: (t, lt) => <ClassMeet t={t} lt={lt + 1.6} id="e20" g="mem" />},
	{a: 53.88, b: 55.88, f: (t, lt) => <ClassNotes t={t} lt={lt + 0.4} id="e21" g="mem" />},
	{a: 55.88, b: 58.56, f: (t, lt) => <ClassLaugh t={t} lt={lt} id="e22" g="mem" />},
	{a: 58.56, b: 61.02, f: (t, lt) => <HallBench t={t} lt={lt} id="e23" g="mem" />},
	{a: 61.02, b: 63.08, f: (t, lt) => <ClassHelp t={t} lt={lt + 0.1} id="e24" g="mem" />},
	{a: 63.08, b: 66.0, f: (t, lt) => <WedTwo t={t} lt={lt} id="e25" fx={555} fy={L(820, 780, k(lt, 0, 2.9))} z={L(1.35, 1.5, k(lt, 0, 2.9))} hold={1} bTurn={0.45} bLook={[1, 0]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth="grin" />},
	{a: 66.0, b: 68.16, f: (t, lt) => <WedTwo t={t} lt={lt} id="e26" guests clap={1} fx={545} fy={980} z={L(0.95, 1.0, k(lt, 0, 2.2))} hold={1} bTurn={0.3} bLook={[0.6, 0]} bMouth="grin" fTurn={-0.3} fLook={[-0.6, 0]} fMouth="grin" />},
	{a: 68.16, b: 70.0, f: (t, lt) => <WedTwo t={t} lt={lt} id="e27" fx={BF + 10} fy={BFY} z={L(2.4, 2.6, k(lt, 0, 1.8))} hold={1} bTurn={0.3} bLook={[0.6, 0.1]} bBlink={k(lt, 0.3, 0.6) * (1 - k(lt, 1.4, 1.7))} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" />},
	{a: 70.0, b: 72.06, f: (t, lt) => <HallWalk t={t} lt={lt + 1} id="e28" g="mem" />},
	/* the hug */
	{a: 72.06, b: 76.08, f: (t, lt) => <WedTwo t={t} lt={lt} id="e29" fx={L(550, 545, k(lt, 0, 4))} fy={L(800, 740, k(lt, 0, 4))} z={L(1.45, 1.7, k(lt, 0, 4))} hug={k(lt, 0.2, 1.4)} bTurn={0.45} bLook={[1, 0.1]} bMouth="smile" bBlink={k(lt, 1.6, 1.9) * (1 - k(lt, 3.2, 3.5))} fTurn={-0.45} fLook={[-1, 0.1]} fMouth="smile" fBlink={k(lt, 1.7, 2.0) * (1 - k(lt, 3.3, 3.6))} />},
	/* side by side, holding hands, calm */
	{a: 76.08, b: 79.1, x: 0.5, f: (t, lt) => <WedTwo t={t} lt={lt} id="e30" fx={550} fy={L(820, 900, k(lt, 0, 3))} z={L(1.4, 1.1, k(lt, 0, 3))} hold={1} bTurn={0.3} bLook={[0.5, 0]} bMouth="smile" bTilt={4} fTurn={-0.3} fLook={[-0.5, 0]} fMouth="smile" fTilt={-4} />},
];

type EpP = {list: Shot[]; audio?: string; frames: number; flash: number[]; fadeIn?: number; fadeOut?: boolean; land?: boolean};
const Ep: React.FC<EpP> = ({list, audio, frames, flash, fadeIn = 0.35, fadeOut = true, land}) => {
	const t = useCurrentFrame() / 30, end = frames / 30;
	const o = Math.max(fadeIn > 0 ? 1 - k(t, 0, fadeIn) : 0, fadeOut ? k(t, end - 1.15, end - 0.15) : 0);
	const ov = land ? 'visible' as const : undefined;
	return (<LandFrame land={land}><AbsoluteFill style={{background: '#000', overflow: ov}}>
		{audio && <Audio src={staticFile(audio)} />}
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: ov}}>
			<SetDefs />
			<Shots t={t} list={list} />
			<Flash t={t} at={flash} />
			<Vig a={0.42} />
		</svg>
		<Paper a={0.36} />
		<FadeBlack o={o} />
	</AbsoluteFill></LandFrame>);
};
const F1 = [9.44, 59.5, 60.6], F2 = [14.0, 47.86, 70.0];
export const ZFriendEP01: React.FC = () => <Ep list={EP1} audio="zf/mix1.wav" frames={ZF1_FRAMES} flash={F1} />;
export const ZFriendEP02: React.FC = () => <Ep list={EP2} audio="zf/mix2.wav" frames={ZF2_FRAMES} flash={F2} fadeIn={0.25} />;

/* full film (YouTube, 1920×1080): EP1 up to the short pause after its closing question, then EP2 straight on —
   EP1's last frame and EP2's first frame are the same wedding close-up, so nothing is repeated. */
export const ZF_CUT1 = 2127; // 70.9 s (narration ends 70.30)
export const ZFYT_FRAMES = ZF_CUT1 + ZF2_FRAMES;
export const ZFriendYT: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Audio src={staticFile('zf/mixYT.wav')} />
	<Series>
		<Series.Sequence durationInFrames={ZF_CUT1}><Ep land list={EP1} frames={ZF1_FRAMES} flash={F1} fadeOut={false} /></Series.Sequence>
		<Series.Sequence durationInFrames={ZF2_FRAMES}><Ep land list={EP2} frames={ZF2_FRAMES} flash={F2} fadeIn={0} /></Series.Sequence>
	</Series>
</AbsoluteFill>);
