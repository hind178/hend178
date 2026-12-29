// «هند وديمَن» — reusable shots. Each returns a full camera shot (t = episode time, lt = time inside the shot).
// Gaze: look[0] > 0 = looking screen-right. Hind sits/stands screen-left, Deman screen-right (kept the same in every episode).
import React from 'react';
import {Cam as CamV} from '../lastcall/LastCallEP01';
import {ZLand, k, L, Grade} from '../zahraa/Common';
import {Z, ZMouth, ZWho, ZC} from '../zahraa/Rig';
import {Kitchen, Bedroom, LivingRoom} from '../zahraa/Sets';
import {Classroom, Desk, Notebook, Pencil, HeldPencil, BooksHeld, Hallway} from '../zahraa/ZFSets';
import {Yard} from '../hd/Sets';
import {CafeSet} from '../noor/Kit';
import {Office, OfficeChair, OfficeDesk, Laptop, Plant} from '../omar/Kit';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {StudentChair, Backpack, Satchel} from './Kit';

type V2 = [number, number];
const lp2 = (a: V2, b: V2, x: number): V2 => [L(a[0], b[0], x), L(a[1], b[1], x)];
/* landscape-aware camera: in the 16:9 cut the wider window stays inside the painted plates */
export const Cam: React.FC<{fx: number; fy: number; z: number; children: React.ReactNode}> = ({fx, fy, z, children}) => {
	const land = React.useContext(ZLand);
	if (!land) return <CamV fx={fx} fy={fy} z={z}>{children}</CamV>;
	const zz = Math.max(z * 0.95, 0.98), hw = 1422 / zz, hh = 800 / zz;
	const cx = (lo: number, hi: number, v: number) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)));
	return <CamV fx={cx(-1000 + hw, 2080 - hw, fx)} fy={cx(-100 + hh, 2100 - hh, fy - 40)} z={zz}>{children}</CamV>;
};
export const Warm: React.FC<{a?: number}> = ({a = 0.7}) => <MoodGrade m="warm" a={a} />;

/** per-character performance */
export type CS = {look?: V2; turn?: number; mouth?: ZMouth; talk?: boolean; brows?: number; tilt?: number; lid?: number;
	pose?: 'desk' | 'write' | 'chin' | 'gesture' | 'laugh' | 'fold' | 'cup' | 'lap' | 'type'; blink?: number};
export type SP = {t: number; lt: number; id: string; fx?: number; fy?: number; z?: number};

const HX = 360, DX = 740, CY = 1440, DESK_Y = 1470, TOP = 1135; // seated in class: desk top at elbow height
/** desk sized for these rigs: top surface at y=TOP, feet on y */
export const TDesk: React.FC<{x: number; y?: number; w?: number; items?: React.ReactNode; c?: string; c2?: string; panel?: boolean; top?: number}> = ({x, y = DESK_Y, w = 380, items, c = '#c79a68', c2 = '#a97d50', panel = true, top: TOP = 1135}) => (<g transform={`translate(${x},0)`}>
	<rect x={-w / 2 + 16} y={TOP + 20} width={14} height={y - TOP - 20} fill={c2} /><rect x={w / 2 - 30} y={TOP + 20} width={14} height={y - TOP - 20} fill={c2} />
	{panel && <rect x={-w / 2 + 10} y={TOP + 22} width={w - 20} height={(y - TOP) * 0.8} rx={6} fill={c2} />}
	{panel && <rect x={-w / 2 + 10} y={TOP + 22} width={w - 20} height={10} fill="#000" opacity={0.08} />}
	<rect x={-w / 2} y={TOP} width={w} height={24} rx={6} fill={c} /><rect x={-w / 2} y={TOP} width={w} height={7} rx={3} fill="#fff" opacity={0.18} />
	<ellipse cx={0} cy={y + 4} rx={w * 0.5} ry={12} fill="#000" opacity={0.08} />
	<g transform={`translate(0,${TOP})`}>{items}</g>
</g>);
const tk = (c: CS | undefined, t: number) => (c?.talk ? t : 0);
const mo = (c: CS | undefined, d: ZMouth = 'soft'): ZMouth => (c?.talk ? 'talk' : c?.mouth ?? d);

