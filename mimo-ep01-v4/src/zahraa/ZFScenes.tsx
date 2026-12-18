// «زهراء وصديقتها زهراء» — reusable shots (each returns a full camera shot). Shared by both episodes.
// Gaze: look[0] > 0 = looking screen-right. Zahraa is never flipped (keeps the beauty mark on the same cheek).
import React from 'react';
import {Cam as CamV} from '../lastcall/LastCallEP01';
import {ZLand} from './Common';
/* camera: in the landscape cut the wider window is kept inside the painted plates (x -1000…2080, y -100…2100) */
const Cam: React.FC<{fx: number; fy: number; z: number; children: React.ReactNode}> = ({fx, fy, z, children}) => {
	const land = React.useContext(ZLand);
	if (!land) return <CamV fx={fx} fy={fy} z={z}>{children}</CamV>;
	const hw = 1422 / z, hh = 800 / z;
	const cx = (lo: number, hi: number, v: number) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)));
	return <CamV fx={cx(-1000 + hw, 2080 - hw, fx)} fy={cx(-100 + hh, 2100 - hh, fy)} z={z}>{children}</CamV>;
};
import {Z, ZMouth} from './Rig';
import {LivingRoom, Bedroom, WindowRoom} from './Sets';
import {Classroom, Desk, Notebook, Pencil, HeldPencil, BooksHeld, Hallway, BrideRoom, Mannequin, Bouquet, WeddingHall, Petals, GuestGroup} from './ZFSets';
import {Grade, k, L, Comb} from './Common';
import {MoodGrade} from './ZahraaEP01';

type V2 = [number, number];
const lp2 = (a: V2, b: V2, x: number): V2 => [L(a[0], b[0], x), L(a[1], b[1], x)];
export type G = 'warm' | 'mem';
const Look: React.FC<{g: G}> = ({g}) => g === 'mem' ? <><MoodGrade m="mem" a={0.9} /><Grade c="#fff3d6" a={0.08} mode="screen" /></> : <MoodGrade m="warm" a={0.8} />;
type SP = {t: number; lt: number; g?: G; id: string};

/* ======================= wedding ======================= */
export const BX = 400, FX = 700, WY = 1440;
export type WedP = SP & {fx: number; fy: number; z: number;
	bTurn?: number; bLook?: V2; bMouth?: ZMouth; bTilt?: number; bBlink?: number; bBrows?: number; bLid?: number;
	fTurn?: number; fLook?: V2; fMouth?: ZMouth; fTilt?: number; fBlink?: number;
	hold?: number; hair?: number; hug?: number; petals?: boolean; guests?: boolean; clap?: number};
