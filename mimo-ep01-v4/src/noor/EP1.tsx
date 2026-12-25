// «نور» EP1 «كانت تنتظر اسمًا واحدًا» — 123.79 s narration (public/noor/ep1.mp3).
// Shot boundaries follow the measured sentence timings (progress/noor/ep1.txt).
// No captions/logos; mouths stay still under narration; the father's death is shown only by his absence.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {LivingRoom} from '../zahraa/Sets';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Street, Hosp} from '../hd/Sets';
import {HDEp, Shot, Cam, k, L, knocks, StudyDesk, ClockClose, Chair, Lamp} from '../hd/Kit';
import {BookStack} from '../aseel/ASets';
import {useFonts} from '../lastcall/LastCallEP01';
import {FY, FLOOR, NRoom, ChargerClose, CafeSet, CafeCounter, ShopSet, ShopCounter, FestSet, Porch, DoorInside, MoneyClose, PHONE_AT, Glass} from './Kit';

export const NR1_FRAMES = 3732; // 124.4 s (audio 123.79 s)
const bump = (t: number, a: number, d: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));

/* the father's photo: a man with short dark hair and a light beard (shown, never the event) */
export const DadFrame: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s})`}>
	<rect x={-80} y={-100} width={160} height={200} rx={6} fill="#8a5e3c" /><rect x={-64} y={-84} width={128} height={168} fill="#efe2c8" />
	<path d="M-44,84 Q-44,22 0,16 Q44,22 44,84 Z" fill="#5e6f86" /><path d="M-12,18 L0,34 L12,18" fill="#f1ece2" />
	<circle cx={0} cy={-20} r={32} fill="#ddae88" /><path d="M-32,-28 Q-30,-60 0,-60 Q30,-60 32,-28 Q20,-46 0,-46 Q-20,-46 -32,-28 Z" fill="#221a16" />
	<path d="M-28,-8 Q-26,20 0,22 Q26,20 28,-8 Q20,10 0,10 Q-20,10 -28,-8 Z" fill="#2a211c" opacity={0.85} />
	<path d="M-14,-22 q5,3 10,0 M4,-22 q5,3 10,0" stroke="#3a2a20" strokeWidth={3} fill="none" />
	<rect x={-80} y={-100} width={160} height={200} rx={6} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={4} />
</g>);
/** a school notebook that closes */
const BookShut: React.FC<{lt: number; d: number; c?: string}> = ({lt, d, c = '#4f6f98'}) => {
	const sh = k(lt, d * 0.35, d * 0.75);
	const ang = sh * Math.PI;
	return (<g>
		<rect x={-1000} y={-200} width={3100} height={2400} fill="#b08a62" />
		<g transform="translate(540,1000) rotate(-5)">
			<rect x={-20} y={-520} width={440} height={1040} rx={10} fill={c} />
			<rect x={0} y={-500} width={400} height={1000} fill="#fbf7ee" />
			{Array.from({length: 9}).map((_, i) => <line key={i} x1={30} y1={-400 + i * 100} x2={370} y2={-400 + i * 100} stroke="#bcd0e0" strokeWidth={3} />)}
			{Array.from({length: 6}).map((_, i) => <path key={'w' + i} d={`M40,${-414 + i * 100} q60,-16 120,0 t120,0`} stroke="#3a4a6a" strokeWidth={4} fill="none" opacity={0.6} />)}
			<path d={`M0,-510 L${-420 * Math.cos(ang)},${-510 - Math.sin(ang) * 40} L${-420 * Math.cos(ang)},${510 + Math.sin(ang) * 40} L0,510 Z`} fill={sh > 0.5 ? c : '#fbf7ee'} stroke="#00000022" strokeWidth={4} />
		</g>
		<rect x={-1000} y={-200} width={3100} height={2400} fill="#000" opacity={0.1 * sh} />
	</g>);
};

const N = (p: Partial<React.ComponentProps<typeof Z>> & {id: string; t: number}) => <Z who="noor" y={FY} s={0.95} seed={1} {...p} />;

const EP1: Shot[] = [
	/* 0 — present: Noor on the bed edge, sets the phone on the nightstand by her (place kept unrevealed) */
	{a: 0, b: 4.66, f: (t, lt) => {const r = k(lt, 0.6, 2.4) - k(lt, 2.9, 4.0);
		return <Cam fx={L(570, 610, k(lt, 0, 4.7))} fy={960} z={2.25}>
			<NRoom t={t} m="night" place="gp" glow={0} />
			<N id="a0" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.35} look={[L(0.2, 0.9, r), L(0.1, 0.5, r)]} reachL={r > 0.02 ? [L(560, PHONE_AT[0], r), L(1150, PHONE_AT[1], r)] : undefined} armR={[8, -30]} mouth="soft" />
			<MoodGrade m="night" a={0.35} />
		</Cam>;}},
	/* 1 — the dark phone on the charger: waiting for one name */
	{a: 4.66, b: 7.66, f: (t, lt) => <Cam fx={540} fy={960} z={L(1.0, 1.04, k(lt, 0, 3))}><ChargerClose t={t} lt={lt} night glow={0} /></Cam>},
	/* 2 — it lights up (an ordinary notification); her hand darts in… and pulls back */
	{a: 7.66, b: 12.66, f: (t, lt) => {const g = k(lt, 0.3, 0.5) * (1 - k(lt, 3.8, 4.4)), r = k(lt, 0.7, 1.3) * (1 - k(lt, 2.6, 3.6));
		return <Cam fx={540} fy={960} z={1.02}><ChargerClose t={t} lt={lt} night glow={g} reach={r} /></Cam>;}},
	/* 3 — Noor today, eighteen */
	{a: 12.66, b: 15.9, f: (t, lt) => <Cam fx={520} fy={L(900, 890, k(lt, 0, 3.2))} z={3.0}>
		<NRoom t={t} m="night" place="gp" />
		<N id="a3" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={1} turn={0.1} look={[L(0.6, -0.1, k(lt, 0.8, 1.6)), 0.15]} brows={-0.2} mouth="soft" armR={[8, -30]} armL={[8, -30]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 4 — memory, she is twelve: the father's chair stays empty, his photo on the wall */
	{a: 15.9, b: 19.66, f: (t, lt) => <Cam fx={L(380, 470, k(lt, 0, 3.8))} fy={1020} z={1.45}>
		<LivingRoom t={t} m="mem" />
		<g transform="translate(160,700)"><DadFrame s={1.2} /></g>
		<Chair x={-60} c="#8a5a3a" />
		<Z id="a4" who="noorK" t={t} x={L(560, 460, k(lt, 0.2, 2.2))} y={FY} s={0.95} walk={lt * 6} walkAmt={1 - k(lt, 2.0, 2.4)} turn={-0.35} look={[L(-0.6, -0.9, k(lt, 1.8, 2.8)), L(0, -0.4, k(lt, 1.8, 2.8))]} brows={-0.4} mouth="sad" seed={2} />
		<MoodGrade m="mem" a={0.55} />
	</Cam>},
	/* 5 — her two little brothers, ten and six; she kneels to fix the small one's sleeve */
	{a: 19.66, b: 24.36, f: (t, lt) => {const fix = bump(lt, 1.4, 2.6);
		return <Cam fx={L(500, 540, k(lt, 0, 4.7))} fy={1080} z={1.4}>
			<LivingRoom t={t} m="mem" />
			<g transform="translate(-380,700)"><DadFrame s={1.2} /></g>
			<Z id="a5a" who="bro10" t={t} x={260} y={FY} s={0.95} turn={0.3} look={[0.5, 0.1]} mouth="soft" seed={3} />
			<Z id="a5b" who="bro6" t={t} x={560} y={FY} s={0.95} turn={-0.1} look={[0.3, -0.2]} mouth="soft" seed={4} armL={[L(4, 30, fix), -10]} />
			<Z id="a5c" who="noorK" t={t} x={780} y={FY} s={0.95} turn={-0.45} look={[-0.7, 0.3]} mouth="soft" seed={2} lean={fix * 10} reachR={fix > 0.05 ? [L(700, 620, fix), L(1180, 1140, fix)] : undefined} />
			<MoodGrade m="mem" a={0.55} />
		</Cam>;}},
	/* 6 — the school notebook closes */
	{a: 24.36, b: 27.66, f: (t, lt) => <Cam fx={540} fy={960} z={L(1.0, 1.05, k(lt, 0, 3.3))}><BookShut lt={lt} d={3.3} /><MoodGrade m="mem" a={0.4} /></Cam>},
	/* 7 — six months at a café */
	{a: 27.66, b: 31.66, f: (t, lt) => {const pour = bump(lt, 0.6, 2.2);
		return <Cam fx={L(520, 560, k(lt, 0, 4))} fy={1040} z={1.6}>
			<CafeSet t={t} />
			<N id="a7" t={t} x={540} turn={-0.2} look={[-0.3, 0.6]} mouth="soft" reachL={[L(660, 640, pour), L(1080, 1040, pour)]} reachR={[440, 1090]} />
			<CafeCounter />
			<g transform={`translate(${L(660, 640, pour)},${1100 - pour * 10})`}><path d="M-22,-46 L22,-46 L18,0 L-18,0 Z" fill="#f5efe4" /><ellipse cx={0} cy={-46} rx={22} ry={6} fill="#b97a4a" /></g>
			<MoodGrade m="warm" a={0.4} />
		</Cam>;}},
	/* 8 — nursing books: a year of study, then she closes them */
	{a: 31.66, b: 34.66, f: (t, lt) => {const shut = k(lt, 1.6, 2.4);
		return <Cam fx={520} fy={1060} z={1.7}>
			<NRoom t={t} m="day" />
			<N id="a8" t={t} x={520} y={FLOOR} sit="chair" seatY={-250} sitAmt={1} turn={0} look={[0, L(0.8, 0.3, shut)]} brows={L(0, -0.5, shut)} mouth={shut > 0.5 ? 'flat' : 'soft'} armL={[22, -110]} armR={[22, -110]} />
			<StudyDesk x={520} items={<g><g transform="translate(-160,0)"><BookStack n={4} seed={3} /></g>
				<g transform={`translate(20,0) scale(1,${L(1, 0.25, shut)})`}><rect x={-110} y={-14} width={220} height={14} rx={3} fill="#fbf7ee" /><rect x={-114} y={-6} width={228} height={8} fill="#6f9a8a" /></g>
				<g transform="translate(190,0)"><Lamp on={0.6} /></g></g>} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 9 — the second time: she stacks the books away */
	{a: 34.66, b: 38.16, f: (t, lt) => {const lift = k(lt, 0.4, 1.8), away = k(lt, 1.8, 3.0);
		return <Cam fx={L(520, 600, k(lt, 0, 3.5))} fy={1040} z={1.5}>
			<NRoom t={t} m="day" />
			<StudyDesk x={420} items={<g transform="translate(-120,0)"><BookStack n={2} seed={4} /></g>} />
			<N id="a9" t={t} x={L(520, 760, away)} walk={lt * 6} walkAmt={away > 0 && away < 1 ? 1 : 0} turn={L(-0.2, 0.4, away)} look={[L(-0.4, 0.3, away), 0.5]} brows={-0.4} mouth="flat"
				armL={[L(10, 36, lift), L(-20, -100, lift)]} armR={[L(10, 36, lift), L(-20, -100, lift)]} itemL={lift > 0.4 ? <g transform="translate(-40,-20)"><BookStack n={3} seed={3} /></g> : undefined} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 10 — responsibility takes the time back: she sets the books in a box by the wall, looks at the window */
	{a: 38.16, b: 43.16, f: (t, lt) => <Cam fx={L(640, 700, k(lt, 0, 5))} fy={1000} z={1.55}>
		<NRoom t={t} m="eve" />
		<g transform="translate(1000,1450)"><rect x={-130} y={-160} width={260} height={160} fill="#c9a06a" /><path d="M-130,-160 L-170,-220 L-40,-200 Z" fill="#b48a56" /><g transform="translate(0,-160)"><BookStack n={3} seed={3} /></g></g>
		<N id="a10" t={t} x={760} turn={L(0.35, -0.2, k(lt, 1.4, 2.6))} look={[L(0.8, -0.4, k(lt, 1.4, 2.6)), L(0.5, -0.3, k(lt, 1.4, 2.6))]} brows={-0.3} mouth="flat" armL={[6, -14]} armR={[6, -14]} />
		<MoodGrade m="warm" a={0.35} />
	</Cam>},
	/* 11 — workday: 8 in the morning, getting ready (cardigan on, braid over the shoulder) */
	{a: 43.16, b: 45.7, f: (t, lt) => {const c = k(lt, 0.2, 1.4);
		return <Cam fx={600} fy={1020} z={1.6}>
			<NRoom t={t} m="morning" />
			<N id="a11" t={t} x={600} turn={0.1} look={[0.2, 0.1]} mouth="soft" armL={[L(60, 10, c), L(-120, -20, c)]} armR={[L(60, 10, c), L(-120, -20, c)]} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 12 — a health-centre corridor (no procedures, no uniform claims) */
	{a: 45.7, b: 48.16, f: (t, lt) => {const x = L(-60, 640, lt / 2.6);
		return <Cam fx={x + 80} fy={1060} z={1.45}>
			<Hosp t={t} />
			<N id="a12" t={t} x={x} walk={lt * 6.4} walkAmt={1} turn={0.45} look={[1, 0.05]} mouth="soft" itemR={<g transform="translate(10,40)"><rect x={-40} y={0} width={80} height={110} rx={8} fill="#8a6a54" /></g>} />
			<MoodGrade m="ill" a={0.25} />
		</Cam>;}},
	/* 13 — four in the afternoon */
	{a: 48.16, b: 49.7, f: (t, lt) => <ClockClose t={t} lt={lt + 2.2} speed={2.2} />},
	/* 14 — evening, her mother's café */
	{a: 49.7, b: 53.16, f: (t, lt) => {const wipe = Math.sin(lt * 5) * k(lt, 0.4, 0.8);
		return <Cam fx={L(560, 520, k(lt, 0, 3.4))} fy={1040} z={1.55}>
			<CafeSet t={t} eve />
			<N id="a14" t={t} x={540} turn={0} look={[0.2, 0.7]} lid={0.25} brows={-0.2} mouth="flat" reachL={[600 + wipe * 70, 1102]} armR={[12, -40]} />
			<CafeCounter />
			<MoodGrade m="warm" a={0.35} />
		</Cam>;}},
	/* 15 — «what did you do today?» only work: she sits on the bed edge, tired */
	{a: 53.16, b: 58.16, f: (t, lt) => {const sit = k(lt, 0.4, 1.4);
		return <Cam fx={520} fy={L(900, 940, sit)} z={2.5}>
			<NRoom t={t} m="night" />
			<N id="a15" t={t} x={500} y={FLOOR} sit="chair" seatY={-262} sitAmt={sit} turn={0.1} look={[0.1, L(0.2, 0.6, sit)]} lid={L(0, 0.35, sit)} brows={-0.3} mouth="flat" armL={[8, -40]} armR={[8, -40]} />
			<MoodGrade m="night" a={0.35} />
		</Cam>;}},
	/* 16 — no friends to go out with: girls laugh together across the street, Noor walks on alone */
	{a: 58.16, b: 62.16, f: (t, lt) => {const x = L(1000, 640, lt / 4);
		return <Cam fx={L(660, 560, k(lt, 0, 4))} fy={1080} z={1.25}>
			<Street t={t} m="pm" />
			<Z id="a16a" who="zfTeen" t={t} x={250} y={FY - 70} s={0.78} turn={0.3} look={[0.6, 0]} mouth="smile" seed={7} />
			<Z id="a16b" who="cousin" t={t} x={390} y={FY - 70} s={0.78} turn={-0.3} look={[-0.6, 0]} mouth="grin" seed={8} />
			<N id="a16" t={t} x={x} walk={lt * 6} walkAmt={1} turn={-0.45} look={[L(-0.9, -0.2, k(lt, 1.6, 2.6)), 0.15]} mouth="flat" brows={-0.2} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 17 — her mother keeps the wages: mother at the register, Noor watching (no new words) */
	{a: 62.16, b: 65.16, f: (t, lt) => <Cam fx={540} fy={1000} z={1.55}>
		<CafeSet t={t} eve />
		<Z id="a17m" who="nMom" t={t} x={380} y={FY} s={0.95} turn={0.3} look={[0.3, 0.7]} mouth="flat" brows={-0.3} seed={5} reachL={[480, 1100]} armR={[10, -50]} />
		<N id="a17" t={t} x={760} turn={-0.35} look={[-0.7, 0.4]} mouth="flat" brows={-0.2} armL={[6, -20]} armR={[6, -20]} />
		<CafeCounter />
		<MoodGrade m="warm" a={0.35} />
	</Cam>},
	/* 18 — «imagine her»: counting the money, then handing it over */
	{a: 65.16, b: 69.16, f: (t, lt) => <Cam fx={540} fy={960} z={1.0}><MoneyClose t={t} lt={lt} d={4} /><MoodGrade m="warm" a={0.3} /></Cam>},
	/* 19 — back to her room, hands empty */
	{a: 69.16, b: 72.16, f: (t, lt) => {const x = L(-100, 420, k(lt, 0, 2.2)), open = k(lt, 2.0, 2.8);
		return <Cam fx={L(300, 460, k(lt, 0, 3))} fy={1020} z={1.5}>
			<NRoom t={t} m="night" />
			<N id="a19" t={t} x={x} walk={lt * 6} walkAmt={1 - k(lt, 2.0, 2.3)} turn={L(0.45, 0.05, k(lt, 2.0, 2.4))} look={[L(0.8, 0, k(lt, 2, 2.4)), L(0.1, 0.8, open)]} mouth="flat" brows={-0.3}
				armL={[L(4, 26, open), L(-10, -100, open)]} armR={[L(4, 26, open), L(-10, -100, open)]} />
			<MoodGrade m="night" a={0.35} />
		</Cam>;}},
	/* 20 — the hardest part: her mother speaks sternly; Noor stays silent */
	{a: 72.16, b: 75.66, f: (t, lt) => {const g = bump(lt, 0.5, 1.6) + bump(lt, 2.0, 1.2);
		return <Cam fx={540} fy={1000} z={1.4}>
			<LivingRoom t={t} m="loss" />
			<Z id="a20m" who="nMom" t={t} x={330} y={FY} s={0.95} turn={0.4} look={[0.8, 0]} mouth="frown" brows={-0.7} seed={5} armL={[L(10, 40, g), L(-30, -90, g)]} armR={[6, -20]} />
			<N id="a20" t={t} x={760} turn={-0.3} look={[L(-0.6, -0.2, k(lt, 1, 2)), L(0.1, 0.6, k(lt, 1, 2))]} brows={-0.5} mouth="flat" armL={[6, -20]} armR={[6, -20]} />
			<MoodGrade m="loss" a={0.45} />
		</Cam>;}},
	/* 21 — close on Noor: she hears it, eyes down */
	{a: 75.66, b: 79.16, f: (t, lt) => <Cam fx={760} fy={L(890, 880, k(lt, 0, 3.5))} z={3.0}>
		<LivingRoom t={t} m="loss" />
		<N id="a21" t={t} x={760} turn={-0.25} look={[-0.2, L(0.3, 0.7, k(lt, 0.6, 1.8))]} lid={0.2} brows={-0.6} mouth="flat" armL={[6, -20]} armR={[6, -20]} />
		<MoodGrade m="loss" a={0.45} />
	</Cam>},
	/* 22 — she doesn't know if it will happen: at the window at night */
	{a: 79.16, b: 82.16, f: (t, lt) => <Cam fx={L(760, 720, k(lt, 0, 3))} fy={980} z={1.6}>
		<NRoom t={t} m="night" />
		<N id="a22" t={t} x={820} turn={-0.6} look={[-0.2, -0.3]} brows={-0.3} mouth="flat" armL={[20, -110]} armR={[20, -110]} />
		<MoodGrade m="night" a={0.35} />
	</Cam>},
	/* 23 — someone who leaves and doesn't come back: the photo on the wall, the empty chair */
	{a: 82.16, b: 87.16, f: (t, lt) => <Cam fx={L(240, 160, k(lt, 0, 5))} fy={L(880, 820, k(lt, 0, 5))} z={L(1.7, 1.9, k(lt, 0, 5))}>
		<LivingRoom t={t} m="loss" />
		<g transform="translate(160,700)"><DadFrame s={1.2} /></g>
		<Chair x={-60} c="#7a5a44" />
		<N id="a23" t={t} x={320} turn={-0.45} look={[-0.8, -0.35]} brows={-0.5} mouth="sad" armL={[6, -20]} armR={[6, -20]} />
		<MoodGrade m="loss" a={0.45} />
	</Cam>},
	/* 24 — a year before her message: a festival with her brothers */
	{a: 87.16, b: 91.16, f: (t, lt) => {const x = L(-80, 420, lt / 4);
		return <Cam fx={x + 160} fy={1060} z={1.3}>
			<FestSet t={t} />
			<Z id="a24a" who="bro12" t={t} x={x - 170} y={FY} s={0.95} walk={lt * 6.6 + 1} walkAmt={1} turn={0.45} look={[0.8, -0.2]} mouth="smile" seed={4} />
			<N id="a24" t={t} x={x} walk={lt * 6.4} walkAmt={1} turn={0.45} look={[L(0.6, 0.2, k(lt, 1, 2)), -0.2]} mouth="smile" />
			<Z id="a24b" who="bro16" t={t} x={x + 190} y={FY} s={0.95} walk={lt * 6.2 + 2} walkAmt={1} turn={0.45} look={[0.9, 0]} mouth="soft" seed={3} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 25 — she sees a young man, Ali, far off; they don't talk */
	{a: 91.16, b: 94.66, f: (t, lt) => <Cam fx={L(620, 760, k(lt, 0, 3.5))} fy={1040} z={1.35}>
		<FestSet t={t} />
		<Z id="a25a" who="ali" t={t} x={1060} y={FY - 80} s={0.7} turn={-0.3} look={[-0.4, 0]} mouth="soft" seed={6} armL={[6, -20]} armR={[6, -20]} />
		<N id="a25" t={t} x={500} turn={0.5} look={[L(0.2, 1, k(lt, 0.6, 1.4)), -0.05]} mouth="soft" brows={0.1} />
		<Z id="a25b" who="bro12" t={t} x={320} y={FY} s={0.95} turn={0.3} look={[0.6, -0.4]} mouth="smile" seed={4} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 26 — days later: a new job — she walks into the bookshop */
	{a: 94.66, b: 97.16, f: (t, lt) => {const x = L(-120, 420, k(lt, 0, 2.3));
		return <Cam fx={L(300, 480, k(lt, 0, 2.5))} fy={1040} z={1.4}>
			<ShopSet t={t} />
			<N id="a26" t={t} x={x} walk={lt * 6.4} walkAmt={1 - k(lt, 2.1, 2.4)} turn={L(0.45, 0.1, k(lt, 2.1, 2.5))} look={[0.7, -0.15]} mouth="soft" itemR={<g transform="translate(10,40)"><rect x={-40} y={0} width={80} height={110} rx={8} fill="#8a6a54" /></g>} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 27 — and Ali works there too: he turns from a shelf */
	{a: 97.16, b: 99.66, f: (t, lt) => <Cam fx={760} fy={1020} z={1.4}>
		<ShopSet t={t} />
		<Z id="a27a" who="ali" t={t} x={1080} y={FY} s={0.95} turn={L(0.6, -0.4, k(lt, 0.6, 1.4))} look={[L(0.8, -0.8, k(lt, 0.6, 1.4)), -0.1]} mouth="soft" seed={6} reachR={lt < 0.8 ? [1240, 900] : undefined} armL={[6, -20]} />
		<N id="a27" t={t} x={520} turn={0.45} look={[0.9, -0.1]} brows={L(0, 0.4, k(lt, 1.2, 1.8))} mouth="soft" />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 28 — at first only «hello»: a small wave across the counter */
	{a: 99.66, b: 102.66, f: (t, lt) => {const w = bump(lt, 0.6, 1.4);
		return <Cam fx={540} fy={1020} z={1.5}>
			<ShopSet t={t} />
			<N id="a28" t={t} x={360} turn={0.4} look={[0.8, -0.05]} mouth="soft" armR={[6, -20]} armL={[L(6, 60, w), L(-20, -130, w)]} />
			<Z id="a28a" who="ali" t={t} x={760} y={FY} s={0.95} turn={-0.4} look={[-0.8, -0.05]} mouth="soft" seed={6} armR={[L(6, 40, k(lt, 1.2, 1.8)), L(-20, -110, k(lt, 1.2, 1.8))]} armL={[6, -20]} />
			<ShopCounter x={560} />
			<MoodGrade m="warm" a={0.25} />
		</Cam>;}},
	/* 29 — with time she talks about things she told no one */
	{a: 102.66, b: 107.16, f: (t, lt) => <Cam fx={L(520, 560, k(lt, 0, 4.5))} fy={1000} z={1.65}>
		<ShopSet t={t} />
		<N id="a29" t={t} x={380} turn={0.45} look={[0.8, L(0.3, -0.05, k(lt, 1.6, 2.4))]} mouth="soft" brows={L(-0.2, 0.1, k(lt, 1.6, 2.6))} armL={[L(10, 24, bump(lt, 0.8, 1.6)), -60]} armR={[8, -30]} />
		<Z id="a29a" who="ali" t={t} x={720} y={FY} s={0.95} turn={-0.45} look={[-0.8, 0.05]} mouth="soft" tilt={L(0, -4, k(lt, 1, 2))} seed={6} armL={[6, -20]} armR={[6, -20]} />
		<ShopCounter x={560} />
		<MoodGrade m="warm" a={0.25} />
	</Cam>},
	/* 30 — a hope of something of her own: walking home at dusk, a small smile */
	{a: 107.16, b: 110.6, f: (t, lt) => {const x = L(-60, 600, lt / 3.4);
		return <Cam fx={x + 100} fy={1080} z={1.3}>
			<Street t={t} m="pm" />
			<N id="a30" t={t} x={x} walk={lt * 6} walkAmt={1} turn={0.45} look={[0.9, -0.2]} mouth="smile" />
			<MoodGrade m="warm" a={0.35} />
		</Cam>;}},
	/* 31 — trying to make it official: Ali walks up to her mother's door */
	{a: 110.6, b: 114.16, f: (t, lt) => {const x = L(-260, 230, k(lt, 0, 3.0));
		return <Cam fx={L(240, 440, k(lt, 0, 3.5))} fy={1020} z={1.35}>
			<Porch t={t} v="mom" eve />
			<Z id="a31" who="ali" t={t} x={x} y={FY} s={0.95} walk={lt * 6} walkAmt={1 - k(lt, 2.8, 3.2)} turn={L(0.45, 0.2, k(lt, 2.8, 3.3))} look={[0.6, -0.1]} mouth="flat" brows={-0.1} seed={6} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 32 — he raises his hand to knock */
	{a: 114.16, b: 116.66, f: (t, lt) => {const up = k(lt, 0.3, 1.0);
		return <Cam fx={400} fy={960} z={1.7}>
			<Porch t={t} v="mom" eve />
			<Z id="a32" who="ali" t={t} x={230} y={FY} s={0.95} turn={0.3} look={[0.7, -0.15]} mouth="flat" brows={-0.15} seed={6} armL={[6, -20]} reachR={up > 0 ? [L(330, 420 - knocks(lt, [1.3, 1.7, 2.1]) * 16, up), L(1180, 730, up)] : undefined} />
			<MoodGrade m="warm" a={0.3} />
		</Cam>;}},
	/* 33 — inside: Noor turns toward the door */
	{a: 116.66, b: 119.66, f: (t, lt) => <Cam fx={L(620, 580, k(lt, 0, 3))} fy={980} z={1.6}>
		<DoorInside t={t} />
		<N id="a33" t={t} x={800} turn={L(0.4, -0.5, k(lt, 0.3, 1.2))} look={[L(0.6, -0.9, k(lt, 0.3, 1.2)), -0.1]} brows={L(0, 0.5, k(lt, 0.6, 1.4))} mouth="soft" armL={[6, -20]} armR={[6, -20]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
	/* 34 — follow request over the same door, then cut */
	{a: 119.66, b: 124.4, f: (t, lt) => <Cam fx={420} fy={L(1000, 980, k(lt, 0, 4.7))} z={L(1.45, 1.5, k(lt, 0, 4.7))}>
		<Porch t={t} v="mom" eve />
		<Z id="a34" who="ali" t={t} x={230} y={FY} s={0.95} turn={0.3} look={[0.7, L(-0.15, 0.1, k(lt, 1.6, 2.6))]} mouth="flat" brows={-0.1} seed={6} armL={[6, -20]} armR={[6, -20]} />
		<MoodGrade m="warm" a={0.3} />
	</Cam>},
];

export const NREP01: React.FC<{land?: boolean; frames?: number}> = ({land, frames}) => {useFonts(); return <HDEp list={EP1} frames={frames ?? NR1_FRAMES} vig={0.34} land={land} />;};
export {Glass};
