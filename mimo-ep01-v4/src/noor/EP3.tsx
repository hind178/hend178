// «نور» EP3 «المكالمة اللي ما إجت» — 114.99 s narration (public/noor/ep3.mp3), timings in progress/noor/ep3.txt.
// The mother and brothers are never shown mocking or ignoring her. The closing wish (a ringing phone, her mother's
// voice) is narration only: on screen the phone stays dark and still — no ring, no incoming call, no reconciliation.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Majlis} from '../aseel/ASets';
import {HDEp, Shot, Cam, k, L, Chair} from '../hd/Kit';
import {useFonts} from '../lastcall/LastCallEP01';
import {FY, FLOOR, NRoom, ShopSet, ShopCounter, Porch, StairsSet, STEP, ChargerClose, CafeSet, CafeCounter, Bag, Glass, PHONE_AT} from './Kit';

export const NR3_FRAMES = 3480; // 116 s (audio 114.99 s)
const bump = (t: number, a: number, d: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
const N = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="noor" y={FY} s={0.95} seed={1} {...p} />;
const A = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="ali" y={FY} s={0.95} seed={6} {...p} />;
const GPA = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="gpa" y={FY} s={0.95} seed={8} {...p} />;
const GMA = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="gma" y={FY} s={0.95} seed={9} {...p} />;
const SMALL_BAG = <g transform="translate(0,150) scale(0.62)"><Bag c="#6f7f9a" /></g>;
/** an open notebook lying on the nightstand: an open future, nothing written on it */
const OpenBook: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = -3}) => (<g transform={`translate(${x},${y}) rotate(${r}) scale(0.75)`}>
	<path d="M-90,0 L0,-8 L90,0 L90,-14 L0,-22 L-90,-14 Z" fill="#fbf7ee" /><path d="M-90,0 L0,-8 L90,0" stroke="#4f6f98" strokeWidth={5} fill="none" />
	<line x1={0} y1={-22} x2={0} y2={-8} stroke="#c8c0b0" strokeWidth={2} />
</g>);
const fade = (lt: number, a: number, d: number) => <rect x={-2000} y={-1000} width={6000} height={4000} fill="#05060a" opacity={k(lt, a, a + d)} />;