/* hands for a seated character at a desk/table (x = body x, side: +1 she faces screen-right) */
const seatedHands = (x: number, side: 1 | -1, pose: CS['pose'], t: number, top = TOP) => {
	const near = x + side * 66, far = x - side * 66; // near = hand on the side she faces
	const w = Math.sin(t * 7) * 7;
	switch (pose) {
		case 'write': return {n: [near - side * 6 + w, top - 4] as V2, f: [far, top - 2] as V2, pencil: true};
		case 'chin': return {n: [x + side * 26, 832] as V2, f: [far + side * 10, top - 2] as V2};
		case 'gesture': return {n: [near + side * 50 + Math.sin(t * 3) * 10, top - 92 + Math.sin(t * 4.2) * 12] as V2, f: [far, top - 2] as V2};
		case 'laugh': return {n: [x + side * 10, 930 + Math.sin(t * 9) * 6] as V2, f: [far, top - 2] as V2};
		case 'fold': return {n: [near, top - 2] as V2, f: [far, top - 2] as V2};
		case 'cup': return {n: [near + side * 26, top - 30] as V2, f: [far, top - 2] as V2, cup: true};
		case 'type': return {n: [near + side * 30 + Math.sin(t * 14) * 5, top - 6] as V2, f: [far + side * 20 + Math.sin(t * 13 + 1) * 5, top - 6] as V2};
		default: return {n: [near, top - 2] as V2, f: [far, top - 2] as V2};
	}
};
/** seated character with hands placed by pose. side=+1 faces screen-right */
export const Seated: React.FC<{who: ZWho; id: string; t: number; x: number; y?: number; side: 1 | -1; c?: CS; top?: number; seed?: number; s?: number; sitAmt?: number}> = ({who, id, t, x, y = CY, side, c, top = TOP, seed = 1, s = 1, sitAmt}) => {
	const h = seatedHands(x, side, c?.pose, t, top);
	const scr = (v: V2) => v; // hands are already in world space
	const nearHand = side === 1 ? 'reachL' : 'reachR', farHand = side === 1 ? 'reachR' : 'reachL';
	const nearItem = side === 1 ? 'itemL' : 'itemR';
	const props: Record<string, unknown> = {[nearHand]: scr(h.n), [farHand]: scr(h.f)};
	if (h.pencil) props[nearItem] = <HeldPencil rot={side * -20} />;
	if (h.cup) props[nearItem] = <Cup />;
	return <Z who={who} id={id} t={t} x={x} y={y} s={s} sit="chair" sitAmt={sitAmt} seed={seed} armsFront
		look={c?.look ?? [side * 0.2, 0.5]} turn={c?.turn ?? side * 0.15} mouth={mo(c)} talk={tk(c, t)} brows={c?.brows ?? 0} tilt={c?.tilt ?? 0} lid={c?.lid ?? 0} blink={c?.blink}
		{...props} />;
};
export const Cup: React.FC<{c?: string}> = ({c = '#f4efe6'}) => (<g><path d="M-20,-44 L20,-44 L16,0 L-16,0 Z" fill={c} /><path d="M18,-34 Q34,-30 18,-14" stroke={c} strokeWidth={6} fill="none" /><ellipse cx={0} cy={-44} rx={20} ry={5} fill="#9a6a44" /></g>);

/* ======================= classroom ======================= */
const BackRow: React.FC<{t: number; id: string}> = ({t, id}) => (<g transform="translate(540,1290) scale(0.72) translate(-540,-1440)">
	<Seated who="cls1" id={id + 'b1'} t={t} x={60} side={1} c={{look: [0.1, 0.4], pose: 'write'}} seed={3} />
	<TDesk x={60} w={330} items={<Notebook x={30} c="#c7a86a" />} />
	<Seated who="cls2" id={id + 'b2'} t={t} x={1020} side={-1} c={{look: [-0.1, 0.3], pose: 'desk'}} seed={6} />
	<TDesk x={1020} w={330} items={<Notebook x={-30} c="#9cb59a" />} />
</g>);
export const ClassDuo: React.FC<SP & {h?: CS; d?: CS; back?: boolean; hSit?: number; dSit?: number}> = ({t, lt, id, fx = 550, fy = 1080, z = 1.15, h, d, back = true, hSit, dSit}) => (
	<Cam fx={fx} fy={fy} z={z}>
		<Classroom t={t} />
		{back && <BackRow t={t} id={id} />}
		<Seated who="hnd" id={id + 'h'} t={t} x={HX} side={1} c={h} seed={1} sitAmt={hSit} />
		<Seated who="dmn" id={id + 'd'} t={t} x={DX} side={-1} c={d} seed={5} sitAmt={dSit} />
		<TDesk x={HX} w={360} items={<><Notebook x={40} c="#8fb0c8" /><Pencil x={-110} rot={-6} /></>} />
		<TDesk x={DX} w={360} items={<><Notebook x={-50} c="#e3a3a8" /></>} />
		<g transform={`translate(${DX + 210},${FLOORY})`}><Backpack s={0.8} /></g>
		<g transform={`translate(${HX - 215},${FLOORY})`}><Satchel s={0.8} strap={false} /></g>
		<Warm />
	</Cam>);
