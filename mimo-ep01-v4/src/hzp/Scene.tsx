// «Hind, Zari and Pari» — the shared study-table scene. Every shot of both episodes at the table is this component
// with a camera and per-character state, so seating, props and lighting stay continuous.
import React from 'react';
import {Z, ZMouth, ZWho} from '../zahraa/Rig';
import {Cam as CamV} from '../lastcall/LastCallEP01';
import {ZLand} from '../zahraa/Common';
/** camera; in the 16:9 cut the wider window is kept inside the painted plate (x -1000…2080, y -100…2100) */
export const Cam: React.FC<{fx: number; fy: number; z: number; rot?: number; children: React.ReactNode}> = ({fx, fy, z, rot = 0, children}) => {
	const land = React.useContext(ZLand);
	if (!land) return <CamV fx={fx} fy={fy} z={z} rot={rot}>{children}</CamV>;
	const hw = 1422 / z, hh = 800 / z;
	const cx = (lo: number, hi: number, v: number) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)));
	return <CamV fx={cx(-1000 + hw, 2080 - hw, fx)} fy={cx(-100 + hh, 2100 - hh, fy)} z={z} rot={rot}>{children}</CamV>;
};
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Grade, k, L} from '../zahraa/Common';
import {Room, ChairBack, Table, SEAT, TB, TF, Book, Sheet, LoosePencil, PenCup, Eraser, Mug, GripPencil, tipOff, DinnerPlate} from './Set';
import {TALK1, TALK2} from './talk';

export const EpCtx = React.createContext<1 | 2>(1);
type V2 = [number, number];
export const lp2 = (a: V2, b: V2, x: number): V2 => [L(a[0], b[0], x), L(a[1], b[1], x)];
/** is `who` speaking at global time t (word-level) */
export const speaking = (ep: 1 | 2, who: 'h' | 'z' | 'p', t: number) => (ep === 1 ? TALK1 : TALK2).some(([a, b, w]) => w === who && t >= a && t <= b);

export type CS = {
	look?: V2; turn?: number; mouth?: ZMouth; tilt?: number; brows?: number; blink?: number; lid?: number; lean?: number; blush?: number;
	rR?: V2; rL?: V2;             // hand targets (world). R = character's right hand (screen-left)
	pen?: 'R' | 'L' | null;      // which hand holds a pencil
	penRot?: number; write?: number; // pencil angle; write = scribble amount (0..1)
	tipR?: V2;                    // put the pencil TIP here (overrides rR)
	armL?: V2; armR?: V2; itemL?: React.ReactNode; itemR?: React.ReactNode;
};
const WHO: Record<'z' | 'h' | 'p', ZWho> = {z: 'zari', h: 'hind', p: 'pari'};
const SEED = {z: 2, h: 7, p: 4};

/** resolves a character state into Z props; the pencil tip is placed exactly on its target */
const useChar = (key: 'z' | 'h' | 'p', c: CS, t: number, ep: 1 | 2) => {
	const sp = speaking(ep, key, t);
	const wr = c.write ?? 0;
	const scrib: V2 = [Math.sin(t * 9.3 + SEED[key]) * 9 * wr + Math.sin(t * 2.1) * 14 * wr, Math.sin(t * 13.7) * 2.5 * wr];
	const rot = c.penRot ?? -28;
	let rR = c.rR, rL = c.rL;
	if (c.tipR) {const o = tipOff(rot); rR = [c.tipR[0] - o[0] + scrib[0], c.tipR[1] - o[1] + scrib[1]];}
	else if (rR && wr) rR = [rR[0] + scrib[0], rR[1] + scrib[1]];
	const penEl = <GripPencil rot={rot} />;
	return {
		who: WHO[key], seed: SEED[key], look: c.look ?? [0, 0.2], turn: c.turn ?? 0, tilt: c.tilt ?? 0, brows: c.brows ?? 0, blink: c.blink, lid: c.lid, lean: c.lean ?? 0, blush: c.blush,
		mouth: (sp ? 'talk' : c.mouth ?? 'soft') as ZMouth, talk: sp ? t : 0,
		reachR: rR, reachL: rL, armL: c.armL, armR: c.armR,
		itemR: c.pen === 'R' ? penEl : c.itemR, itemL: c.pen === 'L' ? penEl : c.itemL,
	};
};

export type Desk = {
	zBook?: number; pBook?: number; hBook?: number;   // open amount of each exercise book (0 closed … 1 open)
	zBookX?: number;                                     // Zari pulls her book toward herself (0 → 1)
	aside?: number;                                      // the drawn sheet pushed aside toward Hind (0 → 1)
	sheet?: number;                                      // blank sheet: 0 absent, 0..1 sliding in from Hind, 1 in front of Zari
	tri?: number; quad?: number;                         // drawings on the sheet (EP2)
	zPencil?: 'table' | 'hand' | 'sheet';                // where Zari's pencil is
	hPen?: 'hand' | 'table';
	dinner?: number;                                     // dinner plates instead of books
};
export const HPEN: V2 = [SEAT.h - 64, TB + 86];
export const ZBOOK: V2 = [SEAT.z + 6, TB + 52], PBOOK: V2 = [SEAT.p - 6, TB + 52], HBOOK: V2 = [SEAT.h, TB + 46];
export const ZBOOK_NEAR: V2 = [SEAT.z, TB + 70], ASIDE: V2 = [SEAT.z + 152, TB + 90];
export const SHEET0: V2 = [SEAT.h - 70, TB + 40], SHEET1: V2 = [SEAT.z + 60, TB + 70];
export const sheetPos = (s: number): V2 => lp2(SHEET0, SHEET1, k(s, 0, 1));