export const WedTwo: React.FC<WedP> = (p) => {
	const {t, lt, id} = p;
	const hug = p.hug ?? 0, hold = p.hold ?? 0, hair = p.hair ?? 0;
	const bx = L(BX, 445, hug), fx = L(FX, 640, hug);
	const bR: V2 = [bx - 36, 1000];
	const bL: V2 = hug > 0.001 ? lp2([bx + 28, 1000], [600, 735], hug) : lp2([bx + 28, 1000], [552, 1104], hold);
	const sway = Math.sin(lt * 3.2) * 7 * hair;
	const fR: V2 = hair > 0.001 ? lp2([fx - 22, 1010], [bx + 108 + sway, 508 + sway * 0.6], hair) : hug > 0.001 ? lp2([fx - 22, 1010], [bx + 66, 975], hug) : lp2([fx - 22, 1010], [566, 1108], hold);
	const fL: V2 = [fx + 24, 1012];
	return (<Cam fx={p.fx} fy={p.fy} z={p.z}>
		<WeddingHall t={t} />
		{p.guests && <>
			<GuestGroup t={t} id={id + 'gl'} x={40} y={1960} s={0.62} who={['aunt', 'granny', 'cousin']} turn={0.5} clap={p.clap} />
			<GuestGroup t={t} id={id + 'gr'} x={1040} y={1960} s={0.62} who={['st2', 'aMom', 'uncle']} turn={-0.5} clap={p.clap} />
		</>}
		<Z id={id + 'b'} who="zBride" t={t} x={bx} y={WY} seed={2} reachR={bR} reachL={bL} itemR={<Bouquet s={0.9} />} armsFront
			turn={p.bTurn ?? 0} look={p.bLook ?? [0, 0]} mouth={p.bMouth ?? 'soft'} tilt={(p.bTilt ?? 0) + hug * 6 + hair * 4} blink={p.bBlink} brows={p.bBrows} lid={p.bLid} />
		<Z id={id + 'f'} who="zfAdult" t={t} x={fx} y={WY} seed={5} reachR={fR} reachL={fL} armsFront
			turn={p.fTurn ?? 0} look={p.fLook ?? [0, 0]} mouth={p.fMouth ?? 'soft'} tilt={(p.fTilt ?? 0) - hug * 6} blink={p.fBlink} />
		{hug > 0.5 && <g opacity={k(hug, 0.5, 0.85)} transform={`translate(${fx + 70},${666}) rotate(-12)`}>
			<path d="M-20,-30 Q-26,8 -4,30 Q16,34 20,6 Q22,-22 8,-32 Z" fill="#f5d8c0" stroke="#5a3b2e" strokeWidth={2.4} strokeOpacity={0.85} />
			<path d="M-8,4 l0,18 M4,6 l0,16" stroke="#e6b998" strokeWidth={2} strokeLinecap="round" />
		</g>}
		{p.petals !== false && <Petals t={t} n={18} a={0.75} />}
		<Look g={p.g ?? 'warm'} />
		<Grade c="#ffe8c8" a={0.08} mode="screen" />
	</Cam>);
};

