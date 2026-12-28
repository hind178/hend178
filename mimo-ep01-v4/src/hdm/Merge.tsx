// «هند وديمَن» v2 — three longer episodes: (1+2), (3+4), (5+6). Each ends on a new cliffhanger question;
// the last one adds Deman's daughter ("my daughter is my second chance") before the closing message.
// The part plan lives in merge.json so the audio script (progress/hdm/merge.py) uses the very same frames.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {HDEp, k, L} from './Kit';
import type {Shot} from './Kit';
import * as S from './Scenes';
import type {CS} from './Scenes';
import {HDMEp} from './Eps';
import {EndLine} from './Text';
import plan from './merge.json';

type F = (t: number, lt: number) => React.ReactNode;
type Part = {ep?: number; a?: number; b?: number; clip?: string; len?: number; dip?: boolean; tail?: boolean};
const seq = (end: number, ...p: [number, F][]): Shot[] => p.map(([a, f], i) => ({a, b: i < p.length - 1 ? p[i + 1][0] : end, f}));
const on = (t: number, a: number, b: number) => t >= a && t <= b;
const say = (t: number, a: number, b: number, rest: CS = {}): CS => (on(t, a, b) ? {...rest, talk: true} : rest);
const sw = (t: number, s = 0) => Math.sin(t * 8 + s) * 0.05;

/* cliffhanger 1 — "what was that reason?" — Hind at home: the task stays in her head while her sister plays */
const Q1 = seq(216 / 30,
	[0, (t, lt) => <S.Siblings t={t} lt={lt} id="q1a" who="hnd" think={k(lt, 0.3, 1.2)} fx={L(560, 480, k(lt, 0, 7))} fy={1060} z={L(1.1, 1.35, k(lt, 0, 7))} c={{pose: 'chin', look: lt < 3.6 ? [0.6, 0.2] : [0.1, -0.4], mouth: 'flat', turn: 0.3}} />],
);
/* cliffhanger 2 — "what was that question?" — both quiet at the café */
const Q2 = seq(258 / 30,
	[0, (t, lt) => <S.Cafe t={t} lt={lt} id="q2a" fx={540} fy={L(1060, 980, k(lt, 0, 8))} z={L(1.15, 1.45, k(lt, 0, 8))}
		h={{pose: lt > 3 ? 'chin' : 'desk', look: lt > 3 ? [0.4, -0.3] : [1, 0.1], mouth: 'soft'}} d={{look: lt > 4 ? [-0.3, 0.5] : [-1, 0.1], mouth: 'soft', lid: lt > 4 ? 0.25 : 0}} />],
);
/* Deman's daughter: her second chance (VO dtr.mp3, 25.3 s) */
const DTR = seq(780 / 30,
	[0, (t, lt) => <S.MomDaughter t={t} lt={lt} id="da" fx={L(600, 560, k(lt, 0, 4))} z={L(1.05, 1.15, k(lt, 0, 4))} kid={{look: [-0.1, 0.7], mouth: 'smile'}} />],
	[4.0, (t, lt) => <S.MomDaughter t={t} lt={lt} id="db" fx={760} fy={1160} z={1.85}
		kid={{look: lt > 1.1 ? [-0.8, -0.2] : [-0.1, 0.7], turn: lt > 1.1 ? -0.4 : -0.15, mouth: lt > 0.9 ? 'grin' : 'smile', tilt: on(lt, 1.0, 2.0) ? sw(t) : 0}} />],
	[6.4, (t, lt) => <S.MomDaughter t={t} lt={lt} id="dc" fx={330} fy={L(930, 900, k(lt, 0, 2.2))} z={1.9} c={{mouth: lt > 1.2 ? 'soft' : 'smile', look: lt > 1.2 ? [0.6, 0.6] : [1, 0.35], lid: lt > 1.2 ? 0.3 : 0}} />],
	[8.6, (t, lt) => <S.HomeStudy t={t} lt={lt} id="dd" who="dmn" night think={0.8} z={L(1.2, 1.35, k(lt, 0, 2.4))} c={{pose: 'write', look: [0.3, 0.75], mouth: 'flat'}} />],
	[11.0, (t, lt) => <S.Cafe t={t} lt={lt} id="de" fx={L(560, 640, k(lt, 0, 5.4))} fy={940} z={1.45} h={{mouth: 'soft'}} d={say(t, 12.96, 16.4, {mouth: 'smile'})} />],
	[16.4, (t, lt) => <S.MomDaughter t={t} lt={lt} id="df" fx={640} fy={1100} z={1.35} kid={{mouth: 'grin', look: [-0.2, 0.6], tilt: sw(t, 1)}} c={{mouth: 'smile'}} />],
	[20.4, (t, lt) => <S.Cafe t={t} lt={lt} id="dg" fx={660} fy={920} z={1.6} h={{mouth: 'smile'}} d={say(t, 20.4, 22.0, {mouth: 'soft', look: [-1, 0.1]})} />],
	[22.3, (t, lt) => <S.MomDaughter t={t} lt={lt} id="dh" fx={L(560, 520, k(lt, 0, 3.7))} fy={1080} z={L(1.15, 1.35, k(lt, 0, 3.7))}
		kid={{look: [-0.8, -0.15], turn: -0.4, mouth: 'grin'}} c={{mouth: 'smile', look: [1, 0.4]}} />],
);
/* last episode's closing call: no "next part" — follow for the stories to come (VO out3.mp3, 4.3 s) */
const OUT3 = seq(186 / 30,
	[0, (t, lt) => <S.Cafe t={t} lt={lt} id="o3" fx={540} z={L(1.1, 1.18, k(lt, 0, 6.2))} h={{mouth: 'smile', pose: 'cup'}} d={{mouth: 'smile'}} />],
);
export const OUT3_TEXT = 'تابعونا حتى تشوفون كل القصص الجاية\nأول ما تنزل.';
const CLIPS: Record<string, {list: Shot[]; len: number}> = {q1: {list: Q1, len: 216}, q2: {list: Q2, len: 258}, dtr: {list: DTR, len: 780}, out3: {list: OUT3, len: 186}};

