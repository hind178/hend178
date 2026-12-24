// «عمر» — reusable staged scenes (character + set), mouths always still under narration.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {Office, OfficeDesk, OfficeChair, Flat, Room, StreetSet, Cell, Car, Phone, Laptop, Box, CarKey, HouseKey, FLOOR, Tone, k, L, cl} from './Kit';

type M = 'smile' | 'soft' | 'sad' | 'flat' | 'frown' | 'grin';
export type Pose = {look?: [number, number]; brows?: number; mouth?: M; tilt?: number; lid?: number; turn?: number};
const FY = FLOOR + 30;

/** keys / phone lying on the office desk top (y ≈ 1120) */
export const DeskBits: React.FC<{car?: number; flat?: number; office?: number; phone?: number; glow?: number; buzz?: number; t: number; x?: number}> = ({car = 0, flat = 0, office = 0, phone = 0, glow = 0, buzz = 0, t, x = 540}) => (<g transform={`translate(${x},1118)`}>
	{phone > 0 && <g transform={`translate(${170 + Math.sin(t * 80) * 3 * buzz},0)`} opacity={phone}><rect x={-46} y={-14} width={92} height={16} rx={6} fill="#1d2026" /><rect x={-40} y={-13} width={80} height={6} rx={3} fill="#cfe3ef" opacity={0.25 + glow * 0.75} />
		{glow > 0.3 && <ellipse cx={0} cy={-30} rx={70} ry={24} fill="#cfe3ef" opacity={glow * 0.3} />}</g>}
	{car > 0 && <g transform="translate(-170,-8) rotate(80) scale(0.75)" opacity={car}><CarKey /></g>}
	{flat > 0 && <g transform="translate(-60,-6) rotate(76) scale(0.75)" opacity={flat}><HouseKey /></g>}
	{office > 0 && <g transform="translate(40,-6) rotate(100) scale(0.75)" opacity={office}><HouseKey c="#b9b4aa" tag="#3f6f6c" /></g>}
</g>);