const FLOORY = 1475;

/** single close-up at a desk: one girl only (for mirrored "same habit" pairs) */
export const DeskSolo: React.FC<SP & {who: ZWho; c?: CS; book?: string; side?: 1 | -1}> = ({t, id, who, c, fx, fy = 1060, z = 1.9, book = '#8fb0c8', side: sd}) => {
	const x = 540, side = sd ?? (who === 'dmn' ? -1 : 1), top = TOP + (1010 - ZC[who].H) * 0.75;
	return (<Cam fx={fx ?? x} fy={fy} z={z}>
		<Classroom t={t} />
		<Seated who={who} id={id} t={t} x={x} side={side as 1 | -1} c={c} seed={who === 'hnd' ? 1 : 5} top={top} />
		<TDesk x={x} w={420} top={top} items={<><Notebook x={side * 46} c={book} /><Pencil x={-side * 120} rot={-6} /></>} />
		<Warm />
	</Cam>);
};

/* ======================= corridor ======================= */
/** both walking side by side (dir -1 = towards screen-left). p = 0..1 across the shot */
export const CorridorWalk: React.FC<SP & {p: number; dir?: 1 | -1; h?: CS; d?: CS; stop?: number}> = ({t, id, p, dir = -1, h, d, stop = 0, fx, fy = 980, z = 1.15}) => {
	const x0 = L(dir < 0 ? 900 : 180, dir < 0 ? 180 : 900, p), walkA = 1 - stop;
	const hx = x0 + (dir < 0 ? -110 : 110) * 0 - 90, dx = x0 + 120;
	return (<Cam fx={fx ?? L(560, 520, p)} fy={fy} z={z}>
		<Hallway t={t} />
		<Z who="dmn" id={id + 'd'} t={t} x={dx} y={1450} s={0.92} walk={t * 1.7} walkAmt={walkA} seed={5}
			look={d?.look ?? [dir * 0.8, 0.1]} turn={d?.turn ?? dir * 0.75} mouth={mo(d, 'smile')} talk={tk(d, t)} armsFront reachR={[dx - 40 * dir * -1, 1040]} reachL={[dx + 30, 1050]} itemL={<BooksHeld c="#e3a3a8" c2="#f2e3c8" />} />
		<Z who="hnd" id={id + 'h'} t={t} x={hx} y={1460} s={0.93} walk={t * 1.7 + 1.4} walkAmt={walkA} seed={1}
			look={h?.look ?? [dir * 0.8, 0.1]} turn={h?.turn ?? dir * 0.75} mouth={mo(h, 'smile')} talk={tk(h, t)} armsFront reachL={[hx + 30, 1046]} reachR={[hx - 30, 1052]} itemR={<BooksHeld c="#8fb0c8" c2="#e9d6a8" />} />
		<Warm />
	</Cam>);
};
/** standing and talking in the corridor (by the notice board) */
export const CorridorTalk: React.FC<SP & {h?: CS; d?: CS; hArm?: V2; dArm?: V2}> = ({t, id, h, d, fx = 540, fy = 980, z = 1.25, hArm, dArm}) => (
	<Cam fx={fx} fy={fy} z={z}>
		<Hallway t={t} />
		<Z who="hnd" id={id + 'h'} t={t} x={380} y={1450} seed={1} look={h?.look ?? [1, 0]} turn={h?.turn ?? 0.45} mouth={mo(h, 'smile')} talk={tk(h, t)} brows={h?.brows ?? 0} tilt={h?.tilt ?? 0}
			armL={hArm ?? (h?.talk ? [L(10, 30, 0.5 + 0.5 * Math.sin(t * 3)), -40] : [6, -8])} armR={[4, -6]} />
		<Z who="dmn" id={id + 'd'} t={t} x={720} y={1450} seed={5} look={d?.look ?? [-1, 0]} turn={d?.turn ?? -0.45} mouth={mo(d, 'smile')} talk={tk(d, t)} brows={d?.brows ?? 0} tilt={d?.tilt ?? 0}
			armR={dArm ?? (d?.talk ? [L(10, 30, 0.5 + 0.5 * Math.sin(t * 3 + 1)), -40] : [6, -8])} armL={[4, -6]} />
		<Warm />
	</Cam>);

