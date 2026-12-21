// «Hind, Zari and Pari» EP2 «The Triangle» — 109.87 s narration (public/hzp/mix2.wav). Continues exactly from EP1's last shot.
// The shapes only illustrate a contradiction in WORDS; God is never pictured (no figure, face, hand, light, symbol or object).
import React from 'react';
import {Shot, k, L} from '../zahraa/Common';
import {TableShot, SHEET1, HPEN, ASIDE, lp2} from './Scene';
import {SEAT} from './Set';
import {SheetClose, along, TRI, QUAD} from './Insert';
import {Ep} from './EP01';
import {zWrite, zRest, zHover, pWrite, pRest, pHold, hWrite, hRest, hTalk, hPointZ, ZBOOK2} from './Poses';

export const HZP2_FRAMES = 3327; // 110.9 s (narration ends 109.56)
type V2 = [number, number];
const HC = {fx: 520, fy: 950, z: 2.35}, ZC = {fx: 262, fy: 975, z: 2.45}, PC = {fx: 818, fy: 975, z: 2.45};
const ZH2 = {fx: 392, fy: 990, z: 1.72}, W3 = {fx: 540, fy: 1015, z: 1.3};
const toZ = {look: [-1, 0.1] as V2, turn: -0.4}, toH = {look: [1, 0] as V2, turn: 0.4}, pToH = {look: [-1, 0.05] as V2, turn: -0.42};
const push = (c: {fx: number; fy: number; z: number}, lt: number, d: number, dz = 0.08, dy = -10) => ({fx: c.fx, fy: c.fy + dy * k(lt, 0, d), z: c.z + dz * k(lt, 0, d)});
/** edge highlight: rises, then settles at half strength */
const hl = (lt: number, a: number) => k(lt, a, a + 0.15) * (1 - 0.5 * k(lt, a + 0.35, a + 0.7));
const D = {sheet: 1, zPencil: 'table' as const};        // desk state carried over from EP1
const Ds = {sheet: 1, zPencil: 'table' as const, tri: 1, quad: 1}; // after the drawings
const pSoft = (lt: number) => ({...pRest(), look: [-0.9, 0.5] as V2, turn: -0.4});

