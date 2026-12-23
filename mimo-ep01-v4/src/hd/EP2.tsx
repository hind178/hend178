// «حنين ودعاء» EP2 «نفس الاسم» — 84.27 s narration (public/hd/ep2.mp3). Picks up in EP1's waiting room.
// No deathbed, no ghosts/afterlife, no medical detail; mouths stay still under narration.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {Outside, ARoom} from '../aseel/ASets';
import {LivingRoom, Bedroom, WindowRoom} from '../zahraa/Sets';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Grade} from '../zahraa/Common';
import {Street, Yard, Wait, Center, FLOOR} from './Sets';
import {HDEp, Shot, Cam, k, L, knocks, DoorBack, DoorLeaves, Chair, StudyDesk, ClosedBook, Suitcase, SmallCase, LetterClose, Lamp, Frame, BookHeld, Cup} from './Kit';

export const HD2_FRAMES = 2544; // 84.8 s (audio 84.27 s)
const DS = 0.68, DY = 1462;

/* EP1's waiting-room trio, same clothes and light */
const Trio: React.FC<{t: number; id: string; dLook?: [number, number]; mLook?: [number, number]; hold?: number}> = ({t, id, dLook = [-0.4, 0.6], mLook = [-0.6, 0.5], hold = 0}) => (<g>
	<Wait t={t} />
	<Z id={id + 'f'} who="hdDadO" t={t} x={280} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[0.4, 0.4]} turn={0.25} brows={-0.7} mouth="flat" reachR={[240, 1235]} reachL={[320, 1235]} seed={3} />
	<Z id={id + 'd'} who="duaa2" t={t} x={480} y={FLOOR} s={0.9} sit="chair" seatY={-240} look={dLook} mouth="flat" brows={-0.25} reachR={[440, 1250]} reachL={[560, 1245]} seed={7} />
	<Z id={id + 'm'} who="hdMomO" t={t} x={680} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={mLook} turn={-0.3} brows={-0.8} mouth="flat" reachR={[L(575, 548, hold), L(1245, 1250, hold)]} reachL={[720, 1240]} seed={4} />
	<MoodGrade m="ill" a={0.5} />
</g>);

const DoorMem: React.FC<{t: number; id: string; open: number; kn?: number; han?: boolean; adv?: number; duaa?: boolean}> = ({t, id, open, kn = 0, han = true, adv = 0, duaa}) => (<g>
	<Outside t={t} m="e1" v="home" />
	<DoorBack open={open} id={id} />
	{open > 0.3 && <Z id={id + 'f'} who="hdDad" t={t} x={540} y={DY} s={DS} seed={3} look={[han ? -0.9 : 0.9, 0.15]} turn={han ? -0.35 : 0.35} mouth="smile" armL={[L(7, 35, adv), L(-8, 115, adv)]} opacity={k(open, 0.3, 0.8)} />}
	<DoorLeaves open={open} id={id} />
	{duaa && <Z id={id + 'd'} who="duaa" t={t} x={760} y={DY} s={DS} turn={-0.4} look={[-1, 0]} mouth="grin" seed={5} />}
	{han && <Z id={id + 'h'} who="han" t={t} x={250} y={DY} s={DS} turn={0.5} look={[1, -0.1]} mouth="soft" seed={2} reachL={kn > 0 || open === 0 ? [L(420, 400, kn), 1090] : undefined} />}
	<MoodGrade m="mem" a={1} />
</g>);