/** Omar seated behind his office desk */
export const OfficeSeat: React.FC<{t: number; id: string; v: number; p?: Pose; sitAmt?: number; phoneUp?: number; tap?: number; lean?: number; bits?: React.ComponentProps<typeof DeskBits>; empty?: number; hands?: 'rest' | 'fold'; item?: React.ReactNode}> = ({t, id, v, p = {}, sitAmt = 1, phoneUp = 0, tap = 0, lean = 0, bits, empty = 0, hands = 'rest', item}) => {
	const tp = tap ? Math.sin(t * 26) * 5 * tap : 0;
	const armR: [number, number] = [L(14, 20 + tp * 0.4, phoneUp), L(-30, -135 + tp, phoneUp)];
	const armL: [number, number] = hands === 'fold' ? [24, -80] : phoneUp > 0.5 && tap ? [L(14, 22, phoneUp), L(-30, -128, phoneUp)] : [14, -30];
	return (<g>
		<Office t={t} desk={false} empty={empty} />
		<OfficeChair x={540} />
		<Z id={id} who="omarC" t={t} x={540} y={FLOOR} s={0.95} sit="chair" seatY={-250} sitAmt={sitAmt} lean={lean} seed={1}
			look={p.look ?? [0, 0.1]} brows={p.brows ?? 0} mouth={p.mouth ?? 'soft'} tilt={p.tilt ?? 0} lid={p.lid ?? 0} turn={p.turn ?? 0}
			armR={armR} armL={armL} itemR={phoneUp > 0.35 ? (item ?? <Phone glow={0.9} s={1.05} />) : undefined} />
		<OfficeDesk />
		{bits && <DeskBits {...bits} t={t} />}
		<Tone v={v} />
	</g>);
};
/** Omar standing in a set */
export const Stand: React.FC<{t: number; id: string; v: number; x: number; p?: Pose; who?: 'omar' | 'omarC'; walk?: number; set: React.ReactNode; s?: number; armL?: [number, number]; armR?: [number, number]; itemL?: React.ReactNode; itemR?: React.ReactNode; front?: React.ReactNode; reachR?: [number, number]; reachL?: [number, number]; y?: number}> = ({t, id, v, x, p = {}, who = 'omar', walk = 0, set, s = 0.95, armL, armR, itemL, itemR, front, reachR, reachL, y = FY}) => (<g>
	{set}
	<Z id={id} who={who} t={t} x={x} y={y} s={s} seed={1} walkAmt={walk} look={p.look ?? [0, 0]} brows={p.brows ?? 0} mouth={p.mouth ?? 'soft'} tilt={p.tilt ?? 0} lid={p.lid ?? 0} turn={p.turn ?? 0}
		armL={armL} armR={armR} itemL={itemL} itemR={itemR} reachR={reachR} reachL={reachL} />
	{front}
	<Tone v={v} />
</g>);
/** small room: Omar seated at the table (laptop, plate or phone) */
export const TableSeat: React.FC<{t: number; id: string; v: number; p?: Pose; phoneUp?: number; laptop?: boolean; plate?: boolean; spoon?: number; m?: 'day' | 'night' | 'morning'}> = ({t, id, v, p = {}, phoneUp = 0, laptop, plate, spoon = 0, m = 'day'}) => (<g>
	<Room t={t} m={m} />
	<rect x={400} y={860} width={160} height={340} rx={20} fill="#8a6a4a" />
	<Z id={id} who="omar" t={t} x={480} y={FLOOR} s={0.95} sit="chair" seatY={-250} sitAmt={1} seed={1} look={p.look ?? [0, 0.3]} brows={p.brows ?? 0} mouth={p.mouth ?? 'soft'} tilt={p.tilt ?? 0} lid={p.lid ?? 0}
		armR={[L(14, 20, phoneUp), L(-30, -135, phoneUp)]} armL={plate ? [L(16, 26, spoon), L(-36, -88, spoon)] : [14, -30]} itemR={phoneUp > 0.35 ? <Phone glow={0.9} s={1.05} /> : undefined}
		itemL={plate && spoon > 0.3 ? <rect x={-4} y={-46} width={8} height={56} rx={4} fill="#b9b4aa" /> : undefined} />
	<path d="M100,1186 L860,1186 L880,1400 L80,1400 Z" fill="#d9cfb9" /><path d="M80,1400 q100,18 200,0 q100,18 200,0 q100,18 200,0 q100,18 200,0" fill="#d9cfb9" /><rect x={100} y={1186} width={760} height={14} fill="#cbbfa6" />
	<rect x={120} y={1174} width={720} height={16} rx={6} fill="#9a7450" />
	{laptop && <g transform="translate(470,1182)"><Laptop glow={0.9} /></g>}
	{plate && <g transform="translate(400,1178)"><ellipse cx={0} cy={0} rx={90} ry={18} fill="#f5efe4" /><ellipse cx={0} cy={-4} rx={60} ry={10} fill="#d9a35a" /></g>}
	{plate && <g transform="translate(660,1176)"><rect x={-24} y={-60} width={48} height={60} rx={6} fill="#cfe3ef" opacity={0.7} /></g>}
	<Tone v={v} />
</g>);
/** bedroom: seated on the bed edge; reach for the phone on the nightstand */
export const BedSeat: React.FC<{t: number; id: string; v: number; m: 'night' | 'morning'; p?: Pose; phoneUp?: number; reach?: number}> = ({t, id, v, m, p = {}, phoneUp = 0, reach = 0}) => (<g>
	<Room t={t} m={m} bed />
	{reach < 0.95 && phoneUp < 0.35 && <g transform="translate(800,1198) rotate(90) scale(0.9)"><Phone glow={m === 'night' ? 0.4 : 0.8} /></g>}
	<Z id={id} who="omar" t={t} x={380} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} seed={1} look={p.look ?? [0, 0.3]} brows={p.brows ?? 0} mouth={p.mouth ?? 'flat'} tilt={p.tilt ?? 0} lid={p.lid ?? 0} turn={p.turn ?? 0}
		armR={[14, -30]} reachL={reach > 0 && phoneUp === 0 ? [L(470, 790, reach), L(1180, 1185, reach)] : undefined}
		armL={reach > 0 && phoneUp === 0 ? undefined : [L(14, 20, phoneUp), L(-30, -135, phoneUp)]} itemL={phoneUp > 0.35 ? <Phone glow={1} s={1.05} /> : undefined} />
	{m === 'night' && phoneUp > 0.35 && <circle cx={300} cy={900} r={200} fill="#cfe3ef" opacity={0.16} />}
	<Tone v={v} />
</g>);
export {Office, Flat, Room, StreetSet, Cell, Car, Box, FY, k, L, cl};
