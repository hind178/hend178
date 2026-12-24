// «عمر — لازم أرجّعهن» EP2 — narration public/om/ep2.mp3 (126.08 s, Ali Al-Bazzaz). No new balances, no names
// on calls or messages, no threat messages; the detention shot is brief and shows no trial or charge.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {HDEp, Shot, Cam} from '../hd/Kit';
import {useFonts} from '../lastcall/LastCallEP01';
import {PhoneClose, DeskTop, HandOver, CallClose, ChatClose, Tone, CarKey, HouseKey} from './Kit';
import {OfficeSeat, Stand, BedSeat, Office, Flat, StreetSet, Cell, Box, FY, k, L} from './Scenes';

export const OM2_FRAMES = 3800; // 126.67 s

/** office door from the corridor side, closing */
const DoorShut: React.FC<{t: number; c: number; v: number}> = ({c, v}) => (<g>
	<rect x={-1100} y={-200} width={3300} height={2400} fill="#e3dccd" />
	<rect x={-1100} y={1450} width={3300} height={900} fill="#bfb3a0" />
	<rect x={290} y={520} width={500} height={940} fill="#8a6a4a" />
	<rect x={310} y={540} width={460} height={920} fill="#4f5a5e" />
	<rect x={330} y={560} width={420} height={500} fill="#e9e1d0" /><rect x={520} y={700} width={240} height={280} fill="#cfe3ef" opacity={0.8} />
	<g transform={`translate(310,540) scale(${L(0.12, 1, c)},1)`}>
		<rect x={0} y={0} width={460} height={920} fill="#9a7450" /><rect x={30} y={40} width={400} height={380} fill="#8a6644" /><rect x={30} y={470} width={400} height={410} fill="#8a6644" />
		<rect x={390} y={470} width={44} height={14} rx={6} fill="#d8c08a" />
	</g>
	<Tone v={v} />
</g>);

