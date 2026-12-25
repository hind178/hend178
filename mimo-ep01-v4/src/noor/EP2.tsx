// «نور» EP2 «الجواب ما كان إلها» — 126.04 s narration (public/noor/ep2.mp3), timings in progress/noor/ep2.txt.
// No violence is shown: at the mention of the beating we cut to the closed room door, then Noor alone holding her hands.
// Ali's problems stay unspecified; the grandparents' conversation has no added content.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {LivingRoom} from '../zahraa/Sets';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Majlis} from '../aseel/ASets';
import {HDEp, Shot, Cam, k, L, Chair} from '../hd/Kit';
import {useFonts} from '../lastcall/LastCallEP01';
import {FY, FLOOR, NRoom, ShopSet, ShopCounter, Porch, DoorInside, StairsSet, STEP, PackClose, ChargerClose, WorkBag, Bag, PHONE_AT} from './Kit';

export const NR2_FRAMES = 3800; // 126.67 s (audio 126.04 s)
const bump = (t: number, a: number, d: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
const N = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="noor" y={FY} s={0.95} seed={1} {...p} />;
const A = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="ali" y={FY} s={0.95} seed={6} {...p} />;
const SWEETS = <g transform="translate(0,30)"><rect x={-70} y={-30} width={140} height={60} rx={8} fill="#e9d6b8" /><rect x={-70} y={-6} width={140} height={12} fill="#c9564a" /></g>;

/** the living room for the proposal: two chairs facing each other */
const Sitting: React.FC<{t: number; lt: number; m?: 'warm' | 'loss'; shake?: number; noor?: boolean; dim?: number}> = ({t, lt, m = 'warm', shake = 0, noor = true, dim = 0}) => (<g>
	<LivingRoom t={t} m={m} />
	<Chair x={230} c="#7a5a44" />
	<Chair x={800} c="#7a5a44" />
	<Z id="sm" who="nMom" t={t} x={230} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} seed={5} turn={0.45 + Math.sin(lt * 7) * 0.12 * shake} look={[0.8, 0.05]} mouth={shake > 0.3 ? 'frown' : 'flat'} brows={L(-0.1, -0.7, shake)}
		armL={[L(14, 40, bump(lt, 1.2, 1.4) * shake), L(-60, -100, bump(lt, 1.2, 1.4) * shake)]} armR={[14, -60]} />
	<Z id="sa" who="ali" t={t} x={800} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} seed={6} turn={-0.45} look={[-0.8, L(0, 0.35, shake)]} mouth="flat" brows={L(0, -0.3, shake)} armL={[14, -70]} armR={[14, -70]} />
	{noor && <Z id="sn" who="noor" t={t} x={1340} y={FY} s={0.95} seed={1} turn={-0.4} look={[-0.9, 0]} brows={L(0.2, -0.5, shake)} mouth="flat" armL={[20, -110]} armR={[20, -110]} />}
	{dim > 0 && <rect x={-1000} y={-200} width={3100} height={2400} fill="#1a1e2e" opacity={dim} />}
</g>);