/* ======================= childhood ======================= */
const Sisters: React.FC<{t: number; lt: number; id: string; x?: number; y?: number}> = ({t, lt, id, x = 700, y = 1560}) => {
	const laugh = Math.sin(lt * 1.9) > 0.2;
	return (<>
		<Z id={id + 'sa'} who="sisA" t={t} x={x} y={y} sit="floor" seed={7} turn={0.5} look={[1, 0.1]} mouth={laugh ? 'grin' : 'smile'}
			reachL={[x + 92 + Math.sin(lt * 2.4) * 18, 1238 + Math.sin(lt * 3.1) * 14]} reachR={[x - 40, 1420]} tilt={Math.sin(lt * 1.3) * 3} />
		<Z id={id + 'sb'} who="sisB" t={t} x={x + 200} y={y + 10} sit="floor" seed={9} turn={-0.5} look={[-1, 0]} mouth={laugh ? 'open' : 'grin'}
			reachR={laugh ? [x + 186, 1266] : [x + 150, 1440]} reachL={[x + 240, 1440]} tilt={laugh ? -5 : -2} armsFront />
	</>);
};
/** little Zahraa watching two sisters laugh together */
export const KidWatch: React.FC<SP & {fx?: number; fy?: number; z?: number; wish?: number}> = ({t, lt, id, g = 'mem', fx = 520, fy = 1080, z = 1.0, wish = 0}) => (<Cam fx={fx} fy={fy} z={z}>
	<LivingRoom t={t} m="mem" />
	<Sisters t={t} lt={lt} id={id} />
	<Z id={id + 'k'} who="zKid" t={t} x={210} y={1480} seed={1} reachL={[224, 1034]} reachR={[198, 1034]} armsFront
		turn={0.45} look={[1, 0.15]} mouth={wish > 0.5 ? 'soft' : 'flat'} tilt={L(0, -4, wish)} brows={L(0, 0.25, wish)} />
	<Look g={g} />
</Cam>);
/** she sits close, chin in hands, listening */
export const KidListen: React.FC<SP> = ({t, lt, id, g = 'mem'}) => (<Cam fx={L(620, 600, k(lt, 0, 3))} fy={1240} z={L(1.15, 1.25, k(lt, 0, 3))}>
	<LivingRoom t={t} m="mem" />
	<Sisters t={t} lt={lt + 1} id={id} />
	<Z id={id + 'k'} who="zKid" t={t} x={420} y={1600} sit="floor" seed={1} reachL={[438, 1326]} reachR={[402, 1326]} armsFront
		turn={0.5} look={[1, -0.1]} mouth="smile" tilt={-5 + Math.sin(lt * 1.2) * 2} />
	<Look g={g} />
</Cam>);
const DressProp: React.FC<{c?: string; c2?: string}> = ({c = '#f0c66a', c2 = '#d9ae52'}) => (<g>
	<path d="M0,-6 L0,-26 Q0,-38 12,-36" stroke="#9a8a7a" strokeWidth={4} fill="none" /><path d="M-60,14 L0,-6 L60,14" stroke="#9a8a7a" strokeWidth={5} fill="none" />
	<path d="M-44,12 L44,12 L50,90 L96,300 Q0,320 -96,300 L-50,90 Z" fill={c} /><path d="M-50,92 Q0,104 50,92" stroke={c2} strokeWidth={6} fill="none" />
	{[-40, 0, 40].map((x) => <path key={x} d={`M${x * 0.5},100 Q${x * 0.9},200 ${x * 1.4},300`} stroke={c2} strokeWidth={4} fill="none" opacity={0.7} />)}
</g>);
/** wish vignettes: sisters sharing clothes / one upset / combing hair */
export const SisClothes: React.FC<SP> = ({t, lt, id, g = 'mem'}) => {
	const told = k(lt, 0.9, 1.3);
	return (<Cam fx={600} fy={L(1060, 1010, k(lt, 0, 2))} z={L(1.12, 1.2, k(lt, 0, 2))}>
		<Bedroom t={t} m="warm" />
		<Z id={id + 'a'} who="sisA" t={t} x={470} y={1480} seed={7} reachL={[528, 905 + Math.sin(lt * 2) * 6]} itemL={<DressProp />} reachR={[408, 1150]} armsFront turn={0.4} look={[1, 0]} mouth="grin" tilt={2 + Math.sin(lt * 2.5) * 2} />
		<Z id={id + 'b'} who="sisB" t={t} x={790} y={1490} seed={9} reachL={[850, 1170]} reachR={L(0, 1, told) > 0.5 ? [700, 1040] : [730, 1170]} turn={-0.45} look={[-1, -0.1]} mouth={told > 0.5 ? 'grin' : 'frown'} brows={told > 0.5 ? 0 : 0.4} tilt={-3} />
		<Look g={g} />
	</Cam>);
};
export const SisUpset: React.FC<SP> = ({t, lt, id, g = 'mem'}) => (<Cam fx={L(470, 440, k(lt, 0, 2.7))} fy={1060} z={L(1.12, 1.22, k(lt, 0, 2.7))}>
	<LivingRoom t={t} m="warm" />
	<Z id={id + 'b'} who="sisB" t={t} x={180} y={1440} sit="chair" seed={9} reachL={[150, 1098]} reachR={[212, 1098]} armsFront turn={-0.5} look={[-1, 0.25]} mouth="frown" brows={0.45} tilt={-4} />
	<Z id={id + 'a'} who="sisA" t={t} x={760} y={1480} seed={7} reachR={[676 + Math.sin(lt * 8) * 14, 860]} turn={-0.35} look={[-1, 0]} mouth="smile" handR={Math.sin(lt * 8) * 10} />
	<Look g={g} />
</Cam>);
export const SisHair: React.FC<SP> = ({t, lt, id, g = 'mem'}) => {
	const stroke = 0.5 - 0.5 * Math.cos(lt * 3);
	return (<Cam fx={600} fy={L(1060, 1020, k(lt, 0, 1.5))} z={L(1.25, 1.32, k(lt, 0, 1.5))}>
		<Bedroom t={t} m="warm" />
		<Z id={id + 'b'} who="sisB" t={t} x={500} y={1470} sit="chair" seed={9} blink={1} mouth="smile" tilt={4} />
		<Z id={id + 'a'} who="sisA" t={t} x={740} y={1480} seed={7} reachR={[614, 928 + stroke * 70]} itemR={<g transform="rotate(80)"><Comb /></g>} armsFront turn={-0.4} look={[-0.8, 0.4]} mouth="smile" />
		<Look g={g} />
	</Cam>);
};
/** little Zahraa alone by the window, wishing */
export const KidWindow: React.FC<SP> = ({t, lt, id, g = 'mem'}) => (<Cam fx={560} fy={L(1180, 1220, k(lt, 0, 2.5))} z={L(1.15, 1.35, k(lt, 0, 2.5))}>
	<WindowRoom t={t} m="mem" />
	<Z id={id + 'k'} who="zKid" t={t} x={560} y={1580} sit="floor" seed={1} reachL={[594, 1508]} reachR={[526, 1508]} armsFront look={[0.25, -0.85]} mouth="soft" tilt={L(-2, -6, k(lt, 0.5, 2))} />
	<Look g={g} />
</Cam>);