/* ======================= break area (institute yard) ======================= */
export const Bench: React.FC<{x: number; w?: number}> = ({x, w = 520}) => (<g transform={`translate(${x},1450)`}>
	<rect x={-w / 2} y={-276} width={w} height={30} rx={8} fill="#a8774e" /><rect x={-w / 2} y={-276} width={w} height={8} rx={4} fill="#c79a6e" />
	<rect x={-w / 2} y={-470} width={w} height={26} rx={8} fill="#a8774e" /><rect x={-w / 2} y={-410} width={w} height={26} rx={8} fill="#9a6b44" />
	{[-w / 2 + 30, w / 2 - 30].map((bx) => <g key={bx}><rect x={bx - 9} y={-476} width={18} height={476} fill="#6f5a48" /></g>)}
</g>);
/** the classmates' group laughing (the friendly kind) */
export const Group: React.FC<{t: number; id: string; x?: number; s?: number; laugh?: number}> = ({t, id, x = 760, s = 0.86, laugh = 1}) => {
	const b = (ph: number) => Math.sin(t * 8 + ph) * 0.06 * laugh;
	return (<g>
		<Z who="cls3" id={id + 'g3'} t={t} x={x - 160 * s} y={1430} s={s} seed={7} look={[0.8, 0.1]} turn={0.35} tilt={b(0)} mouth={laugh > 0.3 ? 'grin' : 'smile'} armL={[18, -70]} armR={[6, -10]} />
		<Z who="cls4" id={id + 'g4'} t={t} x={x + 170 * s} y={1430} s={s} seed={8} look={[-0.8, 0.1]} turn={-0.35} tilt={b(1.3)} mouth={laugh > 0.3 ? 'grin' : 'smile'} armR={[12, -30]} armL={[8, -20]} />
		<Z who="cls1" id={id + 'g1'} t={t} x={x} y={1440} s={s * 1.02} seed={9} look={[0, 0.2]} turn={0} tilt={b(2.4)} mouth={laugh > 0.3 ? 'open' : 'smile'} armL={[10, -110]} armR={[8, -10]} />
	</g>);
};
export const YardLook: React.FC<SP & {h?: CS; d?: CS; laugh?: number; sit?: boolean}> = ({t, id, h, d, laugh = 1, sit = false, fx = 560, fy = 1000, z = 1.05}) => (
	<Cam fx={fx} fy={fy} z={z}>
		<Yard t={t} />
		<Group t={t} id={id} x={830} laugh={laugh} />
		<Bench x={620} w={260} />
		<Z who="hnd" id={id + 'h'} t={t} x={225} y={1440} s={0.9} sit={sit ? 'chair' : undefined} seed={1} look={h?.look ?? [1, 0]} turn={h?.turn ?? 0.35} mouth={mo(h, 'soft')} talk={tk(h, t)} brows={h?.brows ?? 0} tilt={h?.tilt ?? 0}
			armsFront reachL={[271, 1046]} reachR={[193, 1052]} itemL={<BooksHeld c="#8fb0c8" c2="#e9d6a8" />} />
		<Z who="dmn" id={id + 'd'} t={t} x={415} y={1440} s={0.9} sit={sit ? 'chair' : undefined} seed={5} look={d?.look ?? [1, 0]} turn={d?.turn ?? 0.35} mouth={mo(d, 'soft')} talk={tk(d, t)} brows={d?.brows ?? 0} tilt={d?.tilt ?? 0}
			armsFront reachL={[445, 1150]} reachR={[387, 1150]} />
		<Warm a={0.6} />
	</Cam>);
/** the pair close: they look at each other (shared look) */
export const PairClose: React.FC<SP & {h?: CS; d?: CS; set?: 'yard' | 'class' | 'hall' | 'cafe'}> = ({t, id, h, d, set = 'yard', fx = 545, fy = 720, z = 2.0}) => (
	<Cam fx={fx} fy={fy} z={z}>
		{set === 'yard' ? <Yard t={t} /> : set === 'class' ? <Classroom t={t} /> : set === 'hall' ? <Hallway t={t} /> : <CafeSet t={t} />}
		<Z who="hnd" id={id + 'h'} t={t} x={400} y={1450} seed={1} look={h?.look ?? [1, 0]} turn={h?.turn ?? 0.4} mouth={mo(h, 'soft')} talk={tk(h, t)} brows={h?.brows ?? 0} tilt={h?.tilt ?? 0} lid={h?.lid ?? 0} armL={[6, -8]} armR={[4, -6]} />
		<Z who="dmn" id={id + 'd'} t={t} x={690} y={1450} seed={5} look={d?.look ?? [-1, 0]} turn={d?.turn ?? -0.4} mouth={mo(d, 'soft')} talk={tk(d, t)} brows={d?.brows ?? 0} tilt={d?.tilt ?? 0} lid={d?.lid ?? 0} armR={[6, -8]} armL={[4, -6]} />
		<Warm />
	</Cam>);

