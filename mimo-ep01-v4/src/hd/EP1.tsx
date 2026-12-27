// «حنين ودعاء» EP1 «آخر مشوار» — 102.6 s narration (public/hd/ep1.mp3: 93.8 s story + 1.2 s pause + 7.6 s outro).
// Shot boundaries follow the measured sentence timings (progress/hd/segs.json). No captions, titles or logos.
// Mouths stay closed/still under the narration; the accident is never shown.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {Outside, School} from '../aseel/ASets';
import {LivingRoom, Bedroom, WindowRoom} from '../zahraa/Sets';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Grade} from '../zahraa/Common';
import {Street, Yard, Hosp, Wait, FLOOR} from './Sets';
import {HDEp, Shot, Cam, k, L, knocks, DoorBack, DoorLeaves, Bundle, Chair, StudyDesk, ClockClose, NotebookClose, BookHeld} from './Kit';

export const HD1_FRAMES = 3093; // 103.1 s (audio 102.61 s)
const DS = 0.68, DY = 1462; // scale + ground line at Duaa's door

/* the door scene, reused for the present and the memory */
const DoorScene: React.FC<{t: number; lt: number; id: string; open: number; han: React.ComponentProps<typeof Z> | null; dad?: Partial<React.ComponentProps<typeof Z>> | null; duaa?: Partial<React.ComponentProps<typeof Z>> | null; duaaFront?: boolean; children?: React.ReactNode}> = ({t, id, open, han, dad, duaa, duaaFront, children}) => (<g>
	<Outside t={t} m="e1" v="home" />
	<DoorBack open={open} id={id} />
	{duaa && !duaaFront && <Z id={id + 'd'} who="duaa" t={t} y={DY} s={DS} seed={5} {...duaa} />}
	{dad && <Z id={id + 'f'} who="hdDad" t={t} x={540} y={DY} s={DS} seed={3} mouth="smile" {...dad} />}
	<DoorLeaves open={open} id={id} />
	{duaa && duaaFront && <Z id={id + 'd'} who="duaa" t={t} y={DY} s={DS} seed={5} {...duaa} />}
	{han && <Z {...han} />}
	{children}
</g>);

const walking = (x: number) => (x > 0 && x < 1 ? 1 : 0);