const EP3: Shot[] = [
	/* 0 — the grandparents agreed: their door opens */
	{a: 0, b: 3.52, f: (t, lt) => {const o = k(lt, 0.4, 1.6);
		return <Cam fx={L(420, 460, k(lt, 0, 3.5))} fy={980} z={1.4}>
			<Porch t={t} v="gp" open={o} />
			<GMA id="c0m" t={t} x={600} opacity={k(lt, 1.0, 1.6)} turn={-0.3} look={[-0.7, 0]} mouth="smile" armL={[L(6, 40, k(lt, 1.6, 2.6)), L(-20, -60, k(lt, 1.6, 2.6))]} armR={[L(6, 40, k(lt, 1.6, 2.6)), L(-20, -60, k(lt, 1.6, 2.6))]} />
			<N id="c0" t={t} x={220} turn={0.35} look={[0.7, -0.05]} mouth="soft" brows={0.15} armL={[8, -30]} itemR={SMALL_BAG} armR={[8, -10]} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 1 — she went to their house: she steps inside with her small bag, the grandfather behind */
	{a: 3.52, b: 6.4, f: (t, lt) => {const x = L(220, 470, k(lt, 0.2, 2.2));
		return <Cam fx={L(440, 520, k(lt, 0, 2.9))} fy={980} z={1.35}>
			<Porch t={t} v="gp" open={1} />
			<GPA id="c1g" t={t} x={760} turn={-0.3} look={[-0.7, 0.05]} mouth="smile" armL={[8, -30]} armR={[8, -30]} />
			<GMA id="c1m" t={t} x={600} turn={-0.3} look={[-0.7, 0.05]} mouth="smile" reachR={[L(560, x + 50, k(lt, 0.8, 1.8)), 1140]} armL={[8, -30]} />
			<N id="c1" t={t} x={x} walk={lt * 6} walkAmt={1 - k(lt, 2.0, 2.3)} turn={0.4} look={[0.7, -0.1]} mouth="soft" armL={[8, -30]} itemR={SMALL_BAG} armR={[8, -10]} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 2 — they were very kind to her: grandmother brings a glass of water, grandfather listens */
	{a: 6.4, b: 10.96, f: (t, lt) => {const give = k(lt, 0.4, 1.8);
		return <Cam fx={L(600, 630, k(lt, 0, 4.5))} fy={1020} z={1.3}>
			<Majlis t={t} m="e2" old />
			<Chair x={300} c="#7a5a44" /><Chair x={760} c="#6a4a3a" />
			<GPA id="c2g" t={t} x={300} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.4} look={[0.8, 0.05]} mouth="soft" tilt={L(0, 4, k(lt, 2, 3))} armL={[14, -70]} armR={[14, -70]} />
			<g transform="translate(900,1450)"><Bag c="#6f7f9a" /></g>
			<N id="c2" t={t} x={760} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={-0.3} look={[L(-0.7, 0.4, k(lt, 1.2, 1.8)), L(0.1, -0.2, k(lt, 1.2, 1.8))]} mouth={lt > 2.2 ? 'smile' : 'soft'} armL={[14, -70]}
				armR={lt > 2.2 ? [20, -110] : [14, -70]} itemR={lt > 2.2 ? <g transform="translate(0,6)"><Glass /></g> : undefined} />
			<GMA id="c2m" t={t} x={L(1100, 900, give)} walk={lt * 5} walkAmt={give > 0 && give < 1 ? 1 : 0} turn={-0.45} look={[-0.8, 0.3]} mouth="smile"
				reachR={lt < 2.2 ? [L(1040, 840, give), L(1150, 1120, give)] : undefined} armL={[8, -30]} itemR={lt < 2.2 ? <g transform="translate(0,6)"><Glass /></g> : undefined} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 3 — a different kind of treatment: dinner-table warmth, grandmother's hand on her shoulder */
	{a: 10.96, b: 13.6, f: (t, lt) => <Cam fx={600} fy={920} z={1.9}>
		<Majlis t={t} m="e2" old />
		<Chair x={540} c="#6a4a3a" />
		<N id="c3" t={t} x={540} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.2} look={[L(0.1, 0.6, k(lt, 0.6, 1.4)), L(0.2, -0.2, k(lt, 0.6, 1.4))]} mouth="smile" armL={[20, -110]} armR={[20, -110]} />
		<GMA id="c3m" t={t} x={780} turn={-0.4} look={[-0.7, 0.3]} mouth="smile" reachR={[L(760, 640, k(lt, 0.2, 1)), L(1100, 990, k(lt, 0.2, 1))]} armL={[8, -30]} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 4 — her comfort didn't stop her missing her family: alone in her new room, looking at the window */
	{a: 13.6, b: 15.96, f: (t, lt) => <Cam fx={L(760, 720, k(lt, 0, 2.4))} fy={960} z={1.7}>
		<NRoom t={t} m="eve" place="gp" />
		<N id="c4" t={t} x={820} turn={-0.6} look={[-0.2, -0.25]} brows={-0.3} mouth="flat" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 5 — imagine her on the first night: the same shot as EP1's opening, now we see where: the grandparents' room */
	{a: 15.96, b: 20.96, f: (t, lt) => {const r = k(lt, 1.6, 3.0) * (1 - k(lt, 3.4, 4.4));
		return <Cam fx={L(560, 600, k(lt, 0, 5))} fy={L(1000, 960, k(lt, 0, 5))} z={L(1.5, 2.2, k(lt, 0, 5))}>
			<NRoom t={t} m="night" place="gp" />
			<N id="c5" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.35} look={[L(0.2, 0.9, r), L(0.1, 0.5, r)]} reachL={r > 0.02 ? [L(560, PHONE_AT[0], r), L(1150, PHONE_AT[1], r)] : undefined} armR={[8, -30]} mouth="soft" />
			<MoodGrade m="night" a={0.35} />
		</Cam>;}},
	/* 6 — everything became quiet: the dark phone on the charger */
	{a: 20.96, b: 24.76, f: (t, lt) => <Cam fx={540} fy={960} z={L(1.0, 1.05, k(lt, 0, 3.8))}><ChargerClose t={t} lt={lt} night glow={0} /></Cam>},
	/* 7 — maybe her mother calls… maybe a brother asks where she put something: she lies awake, eyes on the phone */
	{a: 24.76, b: 31.2, f: (t, lt) => <Cam fx={L(620, 660, k(lt, 0, 6.4))} fy={940} z={2.4}>
		<NRoom t={t} m="night" place="gp" />
		<N id="c7" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.4} look={[L(0.9, 1, Math.sin(lt)), 0.5]} lid={0.15} brows={0.15} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 8 — she didn't need a long call, only to know her absence was felt */
	{a: 31.2, b: 36.0, f: (t, lt) => <Cam fx={520} fy={L(890, 880, k(lt, 0, 4.8))} z={3.0}>
		<NRoom t={t} m="night" place="gp" />
		<N id="c8" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.3} look={[0.8, 0.4]} brows={-0.2} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 9 — by her message, her mother didn't call, her brothers didn't ask: night passes on the window */
	{a: 36.0, b: 40.64, f: (t, lt) => <Cam fx={830} fy={L(700, 640, k(lt, 0, 4.6))} z={1.9}>
		<NRoom t={t} m={lt < 2.4 ? 'night' : 'morning'} place="gp" />
		<rect x={-1000} y={-200} width={3100} height={2400} fill="#fff4dc" opacity={bump(lt, 1.8, 1.2) * 0.6} />
		<MoodGrade m={lt < 2.4 ? 'night' : 'warm'} a={0.3} />
	</Cam>},
	/* 10 — morning: she checks the phone; nothing */
	{a: 40.64, b: 45.32, f: (t, lt) => {const r = k(lt, 0.3, 1.2), look = k(lt, 1.2, 1.8);
		return <Cam fx={L(620, 660, k(lt, 0, 4.7))} fy={960} z={2.2}>
			<NRoom t={t} m="morning" place="gp" />
			<N id="c10" t={t} x={520} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={L(0.35, 0.1, look)} look={[L(0.9, 0.2, look), L(0.5, 0.75, look)]} brows={L(0.1, -0.3, look)} mouth="flat"
				reachL={r > 0.02 && look < 0.5 ? [L(560, PHONE_AT[0], r), L(1150, PHONE_AT[1], r)] : undefined} armL={look >= 0.5 ? [20, -135] : undefined} itemL={look >= 0.5 ? <g transform="scale(0.8)"><rect x={-22} y={-40} width={44} height={80} rx={8} fill="#1d2026" /></g> : undefined} armR={[20, -110]} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 11 — what was on their minds, we don't know; we know what she wrote: the phone face-down beside her */
	{a: 45.32, b: 49.84, f: (t, lt) => <Cam fx={540} fy={960} z={1.0}><ChargerClose t={t} lt={lt} glow={0} /></Cam>},
	/* 12 — after all she did, she felt forgotten: the mother's café in the evening, the spot she used to work, empty */
	{a: 49.84, b: 56.0, f: (t, lt) => <Cam fx={L(560, 520, k(lt, 0, 6.2))} fy={1040} z={L(1.4, 1.5, k(lt, 0, 6.2))}>
		<CafeSet t={t} eve />
		<CafeCounter />
		<MoodGrade m="loss" a={0.35} />
	</Cam>},
	/* 13 — the one who's used to being there to help waits to see if she'll be missed: Noor at the window again */
	{a: 56.0, b: 61.96, f: (t, lt) => <Cam fx={L(780, 740, k(lt, 0, 6))} fy={L(980, 940, k(lt, 0, 6))} z={L(1.6, 1.8, k(lt, 0, 6))}>
		<NRoom t={t} m="day" place="gp" />
		<N id="c13" t={t} x={820} turn={-0.6} look={[L(-0.2, -0.5, k(lt, 2, 3)), -0.25]} brows={-0.3} mouth="flat" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 14 — her relationship with Ali is good now: a calm talk on the big steps, afternoon */
	{a: 61.96, b: 68.72, f: (t, lt) => {const g = bump(lt, 1.0, 1.6) + bump(lt, 3.6, 1.6);
		return <Cam fx={L(520, 560, k(lt, 0, 6.8))} fy={L(1060, 980, k(lt, 0, 6.8))} z={L(1.4, 1.8, k(lt, 0, 6.8))}>
			<StairsSet t={t} h={0.2} />
			<N id="c14" t={t} x={420} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={0.3} look={[0.7, 0]} mouth={lt > 2.6 ? 'smile' : 'soft'} armL={[16, -100]} armR={[16, -100]} />
			<A id="c14a" t={t} x={680} y={STEP(15)} sit="chair" seatY={-150} sitAmt={1} turn={-0.3} look={[-0.7, 0.05]} mouth="smile" tilt={-3} armL={[L(16, 36, g), L(-100, -120, g)]} armR={[16, -100]} />
			<MoodGrade m="warm" a={0.2} />
		</Cam>;}},
	/* 15 — her grandparents' tenderness became a support: tea together in their sitting room */
	{a: 68.72, b: 71.68, f: (t, lt) => <Cam fx={L(520, 540, k(lt, 0, 3))} fy={1020} z={1.3}>
		<Majlis t={t} m="e2" old />
		<Chair x={220} c="#7a5a44" /><Chair x={440} c="#7a5a44" /><Chair x={760} c="#6a4a3a" />
		<GPA id="c15g" t={t} x={220} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.4} look={[0.8, 0.05]} mouth="smile" armL={[14, -70]} armR={[14, -70]} />
		<GMA id="c15m" t={t} x={440} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.4} look={[0.7, 0.05]} mouth="smile" armL={[20, -110]} armR={[20, -110]} />
		<N id="c15" t={t} x={760} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={-0.4} look={[-0.7, 0.05]} mouth="smile" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.2} />
	</Cam>},
	/* 16 — none of it erased her mother's place in her heart: Noor's face, the smile fades */
	{a: 71.68, b: 74.64, f: (t, lt) => <Cam fx={760} fy={880} z={2.8}>
		<Majlis t={t} m="e2" old />
		<Chair x={760} c="#6a4a3a" />
		<N id="c16" t={t} x={760} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={L(-0.4, -0.1, k(lt, 0.8, 1.8))} look={[L(-0.7, 0, k(lt, 0.8, 1.8)), L(0.05, 0.5, k(lt, 0.8, 1.8))]} brows={L(0, -0.4, k(lt, 0.8, 1.8))} mouth={lt > 1.2 ? 'flat' : 'smile'} armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 17 — comfortable in a new place, and still hurting: walking home to the grandparents' at dusk */
	{a: 74.64, b: 80.56, f: (t, lt) => {const x = L(-100, 360, k(lt, 0, 4.6));
		return <Cam fx={L(240, 420, k(lt, 0, 5))} fy={1000} z={1.35}>
			<Porch t={t} v="gp" eve open={k(lt, 4.4, 5.4)} />
			<N id="c17" t={t} x={x} walk={lt * 6} walkAmt={1 - k(lt, 4.4, 4.7)} turn={L(0.45, 0.2, k(lt, 4.4, 4.8))} look={[L(0.8, 0.5, k(lt, 4.4, 5)), L(0.1, -0.1, k(lt, 4.4, 5))]} brows={-0.15} mouth="soft" />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 18 — she can step away from what hurt her and still hope it gets better one day */
	{a: 80.56, b: 86.64, f: (t, lt) => <Cam fx={L(760, 720, k(lt, 0, 6))} fy={L(960, 930, k(lt, 0, 6))} z={L(1.6, 1.8, k(lt, 0, 6))}>
		<NRoom t={t} m="eve" place="gp" />
		<N id="c18" t={t} x={820} turn={-0.6} look={[-0.2, L(-0.25, -0.4, k(lt, 2, 4))]} brows={L(-0.3, 0, k(lt, 2, 4))} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 19 — she wrote that she lost her mother — not to death, but because she no longer feels she can go back and talk */
	{a: 86.64, b: 94.88, f: (t, lt) => <Cam fx={520} fy={L(900, 880, k(lt, 0, 8.2))} z={L(2.7, 3.0, k(lt, 0, 8.2))}>
		<NRoom t={t} m="night" place="gp" />
		<N id="c19" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.1} look={[L(0.3, 0, k(lt, 2, 3)), L(0.4, 0.7, k(lt, 4, 5.5))]} lid={L(0, 0.25, k(lt, 4, 5.5))} brows={-0.5} mouth="flat" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.4} />
	</Cam>},
	/* 20 — her story isn't over: morning, the notebook lies open on the nightstand */
	{a: 94.88, b: 100.56, f: (t, lt) => <Cam fx={L(760, 800, k(lt, 0, 5.7))} fy={L(1180, 1150, k(lt, 0, 5.7))} z={L(2.6, 2.8, k(lt, 0, 5.7))}>
		<NRoom t={t} m="morning" place="gp" />
		<OpenBook x={872} y={1198} />
		<MoodGrade m="warm" a={0.2} />
	</Cam>},
	/* 21 — she's eighteen, a life ahead worth living for herself too: Noor in morning light by the window */
	{a: 100.56, b: 105.52, f: (t, lt) => <Cam fx={L(720, 760, k(lt, 0, 5))} fy={L(980, 940, k(lt, 0, 5))} z={L(1.6, 1.75, k(lt, 0, 5))}>
		<NRoom t={t} m="morning" place="gp" />
		<OpenBook x={872} y={1198} />
		<N id="c21" t={t} x={760} turn={L(-0.6, -0.1, k(lt, 1.6, 2.6))} look={[L(-0.2, 0.1, k(lt, 1.6, 2.6)), L(-0.3, 0, k(lt, 1.6, 2.6))]} brows={0.1} mouth={lt > 2.4 ? 'smile' : 'soft'} armL={[8, -30]} armR={[8, -30]} />
		<MoodGrade m="warm" a={0.2} />
	</Cam>},
	/* 22 — at the end of this story, what she wished for: night, her face toward the phone */
	{a: 105.52, b: 109.36, f: (t, lt) => <Cam fx={560} fy={L(900, 890, k(lt, 0, 3.8))} z={2.9}>
		<NRoom t={t} m="night" place="gp" />
		<N id="c22" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.35} look={[0.9, 0.5]} brows={0.1} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 23 — «a phone that rings…» — the wish is only words: the phone stays dark and still */
	{a: 109.36, b: 112.0, f: (t, lt) => <Cam fx={540} fy={960} z={L(1.04, 1.08, k(lt, 0, 2.6))}><ChargerClose t={t} lt={lt} night glow={0} /></Cam>},
	/* 24 — «…and a voice: Noor, let me know you're okay» — her face, the phone untouched; calm fade */
	{a: 112.0, b: 116.0, f: (t, lt) => <Cam fx={560} fy={L(890, 880, k(lt, 0, 4))} z={L(2.9, 3.05, k(lt, 0, 4))}>
		<NRoom t={t} m="night" place="gp" />
		<N id="c24" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.35} look={[0.9, 0.5]} lid={L(0, 0.2, k(lt, 1.5, 3))} brows={-0.1} mouth="soft" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.35} />
		{fade(lt, 3.0, 1.0)}
	</Cam>},
];

export const NREP03: React.FC<{land?: boolean; frames?: number}> = ({land, frames}) => {useFonts(); return <HDEp list={EP3} frames={frames ?? NR3_FRAMES} vig={0.34} land={land} />;};
export {ShopSet, ShopCounter};
