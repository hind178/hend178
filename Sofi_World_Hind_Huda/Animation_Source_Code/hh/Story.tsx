// «حكاية هند وهدى» remake — the master shot list over the original audio timeline (0…602 s).
// Each shot starts at a measured transcript time (sa(i)); episodes and the full film are windows of this one world.
import React from 'react';
import {Shots, Shot} from '../zahraa/Common';
import {Cam, cl, sa, sb, CamV, CUT} from './Core';
const CUT_ = CUT;
import {F, Room, Campus, Corridor, Hall, Clinic, DocDesk, ExamHall, ExamDesk, PaperClose, CarFront, OldStreet, OldSchool, Hands, Photo, BedSide, Book, Lamp, Clock, Bag, Glass, Chair, Door, Shadow, Tree} from './Sets';
import {Ch, DeskSeat, FrontChair, CU, MS, WS, eyeY, sway, FOREHEAD_R, Memory, Cold, Warm, MemEdge, Dizzy, k, L} from './Kit';
import {Z} from '../zahraa/Rig';
import {Grade} from '../zahraa/Common';

type SF = (t: number, lt: number) => React.ReactNode;
type Item = [number, SF, number?];
/** contiguous shots: each lasts until the next one starts */
const seq = (items: Item[], end: number): Shot[] => items.map(([a, f, x], i) => ({a, b: i + 1 < items.length ? items[i + 1][0] : end, x: x ?? 0.3, f}));
const pan = (a: CamV, b: CamV, t: number, t0: number, t1: number) => cl(a, b, k(t, t0, t1));
const HX = 430, DX = 700; // default standing marks: Hind left, Huda right
const bookItems = (open = 0) => <><Book x={480} y={F - 520} open={open} c="#4a6fa5" w={150} /><Lamp x={700} y={F - 520} on={0.9} /></>;

/* ---------------- EP1: 0 → 84.1 ---------------- */
const ep1: Item[] = [
	[0, (t, lt) => <Cam {...pan({fx: 540, fy: 880, z: 1}, {fx: 540, fy: 860, z: 1.18}, lt, 0, 5)}><Photo t={t} id="ph1" /><Warm /></Cam>, 0],
	[4.9, (t, lt) => <Cam {...pan({fx: 200, fy: 900, z: 0.82}, {fx: 420, fy: 920, z: 0.9}, lt, 0, 5.4)}><Campus t={t} />
		<Ch w="hind" t={t} id="c1" x={L(-500, 260, k(lt, 0, 5.4))} y={1330} s={0.62} turn={0.6} walk={lt * 1.6} walkAmt={1} walkFree look={[0.4, 0]} mouth="smile" />
		<Ch w="huda" t={t} id="c2" x={L(-300, 460, k(lt, 0, 5.4))} y={1330} s={0.62} turn={-0.4} walk={lt * 1.6 + 0.5} walkAmt={1} walkFree look={[-0.3, 0]} mouth="talk" talk={0.35 + Math.sin(lt * 9) * 0.2} /></Cam>],
	[sa(1) - 0.2, (t, lt) => <Cam {...pan(WS(540, 900, 1.05), MS('hind', 540, 1, F, 1.4), lt, 0, 5.5)}><Room t={t} m="night" lamp={1} />
		<DeskSeat w="hind" t={t} id="d1" x={540} items={bookItems(1)} c={{look: [0, 0.5], mouth: 'flat', brows: -0.2}} /></Cam>],
	[sa(2), (t, lt) => <Cam {...pan(CU('hind', 540, 1, F, 2.2), CU('hind', 540, 1, F, 2.45), lt, 0, 6.6)}><Room t={t} m="night" lamp={1} />
		<DeskSeat w="hind" t={t} id="d2" x={540} items={bookItems(1)} c={{look: [0.1, 0.55], mouth: lt > 3.5 ? 'sad' : 'frown', brows: lt > 3.5 ? -0.5 : 0.6, tilt: lt > 3.5 ? -4 : 0}} /></Cam>],
	[sa(3), (t, lt) => <Cam {...pan(WS(800, 940, 1.0), MS('hind', 760, 1, F, 1.35), lt, 0, 7.8)}><Room t={t} m="night" lamp={1} />
		<Chair x={1080} c="#9b6b45" />
		<Ch w="hind" t={t} id="h3" x={760} armR={lt > 2 ? FOREHEAD_R : [8, 4]} armL={[10, -6]} look={[0, 0.25]} lid={0.3} brows={-0.45} mouth="flat" tilt={-3} /></Cam>],
	[sa(4), (t, lt) => <Dizzy t={t} a={0.5 + 0.3 * Math.sin(lt)}><Cam {...MS('hind', 760, 1, F, 1.4)} rot={sway(t, 0.5)}><Room t={t} m="night" lamp={1} />
		<Ch w="hind" t={t} id="h4" x={760 + Math.sin(t * 2.1) * 18} tilt={sway(t, 1.3)} armL={[16, -20]} armR={[24, -60]} lid={0.5} brows={-0.5} mouth="sad" look={[0.2, 0.3]} /></Cam></Dizzy>],
	[sa(5) - 0.2, (t, lt) => <Cam {...pan(MS('hind', 540, 1, F, 1.45), WS(700, 900, 0.95), lt, 0, 6.4)}><Room t={t} m="night" lamp={1} />
		<Clock x={1240} y={300} r={60} h={11 + lt * 0.9} />
		<DeskSeat w="hind" t={t} id="d5" x={540} items={<><Book x={500} y={F - 520} c="#4a6fa5" w={150} /><Lamp x={700} y={F - 520} on={0.9} /></>} armsUp c={{armR: [-10, -150], armL: [12, -18], tilt: 8, lid: 0.6, look: [0, 0.4], mouth: 'flat'}} />
		<rect x={-2000} y={-900} width={5000} height={3200} fill="#ffd9b0" opacity={0.25 * k(lt, 4.6, 6.4)} style={{mixBlendMode: 'screen'}} /></Cam>],
	[sa(6) - 0.2, (t, lt) => <Cam {...pan(WS(700, 1000, 1.05), {fx: 520, fy: 1150, z: 1.55}, lt, 0, 7.4)}><Room t={t} m="morning" />
		<BedSide x={560} t={t} id="b6" who="hhHind" up={k(lt, 2.5, 6.5) * 0.55} c2={{armL: [-14, 0], armR: [-14, 0], lid: L(1, 0.35, k(lt, 0.6, 2.4)), brows: -0.5, mouth: 'flat', pale: 1}} /></Cam>],
	[sa(7), (t, lt) => <Dizzy t={t} a={0.9}><Cam {...MS('hind', 600, 1, F, 1.35)} rot={sway(t, 1.2)}><Room t={t} m="morning" /><BedSide x={1300} t={t} id="b7" />
		<Ch w="hind" t={t} id="h7" x={600 + Math.sin(t * 2) * 24} tilt={sway(t, 1.6)} armL={[30, -30]} armR={[-20, -150]} lid={0.55} brows={-0.6} mouth="sad" /></Cam></Dizzy>],
	[sa(8) - 0.1, (t, lt) => <Cam {...pan({fx: 60, fy: 1150, z: 1.6}, {fx: 160, fy: 1140, z: 1.85}, lt, 0, 5.6)}><Room t={t} m="morning" />
		<BedSide x={-60} t={t} id="b8" who="hhHuda" flip c={['#c7d9a6', '#a9c286']} c2={{armL: [-14, 0], armR: [-14, 0], lid: L(1, 0, k(lt, 1.0, 2.2)), look: [k(lt, 3, 4) * -0.6, 0], brows: lt > 3.5 ? -0.4 : 0, mouth: 'soft'}} /></Cam>],
	[sa(9) - 0.2, (t, lt) => <Cam {...pan(WS(560, 980, 1.08), {fx: 600, fy: 860, z: 1.3}, lt, 0, 5)}><Room t={t} m="morning" />
		<Ch w="hind" t={t} id="h9" x={HX + 40} armR={FOREHEAD_R} lid={0.45} brows={-0.5} mouth="flat" turn={0.3} look={[0.4, 0]} tilt={sway(t, 0.4)} />
		<Ch w="huda" t={t} id="u9" x={DX + 40} turn={-0.4} look={[-0.5, 0.1]} brows={-0.55} armR={[30, -60]} /></Cam>],
	[sa(10) - 0.15, (t, lt) => <Cam {...pan(CU('hind', 520), CU('hind', 520, 1, F, 2.7), lt, 0, 3.8)}><Room t={t} m="morning" />
		<Ch w="hind" t={t} id="h10" x={520} lid={0.45} brows={-0.55} mouth="sad" turn={0.2} look={[0.3, 0.2]} tilt={-3} /></Cam>],
	[sa(11) - 0.1, (t, lt) => <g><Cam {...pan({fx: 540, fy: 900, z: 1.25}, {fx: 560, fy: 880, z: 1.4}, lt, 0, 3.6)}><ExamHall t={t} />
		<Ch w="prof" t={t} id="p11" x={560} armR={lt > 0.8 ? [-30, -120 + Math.sin(lt * 7) * 10] : [10, -10]} brows={0.6} mouth={lt > 1 ? 'talk' : 'flat'} talk={0.4 + Math.sin(lt * 11) * 0.3} turn={Math.sin(lt * 4) * 0.3} />
		<Memory /></Cam><MemEdge /></g>, 0.4],
	[sa(12) - 0.25, (t, lt) => <Cam {...pan(CU('hind', 520, 1, F, 2.3), CU('hind', 520, 1, F, 2.6), lt, 0, 5)}><Room t={t} m="morning" />
		<Ch w="hind" t={t} id="h12" x={520} lid={L(0.5, 0.15, k(lt, 0.4, 2))} look={[0.3, L(0.6, 0, k(lt, 0.3, 1.8))]} brows={L(-0.5, -0.2, k(lt, 1, 3))} mouth={lt > 2.6 ? 'soft' : 'flat'} turn={0.25} /></Cam>],
	[sa(13), (t, lt) => <Cam {...pan(CU('huda', 640, 1, F, 2.2), MS('huda', 620, 1, F, 1.55), lt, 2.2, 4.4)}><Room t={t} m="morning" />
		<Ch w="huda" t={t} id="u13" x={640} turn={-0.35} look={[-0.4, 0]} mouth="smile" brows={0.1} armR={lt > 2.5 ? [-40, -40] : [12, -10]} /></Cam>],
];

