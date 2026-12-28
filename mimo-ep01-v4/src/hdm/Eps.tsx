// «هند وديمَن» — six episodes. Shot starts are taken from the ElevenLabs word timings of each voice-over (public/hdm/epN.mp3).
// Dialogue lines are voiced by the narrator; the speaking girl's mouth moves only inside her line's time window.
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {HDEp, k, L} from './Kit';
import type {Shot} from './Kit';
import * as S from './Scenes';
import type {CS} from './Scenes';
import {TitleCard, EndLine} from './Text';

type F = (t: number, lt: number) => React.ReactNode;
/** contiguous shots from [start, fn] pairs; the last one runs to `end` */
const seq = (end: number, ...p: [number, F, number?][]): Shot[] => p.map(([a, f, x], i) => ({a, b: i < p.length - 1 ? p[i + 1][0] : end, f, x}));
const on = (t: number, a: number, b: number) => t >= a && t <= b;
const say = (t: number, a: number, b: number, rest: CS = {}): CS => (on(t, a, b) ? {...rest, talk: true} : rest);

export const TITLES = ['', 'عبالي بس آني هيچ', 'الضحكة اللي حكموا عليها', 'ما نريد نكون حمل', 'مو من هذا الجيل', 'هو غلط لو مختلف؟', 'عيشوا كل مرحلة بوقتها'];
/* VO length (s), and where the closing call starts / where the YouTube cut removes the transition question */
export const VO = [0, 59.95, 59.6, 62.8, 53.76, 53.44, 58.56];
export const OUTRO = [0, 57.6, 57.12, 60.48, 51.44, 51.12, 56.4];
export const FR = VO.map((d) => Math.ceil((d + 0.9) * 30));

