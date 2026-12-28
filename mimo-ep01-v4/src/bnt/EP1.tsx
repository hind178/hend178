// «البنية اللي لعبت وياها» — EP1 «ليش ما تحچين؟». Shots timed to public/bnt/ep1.mp3 (measured pauses).
// Gaze: look[0] > 0 = screen-right. The girl never smiles or speaks; her stillness is shown by holding, not by effects.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HDEp, Shot, Cam, k, L} from '../hd/Kit';
import {Hosp} from '../hd/Sets';
import {Z} from '../zahraa/Rig';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {TitleCard, EndLine} from '../hdm/Text';
import {Corr, depthS, Front, NightGrade, BENCH_X, BENCH_Y, Garden2, G2_X, G2_Y, Phone} from './Sets';
import {lap} from './Kit';

const NT = '#3a4a7a'; // night tint on characters outdoors
const Black: React.FC<{o: number}> = ({o}) => (o > 0 ? <rect x={-2000} y={-2000} width={6000} height={6000} fill="#000" opacity={o} /> : null);

/* hospital chairs of the «hosp» set stand at these x (seat top y 1250) */
const CH = [980, 1150, 1320];

export const EP1_SHOTS: Shot[] = [
	/* 1 — opening: the corridor. She walks toward us, stops, looks back: the blonde girl stands far down the hall */
	{a: 0, b: 3.4, f: (t, lt) => {const go = 1 - k(lt, 1.9, 2.4), back = k(lt, 2.2, 2.9); const y = L(1480, 1690, k(lt, 0, 2.3));
		return <Cam fx={540} fy={L(1060, 1090, k(lt, 0, 3.4))} z={1.0}>
			<Corr t={t} />
			<Z id="o1g" who="bGirl" t={t} x={600} y={1170} s={depthS(1170)} mouth="flat" breathe={0.4} seed={7} />
			<Z id="o1k" who="bKid" t={t} x={L(500, 470, back)} y={y} s={depthS(y)} walkAmt={go} walkFree walk={lt * 7.5} turn={L(0, 0.92, back)} look={[L(-0.4, 0.95, back) + Math.sin(lt * 2) * 0.2 * go, L(-0.1, -0.25, back)]} tilt={L(0, -5, back)} brows={L(0, 0.35, back)} mouth="flat" seed={1} />
		</Cam>;}},
	/* 2 — close on her: worried look over the shoulder */
	{a: 3.4, b: 5.3, x: 0, f: (t, lt) => <Cam fx={520} fy={1180} z={L(2.2, 2.3, k(lt, 0, 1.9))}>
		<Corr t={t} />
		<Z id="o2k" who="bKid" t={t} x={520} y={1700} s={0.92} turn={L(0.55, 0.75, k(lt, 0.2, 1.0))} look={[0.95, -0.15]} tilt={-4} brows={0.45} mouth="flat" seed={1} />
	</Cam>},
	/* 3 — what she sees: the girl, far, still */
	{a: 5.3, b: 6.5, x: 0, f: (t, lt) => <Cam fx={600} fy={L(1062, 1056, k(lt, 0, 1.2))} z={L(2.05, 2.25, k(lt, 0, 1.2))}>
		<Corr t={t} />
		<Z id="o3g" who="bGirl" t={t} x={600} y={1170} s={depthS(1170)} mouth="flat" breathe={0.3} noBlink seed={7} />
	</Cam>},
	/* 4 — back on her; she drops her eyes. Fade to the start of that night */
	{a: 6.5, b: 7.35, x: 0, f: (t, lt) => <>
		<Cam fx={520} fy={1180} z={2.3}>
			<Corr t={t} />
			<Z id="o4k" who="bKid" t={t} x={520} y={1700} s={0.92} turn={L(0.6, 0.1, k(lt, 0, 0.5))} look={[L(0.9, 0.1, k(lt, 0, 0.5)), L(-0.1, 0.6, k(lt, 0.1, 0.6))]} brows={0.5} mouth="sad" seed={1} />
		</Cam>
		<Black o={k(lt, 0.45, 0.85)} />
	</>},
	/* 5 — «چنت بالثالث ابتدائي»: her, earlier that night, waiting room light */
	{a: 7.35, b: 9.15, x: 0, f: (t, lt) => <>
		<Cam fx={760} fy={L(1270, 1250, k(lt, 0, 1.8))} z={1.75}>
			<Hosp t={t} />
			<Z id="o5k" who="bKid" t={t} x={760} y={1470} s={1.0} turn={Math.sin(lt * 1.6) * 0.25} look={[Math.sin(lt * 1.6) * 0.5, -0.15]} mouth="smile" armL={[8 + Math.sin(lt * 2.2) * 4, -10]} armR={[6, -12]} tilt={Math.sin(lt * 1.6) * 3} seed={1} />
			<MoodGrade m="warm" a={0.55} />
		</Cam>
		<Black o={1 - k(lt, 0, 0.35)} />
	</>},
	/* 6 — waiting outside the delivery doors: Dad stands by the doors, the uncle sits, she sits swinging her legs */
	{a: 9.15, b: 12.45, f: (t, lt) => {const glance = k(lt, 1.6, 2.1) * (1 - k(lt, 2.7, 3.1));
		return <Cam fx={L(880, 900, k(lt, 0, 3.3))} fy={1050} z={1.05}>
			<Hosp t={t} />
			<Z id="o6d" who="bDad" t={t} x={640} y={1470} s={0.96} turn={L(-0.45, 0.5, glance)} look={[L(-0.85, 0.8, glance), -0.2]} mouth="soft" armL={[6, -12]} armR={[5, -10]} seed={3} />
			<Z id="o6k" who="bKid" t={t} x={CH[0]} y={1470} s={0.96} sit="chair" seatY={-228} {...lap('bKid', CH[0], 1470, 0.96, -228, 1.2)} look={[L(-0.7, -0.5, glance), -0.1]} turn={-0.25} mouth="soft" walk={Math.sin(lt * 4) * 0.6} seed={1} />
			<Z id="o6u" who="bUncle" t={t} x={CH[1]} y={1470} s={0.96} sit="chair" seatY={-228} {...lap('bUncle', CH[1], 1470, 0.96, -228, 1.2)} look={[-0.6, 0.1]} turn={-0.25} mouth="soft" seed={5} />
			<MoodGrade m="warm" a={0.5} />
		</Cam>;}},
	/* 7 — «وآني أنتظر ويا أبوي وخالي»: closer; the uncle smiles down at her, she looks up at him */
	{a: 12.45, b: 14.8, f: (t, lt) => {const up = k(lt, 0.3, 0.9);
		return <Cam fx={1060} fy={1150} z={1.6}>
			<Hosp t={t} />
			<Z id="o7k" who="bKid" t={t} x={CH[0]} y={1470} s={0.96} sit="chair" seatY={-228} {...lap('bKid', CH[0], 1470, 0.96, -228, 1.2)} look={[L(-0.5, 0.75, up), L(0, -0.45, up)]} turn={L(-0.2, 0.35, up)} mouth={up > 0.5 ? 'smile' : 'soft'} walk={Math.sin(lt * 4) * 0.6} seed={1} />
			<Z id="o7u" who="bUncle" t={t} x={CH[1]} y={1470} s={0.96} sit="chair" seatY={-228} {...lap('bUncle', CH[1], 1470, 0.96, -228, 1.2)} look={[L(-0.4, -0.8, up), L(0, 0.45, up)]} turn={L(-0.2, -0.4, up)} tilt={L(0, -5, up)} mouth={up > 0.6 ? 'smile' : 'soft'} seed={5} />
			<MoodGrade m="warm" a={0.5} />
		</Cam>;}},
	/* 8 — «طلعنا لحديقة المستشفى»: out of the lit entrance into the night, walking toward the garden */
	{a: 14.8, b: 16.55, f: (t, lt) => {const w = k(lt, 0, 1.75);
		return <Cam fx={L(640, 760, w)} fy={1150} z={1.08}>
			<Front t={t} />
			<Z id="o8u" who="bUncle" t={t} x={L(420, 760, w)} y={1430} s={0.78} walkAmt={1} turn={0.7} look={[0.8, 0]} mouth="soft" tint={NT} tintA={0.18} seed={5} />
			<Z id="o8d" who="bDad" t={t} x={L(540, 880, w)} y={1460} s={0.8} walkAmt={1} turn={0.7} look={[0.6, 0]} mouth="soft" tint={NT} tintA={0.18} seed={3} />
			<Z id="o8k" who="bKid" t={t} x={L(600, 1000, w)} y={1500} s={0.82} walkAmt={1} turn={0.75} look={[0.9, -0.1]} mouth="smile" tint={NT} tintA={0.14} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 9 — «هم گعدوا، وآني رحت ألعب قريب منهم»: Dad and the uncle on the bench talking; she hops and twirls nearby */
	{a: 16.55, b: 19.41, f: (t, lt) => {const hop = Math.abs(Math.sin(lt * 4.4)), spin = k(lt, 1.6, 2.8);
		return <Cam fx={1640} fy={1230} z={1.12}>
			<Front t={t} />
			<Z id="o9d" who="bDad" t={t} x={BENCH_X - 110} y={BENCH_Y} s={0.86} sit="chair" seatY={-290} turn={0.35} look={[0.7, 0]} mouth={Math.sin(lt * 1.3) > 0.2 ? 'smile' : 'soft'} talk={Math.sin(lt * 1.3) > 0.2 ? t : 0} {...lap('bDad', BENCH_X - 110, BENCH_Y, 0.86, -290, 1.25)} tint={NT} tintA={0.16} seed={3} />
			<Z id="o9u" who="bUncle" t={t} x={BENCH_X + 110} y={BENCH_Y} s={0.86} sit="chair" seatY={-290} turn={-0.35} look={[-0.7, 0]} mouth={Math.sin(lt * 1.3) <= 0.2 ? 'talk' : 'soft'} talk={Math.sin(lt * 1.3) <= 0.2 ? t : 0} reachL={lap('bUncle', BENCH_X + 110, BENCH_Y, 0.86, -290, 1.25).reachL} armR={[L(14, 40, (Math.sin(lt * 2.6) + 1) / 2), -80]} tint={NT} tintA={0.16} seed={5} />
			<Z id="o9k" who="bKid" t={t} x={1420 + Math.sin(lt * 1.1) * 50} y={1820 - hop * 34 * (1 - spin * 0.6)} s={1.0} turn={spin > 0 ? Math.sin(spin * Math.PI * 2) * 0.9 : 0.3} look={[0.4, -0.2]} mouth="grin" armL={[L(20, 70, spin), -14]} armR={[L(20, 70, spin), -14]} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 10 — «قرابة الوحدة بالليل، إجانا الخبر»: Dad's phone rings; he answers; she stops and turns */
	{a: 19.41, b: 21.83, f: (t, lt) => {const up = k(lt, 0.2, 0.7), dx = BENCH_X - 110, s = 0.86, ear: [number, number] = [dx - 44 * s, BENCH_Y - 668 * s];
		const hand: [number, number] = [L(dx - 70 * s, ear[0], up), L(BENCH_Y - 300 * s, ear[1], up)];
		return <Cam fx={1600} fy={1250} z={1.25}>
			<Front t={t} />
			<Z id="aad" who="bDad" t={t} x={dx} y={BENCH_Y} s={s} sit="chair" seatY={-290} turn={0.2} look={[L(0.6, -0.3, up), 0.2]} mouth={lt > 1.2 ? 'talk' : 'soft'} talk={lt > 1.2 ? t : 0} brows={0.2} reachR={hand} reachL={lap('bDad', dx, BENCH_Y, s, -290, 1.25).reachL} tint={NT} tintA={0.16} seed={3} />
			<g transform={`translate(${hand[0]},${hand[1] - 10})`}><Phone r={-12} lit={1} /></g>
			<Z id="aau" who="bUncle" t={t} x={BENCH_X + 110} y={BENCH_Y} s={s} sit="chair" seatY={-290} turn={-0.45} look={[-0.8, 0.1]} mouth="soft" {...lap('bUncle', BENCH_X + 110, BENCH_Y, s, -290, 1.25)} tint={NT} tintA={0.16} seed={5} />
			<Z id="aak" who="bKid" t={t} x={1380} y={1800} s={1} turn={L(0.4, 0.6, k(lt, 0.6, 1.1))} look={[0.8, -0.3]} mouth="soft" brows={0.1} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 11a — «أمي ولدت!»: Dad stands up beaming, she runs into his arms */
	{a: 21.83, b: 23.6, f: (t, lt) => {const st = k(lt, 0, 0.6), run = k(lt, 0.1, 1.0), dx = BENCH_X - 110, s = 0.86;
		return <Cam fx={1580} fy={1250} z={1.25}>
			<Front t={t} />
			<Z id="abd" who="bDad" t={t} x={dx} y={BENCH_Y + L(0, 40, st)} s={s} sit="chair" sitAmt={1 - st} seatY={-290} turn={0.3} look={[0.5, 0.3]} mouth="grin" armL={[L(10, 40, st), -40]} armR={[L(10, 40, st), -40]} tint={NT} tintA={0.16} seed={3} />
			<Z id="abu" who="bUncle" t={t} x={BENCH_X + 110} y={BENCH_Y} s={s} sit="chair" seatY={-290} turn={-0.4} look={[-0.6, 0]} mouth="grin" {...lap('bUncle', BENCH_X + 110, BENCH_Y, s, -290, 1.25)} tint={NT} tintA={0.16} seed={5} />
			<Z id="abk" who="bKid" t={t} x={L(1380, dx + 150, run)} y={L(1800, BENCH_Y + 60, run) - Math.abs(Math.sin(lt * 6)) * 20 * (1 - k(lt, 1.0, 1.3))} s={L(1, 0.9, run)} walkAmt={1 - k(lt, 0.9, 1.1)} turn={0.6} look={[0.6, -0.3]} mouth="grin" armL={[L(10, 50, run), -20]} armR={[L(10, 50, run), -20]} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 11b — «فرحت كلش… صار عندي أخ صغير»: her face, pure joy */
	{a: 23.6, b: 25.4, x: 0, f: (t, lt) => <Cam fx={1400} fy={1290} z={2.3}>
		<Front t={t} />
		<Z id="ack" who="bKid" t={t} x={1400} y={1800} s={1} turn={0.1} look={[0.2, -0.35]} mouth="grin" brows={-0.2} tilt={Math.sin(lt * 3) * 4} armL={[30, -120]} armR={[30, -120]} tint={NT} tintA={0.1} seed={1} />
		<NightGrade a={0.8} />
	</Cam>},
	/* 12 — «وبين ما ننتظر نشوفها، رجعت أكمل لعب»: she skips off along the path, away from the bench */
	{a: 25.4, b: 28.6, f: (t, lt) => {const w = k(lt, 0.2, 3.2);
		return <Cam fx={L(1500, 2000, w)} fy={1250} z={1.1}>
			<Front t={t} />
			<Z id="add" who="bDad" t={t} x={BENCH_X - 110} y={BENCH_Y} s={0.86} sit="chair" seatY={-290} turn={0.35} look={[0.7, 0]} mouth="smile" {...lap('bDad', BENCH_X - 110, BENCH_Y, 0.86, -290, 1.25)} tint={NT} tintA={0.16} seed={3} />
			<Z id="adu" who="bUncle" t={t} x={BENCH_X + 110} y={BENCH_Y} s={0.86} sit="chair" seatY={-290} turn={-0.35} look={[-0.7, 0]} mouth="talk" talk={t} {...lap('bUncle', BENCH_X + 110, BENCH_Y, 0.86, -290, 1.25)} tint={NT} tintA={0.16} seed={5} />
			<Z id="adk" who="bKid" t={t} x={L(1500, 2500, w)} y={L(1780, 1700, w) - Math.abs(Math.sin(lt * 5)) * 16} s={0.95} walkAmt={1} turn={0.75} look={[0.9, -0.1]} mouth="smile" armL={[22, -16]} armR={[22, -16]} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 13a — «هناك شفت بنية صغيرة، شعرها أشقر، ويا رجل حسبته أبوها»: another corner; she slows, they are by a bench */
	{a: 28.6, b: 31.65, f: (t, lt) => {const go = 1 - k(lt, 0.8, 1.4);
		return <Cam fx={760} fy={1260} z={1.1}>
			<Garden2 t={t} />
			<Z id="aem" who="bMan" t={t} x={G2_X + 90} y={G2_Y} s={0.86} sit="chair" seatY={-290} turn={-0.3} look={[-0.4, 0.2]} mouth="flat" {...lap('bMan', G2_X + 90, G2_Y, 0.86, -290, 1.2)} tint={NT} tintA={0.16} seed={6} />
			<Z id="aeg" who="bGirl" t={t} x={G2_X - 160} y={G2_Y + 40} s={0.9} turn={-0.15} look={[-0.2, 0]} mouth="flat" breathe={0.4} tint={NT} tintA={0.12} seed={7} />
			<Z id="aek" who="bKid" t={t} x={L(-160, 140, k(lt, 0, 1.4))} y={1860} s={1.05} walkAmt={go} turn={0.7} look={[0.8, -0.05]} mouth="soft" brows={0.1} tint={NT} tintA={0.12} seed={1} />
			<NightGrade a={0.7} />
		</Cam>;}},
	/* 13b — closer on the two of them: an ordinary man resting, the girl standing very still beside him */
	{a: 31.65, b: 33.4, x: 0, f: (t, lt) => <Cam fx={720} fy={1180} z={1.7}>
		<Garden2 t={t} />
		<Z id="afm" who="bMan" t={t} x={G2_X + 90} y={G2_Y} s={0.86} sit="chair" seatY={-290} turn={-0.3} look={[-0.6, 0.1]} mouth="flat" {...lap('bMan', G2_X + 90, G2_Y, 0.86, -290, 1.2)} tint={NT} tintA={0.16} seed={6} />
		<Z id="afg" who="bGirl" t={t} x={G2_X - 160} y={G2_Y + 40} s={0.9} turn={-0.1} look={[-0.6, 0]} mouth="flat" breathe={0.3} tint={NT} tintA={0.12} seed={7} />
		<NightGrade a={0.7} />
	</Cam>},
	/* 14 — «قربت وسألته: عمو، يصير ألعب وياها؟ … وافق»: she walks up, asks; he nods */
	{a: 33.4, b: 37.6, x: 0, f: (t, lt) => {const w = k(lt, 0, 1.1), ask = lt > 1.5 && lt < 3.15, nod = k(lt, 3.55, 3.7) * (1 - k(lt, 3.9, 4.1));
		return <Cam fx={660} fy={1200} z={1.45}>
			<Garden2 t={t} />
			<Z id="agm" who="bMan" t={t} x={G2_X + 90} y={G2_Y} s={0.86} sit="chair" seatY={-290} turn={-0.4} look={[-0.8, L(0.1, 0.35, nod)]} tilt={-nod * 9} mouth={lt > 3.5 ? 'soft' : 'flat'} {...lap('bMan', G2_X + 90, G2_Y, 0.86, -290, 1.2)} tint={NT} tintA={0.16} seed={6} />
			<Z id="agg" who="bGirl" t={t} x={G2_X - 160} y={G2_Y + 40} s={0.9} turn={-0.2} look={[-0.4, 0]} mouth="flat" breathe={0.3} tint={NT} tintA={0.12} seed={7} />
			<Z id="agk" who="bKid" t={t} x={L(140, 420, w)} y={L(1820, 1700, w)} s={L(1.0, 0.95, w)} walkAmt={1 - k(lt, 0.9, 1.1)} turn={0.6} look={[0.85, L(0, -0.4, k(lt, 1.0, 1.4))]} mouth={ask ? 'talk' : lt > 3.6 ? 'smile' : 'soft'} talk={ask ? t : 0} armL={[8, -60]} armR={[8, -60]} armsFront={lt > 1.2} tint={NT} tintA={0.12} seed={1} />
			<NightGrade a={0.7} />
		</Cam>;}},
	/* 15a — «بديت ألعب وأحچي… بس هي ما تجاوب»: she talks and points around the garden; the girl only stands */
	{a: 37.6, b: 40.5, x: 0, f: (t, lt) => {const pt = k(lt, 0.3, 0.7) * (1 - k(lt, 1.9, 2.3));
		return <Cam fx={600} fy={1240} z={1.5}>
			<Garden2 t={t} />
			<Z id="ahg" who="bGirl" t={t} x={760} y={1700} s={0.95} turn={-0.3} look={[-0.5, 0]} mouth="flat" breathe={0.3} tint={NT} tintA={0.12} seed={7} />
			<Z id="ahk" who="bKid" t={t} x={400} y={1720} s={0.95} turn={0.5} look={[L(0.8, 0.2, pt), L(0, -0.2, pt)]} mouth="talk" talk={lt < 2.4 ? t : 0} armL={pt > 0.05 ? [L(10, 52, pt), -28] : [10, -14]} armR={[10 + Math.sin(lt * 4) * 8, -30]} tilt={Math.sin(lt * 2) * 3} tint={NT} tintA={0.12} seed={1} />
			<NightGrade a={0.7} />
		</Cam>;}},
	/* 15b — «أبتسم إلها…»: she smiles at her */
	{a: 40.5, b: 41.7, x: 0, f: (t, lt) => <Cam fx={430} fy={1230} z={2.2}>
		<Garden2 t={t} />
		<Z id="aik" who="bKid" t={t} x={400} y={1720} s={0.95} turn={0.5} look={[0.85, -0.05]} mouth="grin" tilt={5} tint={NT} tintA={0.12} seed={1} />
		<NightGrade a={0.7} />
	</Cam>},
	/* 15c — «ما تبتسم»: the girl, unchanged */
	{a: 41.7, b: 42.7, x: 0, f: (t) => <Cam fx={760} fy={1220} z={2.2}>
		<Garden2 t={t} />
		<Z id="ajg" who="bGirl" t={t} x={760} y={1700} s={0.95} turn={-0.3} look={[-0.6, 0]} mouth="flat" breathe={0.25} tint={NT} tintA={0.12} seed={7} />
		<NightGrade a={0.7} />
	</Cam>},
	/* 15d — «أسألها… تبقى ساكتة»: two-shot, she leans in and asks, no reply */
	{a: 42.7, b: 44.8, x: 0, f: (t, lt) => <Cam fx={580} fy={1240} z={1.6}>
		<Garden2 t={t} />
		<Z id="akg" who="bGirl" t={t} x={760} y={1700} s={0.95} turn={-0.3} look={[-0.5, 0]} mouth="flat" breathe={0.25} tint={NT} tintA={0.12} seed={7} />
		<Z id="akk" who="bKid" t={t} x={L(400, 430, k(lt, 0, 0.6))} y={1720} s={0.95} turn={0.5} look={[0.85, 0]} tilt={L(0, 8, k(lt, 0, 0.6))} mouth={lt < 1.0 ? 'talk' : 'soft'} talk={lt < 1.0 ? t : 0} brows={L(0, 0.3, k(lt, 1.0, 1.8))} armL={[10, -40]} armR={[10, -40]} armsFront tint={NT} tintA={0.12} seed={1} />
		<NightGrade a={0.7} />
	</Cam>},
	/* 16a — «حتى عيونها ما چنت أشوفها ترمش»: her calm face, held — no effect, just stillness */
	{a: 44.8, b: 47.7, x: 0, f: (t, lt) => <Cam fx={760} fy={L(1180, 1176, k(lt, 0, 2.9))} z={L(3.0, 3.1, k(lt, 0, 2.9))}>
		<Garden2 t={t} />
		<Z id="alg" who="bGirl" t={t} x={760} y={1700} s={0.95} turn={-0.15} look={[-0.3, 0]} mouth="flat" breathe={0.15} noBlink tint={NT} tintA={0.1} seed={7} />
		<NightGrade a={0.65} />
	</Cam>},
	/* 16b — her: hesitating */
	{a: 47.7, b: 49.0, x: 0, f: (t, lt) => <Cam fx={420} fy={1220} z={2.6}>
		<Garden2 t={t} />
		<Z id="amk" who="bKid" t={t} x={400} y={1720} s={0.95} turn={L(0.5, 0.3, k(lt, 0.3, 1.0))} look={[L(0.85, 0.3, k(lt, 0.3, 1.0)), L(0, 0.3, k(lt, 0.4, 1.1))]} mouth="flat" brows={0.45} tint={NT} tintA={0.1} seed={1} />
		<NightGrade a={0.65} />
	</Cam>},
	/* 17 — «حسّيت جسمي يرجف… يمكن بس مستحية»: she hugs her arms, a small shiver, then talks herself down */
	{a: 49.0, b: 54.5, x: 0, f: (t, lt) => {const hug = k(lt, 0.1, 0.8) * (1 - k(lt, 3.4, 4.0)), sh = Math.sin(lt * 38) * 2.2 * hug, s = 0.95;
		return <Cam fx={440} fy={1250} z={1.9}>
			<Garden2 t={t} />
			<Z id="ang" who="bGirl" t={t} x={780} y={1700} s={0.95} turn={-0.3} look={[-0.5, 0]} mouth="flat" breathe={0.25} tint={NT} tintA={0.12} seed={7} />
			<Z id="ank" who="bKid" t={t} x={400 + sh} y={1720} s={s} turn={L(0.2, 0.45, k(lt, 3.0, 3.6))} look={[L(0.2, 0.6, k(lt, 3.0, 3.6)), L(0.3, 0, k(lt, 3.0, 3.6))]} tilt={L(0, -6, k(lt, 3.0, 3.6))} mouth={lt > 3.2 ? 'soft' : 'flat'} brows={L(0.5, 0.2, k(lt, 3.0, 3.6))}
				reachL={hug > 0.05 ? [L(400 + 60 * s, 400 - 42 * s, hug), L(1720 - 300 * s, 1720 - 440 * s, hug)] : undefined} reachR={hug > 0.05 ? [L(400 - 60 * s, 400 + 42 * s, hug), L(1720 - 300 * s, 1720 - 430 * s, hug)] : undefined} tint={NT} tintA={0.12} seed={1} />
			<NightGrade a={0.7} />
		</Cam>;}},
	/* 18 — «بس ما گدرت أبقى. رجعت للمكان…»: she walks back across the garden */
	{a: 54.5, b: 58.7, f: (t, lt) => {const w = k(lt, 0.2, 4.2);
		return <Cam fx={L(2300, 1900, w)} fy={1250} z={1.1}>
			<Front t={t} />
			<Z id="aok" who="bKid" t={t} x={L(2600, 2000, w)} y={1760} s={0.95} walkAmt={1} turn={-0.75} look={[-0.9, -0.1]} mouth="flat" brows={0.35} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 19 — «الكراسي فارغة»: the bench, empty; leaves move. She stops at the edge of frame */
	{a: 58.7, b: 60.1, x: 0, f: (t, lt) => <Cam fx={BENCH_X - 60} fy={1270} z={1.35}>
		<Front t={t} />
		<Z id="apk" who="bKid" t={t} x={2150} y={1820} s={1.0} turn={-0.6} look={[-0.9, 0]} mouth="open" brows={0.6} tint={NT} tintA={0.12} seed={1} />
		<NightGrade />
	</Cam>},
	/* 20a — «دخلت المستشفى أدور عليهم»: back in the corridor, walking, searching */
	{a: 60.1, b: 62.5, f: (t, lt) => {const y = L(1250, 1560, k(lt, 0, 2.4));
		return <Cam fx={540} fy={1080} z={1.0}>
			<Corr t={t} />
			<Z id="aqk" who="bKid" t={t} x={L(560, 500, k(lt, 0, 2.4))} y={y} s={depthS(y)} walkAmt={1} walkFree walk={lt * 7} look={[Math.sin(lt * 2.2) * 0.8, -0.05]} turn={Math.sin(lt * 2.2) * 0.35} mouth="flat" brows={0.4} seed={1} />
		</Cam>;}},
	/* 20b — «أباوع يمين ويسار، وألتفت بكل ممر»: medium, head turning, at a side door */
	{a: 62.5, b: 65.0, f: (t, lt) => {const side = lt < 1.1 ? -1 : 1, g = k(lt, 0.1, 0.5) * (1 - k(lt, 0.9, 1.1)) + k(lt, 1.3, 1.7);
		return <Cam fx={540} fy={1170} z={2.0}>
			<Corr t={t} />
			<Z id="ark" who="bKid" t={t} x={540} y={1700} s={0.92} turn={side * 0.7 * g} look={[side * 0.95 * g, -0.1]} mouth="flat" brows={0.45} seed={1} />
		</Cam>;}},
	/* 21a — «وفجأة شفتها…»: she freezes */
	{a: 65.0, b: 66.5, x: 0, f: (t, lt) => <Cam fx={520} fy={1180} z={2.3}>
		<Corr t={t} />
		<Z id="ask" who="bKid" t={t} x={520} y={1700} s={0.92} turn={0} look={[0.15, -0.15]} mouth="open" brows={0.7} lid={-0.15} seed={1} />
	</Cam>},
	/* 21b — «نفس البنية صارت داخل المستشفى هم»: far down the corridor, by a side door */
	{a: 66.5, b: 68.7, x: 0, f: (t, lt) => <Cam fx={470} fy={L(1110, 1104, k(lt, 0, 2.2))} z={L(1.8, 1.95, k(lt, 0, 2.2))}>
		<Corr t={t} />
		<Z id="atg" who="bGirl" t={t} x={470} y={1250} s={depthS(1250)} turn={0.1} look={[0.1, 0]} mouth="flat" breathe={0.3} seed={7} />
	</Cam>},
	/* 22 — «هالمرة، ما چنت أشوف الرجل اللي جان وياها»: wide; the girl alone; she scans for the man */
	{a: 68.7, b: 71.95, x: 0, f: (t, lt) => <Cam fx={540} fy={1090} z={1.05}>
		<Corr t={t} />
		<Z id="aug" who="bGirl" t={t} x={470} y={1250} s={depthS(1250)} turn={0.1} look={[0.1, 0]} mouth="flat" breathe={0.3} seed={7} />
		<Z id="auk" who="bKid" t={t} x={640} y={1760} s={depthS(1760)} turn={Math.sin(lt * 1.6) * 0.3} look={[Math.sin(lt * 1.6) * 0.6, -0.1]} mouth="flat" brows={0.55} seed={1} />
	</Cam>},
	/* 23 — her worried face; the follow call */
	{a: 71.95, b: 77.1, x: 0, f: (t, lt) => <Cam fx={520} fy={L(1170, 1160, k(lt, 0, 5))} z={L(2.3, 2.45, k(lt, 0, 5))}>
		<Corr t={t} />
		<Z id="avk" who="bKid" t={t} x={520} y={1700} s={0.92} turn={0.1} look={[0.3, -0.1]} mouth="flat" brows={0.6} breathe={1.3} seed={1} />
	</Cam>},
];

export const EP1Test: React.FC = () => (<>
	<HDEp list={EP1_SHOTS} frames={590} vig={0.4} />
	<TitleCard ep={1} title="ليش ما تحچين؟" a={0.35} b={3.1} />
</>);
export const BNT_TEST_FRAMES = 590;
export const BNT_EP1_FRAMES = 2313;
export const BNTEP1: React.FC = () => (<>
	<HDEp list={EP1_SHOTS} frames={BNT_EP1_FRAMES} vig={0.4} />
	<TitleCard ep={1} title="ليش ما تحچين؟" a={0.35} b={3.1} />
	<EndLine a={72.2} b={77.1} text="تابعونا للجزء الثاني" />
</>);
export {AbsoluteFill};
