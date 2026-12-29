// «Sofi World» 01 — الورقة الغامضة. Shot list timed to the measured voice segments (vo.json, story 'a').
import React from 'react';
import {Shot, k, L, Grade} from '../zahraa/Common';
import {Cam} from '../lastcall/LastCallEP01';
import {Z, ZWho, ZC} from '../zahraa/Rig';
import {Classroom, Hallway, Notebook, Pencil} from '../zahraa/ZFSets';
import {Yard} from '../hd/Sets';
import {TDesk, Seated} from '../hdm/Scenes';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {BigHand, Note, NoteSmall, Sandwich, WaterBottle, Lunchbox, SchoolBell, Ledge, Cooler, Ball, Palm, Tree} from './Props';
import {SWEp, at} from './Ep';

type V2 = [number, number];
const A = (id: string) => at('a', 'a_' + id);
const lp2 = (a: V2, b: V2, x: number): V2 => [L(a[0], b[0], x), L(a[1], b[1], x)];
const Warm: React.FC<{a?: number}> = ({a = 0.8}) => <MoodGrade m="warm" a={a} />;
const R: ZWho = 'swRawan', S: ZWho = 'swSara';
const SK = ZC.swRawan.skin, SKS = ZC.swRawan.skinS;
const TOP = (who: ZWho) => 1135 + (1010 - ZC[who].H) * 0.75; // desk top for a seated kid of this height
const BAG_R = ['#8e2f3c', '#74242f'], BAG_S = ['#2e8a88', '#247171'];

