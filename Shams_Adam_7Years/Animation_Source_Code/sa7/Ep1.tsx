// EP1 part B (after the approved 26.5 s hook): flashback to childhood → the photo → the brother's question. Times = seconds into vo_ep1b.
import React from 'react';
import {LivingRoom} from '../zahraa/Sets';
import {OldStreet, OldSchool} from '../hh/Sets';
import {Seat, C, F, Cam, pan, CUc, MSc, seq, Item, k, L, Memory, MemEdge, Warm, Night, Sunset, Fade, Ball, BoxP, Tray, Building, PhonePOV, ThePhoto, NightRoom, NF, KS, KB, PHONE_POS, PhoneB, osc, Card} from './Kit7';

const SY = 1310, SS = 0.5; // street footing + scale
/* four kids walking to school, left → right */
export const Walk4: React.FC<{t: number; lt: number; x0?: number; mem?: boolean}> = ({t, lt, x0 = -700, mem}) => {
	const x = x0 + lt * 120;
	return <g>
		<OldStreet t={t} />
		<C w="saAdB" id="w4" t={t} x={x - 230} y={SY} s={SS} turn={0.5} walkAmt={1} mouth="grin" look={[0.6, 0]} />
		<C w="saAd11" id="w3" t={t} x={x - 70} y={SY} s={SS} turn={0.45} walkAmt={1} mouth={lt % 3 < 1.4 ? 'talk' : 'smile'} talk={osc(t)} look={[-0.6, 0]} />
		<C w="saSh8" id="w1" t={t} x={x + 110} y={SY + 6} s={SS} turn={0.5} walkAmt={1} mouth="grin" look={[-0.7, 0]} />
		<C w="saBroK" id="w2" t={t} x={x + 260} y={SY} s={SS} turn={0.5} walkAmt={1} mouth="smile" look={[0.5, 0]} />
		{mem && <Memory />}
	</g>;
};
/* schoolyard play */
export const Play: React.FC<{t: number; lt: number; mem?: boolean}> = ({t, lt, mem}) => {
	const bx = 540 + Math.sin(lt * 2.2) * 260, by = 1300 - Math.abs(Math.sin(lt * 4.4)) * 260;
	return <g>
		<OldSchool t={t} />
		<C w="saAdB" id="p4" t={t} x={L(-200, 1100, (lt * 0.18) % 1)} y={1440} s={0.62} turn={0.5} walk={lt * 9} walkAmt={1} walkFree mouth="grin" armL={[60, -40]} armR={[60, -40]} />
		<C w="saAd11" id="p3" t={t} x={250} y={1420} s={0.62} turn={0.3} armR={[-20 + Math.sin(lt * 4.4) * 40, -60]} mouth="grin" look={[0.6, -0.3]} />
		<C w="saSh8" id="p1" t={t} x={820} y={1430} s={0.62} turn={-0.35} armL={[30, -50]} armR={[30, -50]} mouth="grin" look={[-0.6, -0.3]} />
		<C w="saBroK" id="p2" t={t} x={1040} y={1420} s={0.62} turn={-0.4} mouth="grin" armR={[-40, -90]} look={[-0.6, -0.2]} />
		<Ball x={bx} y={by} rot={lt * 200} />
		{mem && <Memory />}
	</g>;
};
/* the family living room with both families; mood */
const Families: React.FC<{t: number; lt: number; m: 'warm' | 'night'; clap?: boolean}> = ({t, lt, m, clap}) => {
	const cl = clap ? Math.abs(Math.sin(lt * 9)) : 0;
	const clapArm = (ph: number): [number, number] => [30 + cl * 10 * ph, -110 + cl * 20];
	return <g>
		<LivingRoom t={t} m={m} />
		<C w="saDad" id="f1" t={t} x={-260} turn={0.35} mouth="smile" look={[0.5, 0]} />
		<C w="saMom" id="f2" t={t} x={-60} turn={0.3} mouth="smile" armL={clap ? clapArm(1) : undefined} armR={clap ? clapArm(-1) : undefined} look={[0.6, 0]} />
		<C w="saAdBig" id="f3" t={t} x={420} turn={0.15} mouth="smile" look={[0.5, 0.05]} />
		<C w="saSis" id="f4" t={t} x={640} turn={-0.15} mouth="smile" look={[-0.5, 0.1]} blush={0.6} />
		<C w="saAdMom" id="f5" t={t} x={1100} turn={-0.3} mouth="smile" armL={clap ? clapArm(1) : undefined} armR={clap ? clapArm(-1) : undefined} look={[-0.6, 0]} />
		<C w="saSh10" id="f6" t={t} x={170} y={F + 90} s={1.02} turn={0.25} mouth="grin" look={[0.6, -0.1]} />
		<C w="saAd11" id="f7" t={t} x={900} y={F + 90} s={1.02} turn={-0.3} mouth="smile" look={[-0.6, -0.1]} />
		<C w="saBroK" id="f8" t={t} x={1300} y={F + 90} s={1.02} turn={-0.35} mouth="grin" />
		<C w="saAdB" id="f9" t={t} x={1460} y={F + 90} s={1.02} turn={-0.4} mouth="grin" />
	</g>;
};
/* Shams at 14 / brother 16 in the night room (the hook's set) */
const SX14 = 650, EYE14 = NF - (950 - 95) * KS;
const Room14: React.FC<{t: number; brX?: number; children?: React.ReactNode; bed?: boolean}> = ({t, children}) => <g><NightRoom fr={t * 30} />{children}<Night a={0.55} /></g>;