const EP2: Shot[] = [
	/* 1 · the empty account; his hand reaches where the car key used to be */
	{a: 0, b: 5.6, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$0', empty: true, up: 1}} cool={0.65} zoom={L(1, 1.06, k(lt, 0, 5.6))} />},
	{a: 5.6, b: 9.6, x: 0.3, f: (t, lt) => {const r = k(lt, 0.4, 2.6);
		return <DeskTop t={t} lt={lt} car={0} cool={0.6} reach={[L(320, 300, r), L(1750, 1150, r)]} />;}},
	{a: 9.6, b: 13.0, x: 0.3, f: (t, lt) => <Cam fx={540} fy={L(860, 845, k(lt, 0, 3.4))} z={L(2.6, 2.85, k(lt, 0, 3.4))}>
		<OfficeSeat t={t} id="b2" v={0.6} hands="fold" p={{look: [L(0.3, -0.2, k(lt, 1, 2)), 0.55], brows: -0.7, mouth: 'flat', tilt: 2}} bits={{flat: 1, office: 1, t}} />
	</Cam>},
	/* 2 · he looks at the flat key */
	{a: 13.0, b: 15.6, x: 0.3, f: (t, lt) => <Cam fx={520} fy={900} z={2.1}>
		<OfficeSeat t={t} id="b3" v={0.6} p={{look: [-0.5, 0.85], brows: -0.5, mouth: 'flat', tilt: -3}} bits={{flat: 1, office: 1, t}} />
	</Cam>},
	{a: 15.6, b: 17.2, x: 0.25, f: (t, lt) => {const r = k(lt, 0.1, 0.9), g = k(lt, 0.9, 1.4);
		return <DeskTop t={t} lt={lt} car={0} cool={0.62} hold={lt > 0.95 ? 'flat' : null} reach={[L(580, 570, r), L(1700, 1110, r) + g * 300]} />;}},
	/* 3 · the empty flat: walks the rooms, takes the key from his pocket, hands it over */
	{a: 17.2, b: 20.8, x: 0.35, f: (t, lt) => {const x = L(760, 420, k(lt, 0, 3.6) * 0.6 + lt / 3.6 * 0.4);
		return <Cam fx={x - 40} fy={1010} z={1.5}><Stand t={t} id="b5" v={0.66} x={x} walk={1} set={<Flat t={t} empty={1} />} p={{look: [-0.7, -0.1], turn: -0.5, brows: -0.5, mouth: 'flat'}} /></Cam>;}},
	{a: 20.8, b: 22.8, x: 0.3, f: (t, lt) => {const up = k(lt, 0.3, 1.4);
		return <Cam fx={420} fy={900} z={2.2}><Stand t={t} id="b6" v={0.66} x={420} set={<Flat t={t} empty={1} />} p={{look: [-0.3, L(0.2, 0.7, up)], brows: -0.6, mouth: 'flat'}}
			armR={[L(4, 30, up), L(-6, -74, up)]} itemR={up > 0.4 ? <g transform="scale(1.1)"><HouseKey /></g> : undefined} /></Cam>;}},
	{a: 22.8, b: 25.4, x: 0.3, f: (t, lt) => <Cam fx={-10} fy={1000} z={1.5}>
		<Flat t={t} empty={1} />
		<Z id="b7b" who="buyer" t={t} x={-200} y={FY} s={0.93} turn={0.4} look={[0.8, 0]} mouth="soft" seed={3} />
		<Z id="b7" who="omar" t={t} x={L(260, 130, k(lt, 0, 1.6))} y={FY} s={0.95} walkAmt={lt < 1.6 ? 1 : 0} turn={-0.45} look={[-0.8, 0.2]} brows={-0.6} mouth="flat" seed={1} armR={[30, -74]} itemR={<g transform="scale(1.1)"><HouseKey /></g>} />
		<Tone v={0.68} />
	</Cam>},
	{a: 25.4, b: 27.8, x: 0.3, f: (t, lt) => <HandOver t={t} lt={lt} p={k(lt, 0.1, 2.3)} which="flat" cool={1} />},
	/* 4 · office packed into a box; door closes */
	{a: 27.8, b: 29.2, x: 0.3, f: (t, lt) => <Cam fx={540} fy={1000} z={1.6}>
		<Stand t={t} id="b9" v={0.7} who="omarC" x={540} set={<Office t={t} empty={0.6} />} p={{look: [0, 0.8], brows: -0.6, mouth: 'flat'}} armL={[L(20, 34, Math.abs(Math.sin(lt * 2))), -70]} armR={[30, -60]}
			front={<g transform="translate(560,1120)"><Box open={1} /></g>} />
	</Cam>},
	{a: 29.2, b: 32.8, x: 0.3, f: (t, lt) => {const x = L(560, 60, k(lt, 0, 3.6) * 0.5 + lt / 3.6 * 0.5);
		return <Cam fx={x + 60} fy={1000} z={1.5}><Stand t={t} id="b10" v={0.72} who="omarC" x={x} walk={1} set={<Office t={t} empty={1} />} p={{look: [-0.8, 0.1], turn: -0.5, brows: -0.6, mouth: 'flat'}}
			armL={[30, -74]} armR={[30, -74]} front={<g transform={`translate(${x - 10},${1150 + Math.abs(Math.sin(x * 0.03)) * 6})`}><g transform="scale(0.8)"><Box open={0.2} /></g></g>} /></Cam>;}},
	{a: 32.8, b: 34.2, x: 0.25, f: (t, lt) => <DoorShut t={t} c={k(lt, 0.1, 1.2)} v={0.72} />},
	/* 5 · the account keeps losing — no new numbers */
	{a: 34.2, b: 38.2, x: 0.3, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{masked: true, trend: -1, up: k(lt, 0, 3.4)}} cool={0.75} />},
	{a: 38.2, b: 43.2, x: 0.3, f: (t, lt) => <Cam fx={400} fy={L(960, 930, k(lt, 0, 5))} z={L(1.7, 1.85, k(lt, 0, 5))}>
		<BedSeat t={t} id="b13" v={0.75} m="morning" phoneUp={0.8} p={{look: [0.4, 0.2], brows: -0.6, mouth: 'flat'}} />
	</Cam>},
	{a: 43.2, b: 47.8, x: 0.3, f: (t, lt) => {const h = k(lt, 1.6, 3.0);
		return <Cam fx={390} fy={870} z={L(2.6, 2.85, k(lt, 0, 4.6))}><BedSeat t={t} id="b14" v={0.75} m="morning" phoneUp={L(0.8, 1, h)} p={{look: [L(0.4, -0.2, h), L(0.2, 0.7, h)], brows: L(-0.6, 0.1, h), mouth: 'flat'}} /></Cam>;}},
	/* 6 · a silent request for help; promises; people waiting */
	{a: 47.8, b: 50.6, x: 0.25, f: (t, lt) => <ChatClose t={t} lt={lt} typed={k(lt, 0.2, 2.6)} />},
	{a: 50.6, b: 53.4, x: 0.3, f: (t, lt) => <Cam fx={520} fy={1000} z={1.55}>
		<StreetSet t={t} />
		<Z id="b16f" who="friend" t={t} x={700} y={FY + 10} s={0.95} turn={-0.4} look={[-0.8, 0]} mouth="flat" brows={-0.2} seed={4} />
		<Z id="b16" who="omar" t={t} x={360} y={FY + 10} s={0.95} turn={0.4} look={[0.8, L(0, 0.3, k(lt, 1.2, 1.8))]} tilt={L(0, 6, k(lt, 1.2, 1.8))} mouth="flat" brows={-0.3} seed={1} armL={[L(4, 34, k(lt, 0.4, 1.2)), L(-4, -96, k(lt, 0.4, 1.2))]} />
		<Tone v={0.78} />
	</Cam>},
	{a: 53.4, b: 56.4, x: 0.25, f: (t, lt) => <ChatClose t={t} lt={lt} typed={1} replies={k(lt, 0.2, 2.8)} />},
	/* 7 · the phone rings: he looks at the screen and hesitates */
	{a: 56.4, b: 58.6, x: 0.25, f: (t, lt) => <Cam fx={400} fy={930} z={1.9}><BedSeat t={t} id="b18" v={0.8} m="morning" phoneUp={L(0.8, 1, k(lt, 0.3, 0.9))} p={{look: [-0.2, 0.7], brows: -0.8, mouth: 'flat'}} /></Cam>},
	{a: 58.6, b: 62.8, x: 0.25, f: (t, lt) => <CallClose t={t} lt={lt} ring={1} />},
	{a: 62.8, b: 66.6, x: 0.3, f: (t, lt) => {const low = k(lt, 2.2, 3.4);
		return <Cam fx={390} fy={L(870, 890, low)} z={2.8}><BedSeat t={t} id="b20" v={0.82} m="morning" phoneUp={L(1, 0.7, low)} p={{look: [L(-0.2, 0.3, low), L(0.7, 0.9, low)], brows: -0.9, mouth: 'flat', tilt: L(0, 5, low)}} /></Cam>;}},
	{a: 66.6, b: 71.2, x: 0.3, f: (t, lt) => <CallClose t={t} lt={lt} ring={lt > 2.4 ? 1 : 0} n={3} />},
	/* 8 · brief: seated in a plain detention room */
	{a: 71.2, b: 76.4, x: 0.45, f: (t, lt) => <Cam fx={480} fy={L(1000, 980, k(lt, 0, 5.2))} z={L(1.5, 1.6, k(lt, 0, 5.2))}>
		<Cell t={t} />
		<Z id="b22" who="omar" t={t} x={480} y={FLOOR_} s={0.95} sit="chair" seatY={-270} sitAmt={1} look={[0, 0.5]} brows={-0.7} mouth="flat" seed={1} armL={[20, -50]} armR={[20, -50]} />
		<Tone v={0.95} />
	</Cam>},
	/* 9 · the three keys on the desk, then the empty office */
	{a: 76.4, b: 86.5, x: 0.4, f: (t, lt) => <Cam fx={550} fy={L(980, 940, k(lt, 0, 10))} z={L(1.0, 1.18, k(lt, 0, 10))}><DeskTop t={t} lt={lt} cool={L(0.4, 0.7, k(lt, 0, 10))} /></Cam>},
	{a: 86.5, b: 96.4, x: 0.45, f: (t, lt) => <Cam fx={L(460, 640, k(lt, 0, 9.9))} fy={L(1060, 1000, k(lt, 0, 9.9))} z={L(1.25, 1.45, k(lt, 0, 9.9))}><Office t={t} empty={1} light={L(1, 0.5, k(lt, 0, 9.9))} /><Tone v={0.8} /></Cam>},
	{a: 96.4, b: 102.4, x: 0.35, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{masked: true, trend: Math.sin(lt * 0.9) * 0.5, up: 1}} cool={0.8} />},
	{a: 102.4, b: 113.4, x: 0.45, f: (t, lt) => <Cam fx={L(840, 700, k(lt, 0, 11))} fy={L(700, 760, k(lt, 0, 11))} z={L(1.8, 1.6, k(lt, 0, 11))}><Office t={t} empty={1} light={0.5} /><Tone v={0.85} /></Cam>},
	/* 10 · back to the first decision: the car key still in his hand, before the sale */
	{a: 113.4, b: 117.6, x: 0.5, f: (t, lt) => <Cam fx={540} fy={L(960, 930, k(lt, 0, 4.2))} z={L(1.6, 1.75, k(lt, 0, 4.2))}>
		<OfficeSeat t={t} id="b26" v={0.35} phoneUp={1} item={<g transform="scale(1.2)"><CarKey /></g>} p={{look: [-0.4, 0.55], brows: -0.5, mouth: 'flat'}} bits={{flat: 1, office: 1, phone: 1, t}} />
	</Cam>},
	{a: 117.6, b: 122.0, x: 0.35, f: (t, lt) => <DeskTop t={t} lt={lt} car={0} cool={0.35} phone={1} phoneGlow={0.25} hold="car" reach={[330 + Math.sin(lt * 0.8) * 8, 1240 + Math.sin(lt * 1.1) * 10]} />},
	{a: 122.0, b: 126.67, x: 0.4, f: (t, lt) => <Cam fx={530} fy={850} z={L(2.7, 3.0, k(lt, 0, 4.6))}>
		<OfficeSeat t={t} id="b28" v={0.35} phoneUp={1} item={<g transform="scale(1.2)"><CarKey /></g>} p={{look: [-0.4, 0.55], brows: -0.6, mouth: 'flat', lid: 0.15}} bits={{flat: 1, office: 1, phone: 1, t}} />
	</Cam>},
];
const FLOOR_ = 1450;

export const OMEP02: React.FC<{land?: boolean}> = ({land}) => {useFonts(); return <HDEp list={EP2} frames={OM2_FRAMES} vig={0.36} land={land} />;};
export const OMYT2: React.FC = () => <OMEP02 land />;