const EP2: Shot[] = [
	/* 0 — continuity with EP1: she holds the pencil over the blank sheet, but doesn't draw */
	{a: 0, b: 4.2, f: (t, lt) => <TableShot t={t} lt={lt} id="u0" fx={L(450, 420, k(lt, 0, 4.2))} fy={L(1040, 1060, k(lt, 0, 4.2))} z={L(1.72, 1.85, k(lt, 0, 4.2))} desk={D}
		zc={{...zHover(lt, L(1, 0.6, Math.sin(lt * 1.6) * 0.5 + 0.5)), look: [L(0.4, 1, k(lt, 2.4, 3.0)), L(0.9, 0.05, k(lt, 2.4, 3.0))], turn: 0.35, brows: 0.4, mouth: 'soft'}}
		pc={{...pRest(), lean: -5, look: [-0.9, 0.65], turn: -0.45, brows: -0.2}} hc={{...hRest(), look: [-0.7, 0.6], turn: -0.3, mouth: 'smile'}} />},
	/* 1 — «Auntie, a triangle has three sides.» — three straight edges, highlighted one after another */
	{a: 4.2, b: 6.95, f: (t, lt) => {const p = k(lt, 0.15, 1.5), drawing = lt > 0.1 && p < 1;
		return <SheetClose t={t} lt={lt} triP={p} hlT={[hl(lt, 1.55), hl(lt, 1.9), hl(lt, 2.25)]}
			hand={drawing ? along(TRI, p) : lp2(TRI[0], [600, 1210], k(lt, 1.5, 2.0))} lift={drawing ? 0 : k(lt, 1.5, 1.9)} fx={560} fy={L(990, 980, k(lt, 0, 2.7))} z={L(0.98, 1.02, k(lt, 0, 2.7))} />;}},
	/* 2 — «If I draw four, it won't be a triangle anymore.» — a separate four-sided shape, its four edges highlighted */
	{a: 6.95, b: 10.0, f: (t, lt) => {const p = k(lt, 0.15, 1.6), drawing = lt > 0.1 && p < 1;
		return <SheetClose t={t} lt={lt} triP={1} quadP={p} hlT={[0.25, 0.25, 0.25]} hlQ={[hl(lt, 1.7), hl(lt, 1.95), hl(lt, 2.2), hl(lt, 2.45)]}
			hand={drawing ? along(QUAD, p) : lp2(lt < 0.15 ? [600, 1210] : QUAD[0], [900, 1300], k(lt, 1.6, 2.2))} lift={drawing ? 0 : lt < 0.15 ? 1 : k(lt, 1.6, 2.0)} fx={580} fy={980} z={L(1.0, 1.04, k(lt, 0, 3))} />;}},
	/* 3 — «Exactly. The problem isn't that you can't draw it.» */
	{a: 10.0, b: 14.75, f: (t, lt) => <TableShot t={t} lt={lt} id="u3" {...push(HC, lt, 4.7, 0.08)} desk={Ds} zc={{...zHover(lt, 0.5), ...toH, brows: 0.3}} pc={pSoft(lt)} hc={{...hRest(), ...toZ, mouth: 'smile', tilt: -3}} />},
	/* 4 — «It's that I asked for two things that contradict each other.» — three sides vs. four sides, side by side */
	{a: 14.75, b: 18.2, f: (t, lt) => {const a = k(lt, 0.2, 0.6) * (1 - 0.6 * k(lt, 1.3, 1.6)), b = k(lt, 1.4, 1.8) * (1 - 0.6 * k(lt, 2.5, 2.9));
		return <SheetClose t={t} lt={lt} triP={1} quadP={1} hlT={[a, a, a]} hlQ={[b, b, b, b]} hand={[930, 1330]} lift={1} fx={L(590, 580, k(lt, 0, 3.4))} fy={990} z={L(0.92, 0.96, k(lt, 0, 3.4))} />;}},
	/* 5 — Pari: «But what does that have to do with her question?» */
	{a: 18.2, b: 21.6, f: (t, lt) => <TableShot t={t} lt={lt} id="u5" {...push(PC, lt, 3.4, 0.06)} desk={Ds} zc={{...zHover(lt, 0.4), ...toH}} hc={{...hRest(), look: [L(-0.8, 1, k(lt, 1.0, 1.6)), 0.1], turn: L(-0.3, 0.4, k(lt, 1.0, 1.6))}} pc={{...pRest(), ...pToH, brows: 0.25}} />},
	/* 6 — «This example helps us understand the words in a question. We're not comparing God to a shape.» */
	{a: 21.6, b: 27.1, f: (t, lt) => {const tz = k(lt, 2.4, 3.1);
		return <TableShot t={t} lt={lt} id="u6" fx={L(560, 540, k(lt, 0, 5.5))} fy={1015} z={L(1.28, 1.38, k(lt, 0, 5.5))} desk={Ds} zc={{...zHover(lt, 0.4), ...toH}} pc={{...pRest(), ...pToH}}
			hc={{...hTalk(lt, k(lt, 0.3, 1.0)), look: [L(1, -1, tz), 0.1], turn: L(0.4, -0.4, tz), mouth: 'smile'}} />;}},
	/* 7 — «In our faith, God is the creator who was never created.» — calm close-up on Hind */
	{a: 27.1, b: 31.0, f: (t, lt) => <TableShot t={t} lt={lt} id="u7" {...push(HC, lt, 3.9, 0.1)} desk={Ds} zc={{...zHover(lt, 0.4), ...toH}} pc={{...pRest(), ...pToH}} hc={{...hTalk(lt, 0.5), ...toZ, mouth: 'soft'}} />},
	/* 8 — Zari listens (who created God… assumes he was created) */
	{a: 31.0, b: 34.5, f: (t, lt) => <TableShot t={t} lt={lt} id="u8" {...push(ZC, lt, 3.5, 0.08)} desk={Ds} zc={{...zHover(lt, 0.4), ...toH, brows: 0.4, tilt: L(0, -4, k(lt, 1, 2.5)), mouth: 'flat'}} pc={pSoft(lt)} hc={{...hTalk(lt, 0.5), ...toZ}} />},
	/* 9 — «…which is the opposite of what we mean.» */
	{a: 34.5, b: 38.2, f: (t, lt) => <TableShot t={t} lt={lt} id="u9" {...push({fx: 470, fy: 955, z: 2.1}, lt, 3.7, 0.06)} desk={Ds} zc={{...zHover(lt, 0.4), ...toH, brows: 0.35}} pc={pSoft(lt)} hc={{...hTalk(lt, 0.7), ...toZ, mouth: 'soft'}} />},
	/* 10 — Zari puts down her pencil */
	{a: 38.2, b: 39.8, f: (t, lt) => {const put = k(lt, 0.15, 0.75);
		return <TableShot t={t} lt={lt} id="u10" fx={300} fy={1150} z={2.35} desk={{...Ds, zPencil: put >= 1 ? 'sheet' : 'table'}}
			zc={put < 1 ? {...zHover(lt, 1 - put), tipR: lp2([SHEET1[0] - 24, SHEET1[1] - 30], [SHEET1[0] + 82, SHEET1[1] + 28], put), look: [0.3, 0.9], brows: 0.4} : {...zRest(), look: [0.3, 0.9], brows: 0.4}} pc={pSoft(lt)} hc={{...hRest(), ...toZ}} />;}},
	/* 11 — «But don't we say that everything has a creator?» */
	{a: 39.8, b: 42.9, f: (t, lt) => <TableShot t={t} lt={lt} id="u11" {...push(ZC, lt, 3.1, 0.08)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), ...toH, brows: 0.35, tilt: -3}} pc={pSoft(lt)} hc={{...hRest(), ...toZ}} />},
	/* 12 — «More precisely, everything that was created has a creator. Existing doesn't necessarily mean being created.» */
	{a: 42.9, b: 49.9, f: (t, lt) => <TableShot t={t} lt={lt} id="u12" {...push(HC, lt, 7, 0.12)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), ...toH}} pc={pSoft(lt)} hc={{...hTalk(lt, k(lt, 0.4, 1.2)), ...toZ, mouth: 'soft', tilt: L(0, -3, k(lt, 3, 5))}} />},
	/* 13 — «God exists, but he has no beginning, and he doesn't need anyone to bring him into existence.» */
	{a: 49.9, b: 54.9, f: (t, lt) => <TableShot t={t} lt={lt} id="u13" fx={L(430, 450, k(lt, 0, 5))} fy={1000} z={L(1.65, 1.75, k(lt, 0, 5))} desk={{...Ds, zPencil: 'sheet'}}
		zc={{...zRest(), ...toH, brows: 0.3}} pc={{...pRest(), ...pToH}} hc={{...hTalk(lt, 0.6), ...toZ, mouth: 'soft'}} />},
	/* 14 — «So if someone created him, he would be a created being too?» */
	{a: 54.9, b: 59.4, f: (t, lt) => <TableShot t={t} lt={lt} id="u14" {...push(ZC, lt, 4.5, 0.1)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), look: [L(0.6, 1, k(lt, 0.5, 1.2)), L(-0.3, 0, k(lt, 0.5, 1.2))], turn: 0.4, brows: 0.3, tilt: L(-4, 2, k(lt, 0, 4))}} pc={pSoft(lt)} hc={{...hRest(), ...toZ}} />},
	/* 15 — «Yes. And then he wouldn't be the God we're talking about.» */
	{a: 59.4, b: 62.9, f: (t, lt) => <TableShot t={t} lt={lt} id="u15" {...push(HC, lt, 3.5, 0.06)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), ...toH}} pc={pSoft(lt)} hc={{...hRest(), ...toZ, mouth: 'smile', tilt: L(0, -4, k(lt, 0, 0.6))}} />},
	/* 16 — Zari thinks: «I understand the difference, but I still can't imagine something with no beginning.» */
	{a: 62.9, b: 69.5, f: (t, lt) => {const th = k(lt, 0.2, 0.8) * (1 - k(lt, 1.6, 2.1));
		return <TableShot t={t} lt={lt} id="u16" {...push(ZC, lt, 6.6, 0.12)} desk={{...Ds, zPencil: 'sheet'}}
			zc={{...zRest(lt, 0.3), look: [L(1, 0.3, th), L(0, -0.8, th)], turn: L(0.4, 0.1, th), tilt: L(-2, 6, th), brows: L(0.3, 0.55, th), mouth: lt > 1.6 ? 'soft' : 'flat'}} pc={pSoft(lt)} hc={{...hRest(), ...toZ}} />;}},
	/* 17 — «That can be difficult, because the things we're familiar with begin and end. You don't have to picture God in your mind.» */
	{a: 69.5, b: 76.0, f: (t, lt) => <TableShot t={t} lt={lt} id="u17" {...push(HC, lt, 6.5, 0.12)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), ...toH, brows: 0.2}} pc={pSoft(lt)} hc={{...hTalk(lt, k(lt, 0.3, 1.1)), ...toZ, mouth: 'smile', tilt: -3}} />},
	/* 18 — «And if something still isn't clear, we can keep talking and learning.» — to both girls */
	{a: 76.0, b: 79.5, f: (t, lt) => {const tp = k(lt, 1.4, 2.0);
		return <TableShot t={t} lt={lt} id="u18" {...push(W3, lt, 3.5, 0.06)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), ...toH, mouth: 'soft'}} pc={{...pRest(), ...pToH, mouth: 'soft'}}
			hc={{...hTalk(lt, 0.7), look: [L(-1, 1, tp), 0.1], turn: L(-0.4, 0.4, tp), mouth: 'smile'}} />;}},
	/* 19 — Pari looks at her sister, softer: «I said your question was silly, but I wanted to know the answer too.» */
	{a: 79.5, b: 85.3, f: (t, lt) => {const tw = k(lt, 0.2, 0.9);
		return <TableShot t={t} lt={lt} id="u19" {...push({fx: 690, fy: 985, z: 1.9}, lt, 5.8, 0.1)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), look: [1, 0.05], turn: 0.42, mouth: lt > 4.5 ? 'smile' : 'soft'}}
			hc={{...hRest(), look: [L(1, 0.4, tw), 0.2], turn: 0.2, mouth: 'smile'}} pc={{...pRest(), look: [L(-1, -1, tw), L(0.05, 0.25, tw)], turn: -0.5, tilt: L(0, -6, tw), brows: 0.3, mouth: 'soft', blush: 0.6}} />;}},
	/* 20 — «That's why we listen to each other's questions instead of judging them straight away.» */
	{a: 85.3, b: 90.5, f: (t, lt) => {const sis = k(lt, 3.3, 3.8);
		return <TableShot t={t} lt={lt} id="u20" {...push(W3, lt, 5.2, 0.08)} desk={{...Ds, zPencil: 'sheet'}} zc={{...zRest(), look: [L(1, 1, sis), L(0, 0.1, sis)], turn: 0.42, mouth: sis > 0.5 ? 'smile' : 'soft'}}
			pc={{...pRest(), look: [-1, 0.1], turn: -0.45, mouth: sis > 0.5 ? 'smile' : 'soft'}} hc={{...hTalk(lt, 0.8), look: [Math.sin(lt * 0.9) > 0 ? 0.9 : -0.9, 0.1], turn: Math.sin(lt * 0.9) > 0 ? 0.3 : -0.3, mouth: 'smile'}} />;}},
	/* 21 — «Zari pulled her notebook closer»: she pushes the drawn sheet aside and draws the notebook toward herself */
	{a: 90.5, b: 92.5, f: (t, lt) => {const as = k(lt, 0.1, 0.8), sl = k(lt, 0.75, 1.5);
		const bk: V2 = lp2([SEAT.z + 6, 1248], ZBOOK2, sl), sh: V2 = lp2(SHEET1, ASIDE, as);
		return <TableShot t={t} lt={lt} id="u21" fx={400} fy={L(1100, 1090, k(lt, 0, 2))} z={1.75} desk={{...Ds, zPencil: 'sheet', zBookX: sl, aside: as}}
			zc={{rR: lp2([SEAT.z - 36, 1256], [bk[0] - 46, bk[1] + 4], k(lt, 0.5, 0.8)), rL: as < 1 ? [sh[0] - 50, sh[1] + 4] : lp2([ASIDE[0] - 50, ASIDE[1] + 4], [bk[0] + 50, bk[1] + 6], k(lt, 0.75, 1.0)), look: [0.4, 0.8], turn: 0.3, mouth: 'smile'}}
			pc={pSoft(lt)} hc={{...hRest(), look: [-0.6, 0.7], turn: -0.35, mouth: 'smile'}} />;}},
	/* 22 — «Okay, auntie, can we go back to the questions that will actually be on tomorrow's test?» */
	{a: 92.5, b: 97.3, f: (t, lt) => <TableShot t={t} lt={lt} id="u22" {...push(ZH2, lt, 4.8, 0.08)} desk={{...Ds, zPencil: 'sheet', zBookX: 1, aside: 1}}
		zc={{rR: [ZBOOK2[0] - 46, ZBOOK2[1] + 4], rL: [ZBOOK2[0] + 50, ZBOOK2[1] + 6], ...toH, mouth: 'smile', tilt: -3}} pc={{...pRest(), look: [-0.9, 0.2], turn: -0.45, mouth: 'smile'}} hc={{...hRest(), ...toZ, mouth: 'smile'}} />},
	/* 23 — Hind laughs and leans toward the notebook */
	{a: 97.3, b: 99.9, f: (t, lt) => {const ln = k(lt, 0.3, 1.3);
		return <TableShot t={t} lt={lt} id="u23" {...push({fx: 440, fy: 990, z: 1.9}, lt, 2.6, 0.06)} desk={{...Ds, zPencil: 'sheet', zBookX: 1, aside: 1}}
			zc={{rR: [ZBOOK2[0] - 46, ZBOOK2[1] + 4], rL: [ZBOOK2[0] + 50, ZBOOK2[1] + 6], ...toH, mouth: 'grin'}} pc={{...pRest(), look: [-0.9, 0.3], turn: -0.45, mouth: 'grin'}}
			hc={{...hPointZ(lt, ln, ZBOOK2), lean: L(0, -4, ln), look: [L(-1, -0.6, ln), L(0.1, 0.8, ln)], turn: -0.4, mouth: lt < 1.6 ? 'grin' : 'smile', blink: k(lt, 0.2, 0.4) * (1 - k(lt, 0.9, 1.1))}} />;}},
	/* 24 — «All right, show me where we stopped.» */
	{a: 99.9, b: 101.9, f: (t, lt) => <TableShot t={t} lt={lt} id="u24" {...push({fx: 470, fy: 960, z: 2.1}, lt, 2, 0.05)} desk={{...Ds, zPencil: 'sheet', zBookX: 1, aside: 1}}
		zc={{rR: [ZBOOK2[0] - 46, ZBOOK2[1] + 4], rL: [ZBOOK2[0] + 50, ZBOOK2[1] + 6], look: [0.6, 0.7], turn: 0.4, mouth: 'smile'}} pc={pSoft(lt)} hc={{...hPointZ(lt, 1, ZBOOK2), lean: -4, look: [-0.6, 0.8], turn: -0.4, mouth: 'smile'}} />},
	/* 25 — and they went back to math */
	{a: 101.9, b: 107.0, x: 0.4, f: (t, lt) => <TableShot t={t} lt={lt} id="u25" fx={540} fy={L(1015, 1030, k(lt, 0, 5))} z={L(1.4, 1.22, k(lt, 0, 5))} desk={{...Ds, zPencil: 'sheet', zBookX: 1, aside: 1}}
		zc={zWrite(lt, 0.8, ZBOOK2)} pc={pWrite(lt)} hc={{...hPointZ(lt, 1, ZBOOK2), look: [-0.7, 0.8], turn: -0.35, mouth: 'smile'}} />},
	/* 26 — this time she doesn't hesitate: «Auntie, I still don't understand this part.» */
	{a: 107.0, b: 110.9, f: (t, lt) => <TableShot t={t} lt={lt} id="u26" {...push({fx: 300, fy: 985, z: 2.25}, lt, 3.9, 0.08)} desk={{...Ds, zPencil: 'sheet', zBookX: 1, aside: 1}}
		zc={{...zWrite(lt, 0, ZBOOK2), ...toH, brows: -0.15, mouth: 'smile'}} pc={pHold()} hc={{...hRest(), look: [-1, 0.2], turn: -0.4, mouth: 'smile'}} />},
];
export const HZPEP02: React.FC = () => <Ep ep={2} list={EP2} audio="hzp/mix2.wav" frames={HZP2_FRAMES} flash={[]} fadeIn={0.2} />;
export {hWrite, HPEN, EP2};