export const MPARTS = (m: number): Part[] => (plan.eps as Record<string, Part[]>)[String(m)];
const plen = (p: Part) => (p.clip ? p.len! : p.b! - p.a!);
export const MFRAMES = (m: number, noTail = false) => MPARTS(m).filter((p) => !(noTail && p.tail)).reduce((s, p) => s + plen(p), 0);
export const MTITLES: string[] = plan.titles;

const Dip: React.FC<{len: number}> = ({len}) => {const f = useCurrentFrame(); const o = Math.max(0, (f - (len - 18)) / 18); return <AbsoluteFill style={{background: '#000', opacity: Math.min(1, o)}} />;};

/** one merged episode; noTail drops the closing call (YouTube cut), dipEnd fades to black at the end */
export const HDMM: React.FC<{m: number; land?: boolean; noTail?: boolean; dipEnd?: boolean}> = ({m, land, noTail, dipEnd}) => {
	let at = 0;
	const parts = MPARTS(m).filter((p) => !(noTail && p.tail));
	return (<AbsoluteFill style={{background: '#000'}}>{parts.map((p, i) => {
		const len = plen(p), from = at; at += len;
		const last = i === parts.length - 1;
		return (<Sequence key={i} from={from} durationInFrames={len}>
			{p.clip === 'out3' ? <><HDEp list={OUT3} frames={len} land={land} noFadeIn /><EndLine a={0.1} b={5.2} text={OUT3_TEXT} /></>
				: p.clip ? <HDEp list={CLIPS[p.clip].list} frames={len} land={land} noFade />
				: <Sequence from={-p.a!}><HDMEp ep={p.ep!} land={land} noOutro={!p.tail} noTitle={i > 0} titleNo={m} titleText={MTITLES[m]} /></Sequence>}
			{(p.dip || (last && dipEnd)) && <Dip len={len} />}
		</Sequence>);
	})}</AbsoluteFill>);
};

/** full YouTube cut: the three merged episodes back to back, one closing call at the very end */
const YT_LEN = [0, MFRAMES(1, true), MFRAMES(2, true), MFRAMES(3)];
export const YT2_FRAMES = YT_LEN[1] + YT_LEN[2] + YT_LEN[3];
export const HDMYT2: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Sequence from={0} durationInFrames={YT_LEN[1]}><HDMM m={1} land noTail dipEnd /></Sequence>
	<Sequence from={YT_LEN[1]} durationInFrames={YT_LEN[2]}><HDMM m={2} land noTail dipEnd /></Sequence>
	<Sequence from={YT_LEN[1] + YT_LEN[2]} durationInFrames={YT_LEN[3]}><HDMM m={3} land /></Sequence>
</AbsoluteFill>);