/* ======================= home ======================= */
/** Hind studying at home (bedroom desk); optional mother at the door */
export const HomeStudy: React.FC<SP & {who?: 'hnd' | 'dmn'; c?: CS; mom?: number; momC?: CS; night?: boolean; think?: number}> = ({t, lt, id, who = 'hnd', c, mom = 0, momC, night, think = 0, fx = 500, fy = 1040, z = 1.2}) => (
	<Cam fx={fx} fy={fy} z={z}>
		<Bedroom t={t} m={night ? 'night' : 'warm'} lamp={night ? 1 : 0.4} />
		{mom > 0 && <Z who="hmom" id={id + 'm'} t={t} x={L(1120, 820, mom)} y={1450} s={0.95} seed={4} walk={t * 1.6} walkAmt={mom < 1 ? 1 : 0} flip
			look={momC?.look ?? [-1, 0.2]} turn={momC?.turn ?? -0.4} mouth={mo(momC, 'smile')} talk={tk(momC, t)} armL={[6, -10]} armR={[4, -8]} />}
		<StudentChair x={330} y={1450} c="#8a6a52" />
		<Seated who={who} id={id + 's'} t={t} x={330} side={1} c={c ?? {pose: 'write', look: [0.3, 0.7]}} seed={who === 'hnd' ? 1 : 5} />
		<TDesk x={400} y={1450} w={440} c="#b58a5e" c2="#946c44" items={<><Notebook x={10} c="#8fb0c8" /><g transform="translate(150,0)"><Lamp on={night ? 1 : 0.3} /></g></>} />
		{think > 0 && <Thoughts t={t} lt={lt} x={350} y={560} a={think} />}
		{night ? <Grade c="#1b2440" a={0.18} mode="multiply" /> : <Warm />}
	</Cam>);
export const Lamp: React.FC<{on?: number}> = ({on = 1}) => (<g>
	<rect x={-30} y={-8} width={60} height={8} rx={3} fill="#5a4a3a" /><line x1={0} y1={-8} x2={-20} y2={-120} stroke="#5a4a3a" strokeWidth={6} />
	<path d="M-60,-112 L20,-150 L30,-120 L-46,-86 Z" fill="#e8c46a" />
	{on > 0 && <ellipse cx={-10} cy={-20} rx={120} ry={30} fill="#ffe7a8" opacity={0.35 * on} />}
</g>);
/** floating thought icons (calendar, clock, book) rising softly */
export const Thoughts: React.FC<{t: number; lt: number; x: number; y: number; a?: number}> = ({t, lt, x, y, a = 1}) => {
	const ic = [
		<g key="c"><rect x={-34} y={-30} width={68} height={60} rx={8} fill="#fff" stroke="#8a7a6a" strokeWidth={4} /><rect x={-34} y={-30} width={68} height={16} rx={6} fill="#d98f7a" />{[0, 1, 2].map((i) => <rect key={i} x={-22 + i * 18} y={-4} width={10} height={10} fill="#bfb3a3" />)}</g>,
		<g key="k"><circle r={30} fill="#fff" stroke="#8a7a6a" strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-18} stroke="#5a4a3a" strokeWidth={4} /><line x1={0} y1={0} x2={14} y2={6} stroke="#5a4a3a" strokeWidth={4} /></g>,
		<g key="b"><path d="M-34,-24 L0,-16 L34,-24 L34,24 L0,30 L-34,24 Z" fill="#fff" stroke="#8a7a6a" strokeWidth={4} /><line x1={0} y1={-16} x2={0} y2={30} stroke="#8a7a6a" strokeWidth={3} /></g>,
	];
	return (<g opacity={a}>{ic.map((g, i) => {const ph = (lt * 0.35 + i / 3) % 1; const o = Math.sin(ph * Math.PI);
		return <g key={i} transform={`translate(${x + (i - 1) * 110 + Math.sin(t * 1.3 + i) * 12},${y - ph * 160}) scale(${0.9 + ph * 0.2})`} opacity={o}>{g}</g>;})}</g>);
};
/** living room with a sibling relaxing while the girl still has a task in her head */
export const Siblings: React.FC<SP & {who?: 'hnd' | 'dmn'; c?: CS; think?: number}> = ({t, lt, id, who = 'hnd', c, think = 0, fx = 560, fy = 1060, z = 1.1}) => {
	const sib: ZWho = who === 'hnd' ? 'hsis' : 'dsis';
	return (<Cam fx={fx} fy={fy} z={z}>
		<LivingRoom t={t} m="warm" />
		<Z who={sib} id={id + 'sib'} t={t} x={790} y={1500} s={who === 'hnd' ? 0.95 : 0.9} sit="floor" seed={11} look={[-0.1, 0.7]} turn={-0.15} mouth="smile" armsFront
			reachL={[820, 1330 + Math.sin(t * 2) * 4]} reachR={[760, 1334]} itemL={who === 'dmn' ? <g transform="rotate(-8)"><rect x={-26} y={-44} width={52} height={80} rx={8} fill="#2a2e35" /><rect x={-21} y={-38} width={42} height={66} rx={4} fill="#9ec7e0" /></g> : undefined} />
		{who === 'hnd' && <g transform="translate(700,1500)">{[0, 1, 2].map((i) => <rect key={i} x={i * 46 - 20} y={-40 - (i === 1 ? 40 : 0)} width={40} height={40} rx={6} fill={['#e2879a', '#7fb0d9', '#f2c46a'][i]} />)}</g>}
		<StudentChair x={300} y={1450} c="#9a7a5a" />
		<Seated who={who} id={id + 's'} t={t} x={300} side={1} c={c ?? {pose: 'chin', look: [0.6, 0.2], mouth: 'flat'}} seed={1} />
		<TDesk x={330} y={1450} w={380} c="#a8774e" c2="#8a6040" items={<Notebook x={30} c={who === 'hnd' ? '#8fb0c8' : '#e3a3a8'} />} />
		{think > 0 && <Thoughts t={t} lt={lt} x={300} y={600} a={think} />}
		<Warm />
	</Cam>);
};