/* ---------------- shared staging ---------------- */
const Hills: React.FC<{x: number; y: number; w: number; c: [string, string]}> = ({x, y, w, c}) => <g><path d={`M${x},${y} Q${x + w * 0.2},${y - 220} ${x + w * 0.42},${y - 40} Q${x + w * 0.62},${y - 260} ${x + w},${y - 30} L${x + w},${y + 300} L${x},${y + 300} Z`} fill={c[0]} /><path d={`M${x},${y + 60} Q${x + w * 0.35},${y - 120} ${x + w * 0.7},${y + 40} T${x + w},${y + 20} L${x + w},${y + 300} L${x},${y + 300} Z`} fill={c[1]} /></g>;
/** other students seated at desks (exam hall), drawn smaller behind Hind */
const Students: React.FC<{t: number}> = ({t}) => <g>{([['hhSt1', -560], ['hhSt2', -20], ['hhSt3', 1100], ['hhSt4', 1640]] as const).map(([w, x], i) => <g key={w}>
	<FrontChair w={w} x={x} y={1250} s={0.72} c="#4b7a5c" />
	<Z who={w} id={'st' + i} t={t} x={x} y={1250} s={0.72} sit="chair" part="body" look={[0, 0.5]} breathe={0.5} seed={i * 13} />
	<Z who={w} id={'sta' + i} t={t} x={x} y={1250} s={0.72} sit="chair" part="arms" armL={[5, -14]} armR={[5, -14]} look={[0, 0.5]} breathe={0.5} seed={i * 13} />
	<ExamDesk x={x} y={1250} w={520} s={0.72} /></g>)}</g>;
const DOCX = 420, PATX = -260;
const DocSeat: React.FC<{t: number; id: string; c?: Partial<React.ComponentProps<typeof Z>>}> = ({t, id, c = {}}) => (<g>
	<Chair x={DOCX} c="#3a3f4e" s={1.05} />
	<Ch w="doc" t={t} id={id} x={DOCX} sit="chair" part="body" turn={-0.35} look={[-0.5, 0.1]} {...c} />
	<Ch w="doc" t={t} id={id + 'a'} x={DOCX} sit="chair" part="arms" turn={-0.35} armL={[6, -12]} armR={[6, -12]} {...c} />
	<DocDesk x={DOCX} />
</g>);
const PatSeat: React.FC<{t: number; id: string; c?: Partial<React.ComponentProps<typeof Z>>}> = ({t, id, c = {}}) => (<g>
	<Chair x={PATX} c="#3d6f9a" />
	<Ch w="hind" t={t} id={id} x={PATX} sit="chair" turn={0.55} look={[0.6, 0]} lid={0.4} brows={-0.45} mouth="flat" {...c} />
</g>);
const ClinicWide: React.FC<{t: number; hind?: Partial<React.ComponentProps<typeof Z>> | null; doc?: Partial<React.ComponentProps<typeof Z>>; extra?: React.ReactNode}> = ({t, hind = {}, doc = {}, extra}) => (<g>
	<Clinic t={t} /><DocSeat t={t} id="dk" c={doc} />{hind && <PatSeat t={t} id="pk" c={hind} />}{extra}</g>);
/** seated in the car: passenger Hind (left, x 100), driver Huda (right, x 980) */
const CarIn: React.FC<{t: number; h?: Partial<React.ComponentProps<typeof Z>>; u?: Partial<React.ComponentProps<typeof Z>>; dusk?: number; mem?: number}> = ({t, h = {}, u = {}, dusk = 0}) => (<CarFront t={t} dusk={dusk}>
	<Ch w="hind" t={t} id="ch" x={100} y={1640} s={1.12} sit="chair" turn={0.15} look={[0.2, 0]} lid={0.35} brows={-0.3} mouth="flat" armL={[8, -30]} armR={[8, -30]} {...h} />
	<Ch w="huda" t={t} id="cu" x={980} y={1640} s={1.12} sit="chair" turn={-0.1} look={[0, 0]} reachL={[1120, 1290]} reachR={[840, 1300]} {...u} />
</CarFront>);
const CAR_H = {fx: 100, fy: 1000, z: 2.0}, CAR_U = {fx: 980, fy: 990, z: 2.0}, CAR_W = {fx: 540, fy: 1100, z: 0.82};
const HouseExt: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={-1900} y={-800} width={4900} height={3000} fill="#f2b48a" /><rect x={-1900} y={-800} width={4900} height={3000} fill="#f9dcb0" opacity={0.5} />
	<Hills x={-1900} y={900} w={4900} c={['#b6a6a0', '#a8978f']} />
	<rect x={-1900} y={1100} width={4900} height={1400} fill="#c9b79a" />
	<g><rect x={-200} y={460} width={1500} height={760} fill="#efdcc0" /><path d="M-260,470 L550,160 L1360,470 Z" fill="#b5654e" />
		<rect x={420} y={820} width={240} height={400} rx={10} fill="#8a5d3c" /><circle cx={630} cy={1030} r={10} fill="#d9b870" />
		{[-60, 900].map((x) => <g key={x}><rect x={x} y={640} width={260} height={240} rx={8} fill="#ffd98a" /><rect x={x + 126} y={640} width={8} height={240} fill="#efdcc0" /><rect x={x} y={756} width={260} height={8} fill="#efdcc0" /></g>)}</g>
	<Tree x={-700} y={1200} t={t} s={1.1} /><Tree x={1800} y={1220} t={t} s={1.2} />
	<g transform="translate(1500,1320)"><rect x={-300} y={-200} width={600} height={150} rx={40} fill="#4f6f88" /><path d="M-180,-200 L-120,-300 L140,-300 L200,-200 Z" fill="#4f6f88" /><path d="M-150,-205 L-105,-280 L0,-280 L0,-205 Z M20,-205 L20,-280 L125,-280 L170,-205 Z" fill="#cfe6f6" />
		<circle cx={-170} cy={-50} r={60} fill="#2a2a2e" /><circle cx={170} cy={-50} r={60} fill="#2a2a2e" /></g>
</g>);
const CarSide: React.FC<{x: number; y?: number}> = ({x, y = 1440}) => (<g transform={`translate(${x},${y})`}><rect x={-420} y={-280} width={840} height={200} rx={50} fill="#4f6f88" /><path d="M-260,-280 L-170,-420 L200,-420 L290,-280 Z" fill="#4f6f88" /><path d="M-220,-285 L-150,-395 L0,-395 L0,-285 Z M24,-285 L24,-395 L175,-395 L240,-285 Z" fill="#cfe6f6" />
	<circle cx={-240} cy={-70} r={80} fill="#2a2a2e" /><circle cx={240} cy={-70} r={80} fill="#2a2a2e" /><circle cx={-240} cy={-70} r={34} fill="#9a9aa0" /><circle cx={240} cy={-70} r={34} fill="#9a9aa0" /></g>);
const HALL_W = {fx: 1100, fy: 960, z: 0.95};
const handsIn = (a: number) => (t: number, lt: number) => <Cam fx={540} fy={1000} z={1.1}><Hands t={t} grip={k(lt, 0.1, 0.9)} /><Warm a={0.6} /></Cam>;