type TP = {t: number; lt: number; id: string; fx: number; fy: number; z: number; zc?: CS; hc?: CS; pc?: CS; desk?: Desk; mem?: boolean; sis?: React.ReactNode; rot?: number};
export const TableShot: React.FC<TP> = ({t, id, fx, fy, z, zc = {}, hc = {}, pc = {}, desk = {}, sis, rot = 0}) => {
	const ep = React.useContext(EpCtx);
	const Zs = useChar('z', zc, t, ep), Hs = useChar('h', hc, t, ep), Ps = useChar('p', pc, t, ep);
	const din = desk.dinner ?? 0;
	const zb = lp2(ZBOOK, ZBOOK_NEAR, desk.zBookX ?? 0);
	const items = (<g>
		{din < 1 && <g opacity={1 - din}>
			<PenCup x={SEAT.h + 150} y={TB + 30} />
			<Book x={zb[0]} y={zb[1]} c="#a78bd0" open={desk.zBook ?? 1} lines={0.75} rot={-3} />
			<Book x={PBOOK[0]} y={PBOOK[1]} c="#6f9e98" open={desk.pBook ?? 1} lines={0.75} rot={3} />
			<Book x={HBOOK[0] + 10} y={HBOOK[1] + 6} c="#c9a06a" w={170} open={desk.hBook ?? 1} lines={1} />
			<Eraser x={SEAT.p + 110} y={TB + 80} />
			<Mug x={SEAT.h - 176} y={TB + 28} />
			{desk.hPen === 'table' && <LoosePencil x={HPEN[0]} y={HPEN[1]} rot={-14} />}
			{(desk.sheet ?? 0) > 0 && (() => {const sp = lp2(sheetPos(desk.sheet!), ASIDE, desk.aside ?? 0); return <Sheet x={sp[0]} y={sp[1]} rot={L(L(-6, -2, desk.sheet!), 5, desk.aside ?? 0)} tri={desk.tri} quad={desk.quad} />;})()}
			{(desk.zPencil === 'table' || desk.zPencil === 'sheet') && <LoosePencil x={SEAT.z - 70} y={TB + 84} rot={-8} />}
			{desk.zPencil === 'sheet' && (() => {const sp = lp2(SHEET1, ASIDE, desk.aside ?? 0); return <LoosePencil x={sp[0] + 40} y={sp[1] + 26} rot={-18} />;})()}
		</g>}
		{din > 0 && <g opacity={din}>
			<DinnerPlate x={SEAT.z} y={TB + 60} /><DinnerPlate x={SEAT.h} y={TB + 60} /><DinnerPlate x={SEAT.p} y={TB + 60} />
			<ellipse cx={SEAT.h + 170} cy={TB + 40} rx={60} ry={20} fill="#c98a5a" /><ellipse cx={SEAT.h + 170} cy={TB + 34} rx={48} ry={13} fill="#e8b860" />
			<Mug x={SEAT.h - 160} y={TB + 40} />
		</g>}
	</g>);
	const common = (key: 'z' | 'h' | 'p') => ({t, y: key === 'h' ? SEAT.hy : SEAT.y, sit: 'chair' as const, s: 1, x: SEAT[key]});
	return (<Cam fx={fx} fy={fy} z={z} rot={rot}>
		<Room t={t} />
		{sis}
		<ChairBack x={SEAT.z} h={600} /><ChairBack x={SEAT.h} y={SEAT.hy} h={680} /><ChairBack x={SEAT.p} h={600} />
		<Z id={id + 'zb'} {...common('z')} {...Zs} part="body" />
		<Z id={id + 'hb'} {...common('h')} {...Hs} part="body" />
		<Z id={id + 'pb'} {...common('p')} {...Ps} part="body" />
		<Table items={items} cloth={din > 0.5} />
		<Z id={id + 'za'} {...common('z')} {...Zs} part="arms" />
		<Z id={id + 'ha'} {...common('h')} {...Hs} part="arms" />
		<Z id={id + 'pa'} {...common('p')} {...Ps} part="arms" />
		<MoodGrade m="warm" a={0.85} />
		<Grade c="#ffd9a0" a={0.08} mode="soft-light" />
	</Cam>);
};

/* ---------- ready-made poses ---------- */
export const ZW = (lt: number, a = 1): CS => ({pen: 'R', tipR: [ZBOOK[0] - 40, ZBOOK[1] + 4], write: a, rL: [ZBOOK[0] + 62, ZBOOK[1] + 6], look: [0.25, 0.9], turn: 0.25, tilt: 4, mouth: 'flat'});
export const PW = (lt: number, a = 1): CS => ({pen: 'R', tipR: [PBOOK[0] - 40, PBOOK[1] + 4], write: a, rL: [PBOOK[0] + 64, PBOOK[1] + 6], look: [-0.25, 0.9], turn: -0.2, tilt: -3, mouth: 'flat'});
export const HX = (lt: number): CS => ({pen: 'R', tipR: [HBOOK[0] - 30, HBOOK[1] + 8], write: 0.25, rL: [HBOOK[0] + 74, HBOOK[1] + 10], look: [0, 0.9], turn: 0, mouth: 'soft'});
export {TB, TF, SEAT};