/** a backpack standing on a surface (for seated shots, where the rig hides the worn bag) */
const Pack: React.FC<{x: number; y: number; c: string[]; s?: number; open?: number}> = ({x, y, c, s = 1, open = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<ellipse cx={0} cy={4} rx={120} ry={12} fill="#000" opacity={0.12} />
	<path d="M-50,-250 Q0,-300 50,-250" stroke={c[1]} strokeWidth={16} fill="none" />
	<rect x={-110} y={-250} width={220} height={250} rx={40} fill={c[1]} />
	<rect x={-110} y={-250} width={220} height={L(90, 40, open)} rx={40} fill={c[0]} />
	{open > 0 && <path d={`M-90,-250 Q0,${-250 - 30 * open} 90,-250`} fill="#3a2a2a" opacity={0.6} />}
	<rect x={-70} y={-120} width={140} height={90} rx={20} fill={c[0]} />
	<rect x={-50} y={-100} width={100} height={8} rx={4} fill="#000" opacity={0.15} />
</g>);

/* the classroom with Rawan at her desk (desk in front of her) and classmates behind */
const ClassBack: React.FC<{t: number; id: string}> = ({t, id}) => (<g transform="translate(540,1270) scale(0.7) translate(-540,-1440)">
	{(['swK1', 'swK2', 'swK3', 'swK4'] as ZWho[]).map((w, i) => {const x = [40, 380, 720, 1060][i]; return <g key={w}>
		<Seated who={w} id={id + w} t={t} x={x} side={i % 2 ? -1 : 1} c={{look: [Math.sin(t * 0.5 + i) * 0.3, 0.5], pose: i === 2 ? 'chin' : 'write'}} seed={i + 3} top={TOP(w)} />
		<TDesk x={x} w={300} top={TOP(w)} items={<Notebook x={i % 2 ? -30 : 30} c={['#c7a86a', '#9cb59a', '#e3a3a8', '#8fb0c8'][i]} />} />
	</g>;})}
</g>);
const RawanDesk: React.FC<{t: number; id: string; z?: number; fx?: number; fy?: number; c?: Partial<React.ComponentProps<typeof Z>>; items?: React.ReactNode; back?: boolean}> = ({t, id, z = 1.3, fx = 540, fy = 1030, c = {}, items, back = true}) => {
	const top = TOP(R);
	return (<Cam fx={fx} fy={fy} z={z}>
		<Classroom t={t} />
		{back && <ClassBack t={t} id={id + 'b'} />}
		<Z who={R} id={id} t={t} x={540} y={1440} sit="chair" armsFront seed={1} reachL={[600, top - 4]} reachR={[480, top - 4]} look={[0, 0.55]} {...c} />
		<TDesk x={540} w={440} top={top} items={items} />
		<Warm />
	</Cam>);
};

/* courtyard: school building, palm, cooler, ledge along the left; kids playing */
const LEDGE_X = 620, FLOOR = 1450;
export const Court: React.FC<{t: number; kids?: number; id: string; sun?: number}> = ({t, kids = 1, id, sun = 0}) => (<g>
	<Yard t={t} />
	<Palm x={-120} y={FLOOR - 10} s={0.95} t={t} />
	<Cooler x={1080} y={FLOOR} s={0.8} />
	<Ledge x={LEDGE_X} y={FLOOR + 10} w={760} />
	{kids > 0 && <Kids t={t} id={id} a={kids} />}
	{sun > 0 && <Grade c="#ffcf8a" a={0.22 * sun} mode="soft-light" />}
</g>);
/** background life in the yard: two girls chasing a ball, two eating */
const Kids: React.FC<{t: number; id: string; a: number}> = ({t, id, a}) => {
	const bx = 1180 + Math.sin(t * 0.7) * 260, dir = Math.cos(t * 0.7) >= 0 ? 1 : -1;
	return (<g opacity={a > 0 ? 1 : 0}>
		<g transform="translate(1180,1560) scale(0.8) translate(-1180,-1560)">
			<Z who="swK2" id={id + 'k2'} t={t} x={bx - 130 * dir} y={1560} walkAmt={1} turn={0.7 * dir} look={[dir, 0]} mouth="grin" armL={[30, -40]} armR={[30, -40]} seed={3} />
			<Z who="swK4" id={id + 'k4'} t={t} x={bx + 160 - 40 * dir} y={1580} walkAmt={1} turn={0.7 * dir} look={[dir, 0]} mouth="open" armL={[40, -30]} armR={[20, -60]} seed={5} />
			<Ball x={bx + 60 * dir} y={1560 - Math.abs(Math.sin(t * 4)) * 90} />
		</g>
		<g transform="translate(1400,1440) scale(0.62) translate(-1400,-1440)">
			<Z who="swK1" id={id + 'k1'} t={t} x={1300} y={1440} turn={0.3} look={[0.8, 0.2]} mouth={Math.sin(t * 2) > 0 ? 'talk' : 'smile'} talk={t} armsFront armL={[10, L(-30, -140, Math.max(0, Math.sin(t * 1.6)))]} itemL={<g transform="scale(0.45)"><Sandwich wrap={0} /></g>} seed={6} />
			<Z who="swK3" id={id + 'k3'} t={t} x={1520} y={1440} turn={-0.3} look={[-0.8, 0.2]} mouth="grin" armsFront armR={[10, -90]} itemR={<g transform="scale(0.5)"><Lunchbox c="#7fbf8a" /></g>} seed={7} />
		</g>
	</g>);
};
/** Rawan and/or Sara on the ledge (seated). x positions on the ledge */
export const RX = 560, SX = 790, SEAT = -214;
export const lapR = (who: ZWho, x: number, sp = 1.1): {reachL: V2; reachR: V2} => {const c = ZC[who]; const ky = FLOOR + (SEAT + c.head * 0.22); return {reachL: [x + c.hipW * 0.55 * sp, ky], reachR: [x - c.hipW * 0.55 * sp, ky]};};

/* ---------------- shots ---------------- */
const n1 = A('n1'), n2 = A('n2'), n3 = A('n3'), n4 = A('n4'), n5 = A('n5'), s1 = A('sara1'), n6 = A('n6'), r1 = A('rawan1'), n7 = A('n7'), s2 = A('sara2'), n8 = A('n8'), n9 = A('n9'), q = A('q');
const T = {note: n1.a + 6.6, conf: n1.b + 0.6, yard: n2.a + 5.75, n4b: n4.a + 0.95, end: q.b + 2.4};
export const SWA_FRAMES = Math.round(T.end * 30);

export const SWA_SHOTS: Shot[] = [
	// 1 — hook: extreme close-up, hands holding the mysterious folded note
	{a: 0, b: 2.3, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1.0, 1.08, k(lt, 0, 2.3))}>
		<rect x={-200} y={-200} width={1500} height={2400} fill="#c79a68" /><rect x={-200} y={-200} width={1500} height={2400} fill="url(#soft)" opacity={0} />
		{Array.from({length: 8}, (_, i) => <path key={i} d={`M-200,${200 + i * 260} Q540,${160 + i * 260} 1300,${230 + i * 260}`} stroke="#b88a5a" strokeWidth={6} fill="none" opacity={0.5} />)}
		<g transform={`translate(540,${930 + Math.sin(lt * 2) * 6}) rotate(${-4 + Math.sin(lt * 1.3)})`}><g transform="scale(1.35)"><Note open={k(lt, 1.2, 2.6) * 0.25} /></g></g>
		<BigHand x={270} y={1130 + Math.sin(lt * 2) * 6} rot={-50} s={1.0} skin={SK} shade={SKS} grip={0.7} />
		<BigHand x={810} y={1130 + Math.sin(lt * 2) * 6} rot={50} s={1.0} skin={SK} shade={SKS} grip={0.7} flip />
		<Grade c="#2a2440" a={0.18} />
	</Cam>)},
	// 2 — Rawan at her desk opens her bag
	{a: 2.3, b: 4.55, x: 0, f: (t, lt) => {const top = TOP(R), o = k(lt, 0.2, 1.0);
		return <RawanDesk t={t} id="a2" z={1.45} fy={1060} c={{look: [-0.35, 0.75], turn: -0.2, mouth: 'soft', reachR: lp2([480, top - 4], [430, top - 110], o), reachL: [600, top - 4]}}
			items={<><g transform="translate(-110,0)"><Pack x={0} y={0} c={BAG_R} s={0.62} open={o} /></g><Notebook x={70} c="#8fb0c8" /></>} />;}},
	// 3 — she pulls a folded paper out of the bag and lifts it
	{a: 4.55, b: 6.95, f: (t, lt) => {const top = TOP(R), up = k(lt, 0.2, 1.4);
		return <RawanDesk t={t} id="a3" z={1.9} fy={L(1000, 960, up)} c={{look: [L(-0.35, 0.05, up), L(0.8, 0.45, up)], turn: L(-0.2, 0, up), brows: L(0, 0.35, up), mouth: up > 0.6 ? 'open' : 'soft', reachR: lp2([430, top - 110], [510, top - 90], up), itemR: <NoteSmall rot={-12} />, reachL: [600, top - 4]}}
			items={<><g transform="translate(-110,0)"><Pack x={0} y={0} c={BAG_R} s={0.62} open={1} /></g><Notebook x={70} c="#8fb0c8" /></>} back={false} />;}},
	// 4 — extreme close-up: the note unfolds, the handwriting is revealed (read aloud)
	{a: 6.95, b: T.conf, f: (t, lt) => (<Cam fx={540} fy={L(980, 960, k(lt, 0, 3))} z={L(1.0, 1.12, k(lt, 0, 3.2))}>
		<rect x={-200} y={-200} width={1500} height={2400} fill="#c79a68" />
		{Array.from({length: 8}, (_, i) => <path key={i} d={`M-200,${200 + i * 260} Q540,${160 + i * 260} 1300,${230 + i * 260}`} stroke="#b88a5a" strokeWidth={6} fill="none" opacity={0.5} />)}
		<g transform="translate(540,980) scale(1.25)"><Note open={L(0.25, 1, k(lt, 0, 0.8))} write={k(lt, 0.6, 1.8)} /></g>
		<BigHand x={150} y={1330} rot={-52} s={1.0} skin={SK} shade={SKS} grip={0.7} />
		<BigHand x={930} y={1330} rot={52} s={1.0} skin={SK} shade={SKS} grip={0.7} flip />
		<Grade c="#ffe7b8" a={0.08} mode="screen" />
	</Cam>)},
	// 5 — her confused face
	{a: T.conf, b: n2.a + 2.0, f: (t, lt) => <RawanDesk t={t} id="a5" z={2.7} fy={870} back={false}
		c={{look: [0.15 + Math.sin(lt * 1.5) * 0.12, 0.3], brows: 0.55, tilt: -4, mouth: 'flat', reachR: [505, TOP(R) - 60], itemR: <NoteSmall open={1} rot={-8} />, reachL: [600, TOP(R) - 4]}} />},
	// 6 — the classmate next to her opens a lunchbox; Rawan has none (she never brought breakfast)
	{a: n2.a + 2.0, b: T.yard, f: (t, lt) => {const top = TOP(R), tk = TOP('swK1'), g = k(lt, 1.0, 1.8) * (1 - k(lt, 3.0, 3.6));
		return (<Cam fx={L(560, 600, k(lt, 0, 3.8))} fy={1000} z={1.55}>
			<Classroom t={t} />
			<Seated who="swK1" id="a6k" t={t} x={820} side={-1} c={{look: [-0.2, 0.6], mouth: 'smile', pose: 'cup'}} seed={6} top={tk} />
			<TDesk x={820} w={360} top={tk} items={<g transform="translate(-40,0)"><Lunchbox c="#e67e6b" s={0.9} /><g transform="translate(30,-70) scale(0.5)"><Sandwich wrap={0} /></g></g>} />
			<Z who={R} id="a6r" t={t} x={360} y={1440} sit="chair" armsFront seed={1} reachL={[420, top - 4]} reachR={[300, top - 4]} look={[L(0.2, 0.9, g), L(0.5, 0.3, g)]} turn={L(0, 0.3, g)} mouth="flat" brows={0.2 * g} />
			<TDesk x={360} w={360} top={top} items={<Notebook x={20} c="#8fb0c8" />} />
			<Warm />
		</Cam>);}},
	// 7 — break time in the courtyard: wide, kids playing and eating, Rawan alone on the ledge
	{a: T.yard, b: n2.a + 9.3, f: (t, lt) => (<Cam fx={L(700, 620, k(lt, 0, 3.6))} fy={1030} z={1.0}>
		<Court t={t} id="a7" />
		<Z who={R} id="a7r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX)} look={[0.8, 0.1]} turn={0.25} mouth="flat" seed={1} />
		<g transform={`translate(${RX + 140},${FLOOR - 214})`}><WaterBottle s={0.42} /></g>
		<Warm />
	</Cam>)},
	// 8 — medium: she drinks water, watching the others
	{a: n2.a + 9.3, b: n3.a - 0.1, f: (t, lt) => {const d = k(lt, 0.3, 0.9) * (1 - k(lt, 2.3, 2.9));
		return (<Cam fx={RX + 60} fy={1130} z={2.0}>
			<Court t={t} id="a8" kids={1} />
			<Z who={R} id="a8r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} reachR={lapR(R, RX).reachR} armL={[L(8, 14, d), L(-20, -150, d)]} itemL={<g transform={`rotate(${L(-10, -120, d)})`}><WaterBottle s={0.3} /></g>}
				look={[L(0.85, 0.3, d), L(0.05, -0.2, d)]} turn={0.3} mouth="flat" lid={0.1} seed={1} />
			<Warm />
		</Cam>);}},
	// 9 — back in class: who put the note there? she looks around at the classmates
	{a: n3.a - 0.1, b: n4.a - 0.25, f: (t, lt) => {const lk = Math.sin(lt * 1.25) > 0 ? 1 : -1, sm = k(Math.abs(Math.sin(lt * 1.25)), 0.2, 0.6);
		return <RawanDesk t={t} id="a9" z={1.6} fy={960}
			c={{look: [lk * 0.85 * sm, 0.15], turn: lk * 0.35 * sm, brows: 0.45, mouth: 'flat', tilt: lk * 3 * sm, reachR: [505, TOP(R) - 60], itemR: <NoteSmall open={1} rot={-8} />, reachL: [600, TOP(R) - 4]}}
			items={<Notebook x={70} c="#8fb0c8" />} />;}},
	// 10 — next morning: the school
	{a: n4.a - 0.25, b: T.n4b, f: (t, lt) => (<Cam fx={540} fy={L(820, 900, k(lt, 0, 1.2))} z={L(0.9, 0.98, k(lt, 0, 1.2))}>
		<Court t={t} id="a10" kids={0} sun={1} /><Grade c="#fff2d0" a={0.1} mode="screen" />
	</Cam>)},
	// 11 — the bell rings
	{a: T.n4b, b: n4.a + 2.5, x: 0, f: (t, lt) => (<Cam fx={540} fy={940} z={1}>
		<rect x={-100} y={-100} width={1300} height={2200} fill="#efe2c6" /><rect x={-100} y={1250} width={1300} height={30} fill="#d9c7a8" />
		<rect x={-100} y={1280} width={1300} height={900} fill="#bcc8b0" />
		<g transform="translate(540,900) scale(1.5)"><SchoolBell t={t} ring={k(lt, 0.1, 0.25) * (1 - k(lt, 1.3, 1.5))} /></g>
		<path d="M540,1060 L540,1250" stroke="#8a8f96" strokeWidth={10} />
		<Warm />
	</Cam>)},
	// 12 — the girls stream out of the classroom (corridor)
	{a: n4.a + 2.5, b: n4.a + 4.15, x: 0, f: (t, lt) => (<Cam fx={540} fy={1000} z={1.15}>
		<Hallway t={t} />
		{(['swK2', 'swK1', 'swK3', 'swK4'] as ZWho[]).map((w, i) => {const x = 1250 - i * 230 - lt * 340; return <Z key={w} who={w} id={'a12' + w} t={t} x={x} y={1450} walkAmt={1} turn={-0.75} look={[-1, 0]} mouth={i % 2 ? 'grin' : 'smile'} armL={[8, -6]} armR={[8, -6]} seed={i + 2} />;})}
		<Warm />
	</Cam>)},
	// 13 — Rawan walks to her usual spot on the ledge and sits down
	{a: n4.a + 4.15, b: n5.a + 0.75, f: (t, lt) => {const w = k(lt, 0, 1.6), sit = k(lt, 1.75, 2.45);
		return (<Cam fx={L(420, 560, w)} fy={1120} z={1.45}>
			<Court t={t} id="a13" kids={0.8} />
			<Z who={R} id="a13r" t={t} x={L(120, RX, w)} y={FLOOR} walkAmt={w < 1 ? 1 : 0} sit="chair" seatY={SEAT} sitAmt={sit} turn={L(0.75, 0.15, k(lt, 1.4, 1.9))} look={[L(1, 0.2, sit), L(0, 0.2, sit)]}
				{...(sit > 0.5 ? lapR(R, RX) : {armL: [6, -8] as V2, armR: [6, -8] as V2})} mouth="flat" seed={1} />
			<Warm />
		</Cam>);}},
	// 14 — suddenly Sara comes over and sits beside her
	{a: n5.a + 0.75, b: n5.a + 3.0, f: (t, lt) => {const w = k(lt, 0, 1.4), sit = k(lt, 1.45, 2.1);
		return (<Cam fx={680} fy={1120} z={1.4}>
			<Court t={t} id="a14" kids={0.8} />
			<Z who={R} id="a14r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX)} look={[L(0.2, 0.9, k(lt, 0.4, 0.9)), 0.05]} turn={L(0.1, 0.35, k(lt, 0.4, 0.9))} brows={0.3} mouth="soft" seed={1} />
			<Z who={S} id="a14s" t={t} x={L(1180, SX, w)} y={FLOOR} walkAmt={w < 1 ? 1 : 0} sit="chair" seatY={SEAT} sitAmt={sit} turn={L(-0.75, -0.2, k(lt, 1.1, 1.6))} look={[-0.9, 0.05]} mouth="smile"
				{...(sit > 0.5 ? lapR(S, SX) : {armL: [6, -8] as V2, armR: [6, -8] as V2})} bagOff={sit > 0.5} seed={5} />
			{sit > 0.5 && <Pack x={SX + 170} y={FLOOR - 214} c={BAG_S} s={0.5} />}
			<Warm />
		</Cam>);}},
	// 15 — two-shot: Sara opens her bag and takes out two sandwiches
	{a: n5.a + 3.0, b: n5.a + 5.4, f: (t, lt) => {const o = k(lt, 0.1, 0.7), out = k(lt, 0.9, 1.9);
		return (<Cam fx={680} fy={1110} z={2.05}>
			<Court t={t} id="a15" kids={0.6} />
			<Z who={R} id="a15r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX)} look={[0.6, 0.4]} turn={0.35} brows={0.35} mouth="soft" seed={1} />
			<Pack x={SX + 160} y={FLOOR - 214} c={BAG_S} s={0.5} open={o} />
			<Z who={S} id="a15s" t={t} x={SX} y={FLOOR} sit="chair" seatY={SEAT} reachL={lp2([SX + 130, FLOOR - 280], lapR(S, SX).reachL, out)} reachR={lapR(S, SX).reachR}
				itemL={out > 0.05 ? <g transform="scale(0.36)"><Sandwich /></g> : undefined} itemR={out > 0.3 ? <g transform="scale(0.36) rotate(10)"><Sandwich /></g> : undefined}
				look={[L(0.6, -0.1, out), 0.4]} turn={L(0.1, -0.15, out)} mouth="smile" seed={5} bagOff />
			<Warm />
		</Cam>);}},
	// 16 — insert: two wrapped sandwiches in Sara's hands
	{a: n5.a + 5.4, b: s1.a, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1, 1.06, k(lt, 0, 1.6))}>
		<rect x={-200} y={-200} width={1500} height={2400} fill="#e8dabf" /><rect x={-200} y={1150} width={1500} height={1200} fill="#26305c" />
		<g transform="translate(400,940) scale(1.7) rotate(-6)"><Sandwich wrap={0.55} /></g>
		<g transform="translate(700,1010) scale(1.7) rotate(8)"><Sandwich wrap={0.55} /></g>
		<BigHand x={250} y={1170} rot={-40} s={1.0} skin={ZC.swSara.skin} shade={ZC.swSara.skinS} grip={0.7} />
		<BigHand x={850} y={1200} rot={40} s={1.0} skin={ZC.swSara.skin} shade={ZC.swSara.skinS} grip={0.7} flip />
		<Warm />
	</Cam>)},
	// 17 — Sara talks: "my mum always makes me two…" (two-shot)
	{a: s1.a, b: s1.a + 3.3, f: (t, lt) => (<Cam fx={680} fy={1080} z={2.3}>
		<Court t={t} id="a17" kids={0.5} />
		<Z who={R} id="a17r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX)} look={[0.85, 0.3]} turn={0.4} brows={0.45} mouth="soft" seed={1} />
		<Pack x={SX + 160} y={FLOOR - 214} c={BAG_S} s={0.5} open={1} />
		<Z who={S} id="a17s" t={t} x={SX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(S, SX)} itemL={<g transform="scale(0.36)"><Sandwich /></g>} itemR={<g transform="scale(0.36) rotate(10)"><Sandwich /></g>}
			look={[-0.85, 0.25]} turn={-0.4} mouth="talk" talk={t} tilt={Math.sin(lt * 2) * 3} seed={5} bagOff />
		<Warm />
	</Cam>)},
	// 18 — closer on Sara offering one: "shall we share breakfast every day?"
	{a: s1.a + 3.3, b: s1.b + 0.3, f: (t, lt) => {const off = k(lt, 0.3, 1.2);
		return (<Cam fx={L(760, 720, off)} fy={1020} z={2.9}>
			<Court t={t} id="a18" kids={0.4} />
			<Z who={R} id="a18r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX)} look={[0.85, 0.2]} turn={0.4} brows={0.5} mouth="open" seed={1} />
			<Z who={S} id="a18s" t={t} x={SX} y={FLOOR} sit="chair" seatY={SEAT} reachL={lapR(S, SX).reachL} armR={[L(4, 38, off), L(-6, -50, off)]} itemL={<g transform="scale(0.36)"><Sandwich /></g>} itemR={<g transform="scale(0.36) rotate(10)"><Sandwich /></g>}
				look={[-0.9, 0.2]} turn={-0.45} mouth={lt < 3.2 ? 'talk' : 'smile'} talk={lt < 3.2 ? t : 0} brows={-0.1} tilt={-4} seed={5} bagOff />
			<Warm />
		</Cam>);}},
	// 19 — Rawan, the note up: "did you write the note?"
	{a: s1.b + 0.3, b: r1.b + 0.25, x: 0, f: (t, lt) => {const up = k(lt, 0.4, 1.3);
		return (<Cam fx={RX + 30} fy={960} z={3.0}>
			<Court t={t} id="a19" kids={0.4} />
			<Z who={R} id="a19r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} reachR={lapR(R, RX).reachR} armL={[L(4, 26, up), L(-8, -118, up)]} itemL={<NoteSmall open={1} rot={-5} />}
				look={[0.8, 0.15]} turn={0.4} brows={0.55} mouth={t > r1.a && t < r1.b ? 'talk' : 'soft'} talk={t > r1.a && t < r1.b ? t : 0} seed={1} />
			<Warm />
		</Cam>);}},
	// 20 — Sara laughs, a little shy: "yes, I was shy to talk to you in front of the girls"
	{a: r1.b + 0.25, b: s2.a + 2.6, x: 0, f: (t, lt) => {const talk = t > s2.a && t < s2.b;
		return (<Cam fx={SX - 20} fy={960} z={3.0}>
			<Court t={t} id="a20" kids={0.4} />
			<Z who={S} id="a20s" t={t} x={SX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(S, SX)} itemL={<g transform="scale(0.36)"><Sandwich /></g>} itemR={<g transform="scale(0.36) rotate(10)"><Sandwich /></g>}
				look={[L(-0.9, -0.3, k(lt, 1.6, 2.2)), L(0.1, 0.45, k(lt, 1.6, 2.2))]} turn={-0.35} mouth={talk ? 'talk' : 'grin'} talk={talk ? t : 0} blush={0.6} tilt={-5 + Math.sin(lt * 9) * (lt < 1.4 ? 2 : 0)} seed={5} bagOff />
			<Warm />
		</Cam>);}},
	// 21 — Rawan understands: confusion turns into happiness
	{a: s2.a + 2.6, b: n8.a - 0.2, x: 0, f: (t, lt) => {const h = k(lt, 0.8, 1.8);
		return (<Cam fx={RX + 30} fy={L(960, 945, h)} z={L(3.0, 3.25, k(lt, 0, 3.4))}>
			<Court t={t} id="a21" kids={0.4} />
			<Z who={R} id="a21r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX)} itemL={<NoteSmall open={1} rot={-5} />}
				look={[0.8, 0.2]} turn={0.4} brows={L(0.5, -0.2, h)} mouth={h > 0.5 ? 'grin' : 'flat'} blush={0.5 * h} tilt={L(0, 4, h)} seed={1} />
			<Warm a={L(0.8, 1.1, h)} />
		</Cam>);}},
	// 22 — montage: sharing the sandwiches
	{a: n8.a - 0.2, b: n8.a + 2.6, f: (t, lt) => (<Cam fx={680} fy={1100} z={2.15}>
		<Court t={t} id="a22" kids={0.4} sun={0.6} />
		<Z who={R} id="a22r" t={t} x={RX} y={FLOOR} sit="chair" seatY={SEAT} reachR={lapR(R, RX).reachR} armL={[12, L(-30, -150, Math.max(0, Math.sin(lt * 2.2)))]} itemL={<g transform="scale(0.36)"><Sandwich wrap={0} /></g>}
			look={[0.7, 0.2]} turn={0.35} mouth={Math.sin(lt * 2.2) > 0.4 ? 'open' : 'smile'} seed={1} />
		<Z who={S} id="a22s" t={t} x={SX} y={FLOOR} sit="chair" seatY={SEAT} reachL={lapR(S, SX).reachL} armR={[12, L(-30, -150, Math.max(0, Math.sin(lt * 2.2 + 1.5)))]} itemR={<g transform="scale(0.36)"><Sandwich wrap={0} /></g>}
			look={[-0.7, 0.2]} turn={-0.35} mouth={Math.sin(lt * 2.2 + 1.5) > 0.4 ? 'open' : 'smile'} seed={5} bagOff />
		<Warm />
	</Cam>)},
	// 23 — montage: laughing together
	{a: n8.a + 2.6, b: n8.a + 5.0, f: (t, lt) => (<Cam fx={675} fy={1020} z={2.7}>
		<Court t={t} id="a23" kids={0.3} sun={0.8} />
		<Z who={R} id="a23r" t={t} x={RX + 20} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX + 20)} look={[0.8, 0.1]} turn={0.35} mouth="grin" blush={0.4} tilt={Math.sin(lt * 10) * 3} seed={1} />
		<Z who={S} id="a23s" t={t} x={SX - 20} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(S, SX - 20)} look={[-0.8, 0.1]} turn={-0.35} mouth="open" blush={0.4} tilt={-6 + Math.sin(lt * 10 + 1) * 3} seed={5} bagOff />
		<Warm a={1} />
	</Cam>)},
	// 24 — montage: walking together down the corridor with their bags
	{a: n8.a + 5.0, b: n9.a - 0.2, f: (t, lt) => {const x0 = L(980, 420, k(lt, 0, 3.4) * 0.5 + lt / 6.8);
		return (<Cam fx={L(700, 520, lt / 3.4)} fy={1000} z={1.3}>
			<Hallway t={t} />
			<Z who={S} id="a24s" t={t} x={x0 + 120} y={1450} walkAmt={1} turn={-0.6} look={[-0.6, 0]} mouth={Math.sin(t * 2) > 0 ? 'talk' : 'grin'} talk={t} armL={[6, -6]} armR={[8, -6]} seed={5} />
			<Z who={R} id="a24r" t={t} x={x0 - 110} y={1455} walkAmt={1} turn={-0.4} look={[0.4, 0]} mouth="grin" armL={[6, -6]} armR={[8, -6]} seed={1} />
			<Warm a={1} />
		</Cam>);}},
	// 25 — warm cinematic close: the two friends on the ledge in golden light; holds under the question card
	{a: n9.a - 0.2, b: T.end, f: (t, lt) => (<Cam fx={L(640, 680, k(lt, 0, 7))} fy={L(1000, 960, k(lt, 0, 7))} z={L(1.15, 1.55, k(lt, 0, 7))}>
		<Court t={t} id="a25" kids={0.5} sun={1.2} />
		<Z who={R} id="a25r" t={t} x={RX + 20} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(R, RX + 20)} look={[0.8, 0.15]} turn={0.3} mouth="smile" seed={1} />
		<Z who={S} id="a25s" t={t} x={SX - 20} y={FLOOR} sit="chair" seatY={SEAT} {...lapR(S, SX - 20)} look={[-0.8, 0.15]} turn={-0.3} mouth={Math.sin(lt * 1.3) > 0.3 ? 'talk' : 'smile'} talk={t} seed={5} bagOff />
		<g transform={`translate(${SX + 150},${FLOOR - 214})`}><Pack x={0} y={0} c={BAG_S} s={0.45} /></g>
		<g transform={`translate(${RX - 170},${FLOOR - 214})`}><Pack x={0} y={0} c={BAG_R} s={0.45} /></g>
		<Grade c="#ffcf8a" a={0.28} mode="soft-light" /><Grade c="#fff0d0" a={0.1} mode="screen" />
		<Grade c="#2a2030" a={0.25 * k(t, q.a - 0.4, q.a + 0.4)} />
	</Cam>)},
];

export const SWStoryA: React.FC = () => <SWEp list={SWA_SHOTS} frames={SWA_FRAMES} story="a" q="تتذكرون شخص سوّى وياكم موقف حلو بالطفولة وما نسيتوه لحد اليوم؟" />;