/* ======================= school ======================= */
export const ZD = 360, FD = 740, CY = 1440;
const DeskZ: React.FC<{side: 'z' | 'f'; open?: boolean}> = ({side, open = true}) => side === 'z'
	? <Desk x={ZD} y={1570} w={360} items={<><Notebook x={50} c="#8fb0c8" open={open} /><Pencil x={-110} rot={-6} /></>} />
	: <Desk x={FD} y={1570} w={360} items={<><Notebook x={-60} c="#d98f7a" /></>} />;
/** first meeting: the classmate sits down at the next desk, they glance and smile */
export const ClassMeet: React.FC<SP & {fx?: number; fy?: number; z?: number}> = ({t, lt, id, g = 'warm', fx, fy, z}) => {
	const sit = k(lt, 0.5, 1.3), books = lt < 1.5, glanceZ = k(lt, 1.9, 2.3), glanceF = k(lt, 1.6, 2.0), wave = k(lt, 2.7, 3.0) * (1 - k(lt, 3.8, 4.1));
	return (<Cam fx={fx ?? L(560, 550, k(lt, 0, 4))} fy={fy ?? 1000} z={z ?? L(1.12, 1.25, k(lt, 0, 4))}>
		<Classroom t={t} />
		<Z id={id + 'z'} who="zTeen" t={t} x={ZD} y={CY} sit="chair" seed={1} armsFront
			reachR={glanceZ > 0.5 ? [318, 1276] : [326 + Math.sin(lt * 7) * 8, 1278]} itemR={<HeldPencil rot={-20} />} reachL={[404, 1280]}
			look={lp2([0.1, 0.8], [1, 0], glanceZ)} turn={L(0, 0.45, glanceZ)} mouth={lt > 2.5 ? 'smile' : 'flat'} />
		<Z id={id + 'f'} who="zfTeen" t={t} x={FD} y={CY} sit="chair" sitAmt={sit} seed={5} armsFront
			reachL={books ? [752, 990] : [792, 1278]} itemL={books ? <BooksHeld /> : undefined}
			reachR={wave > 0.01 ? lp2([700, 1278], [668 + Math.sin(lt * 9) * 10, 860], wave) : books ? [728, 1000] : [700, 1278]}
			look={lp2([0, 0.3], [-1, 0], glanceF)} turn={L(0, -0.45, glanceF)} mouth={lt > 2.0 ? 'smile' : 'soft'} />
		<DeskZ side="z" /><DeskZ side="f" />
		{!books && <g transform={`translate(${FD + 110},${1570 - 282})`}><BooksHeld /></g>}
		<Look g={g} />
	</Cam>);
};
/** "her name is Zahraa too": hand-on-chest gestures, surprise, laugh */
export const ClassName: React.FC<SP> = ({t, lt, id, g = 'warm'}) => {
	const fP = k(lt, 0.1, 0.45) * (1 - k(lt, 1.6, 1.9)), zP = k(lt, 0.9, 1.25), sur = k(lt, 0.45, 0.7) * (1 - k(lt, 1.0, 1.2));
	return (<Cam fx={550} fy={L(880, 870, k(lt, 0, 2.3))} z={L(1.5, 1.6, k(lt, 0, 2.3))}>
		<Classroom t={t} />
		<Z id={id + 'z'} who="zTeen" t={t} x={ZD} y={CY} sit="chair" seed={1} armsFront reachR={[318, 1278]} reachL={lp2([404, 1280], [372, 985], zP)}
			look={[1, 0]} turn={0.45} mouth={sur > 0.4 ? 'open' : lt > 1.1 ? 'grin' : 'smile'} brows={sur > 0.4 ? -0.5 : 0} tilt={lt > 1.2 ? 3 : 0} />
		<Z id={id + 'f'} who="zfTeen" t={t} x={FD} y={CY} sit="chair" seed={5} armsFront reachR={lp2([700, 1278], [728, 990], fP)} reachL={[792, 1278]}
			look={[-1, 0]} turn={-0.45} mouth={lt > 1.1 ? 'grin' : 'smile'} tilt={lt > 1.2 ? -3 : 0} />
		<DeskZ side="z" /><DeskZ side="f" />
		<Look g={g} />
	</Cam>);
};
/** close on teen Zahraa, watching her new friend with a quiet smile */
export const ClassClose: React.FC<SP & {mouth?: ZMouth}> = ({t, lt, id, g = 'warm', mouth = 'smile'}) => (<Cam fx={L(440, 430, k(lt, 0, 4))} fy={L(830, 815, k(lt, 0, 4))} z={L(2.05, 2.3, k(lt, 0, 4))}>
	<Classroom t={t} />
	<Z id={id + 'z'} who="zTeen" t={t} x={ZD} y={CY} sit="chair" seed={1} armsFront reachR={[318, 1278]} reachL={[404, 1280]}
		look={[1, Math.sin(lt * 0.7) * 0.1]} turn={0.4} mouth={mouth} tilt={L(0, 3, k(lt, 1, 3))} />
	<Z id={id + 'f'} who="zfTeen" t={t} x={FD} y={CY} sit="chair" seed={5} armsFront reachR={[706 + Math.sin(lt * 7) * 8, 1278]} itemR={<HeldPencil />} reachL={[792, 1280]} look={[-0.3, 0.8]} mouth="soft" />
	<DeskZ side="z" /><DeskZ side="f" />
	<Look g={g} />
</Cam>);
/** studying together over one notebook */
export const ClassNotes: React.FC<SP> = ({t, lt, id, g = 'warm'}) => (<Cam fx={550} fy={L(1000, 980, k(lt, 0, 3.9))} z={L(1.32, 1.42, k(lt, 0, 3.9))}>
	<Classroom t={t} />
	<Z id={id + 'z'} who="zTeen" t={t} x={ZD} y={CY} sit="chair" seed={1} armsFront reachR={[330, 1280]} reachL={[512, 1282]}
		look={lt % 2.2 < 1.5 ? [0.7, 0.75] : [1, 0]} turn={0.4} mouth={lt % 2.2 < 1.5 ? 'soft' : 'smile'} tilt={2 + Math.sin(lt * 2.4) * 3} />
	<Z id={id + 'f'} who="zfTeen" t={t} x={FD} y={CY} sit="chair" seed={5} armsFront reachR={[606 + Math.sin(lt * 1.6) * 16, 1272]} itemR={<HeldPencil rot={-50} />} reachL={[792, 1280]}
		look={lt % 2.2 < 1.5 ? [-0.7, 0.75] : [-1, 0]} turn={-0.4} mouth="smile" tilt={-2} />
	<Desk x={ZD} y={1570} w={360} items={<Pencil x={-110} rot={-6} />} />
	<Desk x={FD} y={1570} w={360} items={<Notebook x={-110} c="#d98f7a" rot={-4} />} />
	<Look g={g} />
</Cam>);
/** a hard page; the friend comes, a hand on her shoulder */
export const ClassHelp: React.FC<SP> = ({t, lt, id, g = 'warm'}) => {
	const touch = k(lt, 0.2, 0.9), up = k(lt, 1.0, 1.4);
	return (<Cam fx={480} fy={L(960, 940, k(lt, 0, 2.9))} z={L(1.32, 1.42, k(lt, 0, 2.9))}>
		<Classroom t={t} />
		<Z id={id + 'z'} who="zTeen" t={t} x={ZD} y={CY} sit="chair" seed={1} armsFront reachR={lp2([302, 862], [318, 1278], up)} reachL={[408, 1280]} itemL={<HeldPencil rot={-20} />}
			look={lp2([0, 0.8], [1, -0.55], up)} turn={L(0, 0.45, up)} mouth={lt > 1.6 ? 'smile' : 'flat'} brows={L(0.3, 0, up)} tilt={L(-6, 0, up)} />
		<Z id={id + 'f'} who="zfTeen" t={t} x={596} y={CY} seed={5} reachR={lp2([566, 1110], [452, 1040], touch)} reachL={[650, 1110]}
			look={[-1, 0.55]} turn={-0.45} mouth={lt > 1.2 ? 'smile' : 'soft'} tilt={-4} />
		<DeskZ side="z" />
		<Look g={g} />
	</Cam>);
};
/** laughing together by the classroom window */
export const ClassLaugh: React.FC<SP> = ({t, lt, id, g = 'warm'}) => {
	const cover = k(lt, 0.5, 0.8) * (1 - k(lt, 2.4, 2.8));
	return (<Cam fx={1400} fy={L(830, 800, k(lt, 0, 4.2))} z={L(1.45, 1.65, k(lt, 0, 4.2))}>
		<Classroom t={t} />
		<Z id={id + 'z'} who="zTeen" t={t} x={1300} y={CY} seed={1} reachR={lp2([1250, 1110], [1298, 694], cover)} armsFront look={[1, 0]} turn={0.4} mouth="grin" tilt={4 + Math.sin(lt * 5) * 1.5} />
		<Z id={id + 'f'} who="zfTeen" t={t} x={1500} y={CY} seed={5} reachR={[1374, 930]} look={[-1, 0]} turn={-0.4} mouth="grin" tilt={-5 + Math.sin(lt * 5 + 1) * 1.5} />
		<Look g={g} />
	</Cam>);
};
/** walking the hallway side by side (framed above the knees) */
export const HallWalk: React.FC<SP> = ({t, lt, id, g = 'warm'}) => {
	const v = 62, zx = 300 + v * lt, fxx = 540 + v * lt, ph = lt * 6.2;
	const talkZ = Math.sin(lt * 1.4) > 0;
	return (<Cam fx={420 + v * lt} fy={760} z={1.6}>
		<Hallway t={t} />
		<Z id={id + 'z'} who="zTeen" t={t} x={zx} y={CY} seed={1} walk={ph} walkAmt={1} reachR={[zx - 14, 990]} itemR={<BooksHeld />} armsFront look={[1, 0]} turn={0.45} mouth={talkZ ? 'smile' : 'grin'} />
		<Z id={id + 'f'} who="zfTeen" t={t} x={fxx} y={CY} seed={5} walk={ph + Math.PI} walkAmt={1} reachL={[fxx + 14, 990]} itemL={<BooksHeld c="#b98a9a" c2="#a9c29a" />} armsFront look={[-1, 0]} turn={-0.4} mouth={talkZ ? 'grin' : 'smile'} />
		<Look g={g} />
	</Cam>);
};
/** on the hallway bench: one tells, the other listens */
export const HallBench: React.FC<SP> = ({t, lt, id, g = 'warm'}) => (<Cam fx={1435} fy={L(900, 880, k(lt, 0, 3))} z={L(1.42, 1.52, k(lt, 0, 3))}>
	<Hallway t={t} />
	<Z id={id + 'z'} who="zTeen" t={t} x={1300} y={CY} sit="chair" seed={1} armsFront reachL={[1372 + Math.sin(lt * 2.5) * 26, 1070 + Math.sin(lt * 3.3) * 22]} handL={Math.sin(lt * 2.5) * 20} reachR={[1262, 1200]}
		look={[1, 0]} turn={0.45} mouth={Math.sin(lt * 1.7) > 0 ? 'smile' : 'soft'} brows={Math.sin(lt * 2.1) * 0.25} tilt={Math.sin(lt * 1.5) * 3} />
	<Z id={id + 'f'} who="zfTeen" t={t} x={1570} y={CY} sit="chair" seed={5} armsFront reachL={[1586, 908]} reachR={[1532, 1200]}
		look={[-1, 0.1]} turn={-0.45} mouth="smile" tilt={-5 + Math.sin(lt * 1.8) * 3} />
	<Look g={g} />
</Cam>);
/** the two teens standing together in the hallway — matches the wedding two-shot positions */
export const HallTwo: React.FC<SP & {fx: number; fy: number; z: number}> = ({t, lt, id, g = 'mem', fx, fy, z}) => (<Cam fx={fx} fy={fy} z={z}>
	<Hallway t={t} />
	<Z id={id + 'z'} who="zTeen" t={t} x={BX} y={CY} seed={1} reachR={[BX - 10, 990]} itemR={<BooksHeld />} armsFront look={[1, 0]} turn={0.4} mouth="smile" tilt={3} />
	<Z id={id + 'f'} who="zfTeen" t={t} x={FX} y={CY} seed={5} reachL={[FX + 12, 990]} itemL={<BooksHeld c="#b98a9a" c2="#a9c29a" />} armsFront look={[-1, 0]} turn={-0.4} mouth="grin" tilt={-3 + Math.sin(lt * 2) * 1.5} />
	<Look g={g} />
</Cam>);