/* ======================= after graduation ======================= */
/** Hind at work (office desk, laptop) */
export const Work: React.FC<SP & {c?: CS}> = ({t, id, c, fx = 540, fy = 1040, z = 1.2}) => (
	<Cam fx={fx} fy={fy} z={z}>
		<Office t={t} desk={false} />
		<g transform="translate(860,1450)"><Plant s={1.1} /></g>
		<OfficeChair x={540} />
		<Z who="hndW" id={id} t={t} x={540} y={1450} s={0.95} sit="chair" seatY={-250} seed={1} armsFront
			look={c?.look ?? [0, 0.4]} turn={c?.turn ?? 0} mouth={mo(c, 'soft')} talk={tk(c, t)} brows={c?.brows ?? 0} tilt={c?.tilt ?? 0}
			reachL={c?.pose === 'chin' ? [560, 1010] : [590 + Math.sin(t * 13) * 5, 1192]} reachR={[490 + Math.sin(t * 12 + 1) * 5, 1194]} />
		<OfficeDesk />
		<g transform="translate(540,1196)"><Laptop glow={0.85} /></g>
		<Warm a={0.5} />
	</Cam>);
/** Deman at her own home: a normal evening in the kitchen */
export const DemanHome: React.FC<SP & {c?: CS}> = ({t, lt, id, c, fx = 560, fy = 1020, z = 1.2}) => {
	const pour = k(lt, 0.8, 1.8) * (1 - k(lt, 3.2, 3.8));
	return (<Cam fx={fx} fy={fy} z={z}>
		<Kitchen t={t} m="warm" />
		<Z who="dmnH" id={id} t={t} x={540} y={1450} seed={5} look={c?.look ?? [0.2, 0.6]} turn={c?.turn ?? 0.15} mouth={mo(c, 'smile')} talk={tk(c, t)} armsFront
			reachL={[L(600, 620, pour), L(1000, 960, pour)]} reachR={[470, 1018]} itemL={<g transform={`rotate(${-pour * 35})`}><path d="M-16,-50 L16,-50 L22,0 L-22,0 Z" fill="#c98a5a" /><path d="M22,-30 L40,-42" stroke="#c98a5a" strokeWidth={6} /></g>} />
		<TDesk x={540} y={1460} w={620} c="#e9e0cf" c2="#8a5e3e" items={<><g transform="translate(-140,0)"><Cup /></g><g transform="translate(-40,0)"><Cup c="#e9e2d6" /></g><g transform="translate(170,0)"><ellipse cx={0} cy={-6} rx={70} ry={12} fill="#f4efe6" /><path d="M-44,-8 Q0,-40 44,-8 Z" fill="#d9a56a" /></g></>} />
		<Warm />
	</Cam>);
};
/** café table: both seated, facing each other */
export const Cafe: React.FC<SP & {h?: CS; d?: CS; hw?: 'hndW' | 'hnd'; dw?: 'dmnO' | 'dmn'}> = ({t, id, h, d, hw = 'hndW', dw = 'dmnO', fx = 540, fy = 1060, z = 1.2}) => {
	const top = TOP;
	return (<Cam fx={fx} fy={fy} z={z}>
		<CafeSet t={t} />
		<StudentChair x={320} y={1450} c="#6a4a36" /><StudentChair x={760} y={1450} c="#6a4a36" />
		<Seated who={hw} id={id + 'h'} t={t} x={320} side={1} c={{turn: 0.5, look: [1, 0.1], ...h}} top={top} seed={1} />
		<Seated who={dw} id={id + 'd'} t={t} x={760} side={-1} c={{turn: -0.5, look: [-1, 0.1], ...d}} top={top} seed={5} />
		<g transform={`translate(540,${top})`}>
			<path d={`M-300,6 L300,6 L318,${1450 - top} L-318,${1450 - top} Z`} fill="#efe6d6" />
			<path d={`M-300,6 L300,6 L304,40 L-304,40 Z`} fill="#e3d6c0" />
			{[-200, -70, 70, 200].map((x) => <path key={x} d={`M${x},44 Q${x + 6},${(1450 - top) / 2} ${x * 1.04},${1450 - top - 4}`} stroke="#dccdb4" strokeWidth={4} fill="none" />)}
			<rect x={-306} y={-6} width={612} height={14} rx={6} fill="#8a5e3e" />
			<ellipse cx={0} cy={1450 - top + 6} rx={330} ry={14} fill="#000" opacity={0.08} />
			{h?.pose !== 'cup' && <g transform="translate(-120,-6)"><Cup /></g>}{d?.pose !== 'cup' && <g transform="translate(120,-6)"><Cup c="#e9e2d6" /></g>}
			<g transform="translate(0,-8)"><ellipse cx={0} cy={0} rx={62} ry={12} fill="#f4efe6" /><path d="M-38,-6 Q0,-36 38,-6 Z" fill="#d9a56a" /></g>
			<g transform="translate(200,-8)"><rect x={-8} y={-60} width={16} height={60} rx={4} fill="#b9d3c6" opacity={0.8} /><circle cx={0} cy={-70} r={14} fill="#f2a0a8" /></g>
		</g>
		<Warm />
	</Cam>);
};
/** graduation day: both outside the institute with their certificates */
export const Graduated: React.FC<SP & {h?: CS; d?: CS}> = ({t, lt, id, h, d, fx = 540, fy = 980, z = 1.15}) => {
	const up = k(lt, 0.6, 1.4);
	const Roll = () => <g transform="rotate(-20)"><rect x={-60} y={-12} width={120} height={24} rx={12} fill="#f6f1e6" /><rect x={-8} y={-13} width={16} height={26} fill="#b03a48" /></g>;
	return (<Cam fx={fx} fy={fy} z={z}>
		<Yard t={t} />
		<Z who="hnd" id={id + 'h'} t={t} x={400} y={1450} seed={1} look={h?.look ?? [1, 0]} turn={h?.turn ?? 0.35} mouth={mo(h, 'grin')} talk={tk(h, t)} armsFront
			reachL={lp2([440, 1180], [470, 900], up)} itemL={<Roll />} reachR={[360, 1190]} />
		<Z who="dmn" id={id + 'd'} t={t} x={690} y={1450} seed={5} look={d?.look ?? [-1, 0]} turn={d?.turn ?? -0.35} mouth={mo(d, 'grin')} talk={tk(d, t)} armsFront
			reachR={lp2([650, 1180], [620, 900], up)} itemR={<Roll />} reachL={[730, 1190]} />
		<Warm />
	</Cam>);
};