/* ======================= EP1 «عبالي بس آني هيچ» ======================= */
const EP1 = seq(FR[1] / 30,
	[0, (t, lt) => <S.ClassDuo t={t} lt={lt} id="1a" fx={550} fy={L(1060, 1000, k(lt, 0, 2.7))} z={L(1.15, 1.32, k(lt, 0, 2.7))}
		h={say(t, 0.45, 0.95, {look: [1, 0], turn: 0.45, mouth: lt > 1 ? 'grin' : 'smile', pose: 'gesture', brows: 0.3})}
		d={say(t, 1.1, 2.5, {look: [-1, 0], turn: -0.45, mouth: lt > 2.5 ? 'grin' : 'open', brows: 0.5, pose: lt > 1.1 ? 'gesture' : 'desk'})} />, 0],
	[2.7, (t, lt) => <S.ClassDuo t={t} lt={lt} id="1b" fx={550} fy={930} z={1.55}
		h={{look: [1, 0], turn: 0.45, mouth: lt > 2.6 ? 'grin' : 'smile', pose: lt > 2.6 ? 'laugh' : 'desk', tilt: lt > 2.6 ? Math.sin(t * 8) * 0.05 : 0}}
		d={{look: [-1, 0], turn: -0.45, mouth: lt > 2.8 ? 'grin' : 'smile', pose: lt > 2.8 ? 'laugh' : 'desk', tilt: lt > 2.8 ? Math.sin(t * 8 + 1) * 0.05 : 0}} back={false} />],
	[7.8, (t, lt) => <S.ClassDuo t={t} lt={lt} id="1c" fx={L(500, 560, k(lt, 0, 3.7))} fy={1000} z={1.3}
		h={say(t, 7.98, 9.52, {look: [1, 0.1], turn: 0.45, brows: -0.3, mouth: 'flat', pose: on(t, 7.98, 9.6) ? 'gesture' : 'desk'})}
		d={say(t, 9.68, 11.4, {look: [-1, 0], turn: -0.45, mouth: 'smile', pose: on(t, 9.68, 11.4) ? 'gesture' : 'desk', tilt: on(t, 8.4, 9.5) ? Math.sin(t * 5) * 0.04 : 0})} />],
	[11.5, (t, lt) => <S.CorridorTalk t={t} lt={lt} id="1d" fx={550} fy={900} z={1.45}
		h={say(t, 14.77, 16.1, {look: [1, 0], turn: 0.45, mouth: t > 16.1 ? 'grin' : 'soft', brows: t > 14.6 ? 0.5 : 0})}
		d={say(t, 11.6, 13.6, {look: [-1, 0], turn: -0.45, mouth: t > 14.8 ? 'grin' : 'smile'})}
		hArm={t > 14.7 ? [12, -120] : undefined} />],
	[16.4, (t, lt) => <S.DeskSolo t={t} lt={lt} id="1e" who="hnd" fy={L(1010, 980, k(lt, 0, 2.7))} z={1.75} c={{pose: 'write', look: [0.3, 0.75], mouth: 'soft'}} />],
	[19.1, (t, lt) => <S.DeskSolo t={t} lt={lt} id="1f" who="dmn" book="#e3a3a8" fy={L(1010, 980, k(lt, 0, 3))} z={1.75} c={{pose: lt < 1.5 ? 'chin' : 'write', look: lt < 1.5 ? [-0.4, -0.3] : [-0.3, 0.75], mouth: 'soft'}} />],
	[22.2, (t, lt) => <S.ClassDuo t={t} lt={lt} id="1g" fx={550} fy={1030} z={1.2}
		h={{pose: 'write', look: [0.3, 0.75]}} d={{pose: 'chin', look: [-0.3, -0.2], mouth: 'soft'}} />],
	[24.7, (t, lt) => <S.CorridorWalk t={t} lt={lt} id="1h" p={L(0.1, 0.7, lt / 3.7)} h={say(t, 25.2, 26.6, {look: [0.9, 0.1], turn: -0.4})} d={{look: [-0.9, 0.1], turn: -0.6, mouth: t > 26.7 ? 'grin' : 'smile'}} />],
	[28.4, (t, lt) => <S.PairClose t={t} lt={lt} id="1i" set="hall" h={say(t, 28.6, 30.0, {mouth: 'smile'})} d={say(t, 30.1, 31.4, {mouth: 'smile'})} />],
	[31.7, (t, lt) => <S.CorridorTalk t={t} lt={lt} id="1j" fx={540} fy={960} z={1.25} h={say(t, 31.8, 32.9)} d={{mouth: t > 32.9 ? 'grin' : 'smile', tilt: on(t, 33, 34) ? Math.sin(t * 7) * 0.05 : 0}} />],
	[35.1, (t, lt) => <S.ClassDuo t={t} lt={lt} id="1k" fx={550} fy={1040} z={L(1.15, 1.3, k(lt, 0, 2.9))} h={{pose: 'write', look: [0.3, 0.75]}} d={{pose: 'write', look: [-0.3, 0.75]}} />],
	[38.0, (t, lt) => <S.Calendar t={t} lt={lt} id="1l" ticks={L(0.2, 1, k(lt, 0.1, 2.1))} />],
	[40.3, (t, lt) => <S.ClassDuo t={t} lt={lt} id="1m" fx={550} fy={980} z={1.4}
		h={{look: [0, -0.6], turn: 0, pose: 'fold', mouth: 'soft', tilt: on(lt, 1.6, 2.6) ? Math.sin(lt * 9) * 0.06 : 0}} d={{look: [0, -0.6], turn: 0, pose: 'fold', mouth: 'soft', tilt: on(lt, 1.7, 2.7) ? Math.sin(lt * 9 + 1) * 0.06 : 0}} back={false} />],
	[43.5, (t, lt) => <S.YardLook t={t} lt={lt} id="1n" fx={L(600, 520, k(lt, 0, 5.8))} fy={1000} z={1.05} h={{look: [1, 0], turn: 0.3}} d={{look: [1, 0], turn: 0.35}} />],
	[49.3, (t, lt) => <S.PairClose t={t} lt={lt} id="1o" set="yard" h={{mouth: 'soft', look: [1, 0]}} d={say(t, 52.2, 53.6, {mouth: 'smile'})} />],
	[53.8, (t, lt) => <S.YardLook t={t} lt={lt} id="1p" fx={L(420, 380, k(lt, 0, 3.8))} fy={L(960, 900, k(lt, 0, 3.8))} z={L(1.3, 1.6, k(lt, 0, 3.8))} laugh={0.7}
		h={{look: lt < 1.6 ? [1, 0] : [1, 0.05], turn: lt < 1.6 ? 0.3 : 0.4, brows: -0.2, mouth: 'flat'}} d={{look: lt < 1.6 ? [-1, 0] : [1, 0.05], turn: lt < 1.6 ? -0.3 : 0.35, brows: -0.2, mouth: 'flat'}} />],
	[OUTRO[1], (t, lt) => <S.YardLook t={t} lt={lt} id="1q" fx={500} fy={980} z={1.1} laugh={0.6} h={{look: [1, 0], turn: 0.3}} d={{look: [1, 0], turn: 0.35}} />],
);

