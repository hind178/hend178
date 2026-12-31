// EP3 «الشخص الذي اختارني» — times = seconds into vo_ep3
import React from 'react';
import {LivingRoom, Bedroom, WindowRoom} from '../zahraa/Sets';
import {OldStreet} from '../hh/Sets';
import {Z} from '../zahraa/Rig';
import {Seat, C, F, eyeOf, Cam, pan, CUc, MSc, seq, Item, k, L, Memory, MemEdge, Warm, Cold, Night, Sunset, Fade, Building, PhonePOV, ThePhoto, NightRoom, NF, KS, PhoneB, osc, Tray, Flowers, Tree} from './Kit7';
import {Walk4, Play} from './Ep1';

const BedX = 540, SEAT = -235;
/* the proposal / family room: parents on the floor cushions, the fiancé between his parents */
const Visit: React.FC<{t: number; lt: number; fia?: boolean; clap?: boolean; sh?: React.ReactNode}> = ({t, lt, fia = true, clap, sh}) => {
	const c = clap ? Math.abs(Math.sin(lt * 9)) : 0; const ca = (s: number): [number, number] => [28 + c * 6, -118 + c * 14];
	return <g><LivingRoom t={t} m="warm" />
		<Seat w="saFiaDad" id="v1" t={t} x={40} turn={0.3} mouth="talk" talk={osc(t, 6, 0.2)} look={[0.6, 0]} />
		<Seat w="saFiaMom" id="v2" t={t} x={250} turn={0.3} mouth="smile" armL={clap ? ca(1) : undefined} armR={clap ? ca(-1) : undefined} />
		{fia && <Seat w="saFia" id="v3" t={t} x={460} turn={0.25} mouth="smile" look={[0.5, 0.3]} />}
		<Seat w="saDad" id="v4" t={t} x={880} turn={-0.3} mouth="smile" look={[-0.6, 0]} />
		<Seat w="saMom" id="v5" t={t} x={1090} turn={-0.3} mouth="smile" armL={clap ? ca(1) : undefined} armR={clap ? ca(-1) : undefined} />
		{sh}
	</g>;
};
/* polaroid of the four children */
const KidsPhoto: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={-2000} y={-1000} width={5000} height={4000} fill="#a87e58" />
	<g transform={`rotate(${-5 + Math.sin(t * 0.5)} 540 900)`}>
		<rect x={150} y={420} width={780} height={900} fill="#000" opacity={0.2} transform="translate(16,18)" /><rect x={150} y={420} width={780} height={900} rx={8} fill="#fbf8f1" />
		<defs><clipPath id="kp"><rect x={200} y={470} width={680} height={680} /></clipPath></defs>
		<g clipPath="url(#kp)"><rect x={200} y={470} width={680} height={680} fill="#cfe6f2" /><rect x={200} y={900} width={680} height={300} fill="#d9c7a0" /><Tree x={820} y={960} s={0.55} t={0} />
			<g transform="translate(540,1160) scale(0.5) translate(-540,-1450)">
				<Z who="saAdB" id="kp4" t={0} x={180} y={1450} mouth="grin" breathe={0} /><Z who="saAd11" id="kp3" t={0} x={420} y={1450} mouth="smile" breathe={0} armL={[30, -20]} />
				<Z who="saSh8" id="kp1" t={0} x={660} y={1450} mouth="grin" breathe={0} /><Z who="saBroK" id="kp2" t={0} x={900} y={1450} mouth="grin" breathe={0} armR={[30, -20]} /></g></g>
		<rect x={200} y={470} width={680} height={680} fill="#f6d9a0" opacity={0.22} />
		<text x={540} y={1250} textAnchor="middle" fontFamily="Aref Ruqaa" fontWeight={700} fontSize={52} fill="#6a4a30" direction="rtl">طريق المدرسة</text>
	</g>
</g>);

