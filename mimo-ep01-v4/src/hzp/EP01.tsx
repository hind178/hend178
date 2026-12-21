// «Hind, Zari and Pari» EP1 «The Question» — 100.68 s narration (public/hzp/mix1.wav). No captions, titles or logos.
// Shot boundaries follow the measured sentence timings (progress/hzp/a1.json).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Shots, Shot, Vig, Paper, FadeBlack, LandFrame, k, L} from '../zahraa/Common';
import {Z} from '../zahraa/Rig';
import {TableShot, EpCtx, SHEET0, SHEET1, HPEN, ZBOOK, sheetPos, lp2} from './Scene';
import {SEAT} from './Set';
import {SheetClose} from './Insert';
import {Arrive, Greet, Memory} from './Other';
import {zWrite, zHold, zRest, zHover, pWrite, pRest, pHold, hWrite, hRest, hTalk, hPointP, hPointZ} from './Poses';

export const HZP1_FRAMES = 3051; // 101.7 s (narration ends 100.32)
const W = {fx: 540, fy: 1010, z: 1.1};
const HC = {fx: 520, fy: 930, z: 2.35};             // Hind close (a sliver of Zari at the edge)
const ZC = {fx: 262, fy: 975, z: 2.45};             // Zari close
const PC = {fx: 818, fy: 975, z: 2.45};             // Pari close
const ZM = {fx: 262, fy: 1060, z: 2.55};            // Zari medium close-up incl. hands on the notebook
const ZH2 = {fx: 392, fy: 985, z: 1.72};            // Zari + Hind two-shot
const toZ = {look: [-1, 0.1] as [number, number], turn: -0.4};
const toH = {look: [1, 0] as [number, number], turn: 0.4};
const push = (c: {fx: number; fy: number; z: number}, lt: number, d: number, dz = 0.08, dy = -10) => ({fx: c.fx, fy: c.fy + dy * k(lt, 0, d), z: c.z + dz * k(lt, 0, d)});

export const Flash: React.FC<{t: number; at: number[]; d?: number}> = ({t, at, d = 0.45}) => {
	const o = Math.max(0, ...at.map((a) => 1 - Math.abs(t - a) / d));
	return o > 0 ? <rect x={-1600} y={-200} width={4300} height={2400} fill="#fff6e2" opacity={o * o * 0.85} /> : null;
};

