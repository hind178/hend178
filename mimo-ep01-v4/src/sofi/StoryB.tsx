// «Sofi World» 02 — أغلى هدية. Shot list timed to the measured voice segments (vo.json, story 'b').
import React from 'react';
import {Shot, k, L, Grade} from '../zahraa/Common';
import {Cam} from '../lastcall/LastCallEP01';
import {Z, ZWho, ZC} from '../zahraa/Rig';
import {Classroom, Notebook} from '../zahraa/ZFSets';
import {Bedroom, LivingRoom} from '../zahraa/Sets';
import {Yard} from '../hd/Sets';
import {TDesk, Seated} from '../hdm/Scenes';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {BigHand, PencilCase, Flower, FancyCase, OldBag, Wardrobe, Shelf, Needle, Palm, PINK, PINK_S} from './Props';
import {SWEp, at} from './Ep';

type V2 = [number, number];
const B = (id: string) => at('b', 'b_' + id);
const lp2 = (a: V2, b: V2, x: number): V2 => [L(a[0], b[0], x), L(a[1], b[1], x)];
const Warm: React.FC<{a?: number}> = ({a = 0.8}) => <MoodGrade m="warm" a={a} />;
const M: ZWho = 'swMaryam', MOM: ZWho = 'swMom', YM: ZWho = 'swMomK';
const SK = ZC.swMaryam.skin, SKS = ZC.swMaryam.skinS, MSK = ZC.swMom.skin, MSKS = ZC.swMom.skinS;
const FLOOR = 1450;
const TOP = (who: ZWho) => 1135 + (1010 - ZC[who].H) * 0.75;

/* ---------- sets ---------- */
const WX = 1410; // wardrobe centre in the mother's room
const MomRoom: React.FC<{t: number; open: number; bag?: number}> = ({t, open, bag = 1}) => (<g>
	<Bedroom t={t} m="warm" />
	<Wardrobe x={WX} y={FLOOR} open={open} bag={bag} s={1.3} />
</g>);
export const SOFA_X = 640, MOM_SEAT = -250;
const Sofa: React.FC<{x: number; w?: number; back?: boolean}> = ({x, w = 700, back = true}) => {
	const top = FLOOR + MOM_SEAT + 30;
	return (<g>
		{back && <rect x={x - w / 2} y={top - 330} width={w} height={360} rx={40} fill="#9a6b4f" />}
		{back && [0, 1, 2].map((i) => <rect key={i} x={x - w / 2 + 30 + i * (w - 60) / 3} y={top - 300} width={(w - 60) / 3 - 12} height={290} rx={30} fill="#b07e5f" />)}
		<rect x={x - w / 2 - 40} y={top - 150} width={70} height={320} rx={30} fill="#8a5d43" />
		<rect x={x + w / 2 - 30} y={top - 150} width={70} height={320} rx={30} fill="#8a5d43" />
		<rect x={x - w / 2} y={top} width={w} height={FLOOR - top - 20} rx={18} fill="#a5755a" />
		<rect x={x - w / 2} y={top} width={w} height={36} rx={14} fill="#bf8f6f" />
	</g>);
};
/** sofa front edge drawn over the seated legs' tops */
export const Living: React.FC<{t: number}> = ({t}) => (<g><LivingRoom t={t} m="warm" /><Sofa x={SOFA_X} /></g>);
export const lapOf = (who: ZWho, x: number, seatY: number, sp = 1.1): {reachL: V2; reachR: V2} => {const c = ZC[who]; const ky = FLOOR + seatY + c.head * 0.22; return {reachL: [x + c.hipW * 0.55 * sp, ky], reachR: [x - c.hipW * 0.55 * sp, ky]};};
const MAR_ROOM_SHELF: V2 = [1180, 900];
const MarRoom: React.FC<{t: number; caseA?: number}> = ({t, caseA = 1}) => (<g><Bedroom t={t} m="warm" /><Shelf x={MAR_ROOM_SHELF[0]} y={MAR_ROOM_SHELF[1]} caseA={caseA} /></g>);
const Table: React.FC<{c?: string}> = ({c = '#c79a68'}) => (<g>
	<rect x={-200} y={-200} width={1500} height={2400} fill={c} />
	{Array.from({length: 8}, (_, i) => <path key={i} d={`M-200,${200 + i * 260} Q540,${160 + i * 260} 1300,${230 + i * 260}`} stroke="#b88a5a" strokeWidth={6} fill="none" opacity={0.5} />)}
</g>);
const Sepia: React.FC<{a?: number}> = ({a = 1}) => (<><MoodGrade m="mem" a={a} /><Grade c="#c9a06a" a={0.28 * a} mode="color" /></>);
const Flicker: React.FC<{lt: number; d: number}> = ({lt, d}) => {const f = Math.max(1 - k(lt, 0, 0.25), k(lt, d - 0.25, d)); return <rect x={-500} y={-500} width={2500} height={3000} fill="#fff6e0" opacity={f * 0.85} />;};