export const EP3_END = 100.6;
const ep3: Item[] = [
	/* 0 → 2.58 Adam's cousin, today, at the old building's entrance */
	[0, (t, lt) => <Cam {...pan(MSc('saCou', 560, 0.9, 1400, 1.3), MSc('saCou', 540, 0.9, 1400, 1.45), lt, 0, 2.6)}><Building t={t} /><C w="saCou" id="a1" t={t} x={560} y={1400} s={0.9} turn={0.15} mouth="smile" look={[0.3, 0]} armR={[8, -20]} /></Cam>, 0],
	/* 2.58 → 5.42 she was there in their childhood */
	[2.58, (t, lt) => <Cam {...pan({fx: 520, fy: 1060, z: 1.3}, {fx: 520, fy: 1080, z: 1.45}, lt, 0, 2.8)}><Building t={t} />
		<C w="saCouK" id="b1" t={t} x={420} y={1420} s={0.62} turn={0.35} mouth="grin" armR={[100, 55 + Math.sin(lt * 8) * 14]} />
		<C w="saSh8" id="b2" t={t} x={640} y={1420} s={0.62} turn={-0.3} mouth="grin" /><Memory /><MemEdge /></Cam>],
	/* 5.42 → 9.06 Shams (16) at her window, remembering the old street */
	[5.42, (t, lt) => <Cam {...pan(MSc('saSh16', 560, 1, F, 1.4), CUc('saSh16', 560, 1, F, 2.2), lt, 0, 3.6)}><WindowRoom t={t} m="warm" />
		<g opacity={0.35 * k(lt, 0.6, 1.8)}><OldStreet t={t} /></g><C w="saSh16" id="c1" t={t} x={560} turn={0.5} look={[0.9, -0.1]} mouth="flat" brows={-0.3} /></Cam>],
	/* 9.06 → 11.06 the families meet (the visit) */
	[9.06, (t, lt) => <Cam {...pan({fx: 600, fy: 1050, z: 0.85}, {fx: 600, fy: 1050, z: 0.92}, lt, 0, 2)} l={{z: 0.72, fx: 560}}><Visit t={t} lt={lt} fia={false} /><Warm /></Cam>],
	/* 11.06 → 13.74 she brings the tea; the young man, first time seen */
	[11.06, (t, lt) => {const x = L(1000, 760, k(lt, 0, 1.6));
		return <Cam {...pan({fx: 820, fy: 1000, z: 1.3}, {fx: 600, fy: 1000, z: 1.4}, lt, 0, 2.7)}><Visit t={t} lt={lt} sh={<g><C w="saSh16" id="d1" t={t} x={x} turn={-0.45} walkAmt={lt < 1.6 ? 0.7 : 0} reachL={[x - 30, F - 540]} reachR={[x + 40, F - 540]} look={[-0.5, 0.5]} lid={0.2} mouth="soft" /><Tray x={x + 5} y={F - 520} s={0.8} /></g>} /><Warm /></Cam>;}],
	/* 13.74 → 18.6 that night: «يمكن حان الوقت أنسى…» */
	[13.74, (t, lt) => <Cam {...pan(MSc('saSh16', 560, 1, F, 1.6), CUc('saSh16', 560, 1, F, 2.7), lt, 0, 4.8)}><WindowRoom t={t} m="night" /><C w="saSh16" id="e1" t={t} x={560} turn={0.45} look={[0.7, -0.2]} mouth={lt > 3.4 ? 'soft' : 'flat'} brows={lt > 3.4 ? 0 : -0.4} lid={0.15} /><Night a={0.5} /></Cam>],
	/* 18.6 → 20.12 she agrees: the families clap */
	[18.6, (t, lt) => <Cam {...pan({fx: 600, fy: 1050, z: 0.9}, {fx: 600, fy: 1040, z: 0.98}, lt, 0, 1.6)} l={{z: 0.72, fx: 560}}><Visit t={t} lt={lt} clap sh={<C w="saSh16" id="f1" t={t} x={700} turn={-0.1} look={[0, 0.4]} mouth="smile" blush={0.7} lid={0.25} />} /><Warm /></Cam>],
	/* 20.12 → 22.16 something she didn't expect */
	[20.12, (t, lt) => <Cam {...pan(CUc('saSh16', 560, 1, F, 2.3), CUc('saSh16', 560, 1, F, 2.6), lt, 0, 2)}><WindowRoom t={t} m="warm" /><C w="saSh16" id="g1" t={t} x={560} turn={0.1} look={[0.4, -0.3]} mouth="soft" brows={0.4} /></Cam>],
	/* 22.16 → 25.4 family visits; he and she talk with the mothers there */
	[22.16, (t, lt) => <Cam {...pan({fx: 500, fy: 980, z: 1.25}, {fx: 520, fy: 980, z: 1.35}, lt, 0, 3.2)}><LivingRoom t={t} m="warm" />
		<Seat w="saFiaMom" id="h1" t={t} x={60} turn={0.3} mouth="smile" />
		<Seat w="saFia" id="h2" t={t} x={330} turn={0.3} mouth={lt % 2 < 1 ? 'talk' : 'grin'} talk={osc(t)} look={[0.7, 0]} />
		<Seat w="saSh16" id="h3" t={t} x={750} turn={-0.25} mouth={lt % 2 < 1 ? 'grin' : 'talk'} talk={osc(t)} look={[-0.7, 0]} blush={0.4} />
		<Seat w="saMom" id="h4" t={t} x={1020} turn={-0.3} mouth="smile" /><Warm /></Cam>],
	/* 25.4 → 28.7 on the phone with him, smiling */
	[25.4, (t, lt) => {const ey = eyeOf('saSh16'); const ear: [number, number] = [BedX + 62, ey + 40];
		return <Cam {...pan(MSc('saSh16', BedX, 1, F, 1.6), CUc('saSh16', BedX, 1, F, 2.3), lt, 0, 3.3)}><Bedroom t={t} m="warm" /><C w="saSh16" id="i1" t={t} x={BedX} turn={0.15} reachL={ear} mouth={lt % 2.4 < 1.2 ? 'grin' : 'talk'} talk={osc(t, 8, 0.25)} look={[0.4, -0.2]} blush={0.6} /><PhoneB c={[ear[0] + 4, ear[1] - 6]} rot={14} /><Warm /></Cam>;}],
	/* 28.7 → 33.32 he brings flowers (mother present) */
	[28.7, (t, lt) => <Cam {...pan({fx: 600, fy: 960, z: 1.35}, {fx: 620, fy: 950, z: 1.5}, lt, 0, 4.6)}><LivingRoom t={t} m="warm" />
		<C w="saMom" id="j0" t={t} x={1150} turn={-0.3} mouth="smile" look={[-0.6, 0]} />
		<C w="saFia" id="j1" t={t} x={420} turn={0.35} reachR={[600, F - 560]} mouth="smile" look={[0.7, 0]} />
		<C w="saSh16" id="j2" t={t} x={790} turn={-0.35} mouth="grin" blush={0.8} look={[-0.6, 0.2]} lid={0.2} reachL={lt > 1.6 ? [640, F - 540] : undefined} />
		<Flowers x={620} y={F - 500} s={0.9} /><Warm a={0.8} /></Cam>],
	/* 33.32 → 39.86 what she no longer needs (cold memories of 14) */
	[33.32, (t, lt) => <Cam {...pan(CUc('saSh14', 650, KS, NF, 2.8), CUc('saSh14', 650, KS, NF, 3.0), lt, 0, 2)}><NightRoom fr={t * 30} /><C w="saSh14" id="k1" t={t} x={650} y={NF} s={KS} turn={0.15} reachR={[640, NF - 330]} reachL={[660, NF - 330]} look={[0, 0.6]} mouth="sad" /><PhoneB c={[650, NF - 350]} /><Night a={0.6} /><Cold /></Cam>],
	[35.36, (t, lt) => <Cam {...pan(MSc('saSh14', 560, 1, F, 1.5), MSc('saSh14', 560, 1, F, 1.65), lt, 0, 1.8)}><WindowRoom t={t} m="night" /><C w="saSh14" id="k2" t={t} x={560} turn={0.55} look={[0.9, -0.1]} mouth="sad" brows={-0.5} /><Night a={0.5} /><Cold /></Cam>],
	[37.12, (t, lt) => <Cam {...pan(MSc('saSh14', BedX, 1, F, 1.5), MSc('saSh14', BedX, 1, F, 1.65), lt, 0, 2.7)}><Bedroom t={t} m="night" lamp={0.4} /><C w="saSh14" id="k3" t={t} x={BedX} turn={0.3} look={[0.4, 0.4]} mouth="sad" brows={-0.6} lid={0.35} /><Night a={0.5} /><Cold /></Cam>],
	/* 39.86 → 42.4 his feelings were clear */
	[39.86, (t, lt) => <Cam {...pan(CUc('saFia', 520, 1, F, 2.4), CUc('saFia', 520, 1, F, 2.7), lt, 0, 2.5)}><LivingRoom t={t} m="warm" /><C w="saFia" id="l1" t={t} x={520} turn={0.3} mouth="smile" look={[0.7, 0]} /><Warm /></Cam>],
	/* 42.4 → 48.62 today: Shams at 17 */
	[42.4, (t, lt) => <Cam {...pan({fx: 560, fy: 1000, z: 1.05}, MSc('saSh17', 560, 1, F, 1.4), lt, 0, 2.8)}><WindowRoom t={t} m="warm" /><C w="saSh17" id="m1" t={t} x={560} turn={L(0.5, 0, k(lt, 0.6, 2.2))} look={[L(0.8, 0, k(lt, 0.6, 2.2)), 0]} mouth="smile" /><Warm a={0.9} /></Cam>],
	[45.2, (t, lt) => {const hand: [number, number] = [548, F - 610];
		return <Cam {...pan(CUc('saSh17', 560, 1, F, 2.2), CUc('saSh17', 560, 1, F, 2.5), lt, 0, 3.4)}><WindowRoom t={t} m="warm" /><C w="saSh17" id="m2" t={t} x={560} turn={0.05} reachR={hand} reachL={[hand[0] + 34, hand[1] + 8]} mouth="grin" blush={0.5} look={[0, 0.6]} look={[0.1, 0]} />
			<circle cx={hand[0] + 6} cy={hand[1] - 12} r={7} fill="none" stroke="#e6b43a" strokeWidth={4} /><circle cx={hand[0] + 6} cy={hand[1] - 20} r={3} fill="#fff" /><Warm /></Cam>;}],
	/* 48.62 → 51.9 her sister mentions Adam may get engaged to his cousin */
	[48.62, (t, lt) => <Cam {...pan({fx: 600, fy: 960, z: 1.4}, {fx: 600, fy: 950, z: 1.5}, lt, 0, 3.3)}><LivingRoom t={t} m="warm" />
		<C w="saSis" id="n1" t={t} x={400} turn={0.35} mouth="talk" talk={osc(t, 8, 0.3)} armR={[-20, -80]} look={[0.7, 0]} />
		<C w="saSh17" id="n2" t={t} x={800} turn={-0.35} mouth="flat" look={[-0.8, 0]} /></Cam>],
	/* 51.9 → 56.04 «الله يختار الخير إله وإلي» */
	[51.9, (t, lt) => <Cam {...pan(CUc('saSh17', 800, 1, F, 2.5), CUc('saSh17', 800, 1, F, 2.9), lt, 0, 4)}><LivingRoom t={t} m="warm" /><C w="saSh17" id="o1" t={t} x={800} turn={-0.3} mouth={lt > 2 && lt < 3.7 ? 'talk' : 'smile'} talk={osc(t, 7, 0.2)} lid={lt > 3.6 ? 0.6 : 0} look={[-0.5, 0]} /><Warm /></Cam>],
	/* 56.04 → 63.2 memories: the photo of four kids, the school road, the phone photo */
	[56.04, (t, lt) => <Cam {...pan({fx: 540, fy: 880, z: 1.0}, {fx: 540, fy: 860, z: 1.18}, lt, 0, 2.4)} l={{z: 0.62}}><KidsPhoto t={t} /><Warm /></Cam>, 0.5],
	[58.44, (t, lt) => <Cam {...pan({fx: -250, fy: 1050, z: 1.1}, {fx: 50, fy: 1060, z: 1.2}, lt, 0, 2.5)}><Walk4 t={t} lt={lt} mem /><MemEdge /></Cam>, 0.4],
	[60.92, (t, lt) => <Cam {...pan({fx: 540, fy: 960, z: 1}, {fx: 540, fy: 960, z: 1.1}, lt, 0, 2.3)} l={{z: 0.56}}><PhonePOV t={t}><ThePhoto id="ph3" /></PhonePOV><Warm /></Cam>, 0.4],
	/* 63.2 → 69.58 four children laughing together */
	[63.2, (t, lt) => <Cam {...pan({fx: 600, fy: 1050, z: 0.95}, CUc('saSh8', 820, 0.62, 1430, 2.0), lt, 2.6, 6.4)}><Play t={t} lt={lt} mem /><MemEdge /></Cam>, 0.4],
	/* 69.58 → 74.22 Adam today: an ordinary kind young man, greeting her brother */
	[69.58, (t, lt) => <Cam {...pan({fx: 520, fy: 960, z: 1.2}, {fx: 560, fy: 950, z: 1.35}, lt, 0, 4.6)}><OldStreet t={t} />
		<C w="saBro" id="p1" t={t} x={340} y={1400} s={0.85} turn={0.4} mouth="grin" reachR={lt > 1.6 ? [530, 1400 - 480] : undefined} look={[0.7, 0]} />
		<C w="saAd20" id="p2" t={t} x={L(900, 700, k(lt, 0, 1.6))} y={1400} s={0.85} turn={-0.4} walkAmt={lt < 1.6 ? 1 : 0} mouth="smile" reachL={lt > 1.6 ? [560, 1400 - 480] : undefined} look={[-0.7, 0]} /></Cam>],
	/* 74.22 → 76.92 Shams with her fiancé and both families */
	[74.22, (t, lt) => <Cam {...pan({fx: 600, fy: 1040, z: 0.9}, {fx: 600, fy: 1030, z: 1.0}, lt, 0, 2.7)} l={{z: 0.72, fx: 560}}><Visit t={t} lt={lt} sh={<Seat w="saSh17" id="q1" t={t} x={670} turn={-0.2} mouth="grin" look={[-0.6, 0]} blush={0.4} />} /><Warm /></Cam>],
	/* 76.92 → 85.04 sunset at her window, turning to us */
	[76.92, (t, lt) => <Cam {...pan(MSc('saSh17', 560, 1, F, 1.4), CUc('saSh17', 560, 1, F, 2.4), lt, 0, 8)}><WindowRoom t={t} m="mem" /><C w="saSh17" id="r1" t={t} x={560} turn={L(0.55, 0.05, k(lt, 0.4, 2.6))} look={[L(0.9, 0, k(lt, 0.4, 2.6)), 0]} mouth="smile" lid={0.1} /><Sunset /></Cam>],
	/* 85.04 → 90.8 she walks the old street at sunset */
	[85.04, (t, lt) => {const x = L(-100, 900, lt / 5.8);
		return <Cam {...pan({fx: 200, fy: 1000, z: 1.0}, {fx: 760, fy: 1000, z: 1.05}, lt, 0, 5.8)}><OldStreet t={t} /><C w="saSh17" id="s1" t={t} x={x} y={1330} s={0.6} turn={0.5} walkAmt={1} mouth="smile" look={[0.4, -0.1]} /><Sunset /></Cam>;}],
	/* 90.8 → 95.78 she stops and looks up, at peace */
	[90.8, (t, lt) => <Cam {...pan(MSc('saSh17', 900, 0.6, 1330, 1.3), CUc('saSh17', 900, 0.6, 1330, 2.2), lt, 0, 5)}><OldStreet t={t} /><C w="saSh17" id="t1" t={t} x={900} y={1330} s={0.6} turn={0.15} look={[0.2, -0.7]} mouth="smile" lid={L(0, 0.4, k(lt, 2.5, 4))} /><Sunset /></Cam>],
	/* 95.78 → end : the childhood street in warm sunset light, the four kids faint, fade */
	[95.78, (t, lt) => <g><Cam {...pan({fx: 540, fy: 1000, z: 0.82}, {fx: 560, fy: 980, z: 0.9}, lt, 0, 5.6)} l={{z: 0.58}}><g opacity={1}><OldStreet t={t} /></g><g opacity={0.45 * (1 - k(lt, 3, 5))}><Walk4Ghost t={t} lt={lt} /></g><Sunset a={1.2} /></Cam><Fade a={k(lt, 4.2, 5.8)} /></g>, 0.6],
];
const Walk4Ghost: React.FC<{t: number; lt: number}> = ({t, lt}) => {const x = 200 + lt * 120; const SY = 1310, SS = 0.5;
	return <g><C w="saAdB" id="g4" t={t} x={x - 230} y={SY} s={SS} turn={0.5} walkAmt={1} mouth="grin" /><C w="saAd11" id="g3" t={t} x={x - 70} y={SY} s={SS} turn={0.45} walkAmt={1} mouth="smile" /><C w="saSh8" id="g1" t={t} x={x + 110} y={SY + 6} s={SS} turn={0.5} walkAmt={1} mouth="grin" /><C w="saBroK" id="g2" t={t} x={x + 260} y={SY} s={SS} turn={0.5} walkAmt={1} mouth="smile" /></g>;};
export const EP3 = seq(ep3, EP3_END + 2);