const EP1: Shot[] = [
	/* 0 — the three of them studying; Hind explains while the twins write */
	{a: 0, b: 5.6, f: (t, lt) => <TableShot t={t} lt={lt} id="s0" fx={540} fy={L(1070, 1010, k(lt, 0, 5.6))} z={L(1.0, 1.12, k(lt, 0, 5.6))}
		zc={zWrite(lt)} pc={pWrite(lt)} hc={{...hPointP(lt, k(lt, 0.6, 1.4) * (1 - k(lt, 3.8, 4.6))), look: [L(0.6, 0, k(lt, 3.8, 4.6)), 0.75], turn: L(0.3, 0, k(lt, 3.8, 4.6)), mouth: 'soft'}} />},
	/* 1 — Hind pauses with her pen, looks toward Zari, puts the pen down */
	{a: 5.6, b: 10.55, f: (t, lt) => {const look = k(lt, 0.8, 1.5), down = k(lt, 2.4, 3.4);
		return <TableShot t={t} lt={lt} id="s1" {...push({fx: 470, fy: 960, z: 1.95}, lt, 5, 0.12)} zc={zWrite(lt, 0.6)} pc={pWrite(lt)}
			hc={down < 1 ? {...hWrite(lt, 0.3 * (1 - look)), tipR: lp2([540 - 30, 1250], [HPEN[0] + 34, HPEN[1] - 4], down), look: [L(0, -1, look), L(0.9, 0.1, look)], turn: L(0, -0.38, look), mouth: 'soft', brows: 0.1}
				: {...hRest(), look: [-1, 0.1], turn: -0.38, mouth: 'soft'}} desk={{hPen: down >= 1 ? 'table' : 'hand'}} />;}},
	/* 2 — Zari almost didn't ask: glances up, then back down */
	{a: 10.55, b: 15.6, f: (t, lt) => {const up = k(lt, 1.0, 1.5) * (1 - k(lt, 2.9, 3.4));
		return <TableShot t={t} lt={lt} id="s2" {...push(ZC, lt, 5, 0.15)} zc={{...zWrite(lt, 0.35 * (1 - up)), look: [L(0.25, 0.9, up), L(0.9, -0.15, up)], turn: L(0.25, 0.4, up), brows: 0.35, mouth: 'flat', tilt: L(4, 0, up)}} pc={pWrite(lt)} hc={hPointP(lt)} />;}},
	/* 3 — that day: Hind arrives after work */
	{a: 15.6, b: 19.8, x: 0.4, f: (t, lt) => <Arrive t={t} lt={lt} id="s3" />},
	/* 4 — the ten-year-old twins run in, notebooks in hand */
	{a: 19.8, b: 25.8, f: (t, lt) => <Greet t={t} lt={lt} id="s4" />},
	/* 5 — after dinner: plates make way for notebooks */
	{a: 25.8, b: 29.6, x: 0.4, f: (t, lt) => {const din = 1 - k(lt, 1.3, 2.1), op = k(lt, 2.2, 3.2);
		return <TableShot t={t} lt={lt} id="s5" fx={540} fy={1020} z={L(1.06, 1.14, k(lt, 0, 3.8))} desk={{dinner: din, zBook: op, pBook: op, hBook: op}}
			zc={{...zRest(), look: [0.4, 0.5], mouth: 'smile'}} pc={{...pRest(), look: [-0.4, 0.5], mouth: 'smile'}} hc={{...hRest(), look: [L(-0.6, 0.6, k(lt, 0.8, 2)), 0.3], mouth: 'smile'}}
			sis={din > 0.01 ? <Z id="s5s" who="hSis" t={t} x={1000} y={1446} opacity={din} armL={[30, -60]} armR={[20, -40]} look={[-1, 0.3]} turn={-0.4} mouth="smile" seed={9} /> : null} />;}},
	/* 6 — Hind explains, the girls work through the questions */
	{a: 29.6, b: 33.3, f: (t, lt) => {const turn = k(lt, 1.6, 2.2);
		return <TableShot t={t} lt={lt} id="s6" fx={540} fy={L(1030, 1015, k(lt, 0, 3.7))} z={L(1.3, 1.4, k(lt, 0, 3.7))} zc={zWrite(lt)} pc={pWrite(lt)}
			hc={turn < 0.5 ? {...hPointP(lt, k(lt, 0.2, 0.8)), look: [0.8, 0.7], turn: 0.35} : {...hPointZ(lt, k(lt, 1.8, 2.5)), look: [-0.8, 0.7], turn: -0.35}} />;}},
	/* 7 — Zari looks up from her notebook and tries to catch Hind's eye (Hind is busy with Pari) */
	{a: 33.3, b: 36.5, f: (t, lt) => {const up = k(lt, 0.3, 0.9), hand = k(lt, 1.6, 2.1) * (1 - k(lt, 2.7, 3.1));
		return <TableShot t={t} lt={lt} id="s7" {...push(ZH2, lt, 3.2, 0.06)} zc={{...zHold(), look: [L(0.25, 1, up), L(0.9, 0, up)], turn: L(0.25, 0.42, up), brows: 0.25, mouth: 'flat',
			rL: lp2([ZBOOK[0] + 62, ZBOOK[1] + 6], [SEAT.z + 98, 1170], hand)}} pc={pWrite(lt)} hc={{...hPointP(lt), look: [0.8, 0.7], turn: 0.35}} />;}},
	/* 8 — «Auntie, I have a question, but it's not about math.» — Hind turns to her */
	{a: 36.5, b: 40.6, f: (t, lt) => {const hl = k(lt, 2.9, 3.7);
		return <TableShot t={t} lt={lt} id="s8" {...push({fx: 392, fy: 980, z: 1.85}, lt, 4, 0.06)} zc={{...zHold(), ...toH, brows: 0.25, mouth: 'flat', tilt: -3}} pc={pWrite(lt, 0.7)}
			hc={hl < 0.4 ? {...hPointP(lt, 1 - k(lt, 2.0, 2.9)), look: [0.8, 0.7], turn: 0.35} : {...hRest(), look: [L(0.8, -1, hl), L(0.7, 0.1, hl)], turn: L(0.35, -0.4, hl), mouth: 'soft'}} />;}},
	/* 9 — «Go ahead.» */
	{a: 40.6, b: 42.85, f: (t, lt) => <TableShot t={t} lt={lt} id="s9" {...push(HC, lt, 2.2, 0.05)} zc={{...zHold(), ...toH}} pc={pWrite(lt, 0.5)} hc={{...hRest(), ...toZ, mouth: 'smile'}} />},
	/* 10 — «But it might be a silly question.» — she lays the pencil down, fingers on the notebook */
	{a: 42.85, b: 45.5, f: (t, lt) => {const put = k(lt, 0.1, 0.7);
		return <TableShot t={t} lt={lt} id="s10" {...push(ZM, lt, 2.6, 0.06)} zc={put < 1 ? {...zHold(), look: [0.6, 0.6], turn: 0.35, brows: 0.45, mouth: 'flat'} : {...zRest(lt, 0.4), look: [L(0.6, 1, k(lt, 1.4, 1.9)), L(0.7, 0.05, k(lt, 1.4, 1.9))], turn: 0.38, brows: 0.45, mouth: 'flat'}}
			pc={pWrite(lt, 0.4)} hc={{...hRest(), ...toZ, mouth: 'soft'}} desk={{zPencil: put >= 1 ? 'table' : undefined}} />;}},
	/* 11 — «Ask me, let's hear it first.» */
	{a: 45.5, b: 47.95, f: (t, lt) => <TableShot t={t} lt={lt} id="s11" {...push(HC, lt, 2.4, 0.06)} zc={{...zRest(), ...toH, brows: 0.4}} pc={pHold()} hc={{...hRest(), ...toZ, mouth: 'smile', tilt: -4}} desk={{zPencil: 'table'}} />},
	/* 12 — Zari pauses (medium close-up: fingers resting on the notebook, unsure), then lifts her eyes */
	{a: 47.95, b: 51.0, f: (t, lt) => {const up = k(lt, 2.3, 2.9);
		return <TableShot t={t} lt={lt} id="s12" {...push(ZM, lt, 3, 0.1)} zc={{...zRest(lt, 1 - up), look: [L(0.2, 1, up), L(0.95, 0, up)], turn: L(0.2, 0.4, up), brows: 0.5, mouth: 'flat', tilt: L(5, 0, up)}}
			pc={pHold()} hc={{...hRest(), ...toZ, mouth: 'smile'}} desk={{zPencil: 'table'}} />;}},
	/* 13 — «God created us… so who created God?» — hold on her sincere face */
	{a: 51.0, b: 54.68, f: (t, lt) => <TableShot t={t} lt={lt} id="s13" fx={262} fy={L(950, 930, k(lt, 0, 3.7))} z={L(2.7, 3.0, k(lt, 0, 3.7))} zc={{...zRest(), ...toH, brows: 0.3, mouth: 'soft'}} pc={pHold()} hc={{...hRest(), ...toZ}} desk={{zPencil: 'table'}} />},
	/* 14 — Pari turns, surprised: «Don't say that! That's a silly question!» */
	{a: 54.68, b: 59.4, f: (t, lt) => {const turn = k(lt, 0.05, 0.45);
		return <TableShot t={t} lt={lt} id="s14" {...push({fx: 790, fy: 975, z: 2.3}, lt, 4.7, 0.06)} zc={{...zRest(), ...toH, brows: 0.3}} hc={{...hRest(), ...toZ}}
			pc={{...pRest(), look: [L(-0.2, -1, turn), L(0.8, 0.05, turn)], turn: L(-0.2, -0.5, turn), brows: lt < 2.0 ? -0.6 : 0.35, mouth: lt < 2.0 ? 'open' : 'frown', tilt: L(0, -4, turn)}} desk={{zPencil: 'table'}} />;}},
	/* 15 — But Hind smiled */
	{a: 59.4, b: 61.0, f: (t, lt) => <TableShot t={t} lt={lt} id="s15" {...push(HC, lt, 1.6, 0.04)} zc={{...zRest(), ...toH}} pc={{...pRest(), look: [-1, 0], turn: -0.5, mouth: 'frown'}} hc={{...hRest(), ...toZ, mouth: 'smile', tilt: -3}} desk={{zPencil: 'table', hPen: 'table'}} />},
	/* 16 — memory: little Hind wondering the same thing */
	{a: 61.0, b: 65.3, x: 0.3, f: (t, lt) => <Memory t={t} lt={lt} id="s16" />},
	/* 17 — «Let her ask, Pari. Just because we don't know the answer doesn't make a question silly.» */
	{a: 65.3, b: 70.3, x: 0.3, f: (t, lt) => <TableShot t={t} lt={lt} id="s17" fx={L(640, 620, k(lt, 0, 5))} fy={1000} z={L(1.45, 1.55, k(lt, 0, 5))} zc={{...zRest(), look: [0.4, 0.8], turn: 0.3, brows: 0.35}}
		pc={{...pRest(), look: [-1, 0.05], turn: -0.45, brows: L(0.3, 0, k(lt, 2.5, 3.5)), mouth: lt > 3.5 ? 'soft' : 'flat'}} hc={{...hTalk(lt, k(lt, 0.3, 1.0)), look: [1, 0.05], turn: 0.4, mouth: 'smile'}} desk={{zPencil: 'table', hPen: 'table'}} />},
	/* 18 — then she turned to Zari */
	{a: 70.3, b: 72.1, f: (t, lt) => {const tr = k(lt, 0.1, 0.9);
		return <TableShot t={t} lt={lt} id="s18" {...ZH2} zc={{...zRest(), look: [L(0.4, 1, tr), L(0.8, 0, tr)], turn: L(0.3, 0.4, tr), brows: 0.3}} pc={{...pRest(), look: [-1, 0.1], turn: -0.45}}
			hc={{...hRest(), look: [L(1, -1, tr), 0.05], turn: L(0.4, -0.4, tr), mouth: 'smile'}} desk={{zPencil: 'table', hPen: 'table'}} />;}},
	/* 19 — «You know, when I was your age, even younger, I wondered about that too.» */
	{a: 72.1, b: 76.9, f: (t, lt) => <TableShot t={t} lt={lt} id="s19" {...push({fx: 470, fy: 935, z: 2.15}, lt, 4.8, 0.1)} zc={{...zRest(), ...toH, brows: L(0.3, -0.2, k(lt, 2, 3.5)), mouth: lt > 3.5 ? 'soft' : 'flat'}} pc={pRest()}
		hc={{...hTalk(lt, 0.6), ...toZ, mouth: 'smile', tilt: -3}} desk={{zPencil: 'table', hPen: 'table'}} />},
	/* 20 — «Really, Auntie? So what's the answer?» */
	{a: 76.9, b: 79.45, f: (t, lt) => <TableShot t={t} lt={lt} id="s20" {...push(ZC, lt, 2.5, 0.08)} zc={{...zRest(), ...toH, brows: -0.4, mouth: 'smile', tilt: -2}} pc={pRest()} hc={{...hRest(), ...toZ, mouth: 'smile'}} desk={{zPencil: 'table', hPen: 'table'}} />},
	/* 21 — Hind places a blank sheet in front of Zari */
	{a: 79.45, b: 83.1, f: (t, lt) => {const sh = k(lt, 0.6, 2.8), back = k(lt, 2.9, 3.5);
		return <TableShot t={t} lt={lt} id="s21" fx={400} fy={L(1060, 1080, k(lt, 0, 3.6))} z={L(1.7, 1.8, k(lt, 0, 3.6))} desk={{sheet: Math.max(0.001, sh), zPencil: 'table', hPen: 'table'}}
			zc={{...zRest(), look: [L(1, 0.5, k(lt, 0.8, 1.4)), L(0, 0.85, k(lt, 0.8, 1.4))], turn: 0.35, brows: -0.1}} pc={{...pRest(), look: [-0.9, 0.6], turn: -0.4}}
			hc={{rR: lp2(lp2([SHEET0[0] + 30, SHEET0[1] + 4], [sheetPos(sh)[0] + 40, sheetPos(sh)[1] + 2], k(lt, 0.2, 0.6)), [400, 1300], back), rL: [600, 1300], look: [L(-0.4, -1, k(lt, 2.6, 3.2)), L(0.8, 0.1, k(lt, 2.6, 3.2))], turn: -0.35, mouth: 'smile'}} />;}},
	/* 22 — «Let's start with something from our lesson. Draw me a triangle, but give it four sides.» — she offers a pencil */
	{a: 83.1, b: 88.55, f: (t, lt) => {const pick = k(lt, 0.3, 1.0), offer = k(lt, 2.0, 3.0), take = k(lt, 4.3, 5.0);
		const hR: [number, number] = offer < 1 ? lp2([HPEN[0] + 10, HPEN[1] - 6], [410, 1170], offer) : [410 - take * 10, 1170 + take * 30];
		return <TableShot t={t} lt={lt} id="s22" {...push({fx: 430, fy: 990, z: 1.95}, lt, 5.4, 0.08)} desk={{sheet: 1, zPencil: 'table', hPen: pick > 0.5 ? undefined : 'table'}}
			zc={take < 0.5 ? {...zRest(), look: [1, L(0, 0.4, offer)], turn: 0.4, brows: L(0, 0.35, k(lt, 3.6, 5.2))} : {...zHover(lt, 1), rR: undefined, tipR: lp2([400, 1186], [SHEET1[0] - 24, SHEET1[1] - 30], k(lt, 4.6, 5.4)), look: [1, 0.1], turn: 0.4, brows: 0.35}}
			pc={{...pRest(), look: [-0.9, 0.5], turn: -0.4}}
			hc={{rR: pick < 0.5 ? lp2([400, 1300], [HPEN[0] + 10, HPEN[1] - 6], pick * 2) : take > 0.5 ? [440, 1280] : hR, pen: pick >= 0.5 && take < 0.5 ? 'R' : null, penRot: L(-20, -86, offer), rL: [600, 1300], ...toZ, mouth: 'smile'}} />;}},
	/* 23 — «A triangle with four sides? How?» — from the paper to her aunt */
	{a: 88.55, b: 93.55, f: (t, lt) => {const up = k(lt, 1.1, 1.6);
		return <TableShot t={t} lt={lt} id="s23" {...push({fx: 270, fy: 1010, z: 2.35}, lt, 5, 0.08)} desk={{sheet: 1, zPencil: 'table', hPen: undefined}}
			zc={{...zHover(lt), look: [L(0.4, 1, up), L(0.95, 0, up)], turn: L(0.25, 0.42, up), brows: 0.45, tilt: L(4, -5, up), mouth: 'soft'}} pc={{...pRest(), look: [-0.9, 0.5], turn: -0.4}} hc={{...hRest(), ...toZ, mouth: 'smile'}} />;}},
	/* 24 — Pari leans closer: now she wants to know too */
	{a: 93.55, b: 97.0, f: (t, lt) => {const ln = k(lt, 0.1, 1.2);
		return <TableShot t={t} lt={lt} id="s24" fx={L(580, 520, k(lt, 0, 3.4))} fy={1010} z={L(1.4, 1.5, k(lt, 0, 3.4))} desk={{sheet: 1, zPencil: 'table'}}
			zc={{...zHover(lt), look: [1, 0.1], turn: 0.4, brows: 0.4}} hc={{...hRest(), ...toZ, mouth: 'smile'}}
			pc={{...pRest(), lean: L(0, -5, ln), look: [L(-0.4, -0.9, ln), L(0.5, 0.65, ln)], turn: -0.45, brows: -0.3, mouth: 'soft'}} />;}},
	/* 25 — the blank sheet, the hovering pencil */
	{a: 97.0, b: 98.8, f: (t, lt) => <SheetClose t={t} lt={lt} hand={[440 + Math.sin(lt * 1.3) * 8, 1010 + Math.sin(lt * 1.9) * 6]} lift={1} fx={560} fy={L(1000, 980, k(lt, 0, 1.8))} z={L(0.95, 1.02, k(lt, 0, 1.8))} />},
	/* 26 — the twins' curious faces over the blank paper */
	{a: 98.8, b: 101.7, f: (t, lt) => <TableShot t={t} lt={lt} id="s26" fx={L(470, 450, k(lt, 0, 2.9))} fy={L(1060, 1040, k(lt, 0, 2.9))} z={L(1.6, 1.72, k(lt, 0, 2.9))} desk={{sheet: 1, zPencil: 'table'}}
		zc={{...zHover(lt), look: [0.4, 0.9], turn: 0.3, brows: 0.4, mouth: 'soft'}} pc={{...pRest(), lean: -5, look: [-0.9, 0.65], turn: -0.45, brows: -0.3}} hc={{...hRest(), look: [-0.7, 0.6], turn: -0.3, mouth: 'smile'}} />},
];