const EP1: Shot[] = [
	/* 0 — every morning: Haneen walks along the quiet street to her friend's house */
	{a: 0, b: 5.18, f: (t, lt) => {const x = L(-160, 540, lt / 5.4);
		return <Cam fx={L(x + 120, x + 120, 0)} fy={1130} z={1.3}>
			<Street t={t} m="am" />
			<Z id="a0h" who="han" t={t} x={x} y={FLOOR + 60} s={0.82} walk={lt * 6.4} walkAmt={1} turn={0.45} look={[1, 0.05]} mouth="soft" seed={2} />
			<MoodGrade m="warm" a={0.7} />
		</Cam>;}},
	/* 1 — the closed door; the morning that stayed with her */
	{a: 5.18, b: 10.26, f: (t, lt) => <Cam fx={L(470, 440, k(lt, 0, 5))} fy={L(1060, 1030, k(lt, 0, 5))} z={L(1.55, 1.75, k(lt, 0, 5))}>
		<DoorScene t={t} lt={lt} id="a1" open={0} han={{id: 'a1h', who: 'han', t, x: 250, y: DY, s: DS, turn: 0.5, look: [L(1, 0.2, k(lt, 2.6, 3.4)), L(-0.2, 0.1, k(lt, 2.6, 3.4))], mouth: 'soft', seed: 2, brows: L(0, 0.2, k(lt, 2.6, 3.4))}} />
		<MoodGrade m="warm" a={0.6} />
	</Cam>},
	/* 2a — Haneen, twelve */
	{a: 10.26, b: 12.4, f: (t, lt) => <Cam fx={250} fy={L(1010, 990, k(lt, 0, 2))} z={L(3.0, 3.15, k(lt, 0, 2.1))}>
		<DoorScene t={t} lt={lt} id="a2" open={0} han={{id: 'a2h', who: 'han', t, x: 250, y: DY, s: DS, turn: 0.15, look: [0.1, 0], mouth: 'smile', seed: 2}} />
		<MoodGrade m="warm" a={0.6} />
	</Cam>},
	/* 2b — Duaa, ten, settles her green bag at home */
	{a: 12.4, b: 14.52, f: (t, lt) => <Cam fx={540} fy={L(1000, 980, k(lt, 0, 2))} z={L(2.2, 2.32, k(lt, 0, 2.1))}>
		<LivingRoom t={t} m="warm" />
		<Z id="a3d" who="duaa" t={t} x={540} y={FLOOR + 40} s={0.95} armR={[L(7, 16, k(lt, 0.2, 0.9)), L(-8, -150, k(lt, 0.2, 0.9))]} armL={[L(7, 16, k(lt, 0.2, 0.9)), L(-8, -150, k(lt, 0.2, 0.9))]} look={[L(0, 0.8, k(lt, 1.0, 1.5)), 0]} turn={L(0, 0.3, k(lt, 1.0, 1.5))} mouth="smile" seed={5} />
		<MoodGrade m="warm" a={0.7} />
	</Cam>},
	/* 3 — that morning: she reaches the door and knocks */
	{a: 14.52, b: 19.14, f: (t, lt) => {const x = L(-60, 250, k(lt, 0, 2.0)), kn = knocks(lt, [2.6, 3.0, 3.4]);
		return <Cam fx={L(420, 450, k(lt, 0, 4.6))} fy={1080} z={L(1.32, 1.4, k(lt, 0, 4.6))}>
			<DoorScene t={t} lt={lt} id="a4" open={0} han={{id: 'a4h', who: 'han', t, x, y: DY, s: DS, walk: lt * 6.4, walkAmt: lt < 2.0 ? 1 : 0, turn: 0.5, look: [1, -0.1], mouth: 'soft', seed: 2,
				reachL: lt > 2.2 ? [L(420, 400, kn), 1090] : undefined}} />
			<MoodGrade m="warm" a={0.6} />
		</Cam>;}},
	/* 4 — her father opens; Duaa slips out past him */
	{a: 19.14, b: 22.28, f: (t, lt) => {const open = k(lt, 0, 0.9), dx = L(600, 770, k(lt, 1.3, 2.6));
		return <Cam fx={L(470, 520, k(lt, 0, 3))} fy={1070} z={L(1.4, 1.46, k(lt, 0, 3))}>
			<DoorScene t={t} lt={lt} id="a5" open={open} han={{id: 'a5h', who: 'han', t, x: 250, y: DY, s: DS, turn: 0.5, look: [1, -0.15], mouth: 'smile', seed: 2}}
				dad={{look: [-1, 0.2], turn: -0.35, opacity: k(lt, 0.25, 0.7)}}
				duaa={lt > 1.2 ? {x: dx, walk: lt * 6, walkAmt: walking(k(lt, 1.3, 2.6)), look: [-1, 0], turn: -0.45, mouth: 'smile'} : null} duaaFront={lt > 1.9} />
			<MoodGrade m="warm" a={0.6} />
		</Cam>;}},
	/* 5 — they set off; he calls after them: «ديربالچن من الطريق» (gesture only) */
	{a: 22.28, b: 26.14, f: (t, lt) => {const go = k(lt, 0.1, 3.6), back = k(lt, 1.6, 2.2) * (1 - k(lt, 3.2, 3.7)), adv = k(lt, 1.3, 1.9);
		const hx = L(250, 760, go), dx = L(770, 1060, go), nod = Math.sin(Math.max(0, lt - 2.3) * 7) * 3 * k(lt, 2.3, 2.5) * (1 - k(lt, 3.0, 3.3));
		return <Cam fx={L(560, 760, k(lt, 0, 3.9))} fy={1070} z={1.35}>
			<DoorScene t={t} lt={lt} id="a6" open={1} han={{id: 'a6h', who: 'han', t, x: hx, y: DY, s: DS, walk: lt * 6, walkAmt: back > 0.5 ? 0.3 : 1, turn: L(0.45, -0.45, back), look: [L(1, -1, back), 0], mouth: 'smile', seed: 2, tilt: nod}}
				dad={{look: [1, 0.1], turn: 0.35, armL: [L(7, 35, adv), L(-8, 115, adv)], brows: 0.2, mouth: 'soft'}}
				duaa={{x: dx, walk: lt * 6, walkAmt: back > 0.5 ? 0.3 : 1, turn: L(0.45, -0.45, back), look: [L(1, -1, back), 0], mouth: 'smile', tilt: nod}} duaaFront />
			<MoodGrade m="warm" a={0.6} />
		</Cam>;}},
	/* 6 — a father's simple wish: he watches them go */
	{a: 26.14, b: 31.44, f: (t, lt) => <Cam fx={545} fy={L(1000, 985, k(lt, 0, 5.3))} z={L(2.7, 2.95, k(lt, 0, 5.3))}>
		<DoorScene t={t} lt={lt} id="a7" open={1} han={null} dad={{look: [L(1, 0.7, k(lt, 3, 4)), L(0.05, 0.25, k(lt, 3, 4))], turn: 0.35, mouth: L(0, 1, k(lt, 2.8, 3.3)) > 0.5 ? 'soft' : 'smile', brows: L(0, 0.35, k(lt, 3, 4))}} />
		<MoodGrade m="warm" a={0.6} />
	</Cam>},
	/* 7 — at school they play before the first lesson */
	{a: 31.44, b: 34.54, f: (t, lt) => {const hop = Math.abs(Math.sin(lt * 4.2)) * 46, hx = L(1080, 1260, (Math.sin(lt * 2.1) + 1) / 2);
		return <Cam fx={1120} fy={L(1300, 1280, k(lt, 0, 3))} z={L(1.35, 1.42, k(lt, 0, 3))}>
			<Yard t={t} />
			<g transform="translate(860,1690)"><path d="M-60,0 L-60,-110 Q-60,-130 -40,-130 L40,-130 Q60,-130 60,-110 L60,0 Z" fill="#735792" /><g transform="translate(110,0)"><path d="M-55,0 L-55,-100 Q-55,-120 -35,-120 L35,-120 Q55,-120 55,-100 L55,0 Z" fill="#5b8350" /></g></g>
			<Z id="a8d" who="duaa" t={t} x={hx} y={1720 - hop} s={0.8} bagOff armL={[40, -20]} armR={[40, -20]} look={[-0.6, 0]} turn={-0.2} mouth="grin" seed={5} />
			<Z id="a8h" who="han" t={t} x={940} y={1740} s={0.82} bagOff armL={[22 + Math.sin(lt * 8) * 8, -118]} armR={[22 + Math.sin(lt * 8) * 8, -118]} look={[1, 0]} turn={0.4} mouth="smile" seed={2} />
			<MoodGrade m="warm" a={0.6} />
		</Cam>;}},
	/* 8 — Duaa stops: she feels dizzy; Haneen turns to her */
	{a: 34.54, b: 38.82, f: (t, lt) => {const dz = k(lt, 0.4, 1.4), turnH = k(lt, 1.6, 2.3);
		return <Cam fx={1060} fy={L(1220, 1200, k(lt, 0, 4))} z={L(2.1, 2.3, k(lt, 0, 4.2))}>
			<Yard t={t} />
			<Z id="a9h" who="han" t={t} x={940} y={1740} s={0.82} bagOff look={[L(-0.2, 1, turnH), L(0, 0.1, turnH)]} turn={L(-0.1, 0.45, turnH)} brows={L(0, -0.7, turnH)} mouth={turnH > 0.5 ? 'flat' : 'smile'} seed={2} />
			<Z id="a9d" who="duaa" t={t} x={1180} y={1720} s={0.8} bagOff reachR={dz > 0.05 ? [L(1150, 1186, dz), L(1300, 1146, dz)] : undefined} lid={dz * 0.8} tilt={dz * 7 + Math.sin(lt * 1.6) * 1.5 * dz} lean={dz * 2} brows={-dz * 0.8} look={[-0.3, 0.4]} turn={-0.25} mouth={dz > 0.4 ? 'flat' : 'smile'} seed={5} />
			<MoodGrade m="warm" a={0.4} />
		</Cam>;}},
	/* 9 — Haneen helps her to her classroom */
	{a: 38.82, b: 41.88, f: (t, lt) => {const go = lt / 3.1, dx = L(420, 820, go), hx = dx - 175;
		return <Cam fx={L(520, 860, go)} fy={1120} z={1.45}>
			<School t={t} m="e1" />
			<Z id="a10d" who="duaa" t={t} x={dx} y={FLOOR + 40} s={0.88} walk={lt * 4.6} walkAmt={0.7} turn={0.4} look={[0.6, 0.35]} lid={0.35} brows={-0.6} tilt={4} mouth="flat" seed={5} />
			<Z id="a10h" who="han" t={t} x={hx} y={FLOOR + 50} s={0.9} walk={lt * 4.6 + 1.5} walkAmt={0.7} turn={0.4} look={[1, 0.15]} brows={-0.6} mouth="flat" reachL={[dx - 60, 1160]} seed={2} />
			<MoodGrade m="warm" a={0.4} />
		</Cam>;}},
	/* 10 — the day goes on: clock */
	{a: 41.88, b: 43.1, x: 0.25, f: (t, lt) => <g><ClockClose t={t} lt={lt} speed={1.6} /><MoodGrade m="warm" a={0.4} /></g>},
	/* 11 — lesson after lesson: notebook */
	{a: 43.1, b: 44.45, x: 0.25, f: (t, lt) => <g><NotebookClose t={t} lt={lt} d={1.35} /><MoodGrade m="warm" a={0.4} /></g>},
	/* 12 — the bell: girls come out of the school */
	{a: 44.45, b: 45.84, x: 0.25, f: (t, lt) => {const go = k(lt, 0, 1.6);
		return <Cam fx={600} fy={1180} z={1.25}>
			<Yard t={t} />
			{[['st1', 380, 0.3], ['st2', 720, 0.1], ['st3', 900, 0.5]].map(([w, x0, d], i) => <Z key={i} id={'a12s' + i} who={w as 'st1'} t={t} x={(x0 as number) + L(0, (i - 1) * 200, go)} y={L(1480, 1580, go)} s={0.62} walk={lt * 6 + i} walkAmt={1} turn={(i - 1) * 0.4} look={[(i - 1) * 0.6, 0]} tint="#d8cfc0" tintA={0.2} seed={8 + i} opacity={k(lt, d as number, (d as number) + 0.3)} />)}
			<Z id="a12d" who="duaa" t={t} x={L(560, 680, go)} y={L(1560, 1700, go)} s={0.76} walk={lt * 6} walkAmt={1} turn={0.3} look={[0.5, 0]} mouth="soft" seed={5} />
			<Z id="a12h" who="han" t={t} x={L(440, 520, go)} y={L(1570, 1710, go)} s={0.8} walk={lt * 6 + 2} walkAmt={1} turn={0.3} look={[1, 0]} mouth="soft" seed={2} />
			<MoodGrade m="warm" a={0.5} />
		</Cam>;}},
	/* 13 — the way home (afternoon); Duaa a few steps ahead */
	{a: 45.84, b: 49.7, f: (t, lt) => {const hx = L(-60, 480, lt / 3.86), dx = L(150, 690, lt / 3.86);
		return <Cam fx={hx + 160} fy={1140} z={1.3}>
			<Street t={t} m="pm" />
			<Z id="a13d" who="duaa" t={t} x={dx} y={FLOOR + 60} s={0.78} walk={lt * 6.6} walkAmt={1} turn={0.45} look={[1, 0]} mouth="soft" seed={5} />
			<Z id="a13h" who="han" t={t} x={hx} y={FLOOR + 66} s={0.82} walk={lt * 6} walkAmt={1} turn={0.45} look={[1, 0.05]} mouth="soft" seed={2} />
			<Grade c="#ffb070" a={0.12} mode="soft-light" />
		</Cam>;}},
	/* 14 — no impact on screen: the teacher at the gate turns, and runs */
	{a: 49.7, b: 52.14, x: 0, f: (t, lt) => {const turnT = k(lt, 0.15, 0.45), run = k(lt, 1.2, 2.4);
		return <Cam fx={L(560, 620, k(lt, 0, 2.4))} fy={1060} z={L(1.9, 1.75, k(lt, 0, 2.4))}>
			<Yard t={t} />
			<Z id="a14t" who="teacher" t={t} x={L(540, 1300, run)} y={FLOOR + 30} s={0.9} walk={lt * 9} walkAmt={run > 0 && run < 1 ? 1 : 0} turn={L(-0.4, 0.5, turnT)} look={[L(-0.6, 1, turnT), 0]} brows={-0.2 - turnT * 0.7} reachR={run < 0.05 ? [L(470, 532, k(lt, 0.4, 0.8)), L(1150, 875, k(lt, 0.4, 0.8))] : undefined} mouth="flat" seed={12} />
			<Grade c="#8a9aa6" a={0.18} mode="color" />
		</Cam>;}},
	/* 15 — the street goes still; Haneen stands frozen as the teacher runs past */
	{a: 52.14, b: 54.96, x: 0.2, f: (t, lt) => {const run = k(lt, 0.0, 1.5);
		return <Cam fx={L(520, 540, k(lt, 0, 2.8))} fy={1130} z={L(1.32, 1.42, k(lt, 0, 2.8))}>
			<Street t={52.14} m="pm" still={1} />
			<Z id="a15h" who="han" t={t} x={560} y={FLOOR + 70} s={0.84} turn={0.45} look={[1, 0.1]} brows={-0.7} mouth="flat" armL={[4, -4]} armR={[4, -4]} breathe={0.4} seed={2} />
			<Z id="a15t" who="teacher" t={t} x={L(-300, 1500, run)} y={FLOOR + 40} s={0.88} walk={lt * 9} walkAmt={1} turn={0.5} look={[1, 0]} brows={-0.8} mouth="flat" seed={12} opacity={run < 1 ? 1 : 0} />
			<Grade c="#8a9aa6" a={0.28} mode="color" />
		</Cam>;}},
	/* 16 — hospital corridor: her parents wait; the door opens */
	{a: 54.96, b: 60.0, f: (t, lt) => {const door = k(lt, 2.2, 3.0), up = k(lt, 2.8, 3.6);
		return <Cam fx={L(820, 780, k(lt, 0, 5))} fy={1120} z={L(1.3, 1.38, k(lt, 0, 5))}>
			<Hosp t={t} door={door} />
			<Z id="a16m" who="hdMom" t={t} x={1150} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[L(0.2, -1, up), L(0.5, -0.1, up)]} turn={L(0, -0.35, up)} brows={-0.6} reachR={[1100, 1240]} reachL={[1190, 1240]} mouth="flat" seed={4} />
			<Z id="a16f" who="hdDad" t={t} x={L(1320, 1300, up)} y={FLOOR} s={0.92} sit="chair" seatY={-232} sitAmt={1 - up} look={[L(0, -1, up), L(0.6, 0, up)]} turn={L(0, -0.35, up)} brows={-0.6} mouth="flat" seed={3} />
			<Z id="a16t" who="teacher" t={t} x={860} y={FLOOR + 10} s={0.92} look={[L(0.6, -1, up), 0.4]} turn={-0.1} brows={-0.7} mouth="flat" seed={12} />
			<MoodGrade m="loss" a={0.6} />
		</Cam>;}},
	/* 17 — «دعاء توفّت»: the mother's hands to her face; his hand on her shoulder */
	{a: 60.0, b: 61.76, x: 0.3, f: (t, lt) => {const h = k(lt, 0.1, 0.8);
		return <Cam fx={1200} fy={L(1000, 990, k(lt, 0, 1.8))} z={L(2.4, 2.5, k(lt, 0, 1.8))}>
			<Hosp t={t} door={1} />
			<Z id="a17m" who="hdMom" t={t} x={1150} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[0.2, 0.7]} turn={0.15} brows={-1} lid={0.2 + h * 0.6} tilt={h * 5} reachR={[L(1100, 1128, h), L(1240, 1030, h)]} reachL={[L(1190, 1172, h), L(1240, 1030, h)]} mouth="sad" seed={4} />
			<Z id="a17f" who="hdDad" t={t} x={1340} y={FLOOR} s={0.92} look={[-0.6, 0.6]} turn={-0.3} brows={-1} lid={0.4} tilt={-3} mouth="sad" seed={3} />
			<MoodGrade m="loss" a={0.8} />
		</Cam>;}},
	/* 18 — the girl who left with her bag that morning did not come back: Haneen walks home alone */
	{a: 61.76, b: 65.76, x: 0.45, f: (t, lt) => {const hx = L(200, 680, lt / 4);
		return <Cam fx={540} fy={1150} z={1.3}>
			<Street t={t} m="pm" still={0.7} />
			<Z id="a18h" who="han" t={t} x={hx} y={FLOOR + 66} s={0.82} walk={lt * 4.2} walkAmt={0.8} turn={0.4} look={[0.5, 0.75]} tilt={5} brows={-0.8} mouth="flat" seed={2} />
			<MoodGrade m="loss" a={0.7} />
		</Cam>;}},
	/* 19 — memory: the door, the knock */
	{a: 65.76, b: 69.42, x: 0.5, f: (t, lt) => {const kn = knocks(lt, [0.8, 1.2, 1.6]);
		return <Cam fx={L(430, 460, k(lt, 0, 3.7))} fy={1070} z={L(1.7, 1.85, k(lt, 0, 3.7))}>
			<DoorScene t={t} lt={lt} id="a19" open={k(lt, 2.4, 3.3)} han={{id: 'a19h', who: 'han', t, x: 250, y: DY, s: DS, turn: 0.5, look: [1, -0.1], mouth: 'soft', seed: 2, reachL: lt < 2.2 ? [L(420, 400, kn), 1090] : undefined}} dad={lt > 2.4 ? {look: [-1, 0.2], turn: -0.35, opacity: k(lt, 2.6, 3.2)} : null} />
			<MoodGrade m="mem" a={1} />
		</Cam>;}},
	/* 20 — memory: his voice, his raised hand */
	{a: 69.42, b: 71.3, x: 0.4, f: (t, lt) => {const adv = k(lt, 0.2, 0.8);
		return <Cam fx={560} fy={L(990, 980, k(lt, 0, 1.9))} z={L(2.5, 2.6, k(lt, 0, 1.9))}>
			<DoorScene t={t} lt={lt} id="a20" open={1} han={null} dad={{look: [0.9, 0.1], turn: 0.35, armL: [L(7, 35, adv), L(-8, 115, adv)], mouth: 'smile', brows: 0.15}} />
			<MoodGrade m="mem" a={1} />
		</Cam>;}},
	/* 21 — memory: Duaa steps out and they walk off together */
	{a: 71.3, b: 74.12, x: 0.4, f: (t, lt) => {const go = k(lt, 0.9, 2.8), hold = k(lt, 0.5, 1.0);
		const dx = L(640, 900, k(lt, 0, 2.8)), hx = L(250, 760, go);
		return <Cam fx={L(520, 760, k(lt, 0, 2.8))} fy={1060} z={1.5}>
			<DoorScene t={t} lt={lt} id="a21" open={1} han={{id: 'a21h', who: 'han', t, x: hx, y: DY, s: DS, turn: 0.45, look: [1, 0], mouth: 'smile', walk: lt * 6, walkAmt: walking(go), seed: 2, reachL: hold > 0.5 ? [hx + 90, 1240] : undefined}}
				dad={{look: [1, 0.2], turn: 0.35, mouth: 'smile'}} duaa={{x: dx, walk: lt * 6, walkAmt: walking(k(lt, 0, 2.8)), turn: L(-0.4, 0.4, go), look: [L(-1, 1, go), 0], mouth: 'grin', reachR: hold > 0.5 ? [dx - 90, 1240] : undefined}} duaaFront />
			<MoodGrade m="mem" a={1} />
		</Cam>;}},
	/* 22 — days pass: Haneen at her window */
	{a: 74.12, b: 76.3, x: 0.5, f: (t, lt) => <Cam fx={660} fy={L(900, 880, k(lt, 0, 2.2))} z={L(1.6, 1.68, k(lt, 0, 2.2))}>
		<WindowRoom t={t} m="loss" />
		<Z id="a22h" who="hanH" t={t} x={660} y={FLOOR + 30} s={0.9} turn={0.15} look={[0.2, -0.2]} brows={-0.5} mouth="flat" reachL={[700, 1180]} reachR={[620, 1180]} seed={2} />
		<Grade c="#ffd9a0" a={0.25 * k(lt, 0.3, 2.2)} mode="soft-light" />
	</Cam>},
	/* 23 — Duaa's mother, expecting */
	{a: 76.3, b: 78.76, x: 0.4, f: (t, lt) => <Cam fx={700} fy={L(980, 960, k(lt, 0, 2.5))} z={L(1.9, 2.0, k(lt, 0, 2.5))}>
		<LivingRoom t={t} m="warm" />
		<Z id="a23m" who="hdMom" t={t} x={700} y={FLOOR + 30} s={0.92} turn={0.25} look={[0.3, 0.7]} brows={-0.3} mouth="soft" reachR={[672, 1150]} reachL={[728, 1170]} front={<ellipse cx={0} cy={-470} rx={74} ry={66} fill="#7e3f58" />} seed={4} />
		<MoodGrade m="warm" a={0.6} />
	</Cam>},
	/* 24 — a second girl is born; they give her the same name */
	{a: 78.76, b: 84.0, f: (t, lt) => {const look = k(lt, 3.4, 4.2);
		return <Cam fx={L(520, 470, k(lt, 0, 5.2))} fy={L(1020, 970, k(lt, 0, 5.2))} z={L(1.55, 1.95, k(lt, 0, 5.2))}>
			<LivingRoom t={t} m="warm" />
			<Chair x={430} s={1.02} c="#9a6a48" />
			<Z id="a24m" who="hdMom" t={t} x={430} y={FLOOR + 10} s={0.95} sit="chair" part="body" look={[L(-0.3, -0.2, look), 0.8]} turn={-0.1} tilt={4} mouth={look > 0.5 ? 'smile' : 'soft'} seed={4} />
			<g transform={`translate(410,${1168 + Math.sin(t * 1.4) * 3}) rotate(-6)`}><Bundle t={t} s={0.92} /></g>
			<Z id="a24ma" who="hdMom" t={t} x={430} y={FLOOR + 10} s={0.95} sit="chair" part="arms" reachR={[372, 1236]} reachL={[486, 1214]} seed={4} />
			<Z id="a24f" who="hdDad" t={t} x={700} y={FLOOR + 40} s={0.95} turn={-0.35} look={[-0.8, 0.8]} mouth="smile" seed={3} />
			<MoodGrade m="warm" a={0.8} />
		</Cam>;}},
	/* 25 — the name is heard at home again; the little one grows (5 years old) */
	{a: 84.0, b: 86.3, x: 0.4, f: (t, lt) => {const run = k(lt, 0, 1.4), hug = k(lt, 1.2, 1.8);
		return <Cam fx={600} fy={1080} z={1.7}>
			<LivingRoom t={t} m="warm" />
			<Z id="a25m" who="hdMom" t={t} x={420} y={FLOOR + 30} s={0.92} turn={0.35} look={[0.9, 0.6]} mouth="smile" armL={[L(10, 50, hug), L(-10, -60, hug)]} armR={[L(10, 30, hug), L(-10, -60, hug)]} seed={4} />
			<Z id="a25k" who="duaa2k" t={t} x={L(900, 560, run)} y={FLOOR + 40} s={0.92} walk={lt * 8} walkAmt={walking(run)} turn={-0.45} look={[-1, -0.3]} mouth="grin" armL={[L(10, 60, hug), -20]} armR={[L(10, 60, hug), -20]} seed={6} />
			<MoodGrade m="warm" a={0.7} />
		</Cam>;}},
	/* 26 — …year after year: at thirteen, studying */
	{a: 86.3, b: 88.7, x: 0.4, f: (t, lt) => <Cam fx={520} fy={L(1030, 1010, k(lt, 0, 2.4))} z={L(1.8, 1.9, k(lt, 0, 2.4))}>
		<Bedroom t={t} m="warm" />
		<Chair x={540} s={1.0} c="#9a6a48" />
		<Z id="a26d" who="duaa2" t={t} x={540} y={FLOOR + 10} s={0.95} sit="chair" look={[0.1, 0.9]} tilt={4} mouth="soft" reachR={[500 + Math.sin(lt * 9) * 8, 1228]} reachL={[600, 1228]} seed={7} />
		<StudyDesk x={540} y={FLOOR + 120} items={<g><g transform="translate(-40,-4)"><rect x={-90} y={-14} width={180} height={14} fill="#fbf7ee" /></g><g transform="translate(150,-6)"><BookHeld c="#cf8a78" /></g></g>} />
		<MoodGrade m="warm" a={0.7} />
	</Cam>},
	/* 27 — thirteen: new worrying news; the waiting room. Push in on the parents. */
	{a: 88.7, b: 93.8, f: (t, lt) => {const p = k(lt, 2.2, 5.1);
		return <Cam fx={L(480, 410, p)} fy={L(900, 860, p)} z={L(1.75, 2.35, p)}>
			<Wait t={t} />
			<Z id="a27f" who="hdDadO" t={t} x={280} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[0.4, 0.4]} turn={0.25} brows={-0.7} mouth="flat" reachR={[240, 1235]} reachL={[320, 1235]} seed={3} />
			<Z id="a27d" who="duaa2" t={t} x={480} y={FLOOR} s={0.9} sit="chair" seatY={-240} look={[L(0, -0.5, p), 0.6]} turn={0} mouth="flat" brows={-0.3} reachR={[440, 1250]} reachL={[560, 1245]} seed={7} />
			<Z id="a27m" who="hdMomO" t={t} x={680} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[-0.6, 0.5]} turn={-0.3} brows={-0.8} mouth="flat" reachR={[575, 1245]} reachL={[720, 1240]} seed={4} />
			<MoodGrade m="ill" a={0.5} />
		</Cam>;}},
	/* 28 — outro: «شنو كان هالخبر؟…» — Duaa looks up at her mother; hold, then fade */
	{a: 93.8, b: 103.1, f: (t, lt) => {const up = k(lt, 1.0, 1.8);
		return <Cam fx={L(520, 510, k(lt, 0, 8))} fy={L(980, 960, k(lt, 0, 8))} z={L(2.2, 2.55, k(lt, 0, 8.5))}>
			<Wait t={t} />
			<Z id="a28f" who="hdDadO" t={t} x={280} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[0.4, 0.4]} turn={0.25} brows={-0.7} mouth="flat" reachR={[240, 1235]} reachL={[320, 1235]} seed={3} />
			<Z id="a28d" who="duaa2" t={t} x={480} y={FLOOR} s={0.9} sit="chair" seatY={-240} look={[L(-0.5, 0.8, up), L(0.6, -0.1, up)]} turn={L(0, 0.3, up)} mouth="flat" brows={-0.2} reachR={[440, 1250]} reachL={[560, 1245]} seed={7} />
			<Z id="a28m" who="hdMomO" t={t} x={680} y={FLOOR} s={0.92} sit="chair" seatY={-232} look={[-0.7, L(0.5, 0.2, up)]} turn={-0.35} brows={-0.6} mouth={up > 0.6 ? 'soft' : 'flat'} reachR={[575, 1245]} reachL={[720, 1240]} seed={4} />
			<MoodGrade m="ill" a={0.5} />
		</Cam>;}},
];

export const HDEP01: React.FC<{land?: boolean}> = ({land}) => <HDEp list={EP1} frames={HD1_FRAMES} land={land} />;
export const HDYT1: React.FC = () => <HDEP01 land />;