const EP2: Shot[] = [
	/* 0 — continuing from the door: it opens and Ali steps in */
	{a: 0, b: 2.0, f: (t, lt) => {const o = k(lt, 0.1, 1.0);
		return <Cam fx={420} fy={980} z={1.45}>
			<Porch t={t} v="mom" eve open={o} />
			<A id="b0" t={t} x={L(230, 330, k(lt, 1.0, 2.0))} walk={lt * 6} walkAmt={k(lt, 1.0, 1.2)} turn={0.35} look={[0.7, -0.05]} mouth="flat" itemL={SWEETS} armL={[22, -70]} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 1 — Noor waits inside, hands clasped, waiting for an answer about her future */
	{a: 2.0, b: 5.0, f: (t, lt) => <Cam fx={L(700, 740, k(lt, 0, 3))} fy={960} z={1.7}>
		<DoorInside t={t} />
		<N id="b1" t={t} x={800} turn={-0.4} look={[L(-0.9, -0.5, k(lt, 1, 2)), L(-0.05, 0.2, k(lt, 1, 2))]} brows={0.25} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 2 — the day ends: her room door, closed, light dimming (nothing shown) */
	{a: 5.0, b: 8.0, f: (t, lt) => <Cam fx={540} fy={L(1000, 990, k(lt, 0, 3))} z={L(1.5, 1.6, k(lt, 0, 3))}>
		<DoorInside t={t} m="loss" />
		<rect x={-1000} y={-200} width={3100} height={2400} fill="#141826" opacity={L(0.1, 0.45, k(lt, 0, 3))} />
		<MoodGrade m="loss" a={0.5} />
	</Cam>},
	/* 3 — going back to work now has a condition: the work bag by the door */
	{a: 8.0, b: 10.0, f: (t, lt) => <Cam fx={330} fy={1250} z={L(2.4, 2.5, k(lt, 0, 2))}>
		<DoorInside t={t} m="loss" />
		<g transform="translate(240,1450)"><WorkBag /></g>
		<MoodGrade m="loss" a={0.45} />
	</Cam>},
	/* 4 — before that day: at work, they grew closer little by little */
	{a: 10.0, b: 14.0, f: (t, lt) => <Cam fx={L(520, 560, k(lt, 0, 4))} fy={1000} z={1.5}>
		<ShopSet t={t} />
		<N id="b4" t={t} x={360} turn={0.4} look={[0.8, L(0.4, -0.05, k(lt, 1.4, 2.2))]} mouth="soft" reachL={[460 + Math.sin(lt * 2) * 10, 1110]} armR={[8, -30]} />
		<A id="b4a" t={t} x={760} turn={-0.4} look={[-0.8, 0.1]} mouth="soft" reachR={[650, 1110]} armL={[8, -30]} />
		<ShopCounter x={560} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 5 — she is careful, slow to trust: a half step back, arms folded */
	{a: 14.0, b: 17.0, f: (t, lt) => <Cam fx={420} fy={920} z={2.2}>
		<ShopSet t={t} />
		<N id="b5" t={t} x={L(400, 360, k(lt, 0.4, 1.2))} turn={0.3} look={[L(0.8, 0.2, k(lt, 0.8, 1.6)), 0.2]} brows={-0.25} mouth="flat" armL={[20, -120]} armR={[20, -120]} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 6 — by her account, he had problems and habits she didn't like: Ali alone, restless */
	{a: 17.0, b: 22.0, f: (t, lt) => {const rub = bump(lt, 1.2, 2.2);
		return <Cam fx={L(560, 520, k(lt, 0, 5))} fy={1000} z={1.55}>
			<ShopSet t={t} />
			<A id="b6" t={t} x={L(700, 460, k(lt, 0, 2.6))} walk={lt * 5} walkAmt={1 - k(lt, 2.4, 2.8)} turn={L(-0.45, 0.1, k(lt, 2.4, 2.9))} look={[L(-0.6, 0.1, k(lt, 2.4, 3)), 0.35]} brows={-0.5} mouth="flat"
				reachL={rub > 0.05 ? [L(470, 500, rub), L(1000, 760, rub)] : undefined} armR={[8, -30]} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 7 — not the perfect man who fixes everything: he sits on the shop step, sighs */
	{a: 22.0, b: 27.0, f: (t, lt) => {const sit = k(lt, 0.2, 1.2);
		return <Cam fx={520} fy={1040} z={1.6}>
			<Porch t={t} v="mom" />
						<A id="b7" t={t} x={540} turn={0.1} look={[0.3, L(0.1, 0.5, k(lt, 2, 3))]} brows={-0.4} mouth="flat" armL={[L(6, 20, sit), L(-20, -120, sit)]} armR={[L(6, 20, sit), L(-20, -120, sit)]} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 8 — but he started talking to her… and listening */
	{a: 27.0, b: 29.0, f: (t, lt) => <Cam fx={760} fy={900} z={2.3}>
		<ShopSet t={t} />
		<A id="b8" t={t} x={760} turn={-0.45} look={[-0.8, 0.05]} tilt={-4 + Math.sin(lt * 3) * 2} mouth="soft" armL={[8, -30]} armR={[8, -30]} />
		<ShopCounter x={560} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 9 — maybe for the first time she could say «I'm tired» and keep explaining */
	{a: 29.0, b: 34.0, f: (t, lt) => {const g = bump(lt, 0.6, 1.6) + bump(lt, 2.6, 1.8);
		return <Cam fx={L(540, 500, k(lt, 0, 5))} fy={1000} z={1.6}>
			<ShopSet t={t} />
			<N id="b9" t={t} x={380} turn={0.45} look={[0.8, L(0.35, 0, k(lt, 1.2, 2))]} brows={-0.2} mouth="soft" armL={[L(10, 34, g), L(-30, -100, g)]} armR={[8, -30]} />
			<A id="b9a" t={t} x={720} turn={-0.45} look={[-0.8, 0.05]} mouth="soft" tilt={-3} armL={[8, -30]} armR={[8, -30]} />
			<ShopCounter x={560} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 10 — instead of changing the subject: close on Noor, the tension leaves her face */
	{a: 34.0, b: 38.0, f: (t, lt) => <Cam fx={380} fy={L(890, 880, k(lt, 0, 4))} z={2.9}>
		<ShopSet t={t} />
		<N id="b10" t={t} x={380} turn={0.4} look={[0.7, L(0.4, 0, k(lt, 0.8, 2))]} brows={L(-0.4, 0.1, k(lt, 1, 2.6))} mouth={lt > 2 ? 'smile' : 'soft'} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 11 — she says she saw him trying to change: he carefully re-shelves the books, on time */
	{a: 38.0, b: 41.0, f: (t, lt) => {const r = k(lt, 0.2, 1.4);
		return <Cam fx={L(1060, 1000, k(lt, 0, 3))} fy={980} z={1.55}>
			<ShopSet t={t} />
			<A id="b11" t={t} x={1080} turn={0.6} look={[0.9, -0.3]} mouth="soft" reachR={[L(1100, 1220, r), L(1150, 880, r)]} armL={[20, -100]} itemL={r < 0.9 ? <g transform="translate(-20,-10)"><rect x={-40} y={-50} width={36} height={110} rx={3} fill="#5e7fa6" /><rect x={-2} y={-46} width={36} height={106} rx={3} fill="#e0b45a" /></g> : undefined} />
			<N id="b11n" t={t} x={760} turn={0.4} look={[0.9, -0.05]} mouth={lt > 1.6 ? 'smile' : 'soft'} armL={[8, -30]} armR={[8, -30]} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 12 — feelings grew between them: a shared look across the counter */
	{a: 41.0, b: 43.0, f: (t, lt) => <Cam fx={560} fy={920} z={1.9}>
		<ShopSet t={t} />
		<N id="b12" t={t} x={400} turn={0.45} look={[0.8, L(0.3, -0.05, k(lt, 0.4, 1))]} mouth="smile" blush={0.3} armL={[8, -30]} armR={[8, -30]} />
		<A id="b12a" t={t} x={720} turn={-0.45} look={[-0.8, -0.05]} mouth="smile" armL={[8, -30]} armR={[8, -30]} />
		<ShopCounter x={560} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 13 — and in the end he came to propose: sweets box in hand at her mother's door */
	{a: 43.0, b: 45.0, f: (t, lt) => <Cam fx={400} fy={980} z={1.55}>
		<Porch t={t} v="mom" eve open={k(lt, 0.6, 1.6)} />
		<A id="b13" t={t} x={230} turn={0.35} look={[0.7, -0.05]} mouth="soft" itemL={SWEETS} armL={[22, -70]} armR={[8, -30]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 14 — Noor waited */
	{a: 45.0, b: 46.0, f: (t, lt) => <Cam fx={800} fy={900} z={2.6}>
		<DoorInside t={t} />
		<N id="b14" t={t} x={800} turn={-0.45} look={[-0.9, 0]} brows={0.25} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 15 — maybe this time her mother would listen: she watches from the doorway, hopeful */
	{a: 46.0, b: 50.0, f: (t, lt) => <Cam fx={L(980, 1060, k(lt, 0, 4))} fy={1000} z={1.25}>
		<Sitting t={t} lt={lt} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 16 — by her account, her mother refused Ali: a slow shake of the head, a dismissive hand */
	{a: 50.0, b: 53.0, f: (t, lt) => <Cam fx={L(530, 510, k(lt, 0, 3))} fy={1000} z={1.3}>
		<Sitting t={t} lt={lt} shake={k(lt, 0.4, 1.0)} noor={false} />
		<MoodGrade m="loss" a={L(0.2, 0.4, k(lt, 0, 3))} />
	</Cam>},
	/* 17 — she wants a wealthy man for her daughter: Noor's face from the doorway */
	{a: 53.0, b: 56.8, f: (t, lt) => <Cam fx={1340} fy={880} z={2.6}>
		<Sitting t={t} lt={lt + 3} shake={1} />
		<MoodGrade m="loss" a={0.4} />
	</Cam>},
	/* 18 — we don't know all that was said in that sitting: the room from the doorway, dimming */
	{a: 56.8, b: 59.0, f: (t, lt) => <Cam fx={540} fy={1000} z={1.1}>
		<Sitting t={t} lt={lt + 6} shake={0.4} noor={false} dim={L(0, 0.25, k(lt, 0, 2.2))} />
		<MoodGrade m="loss" a={0.45} />
	</Cam>},
	/* 19 — she wrote that her mother hit her afterwards: only the closed door */
	{a: 59.0, b: 62.0, f: (t, lt) => <Cam fx={540} fy={L(980, 960, k(lt, 0, 3))} z={L(1.7, 1.8, k(lt, 0, 3))}>
		<DoorInside t={t} m="loss" />
		<rect x={-1000} y={-200} width={3100} height={2400} fill="#141826" opacity={0.4} />
		<MoodGrade m="loss" a={0.5} />
	</Cam>},
	/* 20 — Noor alone, holding her own hands */
	{a: 62.0, b: 66.0, f: (t, lt) => <Cam fx={540} fy={L(920, 900, k(lt, 0, 4))} z={L(2.6, 2.75, k(lt, 0, 4))}>
		<NRoom t={t} m="night" />
		<N id="b20" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.05} look={[0.05, L(0.5, 0.75, k(lt, 1, 3))]} lid={0.3} brows={-0.6} mouth="flat" armL={[24, -120]} armR={[24, -120]} />
		<MoodGrade m="night" a={0.4} />
	</Cam>},
	/* 21 — work now tied to a word she has to say: the bag by the door */
	{a: 66.0, b: 68.0, f: (t, lt) => <Cam fx={300} fy={L(1260, 1240, k(lt, 0, 2))} z={2.4}>
		<DoorInside t={t} m="loss" />
		<g transform="translate(240,1450)"><WorkBag /></g>
		<MoodGrade m="loss" a={0.4} />
	</Cam>},
	/* 22 — she stands in front of it, hesitates… then picks it up */
	{a: 68.0, b: 73.0, f: (t, lt) => {const reach = k(lt, 0.8, 1.8) * (1 - k(lt, 2.0, 2.6)) + k(lt, 3.2, 4.2), took = lt > 4.2;
		return <Cam fx={L(380, 420, k(lt, 0, 5))} fy={1040} z={1.6}>
			<DoorInside t={t} m="loss" />
			{!took && <g transform="translate(240,1450)"><WorkBag /></g>}
			<N id="b22" t={t} x={440} turn={-0.35} look={[L(-0.6, -0.3, reach), L(0.6, 0.8, reach)]} brows={-0.45} mouth="flat" lean={reach * 8}
				reachR={!took && reach > 0.05 ? [L(380, 270, reach), L(1200, 1250, reach)] : undefined} armL={[8, -30]} itemR={took ? <g transform="translate(0,120) scale(0.6)"><WorkBag /></g> : undefined} />
			<MoodGrade m="loss" a={0.4} />
		</Cam>;}},
	/* 23 — they kept in touch: she walks toward the big staircase */
	{a: 73.0, b: 75.0, f: (t, lt) => {const x = L(-80, 400, lt / 2);
		return <Cam fx={x + 100} fy={1100} z={1.3}>
			<StairsSet t={t} h={0} />
			<N id="b23" t={t} x={x} y={STEP(14) + 30} walk={lt * 6.4} walkAmt={1} turn={0.45} look={[0.9, -0.1]} mouth="soft" />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 24 — they sat on the steps and talked for hours */
	{a: 75.0, b: 79.0, f: (t, lt) => {const sit = k(lt, 0.6, 1.6);
		return <Cam fx={540} fy={1060} z={1.45}>
			<StairsSet t={t} h={L(0.1, 0.3, k(lt, 0, 4))} />
			<N id="b24" t={t} x={420} y={STEP(15)} sit="chair" seatY={-150} sitAmt={sit} turn={0.3} look={[0.7, 0]} mouth="soft" armL={[16, -100]} armR={[16, -100]} />
			<A id="b24a" t={t} x={680} y={STEP(15)} sit="chair" seatY={-150} sitAmt={sit} turn={-0.3} look={[-0.7, 0]} mouth="soft" armL={[16, -100]} armR={[16, -100]} />
			<MoodGrade m="warm" a={0.2} />
		</Cam>;}},
	/* 25 — the same questions every time: what do we do? who will listen? */
	{a: 79.0, b: 84.0, f: (t, lt) => {const g = bump(lt, 0.8, 1.6) + bump(lt, 3.0, 1.4);
		return <Cam fx={L(560, 600, k(lt, 0, 5))} fy={920} z={2.1}>
			<StairsSet t={t} h={L(0.5, 0.8, k(lt, 0, 5))} />
			<N id="b25" t={t} x={420} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={0.3} look={[L(0.7, 0.1, k(lt, 2.4, 3.2)), L(0, 0.3, k(lt, 2.4, 3.2))]} brows={-0.35} mouth="soft" armL={[16, -100]} armR={[16, -100]} />
			<A id="b25a" t={t} x={680} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={-0.3} look={[-0.7, 0.05]} brows={-0.3} mouth="soft" armL={[L(16, 40, g), L(-100, -120, g)]} armR={[16, -100]} />
			<MoodGrade m="warm" a={0.2} />
		</Cam>;}},
	/* 26 — how do we get out of this without making it worse? the sun lowers */
	{a: 84.0, b: 87.0, f: (t, lt) => <Cam fx={540} fy={1000} z={1.2}>
		<StairsSet t={t} h={L(1.0, 1.2, k(lt, 0, 3))} />
		<N id="b26" t={t} x={420} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={0.2} look={[0.3, L(0, 0.3, k(lt, 1, 2))]} brows={-0.3} mouth="flat" armL={[16, -100]} armR={[16, -100]} />
		<A id="b26a" t={t} x={680} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={-0.2} look={[-0.2, 0.2]} brows={-0.3} mouth="flat" armL={[16, -100]} armR={[16, -100]} />
		<MoodGrade m="warm" a={0.2} />
	</Cam>},
	/* 27 — the stairs were a place to talk, not a solution: both look out at the city */
	{a: 87.0, b: 91.0, f: (t, lt) => <Cam fx={L(540, 600, k(lt, 0, 4))} fy={960} z={1.35}>
		<StairsSet t={t} h={L(1.3, 1.5, k(lt, 0, 4))} />
		<N id="b27" t={t} x={420} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={0.05} look={[0.2, -0.3]} mouth="flat" armL={[16, -100]} armR={[16, -100]} />
		<A id="b27a" t={t} x={680} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={-0.05} look={[0.1, -0.3]} mouth="flat" armL={[16, -100]} armR={[16, -100]} />
	</Cam>},
	/* 28 — every time Noor gets up to go home, the problem goes with her (dusk) */
	{a: 91.0, b: 95.0, f: (t, lt) => {const up = k(lt, 0.2, 1.2), x = L(420, 1100, k(lt, 1.4, 4));
		return <Cam fx={L(560, 760, k(lt, 1, 4))} fy={1000} z={1.3}>
			<StairsSet t={t} h={1.8} />
			<N id="b28" t={t} x={x} y={L(STEP(15), STEP(12), up)} sit={up < 1 ? 'chair' : undefined} seatY={-150} sitAmt={1 - up} walk={lt * 6} walkAmt={lt > 1.4 ? 1 : 0} turn={L(0.1, 0.45, up)} look={[L(-0.5, 0.8, k(lt, 1.6, 2.4)), 0.2]} brows={-0.3} mouth="flat" />
			<A id="b28a" t={t} x={680} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={0.1} look={[L(-0.4, 0.8, k(lt, 0.4, 1.8)), 0.1]} mouth="flat" armL={[16, -100]} armR={[16, -100]} />
		</Cam>;}},
	/* 29 — they agree Ali will talk to her grandparents: their door opens to him */
	{a: 95.0, b: 98.0, f: (t, lt) => <Cam fx={420} fy={980} z={1.4}>
		<Porch t={t} v="gp" open={k(lt, 0.4, 1.4)} />
		<Z id="b29g" who="gpa" t={t} x={560} y={FY} s={0.95} seed={8} opacity={k(lt, 0.8, 1.4)} turn={-0.2} look={[-0.6, 0]} mouth="soft" armL={[8, -30]} armR={[8, -30]} />
		<A id="b29" t={t} x={230} turn={0.35} look={[0.7, -0.05]} mouth="soft" armL={[8, -30]} armR={[8, -30]} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 30 — he explains what happened; the grandparents listen (no added words) */
	{a: 98.0, b: 103.0, f: (t, lt) => {const g = bump(lt, 0.6, 1.8) + bump(lt, 2.8, 1.6);
		return <Cam fx={L(540, 510, k(lt, 0, 5))} fy={1020} z={1.3}>
			<Majlis t={t} m="e2" old />
			<Chair x={220} c="#7a5a44" /><Chair x={440} c="#7a5a44" /><Chair x={820} c="#6a4a3a" />
			<Z id="b30g" who="gpa" t={t} x={220} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} seed={8} turn={0.4} look={[0.8, 0.05]} brows={-0.2} mouth="flat" armL={[14, -70]} armR={[14, -70]} tilt={L(0, 4, k(lt, 2, 3))} />
			<Z id="b30m" who="gma" t={t} x={440} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} seed={9} turn={0.4} look={[0.7, 0.05]} brows={-0.3} mouth="flat" armL={[20, -110]} armR={[20, -110]} />
			<A id="b30" t={t} x={820} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={-0.45} look={[-0.8, 0.05]} mouth="flat" armL={[L(14, 34, g), L(-70, -110, g)]} armR={[14, -70]} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 31 — this time she wasn't waiting for comforting words: Noor at her window at night */
	{a: 103.0, b: 107.0, f: (t, lt) => <Cam fx={L(780, 740, k(lt, 0, 4))} fy={980} z={1.6}>
		<NRoom t={t} m="night" />
		<N id="b31" t={t} x={820} turn={-0.6} look={[-0.2, -0.25]} brows={-0.25} mouth="flat" armL={[22, -120]} armR={[22, -120]} itemR={<g transform="translate(0,-10) scale(0.8)"><rect x={-22} y={-40} width={44} height={80} rx={8} fill="#1d2026" /></g>} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 32 — is there a place that will open its door to her… or back to the same circle? */
	{a: 107.0, b: 113.0, f: (t, lt) => <Cam fx={560} fy={L(930, 910, k(lt, 0, 6))} z={L(2.4, 2.6, k(lt, 0, 6))}>
		<NRoom t={t} m="night" />
		<N id="b32" t={t} x={520} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.3} look={[L(0.1, 0.9, k(lt, 2.4, 3.4)), L(0.4, 0.5, k(lt, 2.4, 3.4))]} brows={-0.3} mouth="flat" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 33 — the grandparents' answer arrives (a generic notification, nothing readable) */
	{a: 113.0, b: 115.0, f: (t, lt) => <Cam fx={540} fy={960} z={1.02}><ChargerClose t={t} lt={lt} night glow={k(lt, 0.2, 0.5)} reach={k(lt, 0.9, 1.8)} /></Cam>},
	/* 34 — she has a decision: she stands up */
	{a: 115.0, b: 117.2, f: (t, lt) => {const up = k(lt, 0.3, 1.3);
		return <Cam fx={520} fy={L(1050, 1000, up)} z={1.8}>
			<NRoom t={t} m="night" />
			<N id="b34" t={t} x={520} y={L(FLOOR, FY, up)} sit={up < 1 ? 'chair' : undefined} seatY={-262} sitAmt={1 - up} turn={0.1} look={[0.1, L(0.4, -0.05, up)]} brows={L(-0.3, 0.1, up)} mouth="flat" armL={[8, -30]} armR={[8, -30]} />
			<MoodGrade m="night" a={0.35} />
		</Cam>;}},
	/* 35 — a few clothes into a small bag */
	{a: 117.2, b: 120.0, f: (t, lt) => <Cam fx={540} fy={1000} z={1.0}><PackClose t={t} lt={lt} d={2.8} /><MoodGrade m="night" a={0.25} /></Cam>},
	/* 36 — follow request: she looks from the packed bag to the phone; result not shown */
	{a: 120.0, b: 126.67, f: (t, lt) => <Cam fx={L(560, 540, k(lt, 0, 6.7))} fy={1040} z={L(1.55, 1.65, k(lt, 0, 6.7))}>
		<NRoom t={t} m="night" />
		<g transform="translate(260,1190) scale(0.9)"><Bag c="#6f7f9a" /></g>
		<N id="b36" t={t} x={600} turn={0.35} look={[L(-0.6, 0.9, k(lt, 1.4, 2.4)), L(0.4, 0.5, k(lt, 1.4, 2.4))]} brows={-0.2} mouth="flat" armL={[8, -30]} armR={[8, -30]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
];

export const NREP02: React.FC<{land?: boolean; frames?: number}> = ({land, frames}) => {useFonts(); return <HDEp list={EP2} frames={frames ?? NR2_FRAMES} vig={0.34} land={land} />;};
export {PHONE_AT};