/* ======================= inserts ======================= */
/** phone in hand, a notification about a rescheduled lecture (icons only, no words) */
export const PhoneNote: React.FC<SP & {n?: number}> = ({t, lt, n = 2}) => {
	const pop = (i: number) => k(lt, 0.4 + i * 0.9, 0.7 + i * 0.9);
	return (<g>
		<rect x={-1100} y={-200} width={3300} height={2320} fill="#2e3346" />
		<circle cx={540} cy={900} r={700} fill="#4a5470" opacity={0.5} />
		<g transform={`translate(540,${980 + Math.sin(t * 1.1) * 6}) rotate(${Math.sin(t * 0.7) * 1.5})`}>
			<rect x={-250} y={-480} width={500} height={960} rx={60} fill="#1e2129" /><rect x={-226} y={-450} width={452} height={900} rx={40} fill="#eef1f6" />
			{Array.from({length: n}).map((_, i) => {const p = pop(i); return (<g key={i} transform={`translate(0,${-300 + i * 190 - (1 - p) * 40})`} opacity={p}>
				<rect x={-200} y={-70} width={400} height={150} rx={26} fill="#fff" stroke="#d6dbe6" strokeWidth={3} />
				{i === 0 ? <g transform="translate(-140,4)"><rect x={-34} y={-30} width={68} height={60} rx={8} fill="#fff" stroke="#c77" strokeWidth={4} /><rect x={-34} y={-30} width={68} height={16} rx={6} fill="#d98f7a" /><path d="M-14,8 L14,8 M6,0 L14,8 L6,16" stroke="#c55" strokeWidth={4} fill="none" /></g>
					: <g transform="translate(-140,4)"><circle r={32} fill="#fff" stroke="#7a9ac0" strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-18} stroke="#4a6a90" strokeWidth={4} /><line x1={0} y1={0} x2={16} y2={4} stroke="#4a6a90" strokeWidth={4} /><path d="M24,-30 A40,40 0 0 1 40,0" stroke="#c55" strokeWidth={4} fill="none" /></g>}
				<rect x={-80} y={-26} width={220} height={16} rx={8} fill="#c9cfdb" /><rect x={-80} y={8} width={160} height={14} rx={7} fill="#dde2ea" />
			</g>);})}
		</g>
	</g>);
};
/** attendance calendar: every day ticked */
export const Calendar: React.FC<SP & {ticks?: number; flip?: number}> = ({t, lt, ticks = 1, flip = 0}) => {
	const n = Math.floor(ticks * 20);
	return (<g>
		<rect x={-1100} y={-200} width={3300} height={2320} fill="#efe3cc" />
		<g transform={`translate(540,960) rotate(${Math.sin(t * 0.6) * 1})`}>
			<rect x={-380} y={-460} width={760} height={900} rx={30} fill="#fffdf7" stroke="#cdbb9c" strokeWidth={6} />
			<rect x={-380} y={-460} width={760} height={150} rx={30} fill="#7f9cc0" />
			{[-200, 0, 200].map((x) => <circle key={x} cx={x} cy={-470} r={18} fill="#8a7a6a" />)}
			{Array.from({length: 20}).map((_, i) => {const cx = -280 + (i % 5) * 140, cy = -230 + Math.floor(i / 5) * 160;
				return (<g key={i}><rect x={cx - 52} y={cy - 52} width={104} height={104} rx={16} fill="#f3ecdf" />
					{i < n && <path d={`M${cx - 26},${cy} L${cx - 6},${cy + 22} L${cx + 30},${cy - 26}`} stroke="#4f8a5e" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>);})}
			{flip > 0 && <path d={`M-380,-310 L380,-310 L380,${-310 + 750 * (1 - flip)} L-380,${-310 + 750 * (1 - flip)} Z`} fill="#fffdf7" stroke="#cdbb9c" strokeWidth={4} opacity={0.97} />}
		</g>
	</g>);
};

/* ======================= years later: Deman and her daughter ======================= */
/** Deman (grown up, at home) on a chair, watching her little daughter play with blocks on the rug */
export const MomDaughter: React.FC<SP & {c?: CS; kid?: CS}> = ({t, id, c, kid, fx = 560, fy = 1060, z = 1.1}) => (<Cam fx={fx} fy={fy} z={z}>
	<LivingRoom t={t} m="warm" />
	<Z who="dmnH" id={id + 's'} t={t} x={390} y={1450} seed={5} look={c?.look ?? [1, 0.45]} turn={c?.turn ?? 0.45} mouth={mo(c, 'smile')} talk={tk(c, t)} brows={c?.brows ?? 0} tilt={c?.tilt ?? 0} lid={c?.lid ?? 0} armL={[6, -8]} armR={[4, -6]} />
	<Z who="dmnK" id={id + 'k'} t={t} x={810} y={1500} s={0.92} sit="floor" seed={12} look={kid?.look ?? [-0.1, 0.7]} turn={kid?.turn ?? -0.15} mouth={mo(kid, 'smile')} talk={tk(kid, t)}
		tilt={kid?.tilt ?? 0} brows={kid?.brows ?? 0} armsFront reachL={[790, 1418 + Math.sin(t * 2.2) * 5]} reachR={[748, 1424 + Math.sin(t * 2.2 + 1.5) * 5]} />
	<g transform="translate(690,1500)">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 46 - 40} y={-40 - (i === 1 ? 40 : 0)} width={40} height={40} rx={6} fill={['#e2879a', '#7fb0d9', '#f2c46a', '#9cc79a'][i]} />)}</g>
	<Warm />
</Cam>);