const EP2: Shot[] = [
	/* 0 — the same waiting room: Duaa, thirteen */
	{a: 0, b: 3.2, f: (t, lt) => <Cam fx={L(500, 480, k(lt, 0, 3.2))} fy={L(930, 900, k(lt, 0, 3.2))} z={L(2.0, 2.15, k(lt, 0, 3.2))}><Trio t={t} id="b0" dLook={[L(-0.2, 0.2, k(lt, 1, 2)), 0.5]} /></Cam>},
	/* 1 — her parents hear the news; the mother reaches for her daughter's hand */
	{a: 3.2, b: 6.2, x: 0.3, f: (t, lt) => {const h = k(lt, 0.8, 1.8);
		return <Cam fx={L(600, 590, k(lt, 0, 3))} fy={L(890, 870, k(lt, 0, 3))} z={L(2.6, 2.8, k(lt, 0, 3))}><Trio t={t} id="b1" hold={h} dLook={[L(0.3, 0.8, h), L(0.5, 0.1, h)]} mLook={[-0.8, L(0.4, 0.6, h)]} /></Cam>;}},
	/* 2 — this little girl came after the loss and carries the name: early childhood, her mother's arms */
	{a: 6.2, b: 10.46, x: 0.4, f: (t, lt) => {const run = k(lt, 0.2, 1.6), hug = k(lt, 1.4, 2.0);
		return <Cam fx={L(560, 600, k(lt, 0, 4.2))} fy={1080} z={L(1.6, 1.72, k(lt, 0, 4.2))}>
			<LivingRoom t={t} m="warm" />
			<Z id="b2m" who="hdMom" t={t} x={420} y={FLOOR + 30} s={0.92} turn={0.35} look={[0.9, 0.6]} mouth="smile" armL={[L(10, 50, hug), L(-10, -60, hug)]} armR={[L(10, 30, hug), L(-10, -60, hug)]} seed={4} />
			<Z id="b2f" who="hdDad" t={t} x={820} y={FLOOR + 30} s={0.92} turn={-0.3} look={[-0.9, 0.5]} mouth="smile" seed={3} />
			<Z id="b2k" who="duaa2k" t={t} x={L(780, 560, run)} y={FLOOR + 40} s={0.92} walk={lt * 8} walkAmt={run > 0 && run < 1 ? 1 : 0} turn={-0.45} look={[-1, -0.3]} mouth="grin" armL={[L(10, 60, hug), -20]} armR={[L(10, 60, hug), -20]} seed={6} />
			<MoodGrade m="mem" a={0.7} />
		</Cam>;}},
	/* 3 — Haneen, who lost Duaa years ago, hears this time… (teenage Haneen at her window) */
	{a: 10.46, b: 17.32, f: (t, lt) => {const turn = k(lt, 2.9, 3.8);
		return <Cam fx={660} fy={L(960, 880, k(lt, 0, 6.8))} z={L(1.45, 1.9, k(lt, 0, 6.8))}>
			<WindowRoom t={t} m="loss" />
			<Z id="b3h" who="hanH" t={t} x={660} y={FLOOR + 30} s={0.95} turn={L(0.1, -0.35, turn)} look={[L(0.2, -0.8, turn), L(-0.2, 0.1, turn)]} brows={L(-0.3, -0.8, turn)} mouth="flat" reachL={[L(700, 640, turn), L(1180, 1060, turn)]} reachR={[620, 1180]} seed={2} />
			<Grade c="#ffd9a0" a={0.18} mode="soft-light" />
		</Cam>;}},
	/* 4 — «نفس الاسم»: the photo of the first Duaa on the shelf */
	{a: 17.32, b: 18.6, x: 0.25, f: (t, lt) => <Cam fx={540} fy={960} z={L(1.0, 1.05, k(lt, 0, 1.3))}>
		<rect x={-1100} y={-200} width={3300} height={2400} fill="#e9dcc4" />
		<rect x={-1100} y={1240} width={3300} height={60} fill="#a87e52" /><rect x={-1100} y={1300} width={3300} height={900} fill="#8a6446" opacity={0.5} />
		<g transform="translate(540,1000)"><Frame s={4.2} /></g>
		<MoodGrade m="mem" a={0.6} />
	</Cam>},
	/* 5 — «بس بنت ثانية»: Duaa at thirteen looks up from her book and smiles */
	{a: 18.6, b: 19.88, x: 0.25, f: (t, lt) => <Cam fx={540} fy={860} z={2.5}>
		<Bedroom t={t} m="warm" />
		<Chair x={540} s={1.0} c="#9a6a48" />
		<Z id="b5d" who="duaa2" t={t} x={540} y={FLOOR + 10} s={0.95} sit="chair" look={[L(0.1, 0.2, k(lt, 0.2, 0.7)), L(0.9, -0.1, k(lt, 0.2, 0.7))]} mouth={lt > 0.6 ? 'smile' : 'soft'} reachR={[500, 1228]} reachL={[600, 1228]} seed={7} />
		<StudyDesk x={540} y={FLOOR + 120} items={<g transform="translate(150,-6)"><BookHeld c="#cf8a78" /></g>} />
		<MoodGrade m="warm" a={0.7} />
	</Cam>},
	/* 6 — her own life: studying beside her mother, her father with a cup of tea */
	{a: 19.88, b: 25.28, f: (t, lt) => <Cam fx={L(520, 560, k(lt, 0, 5.4))} fy={L(1020, 990, k(lt, 0, 5.4))} z={L(1.4, 1.55, k(lt, 0, 5.4))}>
		<LivingRoom t={t} m="warm" />
		<Chair x={300} s={0.98} c="#9a6a48" /><Chair x={560} s={0.98} c="#9a6a48" />
		<Z id="b6m" who="hdMomO" t={t} x={300} y={FLOOR + 10} s={0.92} sit="chair" look={[0.8, 0.6]} turn={0.3} mouth="smile" seed={4} />
		<Z id="b6d" who="duaa2" t={t} x={560} y={FLOOR + 10} s={0.9} sit="chair" look={[L(0.1, -0.8, k(lt, 2.6, 3.2)), L(0.9, 0.1, k(lt, 2.6, 3.2))]} turn={L(0, -0.3, k(lt, 2.6, 3.2))} mouth={lt > 3 ? 'smile' : 'soft'} reachR={[520 + Math.sin(lt * 8) * 6 * (1 - k(lt, 2.6, 3)), 1228]} reachL={[620, 1228]} seed={7} />
		<StudyDesk x={560} y={FLOOR + 120} w={460} items={<g><rect x={-120} y={-14} width={200} height={14} fill="#fbf7ee" /><g transform="translate(160,0)"><Cup /></g></g>} />
		<Z id="b6f" who="hdDadO" t={t} x={860} y={FLOOR + 30} s={0.92} turn={-0.35} look={[-0.8, 0.6]} mouth="smile" itemR={<Cup />} armR={[30, -70]} seed={3} />
		<MoodGrade m="warm" a={0.7} />
	</Cam>},
	/* 7 — her place did not erase the first daughter: the mother holds the old photo; Duaa leans on her */
	{a: 25.28, b: 28.28, x: 0.35, f: (t, lt) => {const lean = k(lt, 1.0, 1.8);
		return <Cam fx={440} fy={L(960, 940, k(lt, 0, 3))} z={L(2.1, 2.25, k(lt, 0, 3))}>
			<LivingRoom t={t} m="warm" />
			<Chair x={380} s={0.98} c="#9a6a48" />
			<Z id="b7m" who="hdMomO" t={t} x={380} y={FLOOR + 10} s={0.92} sit="chair" look={[L(0.2, 0.6, lean), 0.8]} brows={-0.3} tilt={3} mouth="soft" reachR={[350, 1120]} reachL={[430, 1120]} front={<g transform="translate(10,-420)"><Frame s={0.7} /></g>} seed={4} />
			<Z id="b7d" who="duaa2" t={t} x={L(640, 590, lean)} y={FLOOR + 30} s={0.9} look={[-0.8, 0.7]} turn={-0.3} tilt={L(0, -6, lean)} mouth="soft" seed={7} />
			<MoodGrade m="warm" a={0.7} />
		</Cam>;}},
	/* 8 — they take her to Lebanon: packing a bag */
	{a: 28.28, b: 30.98, x: 0.35, f: (t, lt) => {const put = (Math.sin(lt * 2.6) + 1) / 2, close = k(lt, 1.9, 2.5);
		return <Cam fx={600} fy={1120} z={1.55}>
			<Bedroom t={t} m="warm" />
			<g transform="translate(600,1470)"><Suitcase c="#5e6f86" open={1 - close} /></g>
			<Z id="b8m" who="hdMomO" t={t} x={380} y={FLOOR + 30} s={0.92} turn={0.35} look={[0.8, 0.8]} brows={-0.4} mouth="flat" reachR={[L(470, 540, put), L(1160, 1250, put)]} seed={4} />
			<Z id="b8d" who="duaa2" t={t} x={820} y={FLOOR + 30} s={0.9} turn={-0.35} look={[-0.7, 0.8]} mouth="flat" reachR={[L(780, 700, close), L(1200, 1230, close)]} seed={7} />
			<MoodGrade m="warm" a={0.4} />
		</Cam>;}},
	/* 9 — in hope: the family arrives at the treatment centre with their bags */
	{a: 30.98, b: 33.78, x: 0.3, f: (t, lt) => {const go = lt / 2.8;
		return <Cam fx={L(380, 540, go)} fy={1120} z={1.3}>
			<Center t={t} />
			<Z id="b9f" who="hdDadO" t={t} x={L(60, 440, go)} y={FLOOR + 40} s={0.9} walk={lt * 5.4} walkAmt={1} turn={0.4} look={[1, 0]} mouth="flat" itemR={<SmallCase />} armR={[4, -4]} seed={3} />
			<Z id="b9d" who="duaa2" t={t} x={L(240, 620, go)} y={FLOOR + 50} s={0.88} walk={lt * 5.4 + 1} walkAmt={1} turn={0.4} look={[0.8, -0.2]} mouth="soft" seed={7} />
			<Z id="b9m" who="hdMomO" t={t} x={L(400, 780, go)} y={FLOOR + 40} s={0.9} walk={lt * 5.4 + 2} walkAmt={1} turn={0.4} look={[-0.6, 0.3]} mouth="flat" seed={4} />
			<MoodGrade m="ill" a={0.25} />
		</Cam>;}},
	/* 10 — moving from place to place: waiting on a bench, her father brings tea */
	{a: 33.78, b: 36.12, x: 0.3, f: (t, lt) => {const walk = Math.min(1, lt / 2.0);
		return <Cam fx={-200} fy={1100} z={1.45}>
			<Center t={t} />
			<Z id="b10d" who="duaa2" t={t} x={-420} y={FLOOR} s={0.88} sit="chair" seatY={-210} look={[L(-0.2, 0.8, walk), 0.4]} mouth="soft" reachR={[-460, 1250]} reachL={[-380, 1250]} seed={7} />
			<Z id="b10m" who="hdMomO" t={t} x={-620} y={FLOOR} s={0.9} sit="chair" seatY={-210} look={[0.8, 0.5]} turn={0.3} mouth="soft" seed={4} />
			<Z id="b10f" who="hdDadO" t={t} x={L(120, -180, walk)} y={FLOOR + 30} s={0.9} walk={lt * 5} walkAmt={walk < 1 ? 1 : 0} turn={-0.4} look={[-1, 0.5]} mouth="smile" itemR={<Cup />} armR={[30, -70]} seed={3} />
			<MoodGrade m="ill" a={0.3} />
		</Cam>;}},
	/* 11 — «بحسب رسالة حنين»: the letter */
	{a: 36.12, b: 37.74, x: 0.3, f: (t, lt) => <g><LetterClose t={t} lt={lt + 3} write={0.6} /></g>},
	/* 12 — the treatment did not bring the hoped-for result: Duaa at the window, her mother's hand on her shoulder */
	{a: 37.74, b: 40.18, x: 0.35, f: (t, lt) => <Cam fx={380} fy={L(920, 900, k(lt, 0, 2.4))} z={L(1.9, 2.0, k(lt, 0, 2.4))}>
		<Center t={t} />
		<Z id="b12d" who="duaa2" t={t} x={420} y={FLOOR + 30} s={0.9} turn={0.4} look={[0.6, -0.15]} mouth="flat" brows={-0.3} seed={7} />
		<Z id="b12m" who="hdMomO" t={t} x={230} y={FLOOR + 30} s={0.92} turn={0.4} look={[0.8, 0.3]} brows={-0.7} mouth="flat" reachR={[L(300, 360, k(lt, 0.4, 1.2)), L(1180, 1010, k(lt, 0.4, 1.2))]} seed={4} />
		<MoodGrade m="loss" a={0.45} />
	</Cam>},
	/* 13 — and they came back to Iraq: home again with their bags */
	{a: 40.18, b: 41.48, x: 0.3, f: (t, lt) => {const go = lt / 1.3;
		return <Cam fx={L(980, 900, k(lt, 0, 1.3))} fy={1080} z={1.35}>
			<Outside t={t} m="e1" v="home" />
			<DoorBack open={1} id="b13" />
			<DoorLeaves open={1} id="b13" />
			<Z id="b13f" who="hdDadO" t={t} x={L(980, 820, go)} y={DY} s={DS} walk={lt * 5} walkAmt={1} turn={-0.4} look={[-1, 0]} mouth="flat" itemR={<SmallCase />} armR={[4, -4]} seed={3} />
			<Z id="b13d" who="duaa2" t={t} x={L(1160, 1000, go)} y={DY} s={DS} walk={lt * 5 + 1} walkAmt={1} turn={-0.4} look={[-1, 0]} mouth="flat" seed={7} />
			<Z id="b13m" who="hdMomO" t={t} x={L(1330, 1170, go)} y={DY} s={DS} walk={lt * 5 + 2} walkAmt={1} turn={-0.4} look={[-1, 0.1]} mouth="flat" seed={4} />
			<MoodGrade m="loss" a={0.35} />
		</Cam>;}},
	/* 14 — «وبالنهاية توفّت»: the closed notebook, the empty chair */
	{a: 41.48, b: 44.34, x: 0.5, f: (t, lt) => <Cam fx={540} fy={L(1060, 1030, k(lt, 0, 2.9))} z={L(1.7, 1.85, k(lt, 0, 2.9))}>
		<Bedroom t={t} m="loss" />
		<Chair x={540} s={1.0} c="#8a6a58" />
		<StudyDesk x={540} y={FLOOR + 120} items={<g><g transform="translate(-60,0)"><ClosedBook c="#cf8a78" /></g><g transform="translate(-50,-26)"><ClosedBook c="#5e8a8c" /></g></g>} />
		<MoodGrade m="loss" a={0.8} />
	</Cam>},
	/* 15 — Haneen lost her friend: grown-up Haneen by the window */
	{a: 44.34, b: 46.1, x: 0.4, f: (t, lt) => <Cam fx={660} fy={L(880, 860, k(lt, 0, 1.8))} z={L(1.7, 1.8, k(lt, 0, 1.8))}>
		<WindowRoom t={t} m="loss" />
		<Z id="b15h" who="hanA" t={t} x={660} y={FLOOR + 30} s={0.95} turn={0.15} look={[0.3, -0.1]} brows={-0.6} mouth="flat" reachL={[700, 1150]} reachR={[620, 1150]} seed={2} />
	</Cam>},
	/* 16 — years later she hears her sister has gone: Haneen at her desk at night, still */
	{a: 46.1, b: 50.38, x: 0.4, f: (t, lt) => {const down = k(lt, 1.4, 2.4);
		return <Cam fx={L(300, 260, k(lt, 0, 4.3))} fy={L(1000, 960, k(lt, 0, 4.3))} z={L(1.5, 1.7, k(lt, 0, 4.3))}>
			<ARoom t={t} m="nt" />
			<Chair x={300} s={1.0} c="#6e4e3a" />
			<Z id="b16h" who="hanA" t={t} x={300} y={FLOOR + 10} s={0.95} sit="chair" look={[L(0.6, 0.2, down), L(0, 0.8, down)]} turn={0.2} brows={-0.7} mouth="flat" lid={down * 0.4} reachR={[260, 1228]} reachL={[L(380, 330, down), 1228]} seed={2} />
			<StudyDesk x={330} y={FLOOR + 120} c="#7a5638" items={<g><g transform="translate(-190,0)"><Lamp on={1} /></g><rect x={-30} y={-10} width={150} height={10} fill="#fbf6ea" /></g>} />
			<Grade c="#ffc070" a={0.14} mode="soft-light" />
		</Cam>;}},
	/* 17 — when she wrote their story */
	{a: 50.38, b: 52.06, x: 0.3, f: (t, lt) => <LetterClose t={t} lt={lt} />},
	/* 18 — she went back to that morning */
	{a: 52.06, b: 53.94, x: 0.5, f: (t, lt) => <Cam fx={L(430, 450, k(lt, 0, 1.9))} fy={1070} z={L(1.55, 1.65, k(lt, 0, 1.9))}><DoorMem t={t} id="b18" open={0} /></Cam>},
	/* 19 — the door she knocked on */
	{a: 53.94, b: 56.98, x: 0.3, f: (t, lt) => <Cam fx={330} fy={L(1060, 1050, k(lt, 0, 3))} z={L(2.2, 2.35, k(lt, 0, 3))}><DoorMem t={t} id="b19" open={0} kn={knocks(lt, [0.5, 0.9, 1.3])} /></Cam>},
	/* 20 — and the father who told them to look after each other */
	{a: 56.98, b: 59.52, x: 0.3, f: (t, lt) => <Cam fx={L(560, 600, k(lt, 0, 2.5))} fy={1060} z={1.55}><DoorMem t={t} id="b20" open={k(lt, 0, 0.6)} adv={k(lt, 0.9, 1.5)} duaa /></Cam>},
	/* 21 — through everything, these details stayed: writing on */
	{a: 59.52, b: 63.66, x: 0.3, f: (t, lt) => <LetterClose t={t} lt={lt + 6} />},
	/* 22 — for Haneen Duaa was not just sad news: the pen pauses, she looks up */
	{a: 63.66, b: 66.7, x: 0.3, f: (t, lt) => {const up = k(lt, 0.8, 1.6);
		return <Cam fx={300} fy={L(930, 910, k(lt, 0, 3))} z={L(2.3, 2.45, k(lt, 0, 3))}>
			<ARoom t={t} m="nt" />
			<Chair x={300} s={1.0} c="#6e4e3a" />
			<Z id="b22h" who="hanA" t={t} x={300} y={FLOOR + 10} s={0.95} sit="chair" look={[L(0.2, 0.5, up), L(0.8, -0.25, up)]} turn={0.2} brows={L(-0.3, 0.1, up)} mouth={up > 0.6 ? 'soft' : 'flat'} reachR={[260, 1228]} reachL={[330, 1228]} seed={2} />
			<StudyDesk x={330} y={FLOOR + 120} c="#7a5638" items={<g><g transform="translate(-190,0)"><Lamp on={1} /></g><rect x={-30} y={-10} width={150} height={10} fill="#fbf6ea" /></g>} />
			<Grade c="#ffc070" a={0.14} mode="soft-light" />
		</Cam>;}},
	/* 23 — she was her friend: the first Duaa laughing in the schoolyard */
	{a: 66.7, b: 69.82, x: 0.4, f: (t, lt) => {const hop = Math.abs(Math.sin(lt * 3.6)) * 40;
		return <Cam fx={1120} fy={L(1260, 1240, k(lt, 0, 3.1))} z={L(1.7, 1.8, k(lt, 0, 3.1))}>
			<Yard t={t} />
			<Z id="b23d" who="duaa" t={t} x={1140} y={1720 - hop} s={0.82} bagOff armL={[40, -20]} armR={[40, -20]} look={[-0.6, 0]} turn={-0.2} mouth="grin" seed={5} />
			<MoodGrade m="mem" a={1} />
		</Cam>;}},
	/* 24 — and her little sister: the second Duaa in her own world, reading on her bed's edge by the window light */
	{a: 69.82, b: 72.6, x: 0.4, f: (t, lt) => <Cam fx={540} fy={L(900, 880, k(lt, 0, 2.8))} z={L(2.0, 2.1, k(lt, 0, 2.8))}>
		<Bedroom t={t} m="warm" />
		<Chair x={540} s={1.0} c="#9a6a48" />
		<Z id="b24d" who="duaa2" t={t} x={540} y={FLOOR + 10} s={0.95} sit="chair" look={[0.1, 0.8]} tilt={3} mouth="smile" reachR={[470, 1195]} reachL={[610, 1195]} front={<g transform="translate(0,-330)"><rect x={-80} y={-60} width={160} height={110} rx={6} fill="#cf8a78" /><rect x={-74} y={-54} width={148} height={98} fill="#fbf7ee" /><line x1={0} y1={-54} x2={0} y2={44} stroke="#d8d0c0" strokeWidth={4} /></g>} seed={7} />
		<MoodGrade m="mem" a={0.9} />
	</Cam>},
	/* 25 — another girl, with her family around her */
	{a: 72.6, b: 75.52, x: 0.4, f: (t, lt) => <Cam fx={L(560, 540, k(lt, 0, 2.9))} fy={1040} z={L(1.45, 1.55, k(lt, 0, 2.9))}>
		<LivingRoom t={t} m="warm" />
		<Z id="b25m" who="hdMomO" t={t} x={320} y={FLOOR + 30} s={0.92} turn={0.35} look={[0.8, 0.4]} mouth="smile" seed={4} />
		<Z id="b25d" who="duaa2" t={t} x={560} y={FLOOR + 30} s={0.9} turn={0} look={[L(-0.6, 0.6, k(lt, 1.2, 1.8)), 0.1]} mouth="grin" seed={7} />
		<Z id="b25f" who="hdDadO" t={t} x={800} y={FLOOR + 30} s={0.92} turn={-0.35} look={[-0.8, 0.4]} mouth="smile" seed={3} />
		<MoodGrade m="mem" a={0.9} />
	</Cam>},
	/* 26 — she closed her letter with a prayer: the letter is folded */
	{a: 75.52, b: 77.76, x: 0.3, f: (t, lt) => <LetterClose t={t} lt={10} write={0} fold={k(lt, 0.5, 1.6)} />},
	/* 27 — prayer: Haneen by the window, palms raised, eyes closed. (music falls away here) */
	{a: 77.76, b: 84.8, x: 0.4, f: (t, lt) => {const raise = k(lt, 0.3, 1.3), cl = k(lt, 0.9, 1.5);
		return <Cam fx={660} fy={L(900, 860, k(lt, 0, 6.5))} z={L(1.75, 2.0, k(lt, 0, 6.5))}>
			<WindowRoom t={t} m="warm" />
			<Z id="b27h" who="hanA" t={t} x={660} y={FLOOR + 30} s={0.95} turn={0.05} look={[0, L(0.2, 0.5, cl)]} lid={cl * 0.95} tilt={L(0, 3, cl)} brows={0.1} mouth="soft" reachL={[L(720, 684, raise), L(1060, 975, raise)]} reachR={[L(600, 636, raise), L(1060, 975, raise)]} breathe={0.6} seed={2} />
			<Grade c="#ffe2b0" a={0.18 * k(lt, 1, 6)} mode="screen" />
		</Cam>;}},
];

export const HDEP02: React.FC<{land?: boolean}> = ({land}) => <HDEp list={EP2} frames={HD2_FRAMES} land={land} />;
export const HDYT2: React.FC = () => <HDEP02 land />;
