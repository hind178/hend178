// «عمر — لازم أرجّعهن» EP1 — narration public/om/ep1.mp3 (106.96 s, Ali Al-Bazzaz). Shot times follow the
// measured sentence timings. Balances only as stated: 20,000 / 160,000 / 30,000 / 0. Mouths stay still.
import React from 'react';
import {HDEp, Shot, Cam} from '../hd/Kit';
import {useFonts} from '../lastcall/LastCallEP01';
import {PhoneClose, DeskTop, HandOver, Tone} from './Kit';
import {OfficeSeat, Stand, TableSeat, BedSeat, DeskBits, Office, Flat, StreetSet, Car, FY, k, L} from './Scenes';

export const OM1_FRAMES = 3222; // 107.4 s
const OFFICE = (t: number, e = 0) => <Office t={t} empty={e} />;

const EP1: Shot[] = [
	/* 1 · the car key changes hands (flash-forward, cooler) */
	{a: 0, b: 3.16, f: (t, lt) => <Cam fx={540} fy={1000} z={L(1.0, 1.06, k(lt, 0, 3.2))}><HandOver t={t} lt={lt} p={k(lt, 0.3, 2.9)} cool={1} /><Tone v={0.6} /></Cam>},
	{a: 3.16, b: 6.96, x: 0.3, f: (t, lt) => {const go = k(lt, 0, 2.6);
		return <Cam fx={L(520, 480, k(lt, 0, 3.8))} fy={1020} z={1.45}>
			<Stand t={t} id="a1" v={0.6} x={300} p={{look: [L(0, 1, k(lt, 0.4, 1.2)), L(0.7, 0.1, k(lt, 0.4, 1.2))], brows: -0.5, mouth: 'flat', turn: L(0, 0.35, k(lt, 0.6, 1.4))}}
				set={<g><StreetSet t={t} /><g transform={`translate(${L(760, 1900, go * go)},1492)`}><Car /></g></g>} armR={[L(30, 8, k(lt, 1.2, 2)), L(-60, -10, k(lt, 1.2, 2))]} />
		</Cam>;}},
	/* 2 · it began with 20,000 */
	{a: 6.96, b: 9.2, x: 0.3, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$20,000', trend: 0.15, up: k(lt, 0.3, 2.2)}} zoom={L(1, 1.04, k(lt, 0, 2.2))} />},
	{a: 9.2, b: 13.66, x: 0.3, f: (t, lt) => {const win = k(lt, 3.3, 4.0);
		return <Cam fx={500} fy={L(980, 960, k(lt, 0, 4.4))} z={L(1.6, 1.72, k(lt, 0, 4.4))}>
			<TableSeat t={t} id="a3" v={0.05} laptop p={{look: [0, 0.75], brows: L(-0.2, 0.5, win), mouth: win > 0.5 ? 'smile' : 'flat', tilt: L(0, -4, win)}} />
		</Cam>;}},
	/* 3 · balance grows to 160,000 */
	{a: 13.66, b: 17.3, x: 0.25, f: (t, lt) => {const sw = k(lt, 1.6, 2.4);
		return <PhoneClose t={t} lt={lt} sc={{bal: sw < 0.5 ? '$20,000' : '$160,000', trend: 1, up: k(lt, 0, 2.4)}} zoom={L(1, 1.08, k(lt, 0, 3.6))} />;}},
	{a: 17.3, b: 19.88, x: 0.25, f: (t, lt) => {const lift = k(lt, 0.2, 0.9);
		return <Cam fx={500} fy={940} z={1.75}><TableSeat t={t} id="a5" v={0.05} phoneUp={lift} p={{look: [-0.3, 0.55], brows: L(0, 0.8, k(lt, 0.8, 1.3)), mouth: lt > 1.0 ? 'grin' : 'soft'}} /></Cam>;}},
	{a: 19.88, b: 25.3, x: 0.25, f: (t, lt) => {const exp = k(lt, 2.0, 3.4);
		return <Cam fx={490} fy={L(860, 840, k(lt, 0, 5.4))} z={L(2.5, 2.7, k(lt, 0, 5.4))}><TableSeat t={t} id="a6" v={0.05} phoneUp={1} p={{look: [-0.3, L(0.55, 0.4, exp)], brows: L(0.7, 0.1, exp), mouth: exp > 0.5 ? 'smile' : 'grin', lid: L(0, 0.25, exp)}} /></Cam>;}},
	/* "I understood the market" */
	{a: 25.3, b: 29.1, x: 0.3, f: (t, lt) => <Cam fx={L(560, 600, k(lt, 0, 3.8))} fy={L(900, 860, k(lt, 0, 3.8))} z={L(1.7, 1.9, k(lt, 0, 3.8))}>
		<Stand t={t} id="a7" v={0.05} x={470} set={<Office t={t} desk={false} />} p={{look: [L(0.8, 0.3, k(lt, 1.8, 2.6)), -0.15], turn: L(0.5, 0.15, k(lt, 1.8, 2.6)), brows: 0.2, mouth: 'smile', tilt: L(0, -5, k(lt, 2, 3))}} armL={[16, -62]} armR={[16, -62]} />
	</Cam>},
	/* 4 · withdraws part: car, flat, office; leaves 30,000 */
	{a: 29.1, b: 30.85, x: 0.25, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{label: 'سحب', masked: true, withdraw: k(lt, 0.2, 1.2)}} />},
	{a: 30.85, b: 31.95, x: 0.2, f: (t, lt) => <Cam fx={560} fy={1150} z={1.35}><Stand t={t} id="a9" v={0.05} x={340} set={<g><StreetSet t={t} /><g transform="translate(800,1492)"><Car /></g></g>} p={{look: [1, 0.1], turn: 0.4, mouth: 'grin', brows: 0.5}} reachL={[480, 1300]} /></Cam>},
	{a: 31.95, b: 32.75, x: 0.2, f: (t, lt) => <Cam fx={L(540, 580, k(lt, 0, 0.8))} fy={1060} z={1.4}><Stand t={t} id="a10" v={0.05} x={L(390, 490, k(lt, 0, 0.8))} walk={1} set={<Flat t={t} />} p={{look: [0.8, -0.1], turn: 0.5, mouth: 'smile', brows: 0.4}} /></Cam>},
	{a: 32.75, b: 33.65, x: 0.2, f: (t, lt) => <Cam fx={600} fy={1020} z={1.45}><Stand t={t} id="a11" v={0.05} who="omarC" x={500} set={<Office t={t} />} p={{look: [L(-0.6, 0.6, k(lt, 0, 0.9)), -0.2], mouth: 'grin', brows: 0.5}} /></Cam>},
	{a: 33.65, b: 36.05, x: 0.25, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$30,000', trend: 0.2, up: k(lt, 0.2, 2.0)}} zoom={L(1.02, 1.0, k(lt, 0, 2.4))} />},
	/* 5 · first day in the office: walks in, keys on the desk, sits */
	{a: 36.05, b: 38.3, x: 0.3, f: (t, lt) => <Cam fx={L(160, 470, k(lt, 0, 2.2))} fy={1000} z={1.45}>
		<Stand t={t} id="a13" v={0.05} who="omarC" x={L(-60, 300, k(lt, 0, 2.2))} walk={lt < 2.1 ? 1 : 0} set={OFFICE(t)} p={{look: [0.7, -0.1], turn: 0.5, mouth: 'smile', brows: 0.3}} armL={[30, -70]} itemL={<g transform="translate(-6,10)"><g transform="scale(0.6)"><CarKeyRing /></g></g>} />
	</Cam>},
	{a: 38.3, b: 39.9, x: 0.25, f: (t, lt) => {const pl = k(lt, 0.15, 1.1);
		return <DeskTop t={t} lt={lt} place={pl} phone={0} reach={pl < 1 ? [L(560, 600, pl), L(1250, 1300, pl)] : [600, L(1300, 1900, k(lt, 1.1, 1.6))]} />;}},
	{a: 39.9, b: 46.3, x: 0.3, f: (t, lt) => {const sit = k(lt, 0.1, 1.3), rel = k(lt, 2.4, 4.0);
		return <Cam fx={540} fy={L(960, 900, k(lt, 0, 6.4))} z={L(1.6, 1.85, k(lt, 0, 6.4))}>
			<OfficeSeat t={t} id="a14" v={0.05} sitAmt={sit} lean={L(0, -4, rel)} p={{look: [L(0.4, 0, rel), L(-0.2, -0.35, rel)], mouth: 'smile', brows: 0.15, lid: L(0, 0.45, rel), tilt: L(0, 4, rel)}} bits={{car: 1, flat: 1, office: 1, t}} />
		</Cam>;}},
	{a: 46.3, b: 50.1, x: 0.25, f: (t, lt) => {const lookD = k(lt, 0.9, 1.5), up = k(lt, 2.4, 3.2);
		return <Cam fx={560} fy={920} z={2.0}>
			<OfficeSeat t={t} id="a15" v={0.1} phoneUp={up} p={{look: [L(0, 0.6, lookD * (1 - up)), L(-0.3, 0.7, lookD)], mouth: 'soft', brows: L(0.1, -0.2, lookD), lid: L(0.4, 0, lookD)}} bits={{car: 1, flat: 1, office: 1, phone: up > 0.4 ? 0 : 1, glow: lt > 0.6 ? 1 : 0, buzz: lt > 0.6 && lt < 1.8 ? 1 : 0, t}} />
		</Cam>;}},
	/* 6 · "if 20 became 160, what can 30 become?" */
	{a: 50.1, b: 52.35, x: 0.25, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$30,000', trend: 0.2, up: 1}} zoom={L(1, 1.12, k(lt, 0, 2.3))} />},
	{a: 52.35, b: 56.0, x: 0.25, f: (t, lt) => <Cam fx={540} fy={L(850, 830, k(lt, 0, 3.7))} z={L(2.7, 3.0, k(lt, 0, 3.7))}>
		<OfficeSeat t={t} id="a17" v={0.12} phoneUp={1} p={{look: [L(0, -0.6, k(lt, 0.4, 1.2)), L(0.6, -0.5, k(lt, 0.4, 1.2))], mouth: 'soft', brows: 0.35, tilt: L(0, -6, k(lt, 0.4, 1.4))}} />
	</Cam>},
	{a: 56.0, b: 60.1, x: 0.3, f: (t, lt) => <Cam fx={L(620, 660, k(lt, 0, 4))} fy={880} z={L(1.75, 1.9, k(lt, 0, 4))}>
		<Stand t={t} id="a18" v={0.15} who="omarC" x={470} set={<Office t={t} desk={false} />} p={{look: [0.9, -0.2], turn: 0.55, brows: L(0, -0.3, k(lt, 1.5, 2.5)), mouth: 'flat'}} armR={[30, -74]} itemR={<g transform="scale(1.05)"><PhoneMini /></g>} />
	</Cam>},
	{a: 60.1, b: 61.45, x: 0.2, f: (t, lt) => <Cam fx={540} fy={900} z={2.2}><OfficeSeat t={t} id="a19" v={0.25} phoneUp={1} tap={1} lean={3} p={{look: [-0.3, 0.75], brows: -0.4, mouth: 'flat'}} /></Cam>},
	{a: 61.45, b: 63.75, x: 0.2, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$30,000', trend: -1, up: k(lt, 0, 2.0)}} cool={0.3} />},
	/* 7 · checks at dinner, at night, on waking — quicker cuts */
	{a: 63.75, b: 65.65, x: 0.15, f: (t, lt) => <Cam fx={500} fy={940} z={1.85}><TableSeat t={t} id="a21" v={0.35} plate phoneUp={1} spoon={0.2 + 0.2 * Math.sin(lt * 3)} p={{look: [-0.3, 0.6], brows: -0.4, mouth: 'flat'}} /></Cam>},
	{a: 65.65, b: 66.75, x: 0.12, f: (t, lt) => <Cam fx={420} fy={960} z={1.7}><BedSeat t={t} id="a22" v={0.4} m="night" phoneUp={1} p={{look: [-0.4, 0.6], brows: -0.5, lid: 0.3}} /></Cam>},
	{a: 66.75, b: 67.9, x: 0.12, f: (t, lt) => {const r = k(lt, 0.05, 0.6), up = k(lt, 0.6, 1.0);
		return <Cam fx={520} fy={960} z={1.6}><BedSeat t={t} id="a23" v={0.42} m="morning" reach={r} phoneUp={up} p={{look: [L(0.8, -0.2, up), L(0.4, 0.6, up)], turn: L(0.3, 0, up), brows: -0.3, lid: 0.25}} /></Cam>;}},
	{a: 67.9, b: 70.7, x: 0.15, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$30,000', trend: -0.55, up: 1}} cool={0.45} zoom={1.02} />},
	{a: 70.7, b: 73.1, x: 0.25, f: (t, lt) => <Cam fx={400} fy={L(900, 880, k(lt, 0, 2.4))} z={L(2.2, 2.45, k(lt, 0, 2.4))}><BedSeat t={t} id="a25" v={0.48} m="morning" phoneUp={0.7} p={{look: [0, 0.85], brows: -0.7, mouth: 'flat', tilt: 4}} /></Cam>},
	/* 8 · lost all of it; still has car, flat, office; looks at the car key */
	{a: 73.1, b: 75.7, x: 0.3, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{bal: '$0', trend: 0, empty: true, up: 1}} cool={0.6} zoom={L(1, 1.05, k(lt, 0, 2.6))} />},
	{a: 75.7, b: 78.7, x: 0.3, f: (t, lt) => <DeskTop t={t} lt={lt} cool={0.55} />},
	{a: 78.7, b: 82.85, x: 0.3, f: (t, lt) => <Cam fx={540} fy={L(950, 920, k(lt, 0, 4.2))} z={L(1.7, 1.85, k(lt, 0, 4.2))}>
		<OfficeSeat t={t} id="a28" v={0.58} hands="fold" p={{look: [0, 0.2], brows: -0.6, mouth: 'flat', lid: 0.2}} bits={{car: 1, flat: 1, office: 1, phone: 1, glow: 0, t}} />
	</Cam>},
	{a: 82.85, b: 86.0, x: 0.3, f: (t, lt) => <Cam fx={540} fy={845} z={L(2.9, 3.15, k(lt, 0, 3.2))}>
		<OfficeSeat t={t} id="a29" v={0.6} hands="fold" p={{look: [L(0, -0.3, k(lt, 1.2, 2)), L(0.2, 0.8, k(lt, 1.2, 2))], brows: -0.8, mouth: 'sad', tilt: 3}} bits={{car: 1, flat: 1, office: 1, t}} />
	</Cam>},
	{a: 86.0, b: 89.3, x: 0.3, f: (t, lt) => {const r = k(lt, 0.6, 2.4);
		return <DeskTop t={t} lt={lt} cool={0.6} reach={[L(300, 320, r), L(1700, 1130, r)]} />;}},
	/* 9 · sold the car, deposited (no amount); in a hurry */
	{a: 89.3, b: 91.0, x: 0.25, f: (t, lt) => <HandOver t={t} lt={lt} p={k(lt, 0, 1.6)} cool={1} />},
	{a: 91.0, b: 92.1, x: 0.2, f: (t, lt) => <PhoneClose t={t} lt={lt} sc={{label: 'إيداع', masked: true, deposit: k(lt, 0, 0.9)}} cool={0.6} />},
	{a: 92.1, b: 94.6, x: 0.2, f: (t, lt) => <Cam fx={540} fy={920} z={2.0}><OfficeSeat t={t} id="a33" v={0.62} phoneUp={1} tap={1} lean={5} p={{look: [-0.3, 0.8], brows: -0.7, mouth: 'flat'}} bits={{flat: 1, office: 1, t}} /></Cam>},
	{a: 94.6, b: 98.3, x: 0.15, f: (t, lt) => <Cam fx={530} fy={850} z={L(2.7, 2.95, k(lt, 0, 3.7))}><OfficeSeat t={t} id="a34" v={0.64} phoneUp={1} tap={1} lean={6} p={{look: [-0.3, 0.8], brows: -0.85, mouth: 'frown'}} bits={{flat: 1, office: 1, t}} /></Cam>},
	/* 10 · the flat key next to the phone */
	{a: 98.3, b: 103.1, x: 0.3, f: (t, lt) => <Cam fx={560} fy={L(1060, 1040, k(lt, 0, 4.8))} z={L(1.0, 1.12, k(lt, 0, 4.8))}><DeskTop t={t} lt={lt} car={0} office={0} phone={1} phoneGlow={0.2 + 0.6 * k(lt, 2.4, 3.2)} cool={0.65} /></Cam>},
	/* 11 · follow the page — Omar at the window */
	{a: 103.1, b: 107.4, x: 0.35, f: (t, lt) => <Cam fx={L(640, 690, k(lt, 0, 4.3))} fy={L(900, 860, k(lt, 0, 4.3))} z={L(1.65, 1.95, k(lt, 0, 4.3))}>
		<Stand t={t} id="a35" v={0.7} who="omarC" x={470} set={<Office t={t} desk={false} />} p={{look: [0.9, 0.1], turn: 0.6, brows: -0.6, mouth: 'flat'}} />
	</Cam>},
];

/* tiny props for the walk-in */
const CarKeyRing: React.FC = () => (<g><rect x={-14} y={-10} width={28} height={44} rx={12} fill="#24282e" /><circle cx={0} cy={-18} r={10} fill="none" stroke="#b9b4aa" strokeWidth={4} /><rect x={10} y={-26} width={8} height={36} fill="#d8b45a" transform="rotate(30)" /></g>);
const PhoneMini: React.FC = () => (<g><rect x={-22} y={-40} width={44} height={80} rx={8} fill="#1d2026" /><rect x={-18} y={-34} width={36} height={68} rx={4} fill="#cfe3ef" /></g>);

export const OMEP01: React.FC<{land?: boolean; frames?: number}> = ({land, frames = OM1_FRAMES}) => {useFonts(); return <HDEp list={EP1} frames={frames} vig={0.36} land={land} />;};
/* YouTube: EP1 ends before «تابعوا الصفحة…» (starts 103.24 s) */
export const OMYT1_FRAMES = 3110;
export const OMYT1: React.FC = () => <OMEP01 land frames={OMYT1_FRAMES} />;
export {DeskBits, FY};