/* classmates' desks with shop-bought cases */
const ClassDesks: React.FC<{t: number; id: string; mar?: Partial<React.ComponentProps<typeof Z>>; marItems?: React.ReactNode}> = ({t, id, mar, marItems}) => {
	const kids: ZWho[] = ['swK1', 'swK3'];
	return (<g>
		<Classroom t={t} />
		{kids.map((w, i) => {const x = [180, 900][i]; return <g key={w}>
			<Seated who={w} id={id + w} t={t} x={x} side={i ? -1 : 1} c={{look: [i ? -0.3 : 0.3, 0.55], pose: 'write', mouth: 'smile'}} seed={i + 3} top={TOP(w)} />
			<TDesk x={x} w={340} top={TOP(w)} items={<><Notebook x={i ? 50 : -50} c={['#c7a86a', '#9cb59a'][i]} /><g transform={`translate(${i ? -70 : 70},-30)`}><FancyCase v={i ? 1 : 0} s={0.42} /></g></>} />
		</g>;})}
		{mar && <><Z who={M} id={id + 'm'} t={t} x={540} y={1440} sit="chair" armsFront seed={2} reachL={[600, TOP(M) - 4]} reachR={[480, TOP(M) - 4]} {...mar} />
			<TDesk x={540} w={360} top={TOP(M)} items={marItems} /></>}
	</g>);
};

/* ---------------- shots ---------------- */
const n0 = B('n0'), n1 = B('n1'), n2 = B('n2'), m1 = B('mar1'), n3 = B('n3'), n4 = B('n4'), n5 = B('n5'), m2 = B('mar2'), n6 = B('n6'), mo = B('mom1'), n7 = B('n7'), n8 = B('n8'), q = B('q');
const T = {end: q.b + 2.4, fb: n0.a + 4.7, cls: n1.a - 0.5, sew: n1.a + 6.0, ins: n1.a + 9.8, srch: n4.a - 0.3, find: n4.a + 4.0, cmp: n4.a + 9.0, real: n4.a + 11.2, fb1: mo.a, fb2: mo.a + 2.7, mom2: mo.a + 5.1, mom3: mo.a + 7.9, take: n7.a - 0.3, pen: n7.a + 2.1, hug: n7.a + 5.0, sch: n7.a + 7.0};
export const SWB_FRAMES = Math.round(T.end * 30);

