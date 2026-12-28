// «البنية اللي لعبت وياها» — EP1 «ليش ما تحچين؟». Shots timed to public/bnt/ep1.mp3 (measured pauses).
// Gaze: look[0] > 0 = screen-right. The girl never smiles or speaks; her stillness is shown by holding, not by effects.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HDEp, Shot, Cam, k, L} from '../hd/Kit';
import {Hosp} from '../hd/Sets';
import {Z} from '../zahraa/Rig';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {TitleCard} from '../hdm/Text';
import {Corr, depthS, Front, NightGrade, BENCH_X, BENCH_Y} from './Sets';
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
	{a: 3.4, b: 5.3, x: 0, f: (t, lt) => <Cam fx={520} fy={1040} z={L(2.2, 2.3, k(lt, 0, 1.9))}>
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
		<Cam fx={520} fy={1040} z={2.3}>
			<Corr t={t} />
			<Z id="o4k" who="bKid" t={t} x={520} y={1700} s={0.92} turn={L(0.6, 0.1, k(lt, 0, 0.5))} look={[L(0.9, 0.1, k(lt, 0, 0.5)), L(-0.1, 0.6, k(lt, 0.1, 0.6))]} brows={0.5} mouth="sad" seed={1} />
		</Cam>
		<Black o={k(lt, 0.45, 0.85)} />
	</>},
	/* 5 — «چنت بالثالث ابتدائي»: her, earlier that night, waiting room light */
	{a: 7.35, b: 9.15, x: 0, f: (t, lt) => <>
		<Cam fx={760} fy={L(1110, 1090, k(lt, 0, 1.8))} z={1.75}>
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
		return <Cam fx={1060} fy={1130} z={1.6}>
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
	{a: 16.55, b: 20.5, f: (t, lt) => {const hop = Math.abs(Math.sin(lt * 4.4)), spin = k(lt, 1.6, 2.8);
		return <Cam fx={1640} fy={1230} z={1.12}>
			<Front t={t} />
			<Z id="o9d" who="bDad" t={t} x={BENCH_X - 110} y={BENCH_Y} s={0.86} sit="chair" seatY={-290} turn={0.35} look={[0.7, 0]} mouth={Math.sin(lt * 1.3) > 0.2 ? 'smile' : 'soft'} talk={Math.sin(lt * 1.3) > 0.2 ? t : 0} {...lap('bDad', BENCH_X - 110, BENCH_Y, 0.86, -290, 1.25)} tint={NT} tintA={0.16} seed={3} />
			<Z id="o9u" who="bUncle" t={t} x={BENCH_X + 110} y={BENCH_Y} s={0.86} sit="chair" seatY={-290} turn={-0.35} look={[-0.7, 0]} mouth={Math.sin(lt * 1.3) <= 0.2 ? 'talk' : 'soft'} talk={Math.sin(lt * 1.3) <= 0.2 ? t : 0} reachL={lap('bUncle', BENCH_X + 110, BENCH_Y, 0.86, -290, 1.25).reachL} armR={[L(14, 40, (Math.sin(lt * 2.6) + 1) / 2), -80]} tint={NT} tintA={0.16} seed={5} />
			<Z id="o9k" who="bKid" t={t} x={1420 + Math.sin(lt * 1.1) * 50} y={1820 - hop * 34 * (1 - spin * 0.6)} s={1.0} turn={spin > 0 ? Math.sin(spin * Math.PI * 2) * 0.9 : 0.3} look={[0.4, -0.2]} mouth="grin" armL={[L(20, 70, spin), -14]} armR={[L(20, 70, spin), -14]} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
];

export const EP1Test: React.FC = () => (<>
	<HDEp list={EP1_SHOTS} frames={590} vig={0.4} />
	<TitleCard ep={1} title="ليش ما تحچين؟" a={0.35} b={3.1} />
</>);
export const BNT_TEST_FRAMES = 590;
export {AbsoluteFill};