export const EP1B_END = 68.7;
const ep1b: Item[] = [
	/* 0 → 3.8 «حتى نعرف سر هالصورة…» : the photo on the phone, clear now, zoom in → white */
	[0, (t, lt) => <g><Cam {...pan({fx: 540, fy: 960, z: 1}, {fx: 560, fy: 1080, z: 1.9}, lt, 0.4, 3.8)} l={{z: 0.56 + k(lt, 0.4, 3.8) * 0.6}}><PhonePOV t={t}><ThePhoto id="ph0" blur={L(12, 0, k(lt, 0, 1.4))} /></PhonePOV></Cam><Fade a={k(lt, 3.1, 3.8) * 0.9} c="#fff6e0" /></g>, 0],
	/* 3.8 → 6.4 Shams 8 at her door */
	[3.8, (t, lt) => <Cam {...pan(MSc('saSh8', 420, SS, SY, 1.1), MSc('saSh8', 430, SS, SY, 1.3), lt, 0, 2.6)}><OldStreet t={t} />
		<C w="saSh8" id="a1" t={t} x={420} y={SY} s={SS} turn={0.3} mouth="grin" armR={lt > 0.8 ? [100, 55 + Math.sin(lt * 9) * 16] : [10, -8]} look={[0.6, 0]} /><Memory a={0.7} /><MemEdge /></Cam>, 0.5],
	/* 6.4 → 9.2 Adam 11 comes out of the next door and waves back */
	[6.4, (t, lt) => <Cam {...pan(MSc('saAd11', 760, SS, SY, 1.15), MSc('saAd11', 640, SS, SY, 1.15), lt, 0, 2.8)}><OldStreet t={t} />
		<C w="saSh8" id="b1" t={t} x={420} y={SY} s={SS} turn={0.35} mouth="grin" look={[0.7, 0]} />
		<C w="saAd11" id="b2" t={t} x={L(800, 640, k(lt, 0.2, 2.2))} y={SY} s={SS} turn={-0.45} walkAmt={lt < 2.2 ? 1 : 0} mouth="smile" armL={lt > 2 ? [100, 55 + Math.sin(lt * 9) * 16] : undefined} look={[-0.7, 0]} /><Memory a={0.7} /><MemEdge /></Cam>],
	/* 9.2 → 14.0 the four walk to school */
	[9.2, (t, lt) => <Cam {...pan({fx: -300, fy: 1050, z: 1.05}, {fx: 120, fy: 1060, z: 1.15}, lt, 0, 4.8)}><Walk4 t={t} lt={lt} mem /><MemEdge /></Cam>],
	/* 14.0 → 16.6 schoolyard play (wide) */
	[14.0, (t, lt) => <Cam {...pan({fx: 600, fy: 1050, z: 0.95}, {fx: 640, fy: 1080, z: 1.05}, lt, 0, 2.6)}><Play t={t} lt={lt} mem /><MemEdge /></Cam>],
	/* 16.6 → 19.0 laughing close two-shot */
	[16.6, (t, lt) => <Cam {...pan(CUc('saSh8', 900, 0.62, 1430, 2.0), CUc('saSh8', 930, 0.62, 1430, 2.2), lt, 0, 2.4)}><Play t={t} lt={lt + 3} mem /><MemEdge /></Cam>],
	/* 19.0 → 22.9 Shams 10 notices — something changes inside */
	[19.0, (t, lt) => <Cam {...pan(MSc('saSh10', 540, 0.7, 1440, 1.3), CUc('saSh10', 540, 0.7, 1440, 2.4), lt, 0.3, 3.8)}><OldSchool t={t} />
		<C w="saSh10" id="c1" t={t} x={540} y={1440} s={0.7} turn={0.2} look={[0.8, -0.05]} mouth={lt > 2 ? 'soft' : 'flat'} blush={k(lt, 1.6, 3.4) * 0.8} brows={0.2} /><Warm a={0.8} /></Cam>],
	/* 22.9 → 25.2 Adam walks into the yard — her face lights up */
	[22.9, (t, lt) => <Cam {...pan(MSc('saSh10', 400, 0.7, 1440, 1.15), MSc('saSh10', 520, 0.7, 1440, 1.2), lt, 0, 2.3)}><OldSchool t={t} />
		<C w="saSh10" id="d1" t={t} x={360} y={1440} s={0.7} turn={0.35} look={[0.8, -0.05]} mouth="grin" blush={0.7} />
		<C w="saAd11" id="d2" t={t} x={L(1150, 820, k(lt, 0, 1.8))} y={1440} s={0.72} turn={-0.4} walkAmt={lt < 1.8 ? 1 : 0} mouth="smile" look={[-0.4, 0]} /><Warm /></Cam>],
	/* 25.2 → 27.3 missing him: at the door, looking down the empty street */
	[25.2, (t, lt) => <Cam {...pan(MSc('saSh10', 420, SS, SY, 1.25), CUc('saSh10', 420, SS, SY, 2.1), lt, 0, 2.1)}><OldStreet t={t} />
		<C w="saSh10" id="e1" t={t} x={420} y={SY} s={SS} turn={0.55} look={[0.9, 0]} mouth="sad" brows={-0.5} lid={0.2} /><Sunset a={0.7} /></Cam>],
	/* 27.3 → 29.5 Adam talks with her brother; she only listens to him */
	[27.3, (t, lt) => <Cam {...pan({fx: 560, fy: 960, z: 1.45}, {fx: 600, fy: 980, z: 1.6}, lt, 0, 2.2)}><OldSchool t={t} />
		<C w="saBroK" id="g1" t={t} x={330} y={1440} s={0.72} turn={0.35} mouth="smile" look={[0.6, 0]} />
		<C w="saAd11" id="g2" t={t} x={560} y={1440} s={0.72} turn={-0.3} mouth="talk" talk={osc(t)} armR={[-20, -70]} look={[-0.6, 0]} />
		<C w="saSh10" id="g3" t={t} x={800} y={1440} s={0.7} turn={-0.35} look={[-0.8, -0.1]} mouth="soft" blush={0.6} /><Warm /></Cam>],
	/* 29.5 → 34.4 innocent daydream */
	[29.5, (t, lt) => <Cam {...pan(CUc('saSh10', 540, 0.7, 1440, 2.3), CUc('saSh10', 540, 0.7, 1440, 2.7), lt, 0, 4.9)}><OldSchool t={t} />
		<C w="saSh10" id="h1" t={t} x={540} y={1440} s={0.7} turn={0.1} tilt={-4 + Math.sin(lt) * 2} look={[0.3, -0.5]} mouth="smile" lid={0.15} blush={0.8} armL={[20, -100]} armR={[20, -100]} />
		{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={540 + Math.sin(t * 0.7 + i * 1.7) * 220} cy={700 - ((lt * 40 + i * 70) % 300)} r={6 + i % 3 * 3} fill="#fff4d0" opacity={0.6} />)}<Warm /></Cam>],
	/* 34.4 → 37.7 the engagement: Adam's older brother & Shams' sister */
	[34.4, (t, lt) => <Cam {...pan({fx: 530, fy: 930, z: 1.35}, {fx: 530, fy: 900, z: 1.55}, lt, 0, 3.3)}><Families t={t} lt={lt} m="warm" clap /><Warm /></Cam>],
	/* 37.7 → 40.5 one family now (wide) */
	[37.7, (t, lt) => <Cam {...pan({fx: 600, fy: 1000, z: 0.82}, {fx: 600, fy: 1000, z: 0.9}, lt, 0, 2.8)} l={{z: 0.72, fx: 560, fy: 1000}}><Families t={t} lt={lt + 1} m="warm" /><Warm /></Cam>],
	/* 40.5 → 44.9 evening visits: sitting together, she keeps glancing at Adam */
	[40.5, (t, lt) => <Cam {...pan({fx: 600, fy: 1080, z: 1.25}, {fx: 640, fy: 1060, z: 1.4}, lt, 0, 4.4)}><LivingRoom t={t} m="night" />
		<Seat w="saMom" id="j1" t={t} x={-120} turn={0.3} mouth="talk" talk={osc(t, 6, 0.25)} />
		<Seat w="saAdMom" id="j2" t={t} x={120} turn={0.25} mouth="smile" />
		<C w="saSh10" id="j3" t={t} x={560} y={F + 120} turn={0.2} look={[lt % 2.2 < 1.1 ? 0.9 : 0.1, 0]} mouth="soft" blush={0.5} />
		<C w="saAd11" id="j4" t={t} x={980} y={F + 120} turn={-0.3} mouth="talk" talk={osc(t)} look={[-0.6, 0]} />
		<C w="saBroK" id="j5" t={t} x={1200} y={F + 120} turn={-0.35} mouth="grin" />
		<Tray x={760} y={F + 100} s={0.8} /><Warm a={0.8} /></Cam>],
	/* 44.9 → 47.3 moving boxes */
	[44.9, (t, lt) => <Cam {...pan({fx: 540, fy: 1050, z: 1.2}, {fx: 560, fy: 1040, z: 1.35}, lt, 0, 2.4)}><LivingRoom t={t} m="loss" />
		<BoxP x={160} y={F + 40} w={260} /><BoxP x={260} y={F - 160} w={200} /><BoxP x={950} y={F + 60} w={280} /><BoxP x={1200} y={F + 40} w={220} />
		<C w="saSh10" id="k1" t={t} x={L(700, 560, k(lt, 0, 2))} turn={-0.4} walkAmt={lt < 2 ? 0.7 : 0} mouth="sad" brows={-0.6} reachL={[L(700, 560, k(lt, 0, 2)) - 10, F - 460]} reachR={[L(700, 560, k(lt, 0, 2)) + 40, F - 460]} itemL={null} />
		<BoxP x={L(700, 560, k(lt, 0, 2)) + 14} y={F - 400} w={150} /></Cam>],
	/* 47.3 → 49.6 the car leaves the old street */
	[47.3, (t, lt) => <Cam {...pan({fx: 540, fy: 1100, z: 0.9}, {fx: 540, fy: 1100, z: 0.95}, lt, 0, 2.3)}><OldStreet t={t} car={k(lt, 0, 2.3) * 0.6} /><Sunset a={0.9} /><Grade_ a={0.25} /></Cam>],
	/* 49.6 → 54.2 all that was left: the photo, at night */
	[49.6, (t, lt) => <Cam {...pan({fx: 540, fy: 960, z: 1}, {fx: 540, fy: 960, z: 1.12}, lt, 0, 4.6)} l={{z: 0.56}}><PhonePOV t={t}><ThePhoto id="ph1" /></PhonePOV></Cam>],
	/* 54.2 → 59.0 the night she was caught (14): brother standing behind her */
	[54.2, (t, lt) => <Cam {...pan({fx: 760, fy: 1180, z: 1.5}, {fx: 760, fy: 1200, z: 1.7}, lt, 0, 4.8)}><Room14 t={t}>
		<C w="saBro" id="m2" t={t} x={1000} y={NF} s={KB} turn={-0.5} mouth="flat" brows={-0.4} look={[-0.7, 0.1]} />
		<C w="saSh14" id="m1" t={t} x={SX14} y={NF} s={KS} turn={lt < 2 ? 0.2 : 0.55} reachR={[SX14 + 6, NF - 330]} reachL={[SX14 + 20, NF - 330]} mouth={lt < 2 ? 'soft' : 'frown'} brows={lt < 2 ? 0 : 0.9} look={lt < 2 ? [0, 0.6] : [0.9, -0.1]} />
		<PhoneB c={[SX14 + 12, NF - 350]} /></Room14></Cam>],
	/* 59.0 → 61.0 he takes the phone, looks at the screen */
	[59.0, (t, lt) => {const hx = L(SX14 + 12, 900, k(lt, 0, 1)); const hy = L(NF - 350, NF - 380, k(lt, 0, 1));
		return <Cam {...pan({fx: 830, fy: 1100, z: 2.0}, {fx: 880, fy: 1080, z: 2.2}, lt, 0, 2)}><Room14 t={t}>
			<C w="saSh14" id="n1" t={t} x={SX14} y={NF} s={KS} turn={0.55} mouth="frown" brows={0.9} look={[0.9, -0.1]} reachR={lt < 0.5 ? [SX14 + 6, NF - 330] : undefined} />
			<C w="saBro" id="n2" t={t} x={1000} y={NF} s={KB} turn={-0.5} reachR={[hx - 6, hy + 18]} mouth="flat" brows={-0.3} look={lt > 0.9 ? [-0.2, 0.7] : [-0.7, 0.1]} />
			<PhoneB c={[hx, hy]} rot={lt > 0.9 ? 8 : -6} /></Room14></Cam>;}],
	/* 61.0 → 63.6 he looks up at her */
	[61.0, (t, lt) => <Cam {...pan(CUc('saBro', 1000, KB, NF, 2.2), CUc('saBro', 1000, KB, NF, 2.5), lt, 0, 2.6)}><Room14 t={t}>
		<C w="saBro" id="o2" t={t} x={1000} y={NF} s={KB} turn={-0.35} reachR={[984, NF - 300]} mouth="flat" brows={-0.5} look={lt > 0.8 ? [-0.8, 0] : [-0.2, 0.7]} /><PhoneB c={[990, NF - 318]} rot={8} /></Room14></Cam>],
	/* 63.6 → 65.8 «شمس… إنتِ تحبين آدم؟» : two beats — him asking, her frozen */
	[63.6, (t, lt) => lt < 1.2
		? <Cam {...CUc('saBro', 1000, KB, NF, 2.7)}><Room14 t={t}><C w="saBro" id="q2" t={t} x={1000} y={NF} s={KB} turn={-0.35} reachR={[984, NF - 300]} mouth="talk" talk={osc(t, 10, 0.4)} brows={-0.6} look={[-0.8, 0]} /><PhoneB c={[990, NF - 318]} rot={8} /></Room14></Cam>
		: <Cam {...pan(CUc('saSh14', SX14, KS, NF, 2.8), CUc('saSh14', SX14, KS, NF, 3.4), lt, 1.2, 2.2)}><Room14 t={t}><C w="saSh14" id="q1" t={t} x={SX14} y={NF} s={KS} turn={0.45} mouth="frown" brows={1} lid={-0.2} look={[0.9, -0.05]} noBlink /></Room14></Cam>, 0],
	/* 65.8 → end : black + follow line */
	[65.8, (t, lt) => <g><Fade a={1} /><Card t={lt} a={0.1} text="شنو راح تجاوب شمس؟" sub="تابعونا… الجزء الثاني" /></g>, 0],
];
function Grade_({a}: {a: number}) {return <rect x={-3000} y={-3000} width={9000} height={9000} fill="#3a4050" opacity={a} style={{mixBlendMode: 'multiply'}} />;}
export const EP1B = seq(ep1b, EP1B_END + 2);