/* ======================= EP2 «الضحكة اللي حكموا عليها» ======================= */
const EP2 = seq(FR[2] / 30,
	[0, (t, lt) => <S.YardLook t={t} lt={lt} id="2a" fx={L(760, 640, k(lt, 0, 2.6))} fy={1000} z={L(1.35, 1.15, k(lt, 0, 2.6))} />, 0],
	[2.6, (t, lt) => <S.PairClose t={t} lt={lt} id="2b" set="yard" h={{look: lt < 1.4 ? [1, 0.05] : [1, 0], turn: 0.4, mouth: 'soft'}} d={{look: lt < 1.0 ? [1, 0.05] : [-1, 0], turn: lt < 1.0 ? 0.3 : -0.4, mouth: 'soft'}} />],
	[5.9, (t, lt) => <S.YardLook t={t} lt={lt} id="2c" fx={420} fy={940} z={1.45} laugh={0.8} h={say(t, 5.98, 9.04, {look: [1, 0], turn: 0.4, brows: 0.2})} d={{look: [-1, 0], turn: -0.3, mouth: 'soft'}} />],
	[9.3, (t, lt) => <S.YardLook t={t} lt={lt} id="2d" fx={830} fy={960} z={1.5} laugh={1} />],
	[11.6, (t, lt) => <S.PairClose t={t} lt={lt} id="2e" set="yard" h={{look: [1, 0.05], turn: 0.3, brows: -0.25, mouth: 'flat'}} d={{look: [1, 0.05], turn: 0.3, brows: -0.25, mouth: 'flat'}} />],
	[15.8, (t, lt) => <S.ClassDuo t={t} lt={lt} id="2f" fx={550} fy={1040} z={1.2} h={{pose: 'write', look: [0.3, 0.75]}} d={{pose: 'write', look: [-0.3, 0.75]}} />],
	[18.7, (t, lt) => <S.DeskSolo t={t} lt={lt} id="2g" who="hnd" z={1.8} fy={1000} c={{pose: lt < 1.0 ? 'fold' : 'write', look: lt < 1.0 ? [0, -0.6] : [0.3, 0.75]}} />],
	[20.5, (t, lt) => <S.DeskSolo t={t} lt={lt} id="2h" who="dmn" book="#e3a3a8" z={1.8} fy={1000} c={{pose: 'write', look: [-0.3, 0.75]}} />],
	[22.4, (t, lt) => <S.HomeStudy t={t} lt={lt} id="2i" mom={k(lt, 0, 1.4)} momC={say(t, 23.9, 26.85, {look: [-1, 0.25]})} c={{pose: 'write', look: [0.3, 0.75]}} fx={L(480, 600, k(lt, 0, 3))} />],
	[29.1, (t, lt) => <S.HomeStudy t={t} lt={lt} id="2j" who="dmn" c={{pose: 'write', look: [0.3, 0.75]}} z={1.35} />],
	[30.8, (t, lt) => <S.HomeStudy t={t} lt={lt} id="2k" night think={k(lt, 0.8, 1.8)} c={{pose: 'chin', look: [0.2, -0.4], mouth: 'flat'}} z={L(1.2, 1.4, k(lt, 0, 3.9))} />],
	[34.7, (t, lt) => <S.PhoneNote t={t} lt={lt} id="2l" n={2} />],
	[38.9, (t, lt) => <S.HomeStudy t={t} lt={lt} id="2m" night think={0.6} c={{pose: 'chin', look: [0.1, 0.3], mouth: 'flat', lid: 0.35}} z={1.6} fy={900} />],
	[41.6, (t, lt) => <S.YardLook t={t} lt={lt} id="2n" fx={660} fy={980} z={1.15} h={{look: [1, 0], turn: 0.3, brows: 0.2}} d={{look: [1, 0], turn: 0.3, brows: 0.2}} />],
	[44.6, (t, lt) => <S.DeskSolo t={t} lt={lt} id="2o" who="cls1" book="#c7a86a" z={1.7} fy={1000} c={{pose: 'write', look: [0.3, 0.75], mouth: 'soft'}} />],
	[48.7, (t, lt) => <S.Siblings t={t} lt={lt} id="2p" think={k(lt, 1.5, 2.5)} fx={L(560, 480, k(lt, 0, 5.7))} />],
	[54.4, (t, lt) => <S.Siblings t={t} lt={lt} id="2q" who="dmn" think={0.8} />],
	[OUTRO[2], (t, lt) => <S.HomeStudy t={t} lt={lt} id="2r" c={{pose: 'fold', look: [0.5, 0], mouth: 'smile'}} z={1.15} />],
);