type EpP = {list: Shot[]; audio?: string; frames: number; flash: number[]; ep: 1 | 2; fadeIn?: number; fadeOut?: boolean; land?: boolean};
export const Ep: React.FC<EpP> = ({list, audio, frames, flash, ep, fadeIn = 0.35, fadeOut = true, land}) => {
	const t = useCurrentFrame() / 30, end = frames / 30;
	const o = Math.max(fadeIn > 0 ? 1 - k(t, 0, fadeIn) : 0, fadeOut ? k(t, end - 1.1, end - 0.1) : 0);
	const ov = land ? 'visible' as const : undefined;
	return (<EpCtx.Provider value={ep}><LandFrame land={land}><AbsoluteFill style={{background: '#000', overflow: ov}}>
		{audio && <Audio src={staticFile(audio)} />}
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: ov}}>
			<SetDefs />
			<Shots t={t} list={list} />
			<Flash t={t} at={flash} />
			<Vig a={0.4} />
		</svg>
		<Paper a={0.34} />
		<FadeBlack o={o} />
	</AbsoluteFill></LandFrame></EpCtx.Provider>);
};
export const HZPEP01: React.FC = () => <Ep ep={1} list={EP1} audio="hzp/mix1.wav" frames={HZP1_FRAMES} flash={[61.0, 65.3]} />;
export {EP1};