/* ---------------- EP2: 84.1 → 161.9 ---------------- */
const ep2: Item[] = [
	[CUT_[1], (t, lt) => <Cam {...pan({fx: 540, fy: 900, z: 1}, {fx: 540, fy: 860, z: 1.1}, lt, 0, 2)}><Corridor t={t} />
		{(['hind', 'huda'] as const).map((w, i) => {const d = k(lt, 0, 2.1), s = L(0.34, 0.5, d); return <Ch key={w} w={w} t={t} id={'cr' + w} x={540 + (i ? 80 : -80) * s / 0.4} y={L(1140, 1290, d)} s={s} walk={lt * 1.3 + i * 0.5} walkAmt={0.6} look={[i ? -0.3 : 0.2, 0.1]} lid={i ? 0 : 0.4} />;})}</Cam>, 0.4],
	[sa(15) - 0.1, (t, lt) => <Cam {...pan({fx: 900, fy: 960, z: 1.05}, {fx: 1250, fy: 940, z: 1.1}, lt, 0, 4.8)}><Hall t={t} />
		<Ch w="hind" t={t} id="w15" x={L(600, 1060, k(lt, 0, 4.6))} turn={0.6} walk={lt * 1.1} walkAmt={0.8} walkFree tilt={sway(t, 0.3)} lid={0.45} brows={-0.5} mouth="flat" />
		<Ch w="huda" t={t} id="u15" x={L(820, 1290, k(lt, 0, 4.6))} turn={-0.2} walk={lt * 1.1 + 0.5} walkAmt={0.8} walkFree look={[-0.5, 0]} brows={-0.35} reachL={[L(700, 1160, k(lt, 0, 4.6)), 1020]} /></Cam>],
	[sa(16) - 0.15, (t, lt) => <Cam {...pan({fx: 1500, fy: 860, z: 1.4}, {fx: 1560, fy: 800, z: 1.55}, lt, 0, 1.6)}><Hall t={t} />
		<Ch w="hind" t={t} id="w16" x={1130} turn={0.6} look={[0.6, -0.3]} lid={0.4} brows={-0.5} mouth="flat" />
		<Ch w="huda" t={t} id="u16" x={1340} turn={0.3} look={[0.4, -0.2]} brows={-0.3} /></Cam>],
	[sa(17) - 0.1, (t, lt) => <Cam {...MS('huda', 1300, 1, F, 1.3)}><Hall t={t} clinic={k(lt, 1.2, 1.8)} />
		<Ch w="hind" t={t} id="w17" x={L(1180, 1430, k(lt, 0.6, 1.9))} turn={0.6} walk={lt * 1.2} walkAmt={k(lt, 0.5, 1)} walkFree lid={0.4} brows={-0.4} />
		<Ch w="huda" t={t} id="u17" x={1240} turn={0.4} look={[0.5, 0]} brows={-0.35} mouth="soft" armR={[14, -40]} /></Cam>],
	[sa(18) - 0.15, (t, lt) => <Cam {...pan({fx: 1560, fy: 900, z: 1.3}, {fx: 1600, fy: 880, z: 1.45}, lt, 0, 1.6)}><Hall t={t} clinic={L(0.6, 0.6 - 0.6 * k(lt, 0.9, 1.5), 1)} />
		<Ch w="hind" t={t} id="w18" x={L(1480, 1640, k(lt, 0, 1.2))} turn={0.8} walk={lt * 1.2} walkAmt={1 - k(lt, 1, 1.3)} walkFree opacity={1 - k(lt, 0.7, 1.1)} lid={0.4} /></Cam>],
	[sa(19) - 0.3, (t, lt) => <Cam {...pan({fx: 1400, fy: 900, z: 1.1}, {fx: 1520, fy: 760, z: 1.6}, lt, 0, 8.4)}><Hall t={t} />
		<Chair x={1250} c="#3d6f9a" s={0.95} flip />
		<Ch w="huda" t={t} id="u19" x={1250} sit="chair" turn={0.5} look={[0.7, -0.2]} brows={-0.5} mouth="flat" reachL={[1320, 1180]} reachR={[1180, 1190]} />
		<Grade c="#3a3048" a={0.18 * k(lt, 4, 8)} /></Cam>],
	[sa(21) - 0.05, (t, lt) => <Cam {...pan({fx: 150, fy: 960, z: 0.95}, {fx: 120, fy: 930, z: 1.0}, lt, 0, 2.7)}><ClinicWide t={t} hind={null} doc={{look: [-0.6, 0], mouth: 'flat'}} />
		<Ch w="hind" t={t} id="w21" x={L(-700, -360, k(lt, 0, 2.4))} turn={0.6} walk={lt * 1.1} walkAmt={1 - k(lt, 2.2, 2.5)} walkFree lid={0.45} brows={-0.4} mouth="flat" /></Cam>],
	[sa(22) - 0.1, (t, lt) => <Cam {...pan({fx: 60, fy: 940, z: 1.1}, {fx: 40, fy: 900, z: 1.25}, lt, 0, 3.8)}><ClinicWide t={t} hind={{mouth: lt > 1.6 ? 'talk' : 'flat', talk: lt > 1.6 ? 0.3 + Math.sin(lt * 9) * 0.15 : 0, armR: FOREHEAD_R}} /></Cam>],
	[sa(23) - 0.1, (t, lt) => <Cam {...CU('doc', DOCX, 1, F + 230, 2.3)}><ClinicWide t={t} doc={{brows: 0.2, look: [-0.6, 0.05]}} /></Cam>],
	[sa(24), (t, lt) => <Cam {...pan(CU('hind', PATX, 1, F + 230, 2.3), CU('hind', PATX, 1, F + 230, 2.6), lt, 0, 7)}><ClinicWide t={t} hind={{brows: -0.55, lid: 0.45, armR: lt > 3 ? FOREHEAD_R : [8, -10]}} /></Cam>],
	[sa(26) - 0.15, (t, lt) => <Cam {...CU('doc', DOCX, 1, F + 230, 2.2)}><ClinicWide t={t} doc={{brows: 0.1, look: [-0.6, 0.1], armR: lt > 2.4 ? [-30, -70] : undefined}} /></Cam>],
	[sa(27) - 0.1, (t, lt) => <Cam {...CU('hind', PATX, 1, F + 230, 2.4)}><ClinicWide t={t} hind={{brows: lt < 1.6 ? -0.75 : -0.4, lid: lt < 1.6 ? -0.2 : 0.4, mouth: lt > 2 ? 'open' : 'flat', armL: lt > 2 ? [-20, -150] : [8, -10], tilt: lt > 2 ? Math.sin(lt * 14) * 2 : 0}} /></Cam>],
	[sa(28), (t, lt) => <Cam {...pan({fx: 80, fy: 920, z: 1.2}, CU('doc', DOCX, 1, F + 230, 2.5), lt, 3.9, 4.6)}><ClinicWide t={t} doc={{look: [-0.6, 0], armL: lt > 2.5 ? [40, -80] : undefined, brows: 0.25}} hind={{brows: -0.5, lid: 0.35}} /></Cam>],
	[sa(30) - 0.2, (t, lt) => <Cam {...pan({fx: 1200, fy: 900, z: 1.2}, {fx: 1220, fy: 860, z: 1.35}, lt, 0, 4)}><Hall t={t} />
		<Ch w="hind" t={t} id="w30" x={1080} turn={0.5} look={[0.4, 0.4]} lid={0.45} brows={-0.65} tear={0.8} mouth="sad" />
		<Ch w="huda" t={t} id="u30" x={1330} turn={-0.45} look={[-0.5, 0.1]} brows={0.35} reachR={[1160, 1080]} /></Cam>],
	[sa(31) - 0.1, (t, lt) => <Cam {...CU('hind', 1080)}><Hall t={t} />
		<Ch w="hind" t={t} id="w31" x={1080} turn={0.4} look={[0.5, 0.1]} lid={0.35} brows={-0.7} tear={0.8} mouth="sad" armL={lt < 1 ? [-30, -140] : [8, -10]} /></Cam>],
	[sa(33) - 0.2, (t, lt) => <Cam {...pan(CU('huda', 1330, 1, F, 2.3), CU('huda', 1330, 1, F, 2.6), lt, 0, 5)}><Hall t={t} />
		<Ch w="huda" t={t} id="u33" x={1330} turn={-0.3} look={[-0.2, 0]} brows={0.85} mouth="frown" lid={0.1} armL={[20, -60]} armR={[20, -60]} /></Cam>],
	[sa(35) - 0.15, (t, lt) => <Cam {...CU('hind', 1080, 1, F, 2.5)}><Hall t={t} /><Ch w="hind" t={t} id="w35" x={1080} turn={0.2} look={[0, 0.7]} lid={0.5} brows={-0.7} tear={0.6} mouth="sad" tilt={-5} /><Cold a={0.25} /></Cam>],
	[sa(36) - 0.1, (t, lt) => <Cam {...pan({fx: 900, fy: 980, z: 1.1}, {fx: 760, fy: 1000, z: 1.25}, lt, 0, 3.4)}><Hall t={t} />
		<Ch w="hind" t={t} id="w36" x={L(760, 540, k(lt, 0, 2))} sit={lt > 2 ? 'chair' : undefined} turn={0.3} tilt={sway(t, 0.4)} lid={0.55} brows={-0.6} mouth="flat" armR={lt < 2 ? [-20, -70] : undefined} />
		<Ch w="huda" t={t} id="u36" x={1120} turn={-0.4} look={[-0.6, 0.3]} brows={-0.3} /></Cam>],
	[sa(37) - 0.1, (t, lt) => <Cam {...pan({fx: 720, fy: 920, z: 1.35}, {fx: 760, fy: 880, z: 1.5}, lt, 0, 3.6)}><Hall t={t} />
		<Ch w="hind" t={t} id="w37" x={540} sit="chair" turn={0.4} look={[0.6, -0.4]} lid={0.45} brows={-0.55} mouth="flat" />
		<Ch w="huda" t={t} id="u37" x={850} turn={-0.5} look={[-0.7, 0.4]} brows={0.25} lean={6} armR={[30, -50]} /></Cam>],
	[sa(38), (t, lt) => <Cam {...pan(CU('hind', 540, 1, F + 230, 2.3), CU('hind', 540, 1, F + 230, 2.55), lt, 0, 3.2)}><Hall t={t} />
		<Ch w="hind" t={t} id="w38" x={540} sit="chair" turn={0.35} look={[L(0, 0.6, k(lt, 1.6, 2.4)), L(0.6, -0.3, k(lt, 1.6, 2.4))]} lid={0.4} brows={-0.5} mouth={lt > 2.5 ? 'soft' : 'flat'} tilt={lt > 2.4 ? Math.sin((lt - 2.4) * 8) * 4 * (1 - k(lt, 2.8, 3.2)) : 0} /></Cam>],
];
/* ---------------- EP3: 161.9 → 233.5 ---------------- */
const ep3: Item[] = [
	[CUT_[2], (t, lt) => <Cam {...pan({fx: 1100, fy: 940, z: 1.0}, {fx: 1450, fy: 900, z: 1.15}, lt, 0, 3.8)}><Hall t={t} clinic={k(lt, 2.4, 3.0) * (1 - k(lt, 3.5, 3.9))} />
		<Chair x={540} c="#3d6f9a" s={0.95} flip /><Ch w="hind" t={t} id="w39" x={540} sit="chair" turn={0.5} look={[0.6, -0.2]} lid={0.45} brows={-0.5} />
		<Ch w="huda" t={t} id="u39" x={L(900, 1620, k(lt, 0, 3.4))} turn={0.7} walk={lt * 1.3} walkAmt={1 - k(lt, 3.3, 3.6)} walkFree brows={0.4} opacity={1 - k(lt, 3.4, 3.8)} /></Cam>],
	[sa(41) - 0.05, (t, lt) => <Cam {...pan({fx: 160, fy: 920, z: 1.1}, {fx: 220, fy: 880, z: 1.2}, lt, 0, 3.4)}><ClinicWide t={t} hind={null} doc={{look: [-0.6, -0.15]}} />
		<Ch w="huda" t={t} id="u41" x={-80} turn={0.55} look={[0.6, 0.1]} brows={-0.3} armL={lt > 1 ? [40, -40] : undefined} /></Cam>],
	[sa(42) - 0.1, (t, lt) => <Cam {...pan(CU('huda', -80, 1, F, 2.2), CU('huda', -80, 1, F, 2.5), lt, 0, 5.6)}><ClinicWide t={t} hind={null} />
		<Ch w="huda" t={t} id="u42" x={-80} turn={0.5} look={[0.6, 0.15]} brows={-0.45} armL={[50, -60 + Math.sin(lt * 3) * 15]} /></Cam>],
	[sa(43) - 0.1, (t, lt) => <Cam {...CU('doc', DOCX, 1, F + 230, 2.3)}><ClinicWide t={t} hind={null} doc={{look: [L(-0.6, 0, k(lt, 3.2, 3.8)), L(0, 0.6, k(lt, 3.2, 3.8))], brows: 0.35, armL: lt > 2 ? [50, -90] : undefined}} /></Cam>],
	[sa(45) - 0.1, (t, lt) => <Cam {...pan(CU('huda', -80, 1, F, 2.4), CU('huda', -80, 1, F, 2.8), lt, 0, 2)}><ClinicWide t={t} hind={null} />
		<Ch w="huda" t={t} id="u45" x={-80} turn={0.5} look={[0.6, 0.1]} brows={L(0.2, 0.9, k(lt, 0.2, 1.6))} mouth="frown" /></Cam>],
	[sa(46) - 0.1, (t, lt) => <g><Cam {...pan(CU('hind', 520, 1, F, 2.3), CU('hind', 520, 1, F, 2.5), lt, 0, 2.3)}><Room t={t} m="morning" /><Ch w="hind" t={t} id="m46" x={520} pale={1} lid={0.5} brows={-0.55} mouth="flat" tilt={-4} /><Memory a={0.8} /></Cam><MemEdge /></g>],
	[sa(47), (t, lt) => <g><Cam {...pan({fx: 900, fy: 960, z: 1.1}, {fx: 1100, fy: 940, z: 1.15}, lt, 0, 2.9)}><Hall t={t} /><Ch w="hind" t={t} id="m47" x={L(820, 1080, k(lt, 0, 2.8))} turn={0.6} walk={lt * 0.9} walkAmt={0.6} walkFree tilt={sway(t, 0.5)} lid={0.5} brows={-0.55} armR={[40, -40]} /><Memory a={0.8} /></Cam><MemEdge /></g>],
	[sa(48) - 0.1, (t, lt) => <g><Cam {...pan(CU('hind', 1080, 1, F, 2.8), CU('hind', 1080, 1, F, 3.2), lt, 0, 2.8)}><Hall t={t} /><Ch w="hind" t={t} id="m48" x={1080} turn={0.3} look={[0.3, 0.5]} lid={0.4} brows={-0.7} tear={L(0.3, 1, k(lt, 0, 1.5))} armL={lt > 1.6 ? [-30, -140] : [8, -10]} mouth="sad" /><Memory a={0.8} /></Cam><MemEdge /></g>],
	[sa(49) - 0.1, (t, lt) => <Cam {...pan(CU('huda', -80, 1, F, 2.5), MS('huda', -40, 1, F, 1.5), lt, 3.9, 4.6)}><ClinicWide t={t} hind={null} />
		<Ch w="huda" t={t} id="u49" x={-80} turn={0.5} look={[0.6, 0.1]} brows={0.9} mouth="frown" armL={lt > 1.2 ? [60 + Math.sin(lt * 4) * 10, -70] : undefined} armR={lt > 5 ? [30, -100] : undefined} /></Cam>],
	[sa(51) - 0.1, (t, lt) => <Cam {...pan({fx: 160, fy: 920, z: 1.2}, {fx: 120, fy: 900, z: 1.3}, lt, 0, 5.8)}><ClinicWide t={t} hind={null} doc={{look: [-0.6, -0.1], brows: 0.3}} />
		<Ch w="huda" t={t} id="u51" x={-80} turn={0.55} look={[0.6, 0.1]} brows={0.85} mouth="frown" armL={[50 + Math.sin(lt * 3) * 15, -60]} /></Cam>],
	[sa(54), (t, lt) => <Cam {...CU('doc', DOCX, 1, F + 230, 2.4)}><ClinicWide t={t} hind={null} doc={{look: [-0.5, 0], brows: 0.45, mouth: 'flat', tilt: Math.sin(lt * 5) * 4 * (1 - k(lt, 1.4, 2))}} /></Cam>],
	[sa(55) - 0.04, (t, lt) => <Cam {...pan(CU('huda', -80, 1, F, 2.5), CU('huda', -80, 1, F, 2.3), lt, 0, 3.4)}><ClinicWide t={t} hind={null} />
		<Ch w="huda" t={t} id="u55" x={-80} turn={0.45} look={[0.4, 0.4]} brows={L(0.6, -0.2, k(lt, 0.4, 1.8))} lid={L(0, 0.6, k(lt, 0.6, 1.6))} mouth="flat" /></Cam>],
	[sa(56) - 0.2, (t, lt) => <Cam {...pan({fx: 1300, fy: 940, z: 1.1}, {fx: 1300, fy: 940, z: 1.1}, lt, 0, 1)} rot={lt > 2.1 && lt < 2.5 ? Math.sin(lt * 60) * 0.8 : 0}><Hall t={t} clinic={k(lt, 0, 0.4) * (1 - k(lt, 1.8, 2.15))} />
		<Chair x={540} c="#3d6f9a" s={0.95} flip /><Ch w="hind" t={t} id="w56" x={540} sit="chair" turn={0.5} look={[0.7, -0.2]} lid={0.4} brows={-0.5} />
		<Ch w="huda" t={t} id="u56" x={L(1640, 1250, k(lt, 0.2, 2.2))} turn={-0.7} walk={lt * 1.4} walkAmt={1 - k(lt, 2.1, 2.4)} walkFree brows={0.8} mouth="frown" opacity={k(lt, 0, 0.4)} /></Cam>],
	[sa(58) - 0.2, (t, lt) => <Cam {...pan({fx: 800, fy: 900, z: 1.3}, CU('hind', 760, 1, F, 2.4), lt, 3.0, 4.2)}><Hall t={t} />
		<Ch w="hind" t={t} id="w58" x={760} turn={0.5} look={[0.6, 0]} lid={L(0.4, 0.2, k(lt, 2.6, 3))} brows={lt > 3 ? -0.75 : -0.45} mouth={lt > 3.5 ? 'sad' : 'flat'} />
		<Ch w="huda" t={t} id="u58" x={L(1350, 1040, k(lt, 0, 2.6))} turn={-0.6} walk={lt * 1.3} walkAmt={1 - k(lt, 2.4, 2.7)} walkFree brows={-0.3} look={[-0.6, 0.1]} /></Cam>],
	[sa(60) - 0.2, (t, lt) => lt < 2.2 ? <Cam fx={540} fy={1000} z={1.1}><Hands t={t} grip={k(lt, 0.1, 1)} /><Warm a={0.6} /></Cam>
		: <Cam {...pan({fx: 900, fy: 900, z: 1.3}, {fx: 900, fy: 860, z: 1.4}, lt, 2.2, 4.6)}><Hall t={t} />
			<Ch w="hind" t={t} id="w60" x={760} turn={0.5} look={[0.6, 0]} lid={0.4} brows={-0.6} tear={0.4} mouth="sad" />
			<Ch w="huda" t={t} id="u60" x={1040} turn={-0.5} look={[-0.6, 0.1]} brows={-0.35} reachR={[860, 1080]} /></Cam>],
	[sa(62) - 0.2, (t, lt) => lt < 2.6 ? <Cam {...CU('hind', 760, 1, F, 2.4)}><Hall t={t} /><Ch w="hind" t={t} id="w62" x={760} turn={L(0.5, -0.6, k(lt, 0.4, 1.4))} look={[L(0.6, -0.7, k(lt, 0.4, 1.4)), L(0.3, -0.1, k(lt, 0.2, 1))]} lid={0.35} brows={-0.4} /></Cam>
		: <Cam {...pan({fx: -500, fy: 900, z: 1.05}, {fx: -700, fy: 860, z: 1.25}, lt, 2.6, 4.7)}><Hall t={t} /></Cam>],
	[sa(63) - 0.1, (t, lt) => <Cam {...pan(CU('hind', 760, 1, F, 2.3), CU('hind', 760, 1, F, 2.75), lt, 0, 4.4)}><Hall t={t} />
		<Ch w="hind" t={t} id="w63" x={760} turn={0.3} look={[0.4, 0]} lid={0.25} brows={-0.2} mouth="flat" /></Cam>],
];
/* ---------------- EP4: 233.5 → 317.2 ---------------- */
const ep4: Item[] = [
	[CUT_[3], (t, lt) => <Cam {...pan(CU('huda', 1040, 1, F, 2.2), CU('huda', 1040, 1, F, 2.6), lt, 0, 3.6)}><Hall t={t} />
		<Ch w="huda" t={t} id="u65" x={1040} turn={-0.4} look={[-0.6, 0]} brows={-0.8} lid={-0.25} mouth="open" /></Cam>],
	[sa(66) - 0.2, (t, lt) => <Cam {...pan({fx: 900, fy: 880, z: 1.35}, {fx: 940, fy: 860, z: 1.45}, lt, 0, 6)}><Hall t={t} />
		<Ch w="hind" t={t} id="w66" x={760} turn={0.5} look={[0.6, 0]} lid={0.35} brows={-0.3} />
		<Ch w="huda" t={t} id="u66" x={1040} turn={-0.5} look={[-0.6, 0.1]} brows={-0.6} armL={[40, -60 + Math.sin(lt * 3) * 12]} /></Cam>],
	[sa(68) - 0.15, (t, lt) => <Cam {...CU('hind', 760, 1, F, 2.5)}><Hall t={t} /><Ch w="hind" t={t} id="w68" x={760} turn={0.4} look={[0.6, 0]} lid={0.3} brows={-0.35} /></Cam>],
	[sa(69) - 0.15, (t, lt) => <Cam {...pan({fx: 900, fy: 880, z: 1.35}, CU('huda', 1040, 1, F, 2.3), lt, 2.6, 3.2)}><Hall t={t} />
		<Ch w="hind" t={t} id="w69" x={760} turn={0.5} look={[0.6, 0]} lid={0.35} brows={-0.3} />
		<Ch w="huda" t={t} id="u69" x={1040} turn={-0.5} look={[-0.6, 0.1]} brows={-0.75} reachR={[830, 1060]} mouth="sad" /></Cam>],
	[sa(71) - 0.2, (t, lt) => <Cam {...pan(CU('hind', 760, 1, F, 2.2), CU('hind', 760, 1, F, 2.9), lt, 0, 6.4)}><Hall t={t} />
		<Ch w="hind" t={t} id="w71" x={760} turn={0.3} look={[0.3, -0.05]} lid={0.25} brows={-0.15} mouth="flat" /></Cam>],
	[sa(74) - 0.2, (t, lt) => <Cam {...pan({fx: 560, fy: 960, z: 0.85}, {fx: 420, fy: 940, z: 0.9}, lt, 0, 5)}><Hall t={t} />
		<Ch w="hind" t={t} id="w74" x={760} turn={-0.5} look={[-0.7, -0.1]} lid={0.3} brows={-0.2} />
		<Ch w="huda" t={t} id="u74" x={1040} turn={-0.5} look={[-0.6, 0.1]} brows={-0.5} /></Cam>],
	[sa(75) - 0.1, (t, lt) => lt < 3.6 ? <Cam fx={540} fy={1000} z={1.1}><Hands t={t} grip={k(lt, 0.4, 1.6)} /><Warm a={0.6} /></Cam>
		: <Cam {...CU('hind', 760, 1, F, 2.5)}><Hall t={t} /><Ch w="hind" t={t} id="w75" x={760} turn={0.45} look={[0.6, -0.05]} lid={0.3} brows={-0.55} /></Cam>],
	[sa(77) - 0.15, (t, lt) => <Cam {...CU('huda', 1040, 1, F, 2.5)}><Hall t={t} /><Ch w="huda" t={t} id="u77" x={1040} turn={-0.45} look={[-0.6, 0.05]} brows={-0.5} /></Cam>, 0],
	[sa(78), (t, lt) => <Cam {...pan(CU('hind', 760, 1, F, 2.4), CU('hind', 760, 1, F, 2.7), lt, 0, 5.5)}><Hall t={t} /><Ch w="hind" t={t} id="w78" x={760} turn={0.45} look={[0.6, -0.05]} lid={0.3} brows={-0.6} tear={0.3} /></Cam>, 0],
	[sa(80) - 0.1, (t, lt) => lt < 3.4 ? <Cam {...pan(CU('huda', 1040, 1, F, 2.4), CU('huda', 1040, 1, F, 2.8), lt, 0, 3.4)}><Hall t={t} /><Ch w="huda" t={t} id="u80" x={1040} turn={-0.45} look={[-0.6, 0.1]} brows={-0.55} mouth="flat" /></Cam>
		: <Cam fx={540} fy={1000} z={1.2}><Hands t={t} grip={1} /><Warm a={0.7} /></Cam>],
	[sa(83) - 0.08, (t, lt) => <Cam {...pan(CU('huda', 1040, 1, F, 2.5), CU('huda', 1040, 1, F, 2.7), lt, 0, 2)}><Hall t={t} /><Ch w="huda" t={t} id="u83" x={1040} turn={-0.45} look={[-0.6, 0.1]} brows={-0.1} mouth="smile" /><Warm a={0.5} /></Cam>, 0],
	[sa(85) - 0.15, (t, lt) => <Cam {...pan({fx: 300, fy: 960, z: 1.0}, {fx: -300, fy: 920, z: 1.1}, lt, 0, 5.5)}><Hall t={t} />
		<Ch w="hind" t={t} id="w85" x={L(760, -420, k(lt, 0, 2.9))} turn={-0.6} walk={lt * 1.1} walkAmt={1 - k(lt, 2.8, 3.1)} walkFree lid={0.35} brows={-0.3} mouth="flat" breathe={lt > 3.2 ? 2.2 : 0.6} />
		<Ch w="huda" t={t} id="u85" x={L(1040, -160, k(lt, 0, 2.9))} turn={-0.6} walk={lt * 1.1 + 0.4} walkAmt={1 - k(lt, 2.8, 3.1)} walkFree look={[-0.6, 0]} brows={-0.25} /></Cam>],
	[sa(87) - 0.2, (t, lt) => <Cam {...pan({fx: -300, fy: 880, z: 1.35}, {fx: -300, fy: 850, z: 1.5}, lt, 0, 4)}><Hall t={t} />
		<Ch w="hind" t={t} id="w87" x={-420} turn={0.5} look={[0.6, 0]} lid={0.3} brows={-0.25} mouth={lt > 2.2 ? 'soft' : 'flat'} />
		<Ch w="huda" t={t} id="u87" x={-160} turn={-0.5} look={[-0.6, 0.25]} brows={-0.1} mouth={lt > 2 ? 'smile' : 'soft'} reachR={[L(-380, -350, Math.sin(lt * 3) * 0.5 + 0.5), L(1000, 920, k(lt, 0, 2))]} reachL={lt < 2 ? [-330, 1010] : undefined} /></Cam>],
	[sa(89) - 0.1, (t, lt) => <Cam {...pan({fx: -500, fy: 900, z: 1.15}, {fx: -540, fy: 900, z: 1.2}, lt, 0, 2.6)}><Hall t={t} exam={k(lt, 0, 0.5) * (1 - k(lt, 1.6, 2.2))} />
		<Ch w="hind" t={t} id="w89" x={L(-420, -720, k(lt, 0, 1.2))} turn={-0.8} walk={lt * 1.2} walkAmt={1} walkFree opacity={1 - k(lt, 0.9, 1.3)} />
		<Ch w="huda" t={t} id="u89" x={-160} turn={-0.4} look={[-0.6, 0]} brows={-0.35} /></Cam>],
	[sa(91) - 0.2, (t, lt) => <Cam {...pan({fx: 540, fy: 1000, z: 0.9}, {fx: 540, fy: 980, z: 1.0}, lt, 0, 4)}><ExamHall t={t} clockH={9} />
		<Students t={t} />
		<Ch w="hind" t={t} id="w91" x={L(-300, 540, k(lt, 0, 1.4))} turn={lt < 1.4 ? 0.7 : 0} walk={lt * 1.2} walkAmt={1 - k(lt, 1.2, 1.5)} walkFree opacity={lt < 1.6 ? 1 : 0} />
		{lt >= 1.6 && <DeskSeat chair w="hind" t={t} id="d91" x={540} c={{look: [0, 0.4], lid: 0.35, brows: -0.3}} />}
		{lt < 1.6 && <ExamDesk x={540} w={560} />}</Cam>],
	[sa(93), (t, lt) => <Cam {...pan({fx: 700, fy: 960, z: 0.95}, {fx: 560, fy: 960, z: 1.05}, lt, 0, 3.5)}><ExamHall t={t} />
		<Students t={t} />
		<DeskSeat chair w="hind" t={t} id="d93" x={540} c={{look: [0.4, 0], lid: 0.35, brows: -0.3}} />
		<Ch w="proc" t={t} id="pr93" x={L(1500, 820, k(lt, 0, 3.2))} turn={-0.6} walk={lt * 1.1} walkAmt={1 - k(lt, 3, 3.4)} walkFree reachR={[L(1400, 760, k(lt, 0, 3.2)) - 40, 1040]} itemR={<rect x={-50} y={-30} width={100} height={70} fill="#fdfbf6" stroke="#c8c0b0" />} /></Cam>],
	[sa(94) - 0.1, (t, lt) => <Cam {...MS('hind', 600, 1, F + 230, 1.6)}><ExamHall t={t} /><Students t={t} />
		<DeskSeat chair w="hind" t={t} id="d94" x={540} items={<rect x={460} y={F - 534} width={150} height={18} fill="#fdfbf6" opacity={k(lt, 0.9, 1.1)} />} c={{look: [0.3, 0.4], lid: 0.35, brows: -0.25}} />
		<Ch w="proc" t={t} id="pr94" x={820} turn={-0.6} reachR={[L(760, 560, k(lt, 0.2, 1)), L(1040, 925, k(lt, 0.2, 1))]} /></Cam>],
	[sa(95) - 0.1, (t, lt) => <Cam {...pan({fx: 540, fy: 980, z: 1.0}, {fx: 540, fy: 760, z: 1.35}, lt, 0, 4.2)}><PaperClose t={t} /></Cam>],
	[sa(97) - 0.1, (t, lt) => <Dizzy t={t} a={k(lt, 0.3, 2)}><Cam {...pan({fx: 540, fy: 760, z: 1.35}, {fx: 540, fy: 780, z: 1.6}, lt, 0, 4)} rot={sway(t, k(lt, 0.4, 3))}><PaperClose t={t} swim={k(lt, 0.3, 2.5)} /></Cam></Dizzy>],
];
/* ---------------- EP5: 317.2 → 400.3 ---------------- */
const ep5: Item[] = [
	[CUT_[4], (t, lt) => <Cam {...pan({fx: 540, fy: 1000, z: 0.95}, MS('hind', 540, 1, F + 230, 1.5), lt, 0, 5.5)}><ExamHall t={t} clockH={9.4} /><Students t={t} />
		<DeskSeat chair w="hind" t={t} id="d98" x={540} items={<><rect x={460} y={F - 534} width={150} height={18} fill="#fdfbf6" /></>} c={{look: [0, 0.5], lid: 0.4, brows: -0.4, itemR: <rect x={-4} y={-40} width={8} height={70} fill="#2a4a8a" />}} /></Cam>],
	[sa(100) - 0.1, (t, lt) => <Dizzy t={t} a={0.7}><Cam {...CU('hind', 540, 1, F + 230, 2.4)} rot={sway(t, 0.6)}><ExamHall t={t} />
		<DeskSeat chair w="hind" t={t} id="d100" x={540} c={{look: [0, 0.4], lid: 0.55, brows: -0.6, tilt: sway(t, 1.2), mouth: 'sad'}} /></Cam></Dizzy>],
	[sa(101) - 0.1, (t, lt) => lt < 3 ? <Cam {...pan({fx: 540, fy: 760, z: 1.35}, {fx: 540, fy: 640, z: 1.5}, lt, 0, 3)}><PaperClose t={t} /></Cam>
		: <Cam {...CU('hind', 540, 1, F + 230, 2.5)}><ExamHall t={t} /><DeskSeat chair w="hind" t={t} id="d101" x={540} c={{look: [0.4, -0.3], lid: 0.4, brows: -0.5, mouth: 'flat'}} /></Cam>],
	[sa(103), (t, lt) => <Dizzy t={t} a={0.8}><Cam {...CU('hind', 540, 1, F + 230, 2.6)}><ExamHall t={t} /><DeskSeat chair w="hind" t={t} id="d103" x={540} c={{look: [0, 0.3], lid: 0.55, brows: -0.65, tilt: sway(t, 0.8)}} /></Cam></Dizzy>],
	[sa(104) - 0.1, (t, lt) => <Cam {...pan(MS('hind', 540, 1, F + 230, 1.6), CU('hind', 540, 1, F + 230, 2.3), lt, 0, 3.4)}><ExamHall t={t} />
		<DeskSeat chair w="hind" t={t} id="d104" x={540} armsUp c={{armR: [-80, -140], armL: [14, -20], lid: L(0.4, 1, k(lt, 1, 2)), brows: -0.6, tilt: 6, mouth: 'flat'}} /></Cam>],
	[sa(105) - 0.1, (t, lt) => <g><Cam {...pan(CU('doc', DOCX, 1, F + 230, 2.3), CU('doc', DOCX, 1, F + 230, 2.8), lt, 0, 4)}><ClinicWide t={t} hind={null} doc={{look: [-0.6, 0.05], brows: 0.35, talk: lt > 2.85 && lt < 4.2 ? 0.25 + Math.abs(Math.sin(lt * 10)) * 0.4 : 0, mouth: lt > 2.85 && lt < 4.2 ? 'talk' : 'flat'}} /><Cold a={0.9} /></Cam><MemEdge a={0.7} /></g>],
	[sa(107) - 0.1, (t, lt) => <Cam {...pan(CU('hind', 540, 1, F + 230, 2.5), CU('hind', 540, 1, F + 230, 2.9), lt, 0, 2.3)}><ExamHall t={t} /><DeskSeat chair w="hind" t={t} id="d107" x={540} c={{look: [0, 0.5], lid: 0.5, brows: -0.75, tear: 0.8, mouth: 'sad'}} /></Cam>],
	[sa(108) - 0.1, (t, lt) => <Cam {...pan(CU('hind', 540, 1, F + 230, 2.6), CU('hind', 540, 1, F + 230, 2.3), lt, 0, 2.3)}><ExamHall t={t} /><DeskSeat chair w="hind" t={t} id="d108" x={540} c={{look: [0, 0.2], lid: L(0.5, 0.85, k(lt, 0.6, 1.6)), brows: -0.3, tear: 0.5, mouth: 'soft'}} /><Warm a={0.6} /></Cam>],
	[sa(109) - 0.1, (t, lt) => <g><Cam {...pan({fx: 160, fy: 1150, z: 1.6}, {fx: 160, fy: 1100, z: 1.8}, lt, 0, 2.6)}><Room t={t} m="morning" /><BedSide x={-60} t={t} id="m109" who="hhHuda" flip c={['#c7d9a6', '#a9c286']} c2={{armL: [-14, 0], armR: [-14, 0], lid: L(1, 0, k(lt, 0.4, 1.4)), look: [-0.5, 0]}} /><Memory /></Cam><MemEdge /></g>],
	[sa(110) - 0.1, (t, lt) => <g><Cam {...pan({fx: 200, fy: 900, z: 0.82}, {fx: 400, fy: 920, z: 0.9}, lt, 0, 4)}><Campus t={t} />
		<Ch w="hind" t={t} id="m110" x={L(-200, 320, k(lt, 0, 4))} y={1330} s={0.62} turn={0.6} walk={lt * 1.4} walkAmt={0.7} walkFree lid={0.4} />
		<Ch w="huda" t={t} id="m110b" x={L(20, 540, k(lt, 0, 4))} y={1330} s={0.62} turn={-0.3} walk={lt * 1.4 + 0.5} walkAmt={0.7} walkFree look={[-0.4, 0]} reachR={[L(-150, 370, k(lt, 0, 4)), 1080]} /><Memory /></Cam><MemEdge /></g>],
	[sa(111) - 0.1, (t, lt) => <g><Cam {...pan({fx: 700, fy: 960, z: 1.0}, {fx: 1100, fy: 940, z: 1.05}, lt, 0, 3)}><Hall t={t} />
		<Ch w="hind" t={t} id="m111" x={L(500, 1000, k(lt, 0, 3))} turn={0.6} walk={lt * 1.1} walkAmt={0.7} walkFree lid={0.45} />
		<Ch w="huda" t={t} id="m111b" x={L(740, 1240, k(lt, 0, 3))} turn={-0.2} walk={lt * 1.1 + 0.5} walkAmt={0.7} walkFree look={[-0.5, 0]} reachL={[L(620, 1120, k(lt, 0, 3)), 1020]} /><Memory /></Cam><MemEdge /></g>],
	[sa(112) - 0.1, (t, lt) => <g><Cam {...pan({fx: 160, fy: 920, z: 1.15}, {fx: 120, fy: 900, z: 1.25}, lt, 0, 5.8)}><ClinicWide t={t} hind={null} doc={{look: [-0.6, -0.1], brows: 0.3}} />
		<Ch w="huda" t={t} id="m112" x={-80} turn={0.55} look={[0.6, 0.1]} brows={0.8} mouth="frown" armL={[50 + Math.sin(lt * 3) * 15, -60]} /><Memory /></Cam><MemEdge /></g>],
	[sa(115) - 0.1, (t, lt) => <g><Cam {...pan(CU('huda', 1040, 1, F, 2.4), CU('huda', 1040, 1, F, 2.7), lt, 0, 4.4)}><Hall t={t} /><Ch w="huda" t={t} id="m115" x={1040} turn={-0.45} look={[-0.6, 0.1]} brows={-0.1} mouth="smile" /><Memory a={0.7} /><Warm /></Cam><MemEdge /></g>],
	[sa(117) - 0.2, (t, lt) => <Cam {...pan(CU('hind', 540, 1, F + 230, 2.7), CU('hind', 540, 1, F + 230, 2.3), lt, 0, 4.6)}><ExamHall t={t} />
		<DeskSeat chair w="hind" t={t} id="d117" x={540} c={{look: [0, L(0, 0.55, k(lt, 1.4, 2.2))], lid: L(1, 0.25, k(lt, 0, 1)), brows: -0.15, mouth: 'flat', itemR: lt > 3.6 ? <rect x={-4} y={-40} width={8} height={70} fill="#2a4a8a" /> : undefined}} /></Cam>],
	[sa(120) - 0.1, (t, lt) => <Cam {...pan({fx: 540, fy: 1000, z: 1.25}, {fx: 560, fy: 1080, z: 1.4}, lt, 0, 6.4)}><PaperClose t={t} writ={k(lt, 0, 6)} />
		<g transform={`translate(${L(840, 360, (lt * 0.5) % 1)},${L(1270, 1370, k(lt, 0, 6))})`}><rect x={-6} y={-150} width={12} height={150} fill="#2a4a8a" transform="rotate(25)" /><path d="M0,-20 Q60,-60 160,-40 L200,40 Q100,60 20,20 Z" fill="#f5d6bd" /><path d="M150,-60 L520,-140 L560,60 L200,40 Z" fill="#efe1c4" /></g></Cam>],
	[sa(122) - 0.1, (t, lt) => <Cam {...MS('hind', 540, 1, F + 230, 1.55)}><ExamHall t={t} /><Students t={t} /><DeskSeat chair w="hind" t={t} id="d122" x={540} c={{look: [0, 0.55], lid: 0.4, brows: -0.4, breathe: 1.8, itemR: <rect x={-4} y={-40} width={8} height={70} fill="#2a4a8a" />}} /></Cam>],
	[sa(124) - 0.05, (t, lt) => <Cam {...pan({fx: 1460, fy: 330, z: 2.6}, {fx: 1460, fy: 330, z: 3.0}, lt, 0, 2.4)}><ExamHall t={t} clockH={10.5 + lt * 0.05} /></Cam>],
	[sa(125) - 0.1, (t, lt) => <Cam {...pan({fx: 640, fy: 960, z: 1.15}, {fx: 640, fy: 940, z: 1.2}, lt, 0, 2.4)}><ExamHall t={t} clockH={11} /><Students t={t} />
		<DeskSeat chair w="hind" t={t} id="d125" x={540} armsUp c={{look: [0.5, -0.1], lid: 0.4, armR: [L(10, -70, k(lt, 0.3, 1.2)), -30]}} />
		<Ch w="proc" t={t} id="pr125" x={900} turn={-0.6} reachR={[L(820, 760, k(lt, 0.8, 1.6)), 1010]} /></Cam>],
	[sa(126) - 0.1, (t, lt) => <Cam {...pan(CU('hind', 540, 1, F + 230, 2.3), CU('hind', 540, 1, F + 230, 2.7), lt, 0, 8)}><ExamHall t={t} clockH={11} />
		<DeskSeat chair w="hind" t={t} id="d126" x={540} c={{look: [0, 0.4], lid: 0.5, brows: -0.35, mouth: lt > 5 ? 'soft' : 'flat'}} /></Cam>],
	[sa(129) - 0.1, (t, lt) => <Cam {...pan({fx: 540, fy: 980, z: 1.15}, {fx: 540, fy: 900, z: 1.25}, lt, 0, 2.8)}><ExamHall t={t} clockH={11} />
		{lt < 1.6 ? <DeskSeat chair w="hind" t={t} id="d129" x={540} c={{look: [0, 0.4], lid: 0.45, sitAmt: 1 - k(lt, 0.3, 1.6)}} />
			: <><Ch w="hind" t={t} id="w129" x={520} lid={0.45} brows={-0.4} look={[0.2, 0.4]} reachR={[L(560, 470, k(lt, 1.6, 2.4)), L(925, 1060, k(lt, 1.6, 2.4))]} itemR={lt > 2.2 ? <Bag x={0} y={60} s={0.4} c={['#efe1c4', '#dccbab']} /> : undefined} /><ExamDesk x={540} w={560} /></>}</Cam>],
	[sa(131) - 0.1, (t, lt) => <Dizzy t={t} a={k(lt, 0.6, 2)}><Cam {...MS('hind', 520, 1, F, 1.35)} rot={sway(t, k(lt, 0.8, 3))}><ExamHall t={t} />
		<Ch w="hind" t={t} id="w131" x={520} tilt={sway(t, k(lt, 0.6, 2) * 1.5)} lid={L(0.4, 0.6, k(lt, 1, 2))} brows={-0.65} mouth="sad" look={[0, 0.3]} armR={[30, -40]} /><ExamDesk x={540} w={560} /></Cam></Dizzy>],
];
/* ---------------- EP6: 400.3 → 488.9 ---------------- */
const ep6: Item[] = [
	[CUT_[5], (t, lt) => <Cam {...pan({fx: 600, fy: 960, z: 1.6}, {fx: 600, fy: 930, z: 1.8}, lt, 0, 2.7)} rot={sway(t, 0.3)}><ExamHall t={t} />
		<Ch w="hind" t={t} id="w134" x={420} turn={0.4} lid={0.5} brows={-0.6} mouth="flat" lean={8} reachL={[620, 930]} /><ExamDesk x={760} w={560} /></Cam>],
	[sa(135) - 0.1, (t, lt) => lt < 2.4 ? <Cam {...CU('hind', 420, 1, F, 2.4)}><ExamHall t={t} /><Ch w="hind" t={t} id="w135" x={420} turn={L(0.4, -0.7, k(lt, 0.2, 1.2))} look={[L(0.3, -0.8, k(lt, 0.2, 1.2)), 0]} lid={0.4} brows={-0.45} /></Cam>
		: <Cam {...pan({fx: -700, fy: 900, z: 1.0}, {fx: -700, fy: 860, z: 1.45}, lt, 2.4, 8)}><Hall t={t} /><Grade c="#2a2a40" a={0.25} /><rect x={-930} y={730} width={460} height={720} fill="url(#hhGlow)" opacity={0.6 * k(lt, 4, 7)} /></Cam>],
	[sa(138) - 0.1, (t, lt) => <Cam {...pan({fx: 540, fy: 900, z: 1}, {fx: 540, fy: 880, z: 1.12}, lt, 0, 8.8)}><Corridor t={t} vy={L(760, 700, k(lt, 0, 8.8))} />
		<Ch w="hind" t={t} id="c138" x={540 + Math.sin(t * 1.7) * 18} y={L(1140, 1290, k(lt, 0, 8.6))} s={L(0.34, 0.52, k(lt, 0, 8.6))} walk={lt * 0.8} walkAmt={0.5} tilt={sway(t, 0.4)} lid={0.5} brows={-0.55} mouth="flat" /></Cam>],
	[sa(141) - 0.15, (t, lt) => lt < 2.4 ? <Cam {...CU('hind', 760, 1, F, 2.4)}><Hall t={t} /><Ch w="hind" t={t} id="w141" x={760} turn={0.4} look={[0.5, L(0.6, -0.1, k(lt, 0.2, 1))]} lid={0.4} brows={-0.3} /></Cam>
		: <Cam {...pan({fx: 360, fy: 1000, z: 1.3}, {fx: 360, fy: 980, z: 1.45}, lt, 2.4, 6.2)}><Hall t={t} />
			<Ch w="huda" t={t} id="u142" x={360} sit="chair" turn={-0.4} look={[-0.3, 0.5]} brows={-0.45} mouth="flat" reachL={[420, 1180]} reachR={[300, 1185]} itemR={<Bag x={60} y={40} s={0.7} />} /></Cam>],
	[sa(143) - 0.1, (t, lt) => <Cam {...pan({fx: 560, fy: 960, z: 1.15}, {fx: 600, fy: 920, z: 1.3}, lt, 0, 4.6)}><Hall t={t} />
		{lt < 1 ? <Ch w="huda" t={t} id="u143" x={360} sit="chair" sitAmt={1 - k(lt, 0.2, 0.9)} turn={0.3} look={[0.6, -0.2]} brows={-0.2} />
			: <Ch w="huda" t={t} id="u143b" x={L(360, 620, k(lt, 1, 2.6))} turn={0.5} walk={lt * 1.6} walkAmt={1 - k(lt, 2.4, 2.8)} walkFree look={[0.6, 0]} brows={-0.35} reachL={lt > 2.6 ? [720, 1060] : undefined} itemR={<Bag x={30} y={60} s={0.6} />} />}
		<Ch w="hind" t={t} id="w143" x={L(1000, 860, k(lt, 0, 2.4))} turn={-0.5} walk={lt * 0.8} walkAmt={1 - k(lt, 2.2, 2.6)} walkFree look={[-0.6, 0]} lid={0.4} brows={-0.25} mouth="soft" /></Cam>],
	[sa(145) - 0.2, (t, lt) => <Cam {...CU('huda', 620, 1, F, 2.45)}><Hall t={t} /><Ch w="huda" t={t} id="u145" x={620} turn={0.45} look={[0.6, 0.1]} brows={-0.55} /></Cam>],
	[sa(146) - 0.1, (t, lt) => <Cam {...pan(CU('hind', 860, 1, F, 2.35), CU('hind', 860, 1, F, 2.6), lt, 0, 4.4)}><Hall t={t} /><Ch w="hind" t={t} id="w146" x={860} turn={-0.45} look={[-0.6, 0]} lid={0.45} brows={-0.35} mouth="soft" /></Cam>],
	[sa(148) - 0.15, (t, lt) => <Cam {...pan({fx: 740, fy: 880, z: 1.35}, {fx: 740, fy: 860, z: 1.45}, lt, 0, 6.2)}><Hall t={t} />
		<Ch w="huda" t={t} id="u148" x={620} turn={0.5} look={[0.6, 0.1]} brows={-0.35} />
		<Ch w="hind" t={t} id="w148" x={860} turn={-0.5} look={[-0.6, lt > 1.4 && lt < 3 ? 0.4 : 0]} lid={0.4} brows={-0.3} armL={lt > 1.2 && lt < 3.4 ? [26, -40] : undefined} armR={lt > 1.2 && lt < 3.4 ? [26, -40] : undefined} /></Cam>],
	[sa(151) - 0.1, (t, lt) => <Cam {...pan(CU('huda', 620, 1, F, 2.3), {fx: 740, fy: 880, z: 1.4}, lt, 3.9, 4.8)}><Hall t={t} />
		<Ch w="huda" t={t} id="u151" x={620} turn={0.45} look={[0.6, 0.1]} brows={-0.1} mouth="smile" reachL={lt > 6 ? [880, 1000] : undefined} />
		<Ch w="hind" t={t} id="w151" x={860} turn={-0.5} look={[-0.6, 0]} lid={0.4} brows={-0.2} mouth="soft" /><Warm a={0.5} /></Cam>],
	[sa(155) - 0.1, (t, lt) => <Cam {...pan({fx: 400, fy: 900, z: 0.85}, {fx: 700, fy: 920, z: 0.9}, lt, 0, 2.4)}><Campus t={t} walkers={false} /><CarSide x={1200} y={1320} />
		<Ch w="hind" t={t} id="w155" x={L(180, 640, k(lt, 0, 2.3))} y={1330} s={0.62} turn={0.6} walk={lt * 1.1} walkAmt={0.7} walkFree lid={0.45} />
		<Ch w="huda" t={t} id="u155" x={L(330, 790, k(lt, 0, 2.3))} y={1330} s={0.62} turn={-0.2} walk={lt * 1.1 + 0.5} walkAmt={0.7} walkFree reachR={[L(230, 690, k(lt, 0, 2.3)), 1100]} /></Cam>],
	[sa(156) - 0.15, (t, lt) => <Cam {...pan(CAR_W, {fx: 540, fy: 1080, z: 0.95}, lt, 0, 6.4)}><CarIn t={t} u={{look: [Math.sin(lt * 1.3) > 0.3 ? -0.7 : 0, 0], turn: Math.sin(lt * 1.3) > 0.3 ? -0.5 : -0.1, mouth: lt > 3 && lt < 5.5 ? 'talk' : 'soft', talk: 0.3 + Math.abs(Math.sin(lt * 8)) * 0.3, brows: -0.3}} /></Cam>],
	[sa(158) - 0.1, (t, lt) => <Cam {...pan(CAR_H, {...CAR_H, z: 2.3}, lt, 0, 6.4)}><CarIn t={t} h={{turn: 0.5, look: [0.7, 0.1], lid: 0.4, brows: -0.25}} /></Cam>],
	[sa(161) - 0.2, (t, lt) => lt < 3.2 ? <Cam {...CAR_H}><CarIn t={t} h={{turn: -0.2, look: [0.5, 0], lid: 0.35, brows: -0.1, mouth: 'soft'}} /></Cam>
		: <Cam {...pan(CAR_U, {...CAR_U, z: 2.2}, lt, 3.2, 7.6)}><CarIn t={t} u={{turn: 0, look: [0, 0]}} /><Warm a={0.6} /></Cam>],
	[sa(164) - 0.1, (t, lt) => <Cam {...pan(CAR_H, {...CAR_H, z: 2.3}, lt, 0, 4)}><CarIn t={t} h={{turn: L(0.5, -0.4, k(lt, 2.2, 3)), look: [L(0.7, -0.6, k(lt, 2.2, 3)), 0], lid: 0.35, brows: -0.25}} /></Cam>],
	[sa(166) - 0.05, (t, lt) => lt < 3.3 ? <Cam {...CAR_H}><CarIn t={t} h={{turn: -0.4, look: [-0.6, 0], lid: 0.3, brows: -0.3}} /></Cam>
		: <Cam {...pan(CAR_U, {...CAR_U, z: 2.3}, lt, 3.3, 7)}><CarIn t={t} u={{turn: L(0, 0.4, k(lt, 3.3, 4)), look: [L(0, 0.6, k(lt, 3.3, 4)), 0], brows: -0.2}} /></Cam>],
];
/* ---------------- EP7: 488.9 → 547.1 ---------------- */
const ep7: Item[] = [
	[CUT_[6], (t, lt) => <Cam {...pan(CAR_H, {...CAR_H, z: 2.35}, lt, 0, 4.2)}><CarIn t={t} h={{turn: -0.35, look: [-0.6, 0.3], lid: 0.35, brows: -0.35}} /></Cam>],
	[sa(172) - 0.1, (t, lt) => <Cam {...CAR_U}><CarIn t={t} u={{turn: 0.35, look: [0.6, 0], brows: -0.7, lid: -0.2, mouth: 'open'}} /></Cam>],
	[sa(174) - 0.05, (t, lt) => <Cam {...pan(CAR_W, {...CAR_W, z: 0.9}, lt, 0, 6.6)}><CarIn t={t} h={{turn: -0.35, look: [-0.6, 0], lid: 0.35, brows: -0.3}} u={{turn: 0.15, look: [0.3, 0], brows: -0.25}} /></Cam>],
	[sa(178) - 0.1, (t, lt) => <Cam {...pan(CAR_U, {...CAR_U, z: 2.4}, lt, 0, 4.4)}><CarIn t={t} u={{turn: 0.35, look: [0.6, 0.05], brows: -0.05, mouth: 'smile'}} /><Warm a={0.7} /></Cam>],
	[sa(181) - 0.1, (t, lt) => <Cam {...pan(CAR_H, {...CAR_H, z: 2.5}, lt, 0, 4.6)}><CarIn t={t} h={{turn: -0.35, look: [L(-0.6, 0.3, k(lt, 1.4, 2.6)), 0.1], lid: 0.3, brows: -0.15, mouth: 'smile', tear: 0.3}} /><Memory a={k(lt, 2.6, 4.6)} /></Cam>],
	[sa(183) - 0.1, (t, lt) => <g><Cam {...pan({fx: 300, fy: 1300, z: 0.9}, {fx: 700, fy: 1300, z: 0.95}, lt, 0, 6.2)}><OldStreet t={t} car={k(lt, 1.4, 4.8)} />
		<Ch w="hudaK" t={t} id="k183" x={L(-200, 560, k(lt, 0, 6))} y={1620} turn={-0.3} walk={lt * 1.6} walkAmt={0.8} walkFree look={[L(0.6, -0.5, k(lt, 1.4, 2.2)), 0]} brows={lt > 1.6 && lt < 4 ? -0.4 : 0} reachR={[L(-380, 380, k(lt, 0, 6)), 1260]} />
		<Ch w="hindK" t={t} id="k183b" x={L(-400, 360, k(lt, 0, 6))} y={1620} turn={0.4} walk={lt * 1.6 + 0.5} walkAmt={0.8} walkFree look={[0.4, -0.2]} mouth="smile" />
		<Memory /></Cam><MemEdge /></g>],
	[sa(184) - 0.1, (t, lt) => <g><Cam {...pan({fx: 900, fy: 1150, z: 1.25}, {fx: 900, fy: 1120, z: 1.4}, lt, 0, 6)}><OldSchool t={t} />
		<Ch w="hudaK" t={t} id="k184" x={1000} sit="chair" turn={-0.3} look={[-0.6, 0]} mouth={lt > 3.2 && lt < 4.2 ? 'sad' : 'smile'} brows={lt > 3.2 && lt < 4.2 ? -0.6 : 0} lid={lt > 3.2 && lt < 4.2 ? 0.5 : 0} y={1440} front={<rect x={20} y={-170} width={70} height={36} rx={10} fill="#f6f0e4" stroke="#e0a0a0" strokeWidth={4} />} />
		<Ch w="hindK" t={t} id="k184b" x={720} turn={0.4} look={[lt > 3.2 && lt < 4.2 ? -0.5 : 0.6, 0.3]} brows={-0.55} mouth="sad" y={1440} />
		<Memory /></Cam><MemEdge /></g>],
	[sa(185) - 0.1, (t, lt) => <Cam {...pan(CAR_W, {...CAR_W, z: 0.92}, lt, 0, 3.4)}><CarIn t={t} h={{turn: -0.35, look: [-0.6, 0], lid: 0.3, brows: -0.1, mouth: 'smile'}} u={{turn: 0.1, look: [0.2, 0], mouth: 'smile'}} /><Warm a={0.6} /></Cam>],
	[sa(186) - 0.1, (t, lt) => <Cam fx={540} fy={1000} z={L(1.15, 1.3, k(lt, 0, 7.4))}><Hands t={t} grip={1} kids /><g opacity={k(lt, 2.8, 4.2)}><Hands t={t} grip={1} /></g><Warm a={0.8} /></Cam>],
	[sa(188) - 0.05, (t, lt) => <Cam {...pan({fx: 540, fy: 900, z: 0.9}, {fx: 560, fy: 880, z: 1.0}, lt, 0, 1.8)}><HouseExt t={t} /></Cam>],
	[sa(189) - 0.1, (t, lt) => <Cam {...pan({fx: 560, fy: 1000, z: 1.15}, {fx: 600, fy: 980, z: 1.3}, lt, 0, 6)}><Room t={t} m="dusk" lamp={0.6} />
		<g><rect x={1060} y={1180} width={180} height={270} fill="#9b6b45" /><rect x={1050} y={1170} width={200} height={22} rx={6} fill="#8a5d3c" />{lt > 2.6 && <Glass x={1150} y={1170} s={0.8} />}</g>
		<BedSide x={560} t={t} id="b189" who="hhHind" up={0.22} c2={{armL: [-14, 0], armR: [-14, 0], lid: 0.35, look: [0.5, 0], mouth: 'soft'}} />
		<Ch w="huda" t={t} id="u189" x={L(1240, 1060, k(lt, 0, 1.6))} turn={-0.4} walk={lt * 1.2} walkAmt={1 - k(lt, 1.4, 1.7)} walkFree look={[-0.5, 0.4]} reachR={lt > 1.8 ? [L(1150, 820, k(lt, 3.4, 5)), L(1170, 1170, 1)] : undefined} mouth="soft" brows={-0.15} /></Cam>],
	[sa(191) - 0.15, (t, lt) => <Cam {...pan({fx: 800, fy: 980, z: 1.05}, {fx: 640, fy: 960, z: 1.15}, lt, 0, 3.2)}><Room t={t} m="dusk" lamp={0.6} />
		<g><rect x={1060} y={1180} width={180} height={270} fill="#9b6b45" /><rect x={1050} y={1170} width={200} height={22} rx={6} fill="#8a5d3c" /><Glass x={1150} y={1170} s={0.8} /></g>
		<BedSide x={560} t={t} id="b191" who="hhHind" up={L(0.22, 0.4, k(lt, 2, 3))} c2={{armL: [-14, 0], armR: [-14, 0], lid: 0.3, look: [0.6, 0], mouth: 'soft'}} />
		<Ch w="huda" t={t} id="u191" x={L(1150, 1500, k(lt, 0, 2.6))} turn={0.7} walk={lt * 1.2} walkAmt={1 - k(lt, 2.4, 2.8)} walkFree /></Cam>],
];
/* ---------------- EP8: 547.1 → 602.07 ---------------- */
const ep8: Item[] = [
	[CUT_[7], (t, lt) => lt < 1 ? <Cam {...{fx: 300, fy: 1110, z: 2.0}}><Room t={t} m="dusk" lamp={0.6} /><BedSide x={560} t={t} id="b192" who="hhHind" up={0.4} c2={{armL: [-14, 0], armR: [-14, 0], lid: 0.3, look: [0.6, 0], mouth: 'soft'}} /></Cam>
		: <Cam {...pan(CU('huda', 1500, 1, F, 2.2), CU('huda', 1500, 1, F, 2.4), lt, 1, 2.8)}><Room t={t} m="dusk" lamp={0.6} /><Ch w="huda" t={t} id="u192" x={1500} turn={L(0.7, -0.4, k(lt, 1, 1.6))} look={[L(0.6, -0.7, k(lt, 1, 1.6)), 0.2]} brows={-0.2} /></Cam>],
	[sa(195) - 0.15, (t, lt) => <Cam {...pan({fx: 300, fy: 1110, z: 2.0}, {fx: 300, fy: 1100, z: 2.3}, lt, 0, 3.6)}><Room t={t} m="dusk" lamp={0.6} /><BedSide x={560} t={t} id="b195" who="hhHind" up={0.4} c2={{armL: [-14, 0], armR: [-14, 0], lid: 0.3, look: [0.6, 0], mouth: 'soft', tear: 0.5, brows: -0.25}} /><Warm a={0.6} /></Cam>],
	[sa(197) - 0.1, (t, lt) => <Cam {...pan({fx: 700, fy: 1000, z: 1.15}, {fx: 560, fy: 1000, z: 1.4}, lt, 0, 3.6)}><Room t={t} m="dusk" lamp={0.6} />
		<BedSide x={560} t={t} id="b197" who="hhHind" up={0.4} c2={{armL: [-14, 0], armR: [-14, 0], lid: 0.3, look: [0.6, 0], mouth: 'smile', tear: 0.4}} />
		<Ch w="huda" t={t} id="u197" x={L(1500, 820, k(lt, 0, 2))} turn={-0.6} walk={lt * 1.3} walkAmt={1 - k(lt, 1.8, 2.1)} walkFree look={[-0.6, 0.3]} mouth="smile" reachR={lt > 2.2 ? [600, 1150] : undefined} /><Warm a={0.7} /></Cam>],
	[sa(199) - 0.1, (t, lt) => <Cam {...pan({fx: 600, fy: 980, z: 1.35}, {fx: 560, fy: 940, z: 0.95}, lt, 0, 8.6)}><Room t={t} m="dusk" lamp={0.7} />
		<BedSide x={560} t={t} id="b199" who="hhHind" up={0.4} c2={{armL: [-14, 0], armR: [-14, 0], lid: 0.3, look: [0.6, 0], mouth: 'smile'}} />
		<Chair x={860} c="#9b6b45" /><Ch w="huda" t={t} id="u199" x={860} sit="chair" turn={-0.5} look={[-0.6, 0.3]} mouth="smile" reachR={[640, 1150]} /><Warm a={0.7} /></Cam>],
	[sa(201) - 0.1, (t, lt) => <g><Cam {...pan(CU('doc', DOCX, 1, F + 230, 2.2), CU('doc', DOCX, 1, F + 230, 2.4), lt, 0, 3)}><ClinicWide t={t} hind={null} doc={{look: [-0.6, 0.1], brows: 0.35}} /><Cold /></Cam><MemEdge a={0.6} /></g>],
	[sa(202) - 0.1, (t, lt) => <g><Cam {...pan({fx: 540, fy: 900, z: 1}, {fx: 540, fy: 880, z: 1.1}, lt, 0, 3)}><Corridor t={t} /><Ch w="hind" t={t} id="c202" x={540} y={1200} s={0.4} walk={lt * 0.8} walkAmt={0.4} lid={0.5} brows={-0.5} /><Cold /></Cam><MemEdge a={0.6} /></g>],
	[sa(203) - 0.1, (t, lt) => <Cam fx={540} fy={1000} z={L(1.1, 1.25, k(lt, 0, 4))}><Hands t={t} grip={k(lt, 0, 1.2)} /><Warm a={0.8} /></Cam>],
	[sa(205) - 0.1, (t, lt) => <Cam {...pan({fx: 900, fy: 900, z: 1.3}, {fx: 900, fy: 880, z: 1.4}, lt, 0, 4.4)}><Hall t={t} />
		<Ch w="hind" t={t} id="w205" x={760} turn={0.4} look={[0.6, -0.1]} lid={0.35} brows={-0.2} mouth="soft" />
		<Ch w="huda" t={t} id="u205" x={1020} turn={-0.4} look={[-0.6, 0.15]} mouth="smile" reachR={[840, 1060]} /><Warm a={0.8} /></Cam>],
	[sa(207) - 0.2, (t, lt) => <Cam {...pan({fx: 560, fy: 1000, z: 1.3}, {fx: 620, fy: 940, z: 0.95}, lt, 0, 8.4)}><Room t={t} m="night" lamp={1} />
		<BedSide x={560} t={t} id="b207" who="hhHind" c2={{armL: [-14, 0], armR: [-14, 0], lid: 1, mouth: 'smile', pale: 0}} />
		<Chair x={860} c="#9b6b45" /><Ch w="huda" t={t} id="u207" x={860} sit="chair" turn={-0.4} look={[-0.4, 0.5]} mouth="smile" lid={0.2} armL={[20, -100]} armR={[20, -100]} itemL={undefined} /><Book x={860} y={1120} open={1} w={110} /></Cam>],
	[sa(210) - 0.1, (t, lt) => <Cam {...pan(CU('huda', 860, 1, F + 230, 2.2), CU('huda', 860, 1, F + 230, 2.5), lt, 0, 3.8)}><Room t={t} m="night" lamp={1} />
		<Chair x={860} c="#9b6b45" /><Ch w="huda" t={t} id="u210" x={860} sit="chair" turn={-0.3} look={[-0.4, 0.4]} mouth="smile" lid={0.15} /><Warm a={0.9} /></Cam>],
	[sa(211) - 0.2, (t, lt) => <Cam {...pan({fx: 540, fy: 900, z: 1.25}, {fx: 540, fy: 880, z: 1.0}, lt, 0, 8.6)}><Photo t={t} id="ph8" adult={k(lt, 2.5, 4.5)} /><Warm /></Cam>],
];

export const SHOTS: Shot[] = seq([...ep1, ...ep2, ...ep3, ...ep4, ...ep5, ...ep6, ...ep7, ...ep8], 602.1);
export const HHWorld: React.FC<{t: number}> = ({t}) => <Shots t={t} list={SHOTS} />;