/* ======================= EP3 «ما نريد نكون حمل» ======================= */
const EP3 = seq(FR[3] / 30,
	[0, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3a" c={{pose: 'write', look: [0.3, 0.75]}} fx={560} z={L(1.15, 1.3, k(lt, 0, 4.5))} />, 0],
	[4.5, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3b" who="dmn" c={{pose: 'write', look: [0.3, 0.75]}} z={1.3} />],
	[8.5, (t, lt) => <S.DeskSolo t={t} lt={lt} id="3c" who="hnd" z={1.8} fy={1000} c={{pose: 'write', look: [0.3, 0.75]}} />],
	[10.4, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3d" c={{pose: 'write', look: [0.3, 0.75]}} z={1.5} fy={960} />],
	[12.0, (t, lt) => <S.CorridorWalk t={t} lt={lt} id="3e" p={L(0.3, 0.6, lt / 1.8)} />],
	[13.8, (t, lt) => <S.DeskSolo t={t} lt={lt} id="3f" who="dmn" book="#e3a3a8" z={1.8} fy={1000} c={{pose: 'write', look: [-0.3, 0.75]}} />],
	[16.3, (t, lt) => <S.Siblings t={t} lt={lt} id="3g" c={{pose: 'write', look: [0.3, 0.7]}} />],
	[19.8, (t, lt) => <S.Siblings t={t} lt={lt} id="3h" fx={760} fy={1180} z={1.5} c={{pose: 'write', look: [0.3, 0.7]}} />],
	[22.7, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3i" night think={k(lt, 0.3, 1.2)} c={{pose: 'chin', look: [0.2, -0.4], mouth: 'flat'}} z={1.35} />],
	[25.9, (t, lt) => <S.CorridorTalk t={t} lt={lt} id="3j" fx={550} fy={900} z={1.45} h={say(t, 26.0, 28.83, {brows: -0.1, mouth: 'soft'})} d={say(t, 28.96, 30.51, {mouth: t > 30.5 ? 'smile' : 'soft'})} />],
	[30.7, (t, lt) => <S.PairClose t={t} lt={lt} id="3k" set="hall" h={{look: [0.3, 0.3], turn: 0.2, mouth: 'soft', brows: -0.15}} d={{look: [-0.3, 0.3], turn: -0.2, mouth: 'soft', brows: -0.15}} />],
	[35.3, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3l" mom={L(0, 1, k(lt, 0, 1.6))} momC={{look: [-1, 0.25], mouth: 'smile'}} c={{pose: lt > 1.6 ? 'desk' : 'write', look: lt > 1.6 ? [1, -0.2] : [0.3, 0.75], turn: lt > 1.6 ? 0.4 : 0.15, mouth: 'smile'}} />],
	[38.3, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3m" night c={{pose: 'chin', look: [0.1, 0.3], mouth: 'flat', lid: 0.3}} z={1.5} fy={940} />],
	[42.2, (t, lt) => <S.HomeStudy t={t} lt={lt} id="3n" mom={k(lt, 0, 1.6)} momC={{look: [-1, 0.25], mouth: 'smile'}} c={{pose: lt > 1.8 ? 'fold' : 'chin', look: lt > 1.8 ? [1, -0.15] : [0.2, 0.3], turn: lt > 1.8 ? 0.4 : 0.15, mouth: lt > 2.2 ? 'smile' : 'soft'}} fx={600} />],
	[46.3, (t, lt) => <S.ClassDuo t={t} lt={lt} id="3o" fx={550} fy={1030} z={1.2} h={{look: [1, 0], turn: 0.4, mouth: 'smile', pose: 'desk'}} d={say(t, 46.8, 48.6, {look: [-1, 0], turn: -0.4, mouth: 'smile', pose: 'gesture'})} />],
	[49.9, (t, lt) => <S.YardLook t={t} lt={lt} id="3p" fx={420} fy={960} z={1.3} laugh={0.3} h={{look: [1, 0], turn: 0.35, mouth: 'smile'}} d={{look: [-1, 0], turn: -0.3, mouth: 'smile'}} />],
	[52.7, (t, lt) => <S.PairClose t={t} lt={lt} id="3q" set="yard" h={{mouth: 'soft'}} d={{mouth: 'soft'}} />],
	[55.1, (t, lt) => <S.YardLook t={t} lt={lt} id="3r" fx={L(560, 640, k(lt, 0, 5.3))} fy={1000} z={1.05} laugh={0.8} h={{look: [1, 0], turn: 0.3, mouth: 'flat'}} d={{look: [1, 0], turn: 0.3, mouth: 'flat'}} />],
	[OUTRO[3], (t, lt) => <S.PairClose t={t} lt={lt} id="3s" set="yard" h={{look: [1, 0], mouth: 'smile'}} d={{look: [-1, 0], mouth: 'smile'}} z={1.6} fy={820} />],
);

/* ======================= EP4 «مو من هذا الجيل» ======================= */
const EP4 = seq(FR[4] / 30,
	[0, (t, lt) => <S.CorridorTalk t={t} lt={lt} id="4a" fx={550} fy={900} z={1.45} h={say(t, 0.07, 1.95, {mouth: 'smile'})} d={say(t, 2.08, 4.77, {mouth: t > 4.8 ? 'grin' : 'smile'})} />, 0],
	[5.0, (t, lt) => <S.YardLook t={t} lt={lt} id="4b" fx={L(520, 620, k(lt, 0, 5.7))} fy={1000} z={1.05} h={{look: [1, 0], turn: 0.3}} d={{look: [1, 0], turn: 0.3}} />],
	[10.7, (t, lt) => <S.PairClose t={t} lt={lt} id="4c" set="hall" h={{mouth: 'smile'}} d={{mouth: lt > 3 ? 'grin' : 'smile'}} />],
	[17.2, (t, lt) => <S.DeskSolo t={t} lt={lt} id="4d" who="cls4" book="#9cb59a" z={1.7} fy={1000} c={{pose: 'write', look: [0.3, 0.75], mouth: 'smile'}} />],
	[20.0, (t, lt) => <S.ClassDuo t={t} lt={lt} id="4e" fx={550} fy={1030} z={1.2} h={{pose: 'write', look: [0.3, 0.75]}} d={{pose: 'gesture', look: [-0.6, 0.2], mouth: 'smile', talk: on(t, 20.6, 22.8)}} />],
	[24.1, (t, lt) => <S.Graduated t={t} lt={lt} id="4f" />],
	[26.2, (t, lt) => <S.DemanHome t={t} lt={lt} id="4g" z={1.35} fy={980} />],
	[27.5, (t, lt) => <S.Work t={t} lt={lt} id="4h" c={{look: [0, 0.4]}} />],
	[28.7, (t, lt) => <S.Work t={t} lt={lt} id="4i" z={1.6} fy={960} c={{look: [0.1, 0.45], mouth: 'smile'}} />],
	[30.6, (t, lt) => <S.DemanHome t={t} lt={lt} id="4j" z={1.2} />],
	[32.4, (t, lt) => <S.Cafe t={t} lt={lt} id="4k" fx={540} z={L(1.1, 1.25, k(lt, 0, 6.6))} h={say(t, 34.2, 36.2, {pose: on(t, 34.2, 36.2) ? 'gesture' : 'cup'})} d={{pose: on(t, 36.3, 39) ? 'laugh' : 'desk', mouth: t > 36.3 ? 'grin' : 'smile'}} />],
	[39.0, (t, lt) => <S.Cafe t={t} lt={lt} id="4l" fx={540} fy={900} z={1.55}
		h={{look: lt > 2.4 ? [1, 0.1] : [1, 0.1], turn: lt > 2.4 ? 0.2 : 0.5, mouth: lt > 2.4 ? 'flat' : 'smile'}} d={{look: lt > 2.6 ? [1, 0.1] : [-1, 0.1], turn: lt > 2.6 ? 0.2 : -0.5, mouth: lt > 2.6 ? 'flat' : 'smile'}} />],
	[43.9, (t, lt) => <S.Cafe t={t} lt={lt} id="4m" fx={L(540, 480, k(lt, 0, 7.5))} fy={940} z={L(1.4, 1.6, k(lt, 0, 7.5))} h={{pose: 'chin', look: [0.4, 0.4], turn: 0.4, mouth: 'flat'}} d={{look: [-1, 0.1], turn: -0.5, mouth: 'soft'}} />],
	[OUTRO[4], (t, lt) => <S.Cafe t={t} lt={lt} id="4n" fx={540} z={1.15} h={{pose: 'cup'}} d={{mouth: 'smile'}} />],
);

/* ======================= EP5 «هو غلط لو مختلف؟» ======================= */
const EP5 = seq(FR[5] / 30,
	[0, (t, lt) => <S.Cafe t={t} lt={lt} id="5a" fx={480} fy={920} z={1.5} h={say(t, 0.04, 3.17, {pose: 'gesture', brows: 0.15})} d={{mouth: 'soft'}} />, 0],
	[3.4, (t, lt) => <S.Cafe t={t} lt={lt} id="5b" fx={600} fy={920} z={1.5} h={{mouth: 'soft'}} d={{pose: lt < 2.2 ? 'cup' : 'chin', look: [-0.6, 0.4], turn: -0.4, mouth: 'flat'}} />],
	[8.0, (t, lt) => <S.ClassDuo t={t} lt={lt} id="5c" fx={550} fy={1000} z={1.3} h={say(t, 8.2, 9.8, {look: [1, 0.1], turn: 0.45, brows: -0.3, mouth: 'flat', pose: 'gesture'})} d={{look: [-1, 0], turn: -0.45, mouth: 'soft', tilt: on(t, 10, 11.2) ? Math.sin(t * 5) * 0.05 : 0}} />],
	[11.6, (t, lt) => <S.YardLook t={t} lt={lt} id="5d" fx={500} fy={980} z={1.1} h={{look: [1, 0], turn: 0.3, brows: -0.25, mouth: 'flat'}} d={{look: [1, 0], turn: 0.3, brows: -0.25, mouth: 'flat'}} />],
	[15.6, (t, lt) => <S.PairClose t={t} lt={lt} id="5e" set="hall" h={{mouth: 'soft'}} d={{mouth: 'soft'}} />],
	[19.5, (t, lt) => <S.YardLook t={t} lt={lt} id="5f" fx={L(560, 380, k(lt, 0, 4.6))} fy={L(1000, 920, k(lt, 0, 4.6))} z={L(1.05, 1.5, k(lt, 0, 4.6))} laugh={0.8} h={{look: [1, 0], turn: 0.3, brows: -0.2, mouth: 'flat'}} d={{look: [1, 0], turn: 0.3, brows: -0.2, mouth: 'flat'}} />],
	[24.1, (t, lt) => <S.DeskSolo t={t} lt={lt} id="5g" who="cls1" book="#c7a86a" z={1.7} fy={1000} c={{pose: 'write', look: [0.3, 0.75], mouth: 'smile'}} />],
	[28.5, (t, lt) => <S.DeskSolo t={t} lt={lt} id="5h" who="cls3" side={-1} book="#d9b45a" z={1.7} fy={1000} c={{pose: lt < 1.6 ? 'desk' : 'write', look: lt < 1.6 ? [-0.2, 0.2] : [-0.3, 0.75], mouth: 'smile'}} />],
	[32.0, (t, lt) => <S.Cafe t={t} lt={lt} id="5i" fx={540} fy={980} z={1.25} h={{look: [1, 0.1], turn: 0.5, mouth: 'soft'}} d={{pose: 'chin', look: [-1, 0.1], turn: -0.5, mouth: 'soft'}} />],
	[37.0, (t, lt) => <S.Cafe t={t} lt={lt} id="5j" fx={L(480, 600, k(lt, 0, 6.8))} fy={940} z={1.45} h={{pose: 'cup'}} d={{mouth: 'soft'}} />],
	[43.8, (t, lt) => <S.Cafe t={t} lt={lt} id="5k" fx={540} fy={L(940, 880, k(lt, 0, 7.3))} z={L(1.3, 1.6, k(lt, 0, 7.3))} h={{mouth: 'soft', look: [1, 0.1]}} d={{mouth: lt > 4 ? 'smile' : 'soft'}} />],
	[OUTRO[5], (t, lt) => <S.Cafe t={t} lt={lt} id="5l" fx={540} z={1.15} h={{mouth: 'smile'}} d={{mouth: 'smile', pose: 'cup'}} />],
);

/* ======================= EP6 «عيشوا كل مرحلة بوقتها» ======================= */
const EP6 = seq(FR[6] / 30,
	[0, (t, lt) => <S.Cafe t={t} lt={lt} id="6a" fx={600} fy={920} z={1.5} h={{mouth: 'soft'}} d={say(t, 0.07, 4.13, {pose: 'gesture', mouth: 'smile'})} />, 0],
	[4.4, (t, lt) => <S.Cafe t={t} lt={lt} id="6b" fx={540} fy={900} z={1.55} h={{mouth: 'smile'}} d={{mouth: 'smile'}} />],
	[8.6, (t, lt) => <S.Cafe t={t} lt={lt} id="6c" fx={540} z={L(1.1, 1.25, k(lt, 0, 5.2))} h={{pose: 'cup'}} d={{mouth: 'smile'}} />],
	[13.8, (t, lt) => <S.Cafe t={t} lt={lt} id="6d" fx={L(420, 560, k(lt, 0, 7.4))} fy={940} z={1.45} h={{mouth: 'soft', look: [1, 0.1]}} d={{pose: 'chin', mouth: 'soft'}} />],
	[21.2, (t, lt) => <S.Cafe t={t} lt={lt} id="6e" fx={480} fy={920} z={1.5} h={say(t, 24.8, 27.52, {pose: on(t, 24.6, 27.6) ? 'gesture' : 'desk', mouth: 'smile'})} d={{mouth: t > 27.5 ? 'smile' : 'soft'}} />],
	[27.7, (t, lt) => <S.PairClose t={t} lt={lt} id="6f" set="cafe" h={{look: [0.15, 0.05], turn: 0.1, mouth: 'smile'}} d={{look: [-0.15, 0.05], turn: -0.1, mouth: 'smile'}} />],
	[35.4, (t, lt) => <S.Siblings t={t} lt={lt} id="6g" fx={L(640, 760, k(lt, 0, 5.6))} fy={1160} z={L(1.2, 1.5, k(lt, 0, 5.6))} c={{pose: 'desk', look: [1, 0.2], mouth: 'smile', turn: 0.4}} />],
	[41.0, (t, lt) => <S.YardLook t={t} lt={lt} id="6h" fx={820} fy={980} z={1.4} laugh={1} />],
	[43.8, (t, lt) => <S.Work t={t} lt={lt} id="6i" c={{look: [0, 0.4], mouth: 'smile'}} />],
	[46.0, (t, lt) => <S.Graduated t={t} lt={lt} id="6j" />],
	[47.8, (t, lt) => <S.HomeStudy t={t} lt={lt} id="6k" c={{pose: lt > 1.6 ? 'fold' : 'write', look: lt > 1.6 ? [0.5, 0] : [0.3, 0.75], mouth: lt > 2 ? 'smile' : 'soft', turn: 0.2}} z={L(1.2, 1.4, k(lt, 0, 4.4))} />],
	[52.2, (t, lt) => <S.Cafe t={t} lt={lt} id="6l" fx={540} z={1.2} h={{pose: 'laugh', mouth: 'grin', tilt: Math.sin(t * 8) * 0.04}} d={{pose: 'laugh', mouth: 'grin', tilt: Math.sin(t * 8 + 1) * 0.04}} />],
	[OUTRO[6], (t, lt) => <S.Cafe t={t} lt={lt} id="6m" fx={540} z={1.1} h={{mouth: 'smile', pose: 'cup'}} d={{mouth: 'smile'}} />],
);

export const LISTS = [[], EP1, EP2, EP3, EP4, EP5, EP6];
/** one episode. land = 16:9 framing (YouTube cut); noTitle/noOutro let the YouTube cut drop repeated cards */
export const HDMEp: React.FC<{ep: number; land?: boolean; noOutro?: boolean; audio?: boolean; noTitle?: boolean; titleNo?: number; titleText?: string}> = ({ep, land, noOutro, audio, noTitle, titleNo, titleText}) => (<AbsoluteFill>
	<HDEp list={LISTS[ep]} frames={FR[ep]} land={land} />
	{!noTitle && <TitleCard ep={titleNo ?? ep} title={titleText ?? TITLES[ep]} land={land} />}
	{!noOutro && <EndLine a={OUTRO[ep] + 0.05} b={VO[ep] + 0.6} />}
	{audio && <Audio src={staticFile(`hdm/ep${ep}.mp3`)} />}
</AbsoluteFill>);