export const SWB_SHOTS: Shot[] = [
	// 1 — hook: Maryam in her mother's wardrobe, pulls out an old worn schoolbag
	{a: 0, b: 2.9, f: (t, lt) => {const out = k(lt, 0.6, 1.9);
		return (<Cam fx={L(1340, 1300, out)} fy={980} z={1.7}>
			<MomRoom t={t} open={1} bag={out < 0.15 ? 1 : 0} />
			<Z who={M} id="b1m" t={t} x={1150} y={FLOOR} turn={L(0.75, 0.3, out)} look={[L(1, 0.3, out), L(-0.2, 0.4, out)]} brows={0.35 * out} mouth={out > 0.7 ? 'open' : 'soft'}
				armsFront reachR={lp2([1500, 900], [1250, 1080], out)} reachL={lp2([1150 + 60, 1150], [1330, 1070], out)} itemR={out >= 0.15 ? <OldBag s={0.24} /> : undefined} seed={2} />
			<Warm />
		</Cam>);}},
	// 2 — close-up: the worn pink bag, a rectangle cut out of its flap
	{a: 2.9, b: T.fb, f: (t, lt) => (<Cam fx={540} fy={L(960, 930, k(lt, 0, 1.8))} z={L(1, 1.1, k(lt, 0, 1.8))}>
		<Table c="#c9a882" />
		<g transform={`translate(540,${960 + Math.sin(lt * 1.6) * 5}) rotate(-3)`}><OldBag s={1.55} /></g>
		<BigHand x={170} y={1170} rot={-40} s={1.05} skin={SK} shade={SKS} grip={0.7} />
		<BigHand x={920} y={1180} rot={40} s={1.05} skin={SK} shade={SKS} grip={0.7} flip />
		<Warm />
	</Cam>)},
	// 3 — flicker of a memory: a schoolgirl (her mother, long ago) with the same bag
	{a: T.fb, b: T.cls, x: 0, f: (t, lt) => (<Cam fx={560} fy={1000} z={1.45}>
		<Yard t={t} />
		<Z who={YM} id="b3y" t={t} x={L(380, 560, lt / 2.4)} y={FLOOR} walkAmt={1} turn={0.7} look={[0.8, 0]} mouth="smile" armL={[8, -6]} armR={[8, -6]} seed={4} />
		<Sepia /><Flicker lt={lt} d={T.cls - T.fb} />
	</Cam>)},
	// 4 — at school: the classmates' shiny new pencil cases
	{a: T.cls, b: n1.a + 3.1, x: 0, f: (t, lt) => (<Cam fx={L(480, 600, k(lt, 0, 3.4))} fy={1180} z={1.7}>
		<ClassDesks t={t} id="b4" />
		<Warm />
	</Cam>)},
	// 5 — Maryam at her desk, looking at them with longing
	{a: n1.a + 3.1, b: T.sew, f: (t, lt) => (<Cam fx={620} fy={1080} z={1.9}>
		<ClassDesks t={t} id="b5" mar={{look: [L(0.6, 0.9, k(lt, 0, 1)), 0.4], turn: 0.3, brows: -0.3, mouth: 'flat', reachL: [590, TOP(M) - 50], lid: 0.12}} marItems={<Notebook x={-40} c="#e3a3a8" />} />
		<Warm />
	</Cam>)},
	// 6 — at home: her mother sews a little pink fabric case by hand
	{a: T.sew, b: T.ins, f: (t, lt) => {const st = (Math.sin(lt * 3.2) + 1) / 2, lap = lapOf(MOM, SOFA_X, MOM_SEAT);
		return (<Cam fx={SOFA_X} fy={L(1030, 1000, k(lt, 0, 3.6))} z={L(1.55, 1.75, k(lt, 0, 3.6))}>
			<Living t={t} />
			<Z who={MOM} id="b6" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} armsFront reachL={[lap.reachL[0] - 40, lap.reachL[1] - 70]} reachR={[lap.reachR[0] + 30 + st * 10, lap.reachR[1] - 140 - st * 60]}
				itemL={<g transform="rotate(-10)"><PencilCase s={0.18} /></g>} look={[0.1, 0.8]} mouth="soft" lid={0.25} seed={7} />
			<Warm />
		</Cam>);}},
	// 7 — insert: fingers, needle and thread; the yellow flower is stitched petal by petal
	{a: T.ins, b: n2.a - 0.1, f: (t, lt) => {const d = n2.a - 0.1 - T.ins, ph = lt * 1.6, st = (Math.sin(ph * Math.PI) + 1) / 2, nx = 640 + Math.cos(ph * Math.PI) * 40, ny = 900 - st * 190;
		return (<Cam fx={560} fy={960} z={1.05}>
			<Table c="#d6b58c" />
			<g transform="translate(470,1000) rotate(-4)"><PencilCase s={1.8} /></g>
			<g transform="translate(470,1000) rotate(-4) scale(1.8)"><rect x={60} y={-22} width={64} height={64} fill={PINK} /><Flower x={92} y={8} s={1.25} stitch={k(lt, 0.2, d - 0.3)} /></g>
			<BigHand x={150} y={1090} rot={-30} s={1.1} skin={MSK} shade={MSKS} cuff="#6b7a46" grip={0.7} />
			<Needle x={nx} y={ny} rot={-40 + st * 30} thread={[650, 1000]} />
			<BigHand x={nx + 70} y={ny + 70} rot={210} s={1.0} skin={MSK} shade={MSKS} cuff="#6b7a46" grip={0.9} flip />
			<Warm />
		</Cam>);}},
	// 8 — the mother gives it to Maryam
	{a: n2.a - 0.1, b: m1.a, f: (t, lt) => {const g = k(lt, 0.2, 1.3);
		return (<Cam fx={600} fy={980} z={1.55}>
			<LivingRoom t={t} m="warm" />
			<Z who={MOM} id="b8a" t={t} x={760} y={FLOOR} turn={-0.45} look={[-0.7, 0.35]} mouth="smile" armsFront reachR={lp2([700, 1080], [600, 1020], g)} reachL={[790, 1150]} itemR={<PencilCase s={0.16} />} seed={7} />
			<Z who={M} id="b8m" t={t} x={420} y={FLOOR} turn={0.45} look={[0.7, L(0.0, 0.5, g)]} mouth="flat" brows={0.2 * g} armsFront reachL={lp2([440, 1150], [560, 1040], g)} reachR={[380, 1160]} seed={2} />
			<Warm />
		</Cam>);}},
	// 9 — close-up: disappointment — "Mum, this isn't like the girls' cases!"
	{a: m1.a, b: n3.a + 0.1, x: 0, f: (t, lt) => {const talk = t > m1.a && t < m1.b;
		return (<Cam fx={440} fy={880} z={3.0}>
			<LivingRoom t={t} m="warm" />
			<Z who={M} id="b9m" t={t} x={420} y={FLOOR} turn={0.35} look={[L(0.1, 0.6, k(lt, 1.6, 2.2)), L(0.5, 0.25, k(lt, 1.6, 2.2))]} mouth={talk ? 'talk' : 'frown'} talk={talk ? t : 0} brows={0.4} tilt={-3}
				armsFront reachL={[520, 1020]} reachR={[380, 1160]} itemL={<PencilCase s={0.16} />} seed={2} />
			<Warm />
		</Cam>);}},
	// 10 — she leaves it on the shelf and walks away; the little case stays alone
	{a: n3.a + 0.1, b: T.srch, f: (t, lt) => {const put = k(lt, 0.1, 0.9), go = k(lt, 1.2, 2.6), dx = L(1060, 760, go), alone = k(lt, 2.0, 3.0);
		return (<Cam fx={L(1080, 1170, alone)} fy={L(980, 900, alone)} z={L(1.9, 3.0, alone)}>
			<MarRoom t={t} caseA={put > 0.9 ? 1 : 0} />
			<Z who={M} id="b10" t={t} x={dx} y={FLOOR} turn={go > 0.05 ? -0.75 : 0.4} walkAmt={go > 0.02 && go < 1 ? 1 : 0} look={[go > 0.05 ? -0.9 : 0.6, -0.1]} mouth="flat" brows={0.3}
				armsFront={put < 1} reachL={put < 0.9 ? lp2([1120, 1150], [1250, 870], put) : undefined} itemL={put < 0.9 ? <PencilCase s={0.16} /> : undefined} armL={put >= 0.9 ? [6, -8] : undefined} armR={[6, -8]} seed={2} />
			<Warm />
		</Cam>);}},
	// 11 — days later: Maryam searches her mother's wardrobe
	{a: T.srch, b: T.find, x: 0, f: (t, lt) => {const r = Math.sin(lt * 1.7);
		return (<Cam fx={1330} fy={980} z={1.5}>
			<MomRoom t={t} open={1} />
			<Z who={M} id="b11" t={t} x={1150} y={FLOOR} turn={0.7} look={[1, -0.3 + r * 0.3]} mouth="soft" brows={0.1} armsFront reachR={[1380 + r * 80, 1120 - Math.abs(r) * 120]} reachL={[1260, 1180]} seed={2} />
			<Warm />
		</Cam>);}},
	// 12 — she finds an old schoolbag with a piece cut out of it
	{a: T.find, b: T.cmp, f: (t, lt) => {const out = k(lt, 0.3, 1.6), z = k(lt, 2.4, 4.4);
		return (<Cam fx={L(1330, 1280, z)} fy={L(980, 960, z)} z={L(1.6, 2.6, z)}>
			<MomRoom t={t} open={1} bag={out < 0.15 ? 1 : 0} />
			<Z who={M} id="b12" t={t} x={1150} y={FLOOR} turn={L(0.7, 0.3, out)} look={[L(1, 0.35, out), L(-0.3, 0.55, out)]} brows={-0.4 * out} mouth={out > 0.7 ? 'open' : 'soft'}
				armsFront reachR={lp2([1500, 900], [1240, 1080], out)} reachL={lp2([1210, 1160], [1320, 1070], out)} itemR={out >= 0.15 ? <OldBag s={0.24} /> : undefined} seed={2} />
			<Warm />
		</Cam>);}},
	// 13 — the same cloth: the bag's cut-out beside her pencil case
	{a: T.cmp, b: T.real, f: (t, lt) => {const sl = k(lt, 0.2, 1.4);
		return (<Cam fx={540} fy={960} z={L(1, 1.12, k(lt, 0, 2.2))}>
			<Table c="#cfb08a" />
			<g transform="translate(470,820) rotate(-4)"><OldBag s={1.15} /></g>
			<g transform={`translate(${L(820, 640, sl)},1290) rotate(3)`}><PencilCase s={1.25} /></g>
			<BigHand x={L(1040, 860, sl)} y={1380} rot={60} s={1.0} skin={SK} shade={SKS} grip={0.5} flip />
			<path d={`M600,760 Q640,${L(900, 1100, sl)} ${L(820, 640, sl)},1240`} stroke="#fff6d8" strokeWidth={6} strokeDasharray="14 14" fill="none" opacity={0.7 * k(lt, 1.4, 1.8)} />
			<Warm />
		</Cam>);}},
	// 14 — realization on her face
	{a: T.real, b: n5.a + 0.3, x: 0, f: (t, lt) => (<Cam fx={1240} fy={880} z={3.1}>
		<MomRoom t={t} open={1} bag={0} />
		<Z who={M} id="b14" t={t} x={1150} y={FLOOR} turn={0.3} look={[L(0.3, 0.05, k(lt, 0.6, 1.2)), L(0.55, 0.05, k(lt, 0.6, 1.2))]} brows={L(-0.3, -0.6, k(lt, 0.6, 1.2))} mouth="open" lid={-0.1}
			armsFront reachR={[1240, 1080]} reachL={[1320, 1070]} itemR={<OldBag s={0.24} />} seed={2} />
		<Warm />
	</Cam>)},
	// 15 — she takes the bag to her mother
	{a: n5.a + 0.3, b: m2.a, f: (t, lt) => {const w = k(lt, 0, 2.4);
		return (<Cam fx={L(780, 700, w)} fy={1020} z={1.45}>
			<Living t={t} />
			<Z who={MOM} id="b15a" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} {...lapOf(MOM, SOFA_X, MOM_SEAT)} look={[L(0.2, 0.8, k(lt, 1.6, 2.4)), 0.3]} turn={L(0, 0.3, k(lt, 1.6, 2.4))} mouth="soft" seed={7} />
			<Z who={M} id="b15m" t={t} x={L(1300, 960, w)} y={FLOOR} walkAmt={w < 1 ? 1 : 0} turn={-0.7} look={[-0.9, 0.1]} mouth="flat" armsFront reachL={[L(1300, 960, w) + 80, 1080]} reachR={[L(1300, 960, w) - 40, 1090]} itemR={<OldBag s={0.24} />} seed={2} />
			<Warm />
		</Cam>);}},
	// 16 — "Mum, whose bag is this?"
	{a: m2.a, b: n6.a + 0.2, x: 0, f: (t, lt) => {const talk = t > m2.a && t < m2.b;
		return (<Cam fx={900} fy={900} z={2.5}>
			<Living t={t} />
			<Z who={MOM} id="b16a" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} {...lapOf(MOM, SOFA_X, MOM_SEAT)} look={[0.85, 0.1]} turn={0.35} mouth="soft" seed={7} />
			<Z who={M} id="b16m" t={t} x={960} y={FLOOR} turn={-0.55} look={[-0.9, 0.35]} mouth={talk ? 'talk' : 'soft'} talk={talk ? t : 0} brows={-0.35}
				armsFront reachL={[1010, 1060]} reachR={[880, 1040]} itemR={<OldBag s={0.24} />} seed={2} />
			<Warm />
		</Cam>);}},
	// 17 — the mother smiles, takes the bag gently
	{a: n6.a + 0.2, b: T.fb1, x: 0, f: (t, lt) => {const g = k(lt, 0.4, 1.6);
		return (<Cam fx={SOFA_X + 30} fy={840} z={3.0}>
			<Living t={t} />
			<Z who={MOM} id="b17a" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} armsFront reachL={lp2(lapOf(MOM, SOFA_X, MOM_SEAT).reachL, [SOFA_X + 90, 1040], g)} reachR={lapOf(MOM, SOFA_X, MOM_SEAT).reachR}
				itemL={g > 0.7 ? <OldBag s={0.24} /> : undefined} look={[L(0.8, 0.2, g), L(0.1, 0.5, g)]} turn={L(0.3, 0.1, g)} mouth="smile" lid={0.15 * g} seed={7} />
			<Warm />
		</Cam>);}},
	// 18 — flashback: the mother as a schoolgirl, walking to school with that bag
	{a: T.fb1, b: T.fb2, f: (t, lt) => (<Cam fx={L(520, 640, lt / 2.7)} fy={1020} z={1.6}>
		<Yard t={t} /><Palm x={-120} y={FLOOR - 10} s={0.95} t={t} />
		<Z who={YM} id="b18" t={t} x={L(320, 700, lt / 2.7)} y={FLOOR} walkAmt={1} turn={0.7} look={[0.8, 0]} mouth="grin" armL={[8, -6]} armR={[8, -6]} seed={4} />
		<Sepia />
	</Cam>)},
	// 19 — flashback: she couldn't continue school; she hugs the bag sadly by the window
	{a: T.fb2, b: T.mom2, f: (t, lt) => (<Cam fx={560} fy={L(900, 880, lt / 2.4)} z={L(2.2, 2.4, lt / 2.4)}>
		<Bedroom t={t} m="mem" />
		<Z who={YM} id="b19" t={t} x={560} y={FLOOR} turn={-0.3} look={[-0.6, 0.45]} mouth="sad" brows={-0.6} lid={0.25} tear={k(lt, 0.8, 2.0) * 0.8}
			armsFront reachL={[600, 1050]} reachR={[500, 1060]} itemL={<OldBag s={0.24} fresh />} bagOff seed={4} />
		<Sepia />
	</Cam>)},
	// 20 — back to the present: "but I kept it all these years"
	{a: T.mom2, b: T.mom3, f: (t, lt) => (<Cam fx={SOFA_X + 30} fy={840} z={3.0}>
		<Living t={t} />
		<Z who={MOM} id="b20" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} armsFront reachL={[SOFA_X + 90, 1040]} reachR={[SOFA_X - 30, 1100]} itemL={<OldBag s={0.24} />}
			look={[0.4 + Math.sin(lt) * 0.1, 0.45]} turn={0.15} mouth="talk" talk={t} lid={0.12} brows={-0.2} seed={7} />
		<Warm />
	</Cam>)},
	// 21 — "I took a piece of it to make you a pencil case" — Maryam's eyes fill with tears
	{a: T.mom3, b: T.take, f: (t, lt) => {const talk = t < mo.b;
		return (<Cam fx={800} fy={900} z={2.3}>
			<Living t={t} />
			<Z who={MOM} id="b21a" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} armsFront reachL={[SOFA_X + 90, 1040]} reachR={[SOFA_X - 30, 1100]} itemL={<OldBag s={0.24} />} look={[0.85, 0.15]} turn={0.35} mouth={talk ? 'talk' : 'smile'} talk={talk ? t : 0} seed={7} />
			<Z who={M} id="b21m" t={t} x={960} y={FLOOR} turn={-0.55} look={[-0.9, 0.3]} mouth="sad" brows={-0.45} tear={k(lt, 1.0, 2.6)} lid={0.1} armL={[6, -10]} armR={[6, -10]} seed={2} />
			<Warm />
		</Cam>);}},
	// 22 — she goes and takes the pencil case down from the shelf
	{a: T.take, b: T.pen, f: (t, lt) => {const r = k(lt, 0.5, 1.4);
		return (<Cam fx={1150} fy={950} z={2.1}>
			<MarRoom t={t} caseA={r > 0.5 ? 0 : 1} />
			<Z who={M} id="b22" t={t} x={1060} y={FLOOR} turn={0.4} look={[0.6, -0.2 + r * 0.6]} mouth="soft" brows={-0.3} armsFront reachL={lp2([1120, 1150], [1250, 870], r < 0.5 ? r * 2 : 2 - r * 2)} itemL={r > 0.5 ? <PencilCase s={0.16} /> : undefined} armR={[6, -8]} seed={2} />
			<Warm />
		</Cam>);}},
	// 23 — insert: she fills it with her pencils
	{a: T.pen, b: T.hug, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1, 1.08, k(lt, 0, 2.9))}>
		<Table c="#d9bd95" />
		<g transform="translate(540,1050)"><PencilCase s={1.9} open={1} pencils={k(lt, 0.2, 2.5)} /></g>
		<BigHand x={L(560, 760, k(lt, 0.2, 2.5))} y={L(700, 760, (Math.sin(lt * 3) + 1) / 2)} rot={160} s={1.0} skin={SK} shade={SKS} grip={0.9} flip />
		<Warm />
	</Cam>)},
	// 24 — she hugs her mother
	{a: T.hug, b: T.sch, f: (t, lt) => {const h = k(lt, 0, 0.8);
		return (<Cam fx={SOFA_X + 140} fy={L(980, 940, h)} z={L(2.0, 2.3, k(lt, 0, 2))}>
			<Living t={t} />
			<Z who={MOM} id="b24a" t={t} x={SOFA_X} y={FLOOR} sit="chair" seatY={MOM_SEAT} armsFront reachL={lp2([SOFA_X + 90, 1100], [SOFA_X + 230, 980], h)} reachR={lp2([SOFA_X - 30, 1100], [SOFA_X + 150, 1020], h)} look={[0.6, 0.3]} turn={0.3} mouth="smile" lid={0.4} seed={7} />
			<Z who={M} id="b24m" t={t} x={L(900, 800, h)} y={FLOOR} turn={-0.5} look={[-0.6, 0.3]} mouth="smile" lid={0.5 * h} tilt={L(0, -10, h)} blush={0.4} armsFront reachL={lp2([860, 1150], [700, 960], h)} reachR={lp2([760, 1150], [640, 980], h)} seed={2} />
			<Warm a={1} />
		</Cam>);}},
	// 25 — next day at school: she puts the case on her desk
	{a: T.sch, b: n8.a + 0.1, f: (t, lt) => {const put = k(lt, 0.2, 1.4);
		return (<Cam fx={560} fy={L(1180, 1140, k(lt, 0, 3))} z={1.6}>
			<ClassDesks t={t} id="b25" mar={{look: [0.15, 0.7], turn: 0.05, mouth: 'smile', reachL: lp2([600, TOP(M) - 120], [640, TOP(M) - 10], put)}} marItems={<><Notebook x={-60} c="#e3a3a8" /><g transform={`translate(70,${L(-110, -18, put)})`}><PencilCase s={0.36} /></g></>} />
			<Warm a={0.9} />
		</Cam>);}},
	// 26 — proud smile
	{a: n8.a + 0.1, b: n8.a + 3.3, f: (t, lt) => (<Cam fx={560} fy={L(1160, 1150, lt / 3.2)} z={L(1.85, 1.95, lt / 3.2)}>
		<ClassDesks t={t} id="b26" mar={{look: [0.2, 0.5], mouth: 'grin', blush: 0.4, tilt: 4, reachL: [640, TOP(M) - 10]}} marItems={<><Notebook x={-60} c="#e3a3a8" /><g transform="translate(70,-18)"><PencilCase s={0.36} /></g></>} />
		<Warm a={1} />
	</Cam>)},
	// 27 — extreme close-up: the little yellow flower; holds under the question card
	{a: n8.a + 3.3, b: T.end, f: (t, lt) => (<Cam fx={L(660, 710, k(lt, 0, 6))} fy={780} z={L(1.0, 1.5, k(lt, 0, 7))}>
		<Table c="#c79a68" />
		<g transform="translate(470,1000) rotate(-3)"><PencilCase s={2.6} /></g>
		<Grade c="#ffcf8a" a={0.25} mode="soft-light" />
		<Grade c="#2a2030" a={0.25 * k(t, q.a - 0.4, q.a + 0.4)} />
	</Cam>)},
];

export const SWStoryB: React.FC = () => <SWEp list={SWB_SHOTS} frames={SWB_FRAMES} story="b" q="شنو أغلى هدية أخذتوها من أمهاتكم وبقيت بذاكرتكم؟" />;