/* ======================= bridal prep ======================= */
/** adult Zahraa beside her wedding dress, touching the fabric */
export const DressLook: React.FC<SP & {fx?: number; fy?: number; z?: number}> = ({t, lt, id, g = 'warm', fx, fy, z}) => {
	const touch = k(lt, 0.8, 1.9);
	return (<Cam fx={fx ?? L(640, 600, k(lt, 0, 3.6))} fy={fy ?? L(1000, 860, k(lt, 0, 3.6))} z={z ?? L(1.05, 1.45, k(lt, 0, 3.6))}>
		<BrideRoom t={t} />
		<Mannequin x={800} t={t} />
		<Z id={id + 'a'} who="zAdult" t={t} x={500} y={1450} seed={2} reachL={lp2([566, 1100], [706 + Math.sin(lt * 1.6) * 8 * touch, 962], touch)} reachR={[440, 1100]}
			look={[1, -0.25]} turn={0.5} mouth={lt > 2.4 ? 'smile' : 'soft'} tilt={L(0, 4, k(lt, 1, 3))} />
		<Look g={g} />
	</Cam>);
};
/** the bride at the vanity, her friend fixing the flowers in her hair */
export const VanityPrep: React.FC<SP> = ({t, lt, id, g = 'warm'}) => {
	const fix = k(lt, 0.2, 0.8), sw = Math.sin(lt * 3) * 6 * fix;
	return (<Cam fx={640} fy={L(860, 840, k(lt, 0, 3.2))} z={L(1.5, 1.6, k(lt, 0, 3.2))}>
		<BrideRoom t={t} />
		<Z id={id + 'b'} who="zBride" t={t} x={560} y={1460} sit="chair" seed={2} reachR={[528, 1210]} reachL={[594, 1212]} itemR={<Bouquet s={0.8} />} armsFront look={[0.8, -0.3]} turn={0.35} mouth="smile" tilt={4} />
		<Z id={id + 'f'} who="zfAdult" t={t} x={800} y={1450} seed={5} reachR={lp2([780, 1090], [668 + sw, 724 + sw * 0.5], fix)} reachL={[826, 1100]} look={[-0.9, 0.2]} turn={-0.45} mouth="smile" tilt={-3} />
		<Look g={g} />
	</Cam>);
};
