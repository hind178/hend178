// EP2 «ليش ما حبني آني؟» — times = seconds into vo_ep2
import React from 'react';
import {LivingRoom, Bedroom, WindowRoom} from '../zahraa/Sets';
import {OldStreet} from '../hh/Sets';
import {C, F, Cam, pan, CUc, MSc, seq, Item, k, L, Memory, MemEdge, Warm, Cold, Night, Sunset, Fade, Building, PhonePOV, Typing, NewsMsg, Mirror, NightRoom, NF, KS, KB, PhoneB, osc, Card, Door, Tray} from './Kit7';
import {Walk4} from './Ep1';

const SX14 = 650;
const Room14: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => <g><NightRoom fr={t * 30} />{children}<Night a={0.55} /></g>;
const Sh14: React.FC<{t: number; id: string; p?: any}> = ({t, id, p = {}}) => <C w="saSh14" id={id} t={t} x={SX14} y={NF} s={KS} turn={0.45} {...p} />;
const Br: React.FC<{t: number; id: string; p?: any; phone?: boolean}> = ({t, id, p = {}, phone = true}) => <g><C w="saBro" id={id} t={t} x={1000} y={NF} s={KB} turn={-0.35} reachR={phone ? [984, NF - 300] : undefined} {...p} />{phone && <PhoneB c={[990, NF - 318]} rot={8} />}</g>;
const TWO = {fx: 830, fy: 1130, z: 1.75};

/* Shams' own bedroom; she sits on the bed edge */
const BedX = 540, SEAT = -235;
const ShBed: React.FC<{t: number; id: string; w?: any; p?: any}> = ({t, id, w = 'saSh14', p = {}}) => <C w={w} id={id} t={t} x={BedX} y={F + 40} {...p} />;
const handPhone = (x = BedX, s = 1): [number, number] => [x + 8 * s, F + 40 - 600 * s];

export const EP2_END = 90.4;
const ep2: Item[] = [
	[0, (t, lt) => <Cam {...pan(CUc('saSh14', SX14, KS, NF, 3.4), TWO, lt, 0.6, 3.4)}><Room14 t={t}><Br t={t} id="a2" p={{mouth: 'flat', brows: -0.6, look: [-0.8, 0]}} /><Sh14 t={t} id="a1" p={{mouth: 'frown', brows: 1, lid: -0.2, look: [0.9, -0.05], noBlink: lt < 1.5}} /></Room14></Cam>, 0],
	[3.46, (t, lt) => <Cam {...pan(TWO, {fx: 900, fy: 1100, z: 1.95}, lt, 0, 3.7)}><Room14 t={t}><Br t={t} id="b2" p={{mouth: 'flat', brows: -0.5, look: [-0.8, 0]}} /><Sh14 t={t} id="b1" p={{mouth: 'frown', brows: 0.8, look: [0.9, 0]}} /></Room14></Cam>],
	[7.16, (t, lt) => <Cam {...pan(CUc('saSh14', SX14, KS, NF, 2.6), CUc('saSh14', SX14, KS, NF, 2.8), lt, 0, 4.4)}><Room14 t={t}><Sh14 t={t} id="c1" p={{turn: 0.45 + (lt < 2.6 ? Math.sin(lt * 7) * 0.18 : 0), mouth: lt < 2.6 ? 'talk' : 'frown', talk: osc(t, 9, 0.3), brows: 0.6, look: [lt < 2.6 ? 0.5 : 0.9, 0]}} /></Room14></Cam>],
	[9.4, (t, lt) => <Cam {...CUc('saBro', 1000, KB, NF, 2.5)}><Room14 t={t}><Br t={t} id="c2" p={{mouth: 'flat', brows: -0.7, look: [-0.8, 0], tilt: 3}} /></Room14></Cam>],
	[11.58, (t, lt) => <Cam {...pan(CUc('saSh14', SX14, KS, NF, 2.8), CUc('saSh14', SX14, KS, NF, 3.1), lt, 0, 4.3)}><Room14 t={t}><Sh14 t={t} id="d1" p={{turn: 0.3, tilt: L(0, 8, k(lt, 0, 1)), look: [0.3, L(0, 0.8, k(lt, 0, 1))], lid: L(0, 0.45, k(lt, 0, 1)), brows: -0.6,
		mouth: lt > 1.5 && lt < 4.2 ? 'talk' : 'sad', talk: osc(t, 7, 0.18), tear: k(lt, 2.4, 3.8)}} /></Room14></Cam>],
	[15.9, (t, lt) => <Cam {...pan(MSc('saSh14', SX14, KS, NF, 1.6), MSc('saSh14', SX14 - 60, KS, NF, 1.75), lt, 0, 1.9)}><Room14 t={t}><Sh14 t={t} id="e1" p={{turn: -0.3, look: [-0.9, 0], brows: -0.7, mouth: 'frown', tear: 1}} /></Room14></Cam>],
	[17.76, (t, lt) => <Cam {...pan(MSc('saAd17', 540, 0.75, 1310, 1.4), MSc('saAd17', 560, 0.75, 1310, 1.6), lt, 0, 2.4)}><OldStreet t={t} /><C w="saAd17" id="e2" t={t} x={540} y={1310} s={0.75} turn={0.2} mouth="smile" look={[0.4, 0]} opacity={k(lt, 0, 0.5)} /><Memory /><MemEdge /></Cam>, 0.4],
	[20.18, (t, lt) => {const hx = L(966, SX14 + 40, k(lt, 0.2, 1.4));
		return <Cam {...pan(TWO, {fx: 820, fy: 1130, z: 1.85}, lt, 0, 2.4)}><Room14 t={t}><C w="saBro" id="f2" t={t} x={L(1000, 900, k(lt, 0, 1.2))} y={NF} s={KB} turn={-0.4} reachR={[hx - 6, NF - 382]} mouth="smile" brows={0.3} look={[-0.8, 0.05]} tilt={Math.sin(lt * 3) * 3} />
			<PhoneB c={[hx, NF - 400]} /><Sh14 t={t} id="f1" p={{mouth: 'sad', brows: -0.3, look: [0.9, 0], tear: 1, reachR: lt > 1.4 ? [SX14 + 34, NF - 382] : undefined}} /></Room14></Cam>;}],
	[22.62, (t, lt) => <Cam {...pan(CUc('saBro', 900, KB, NF, 2.4), CUc('saBro', 900, KB, NF, 2.7), lt, 0, 3)}><Room14 t={t}><C w="saBro" id="g2" t={t} x={900} y={NF} s={KB} turn={-0.4} mouth="smile" brows={0.3} look={[-0.8, 0.05]} /></Room14></Cam>],
	/* time passes: her bedroom, light cycles, then a message */
	[25.68, (t, lt) => {const m = lt < 1.2 ? 'warm' : lt < 2.4 ? 'night' : 'warm';
		return <Cam {...pan({fx: 540, fy: 1000, z: 1.05}, {fx: 540, fy: 1020, z: 1.25}, lt, 0, 3.9)}><Bedroom t={t} m={m as any} lamp={m === 'night' ? 1 : 0} /><ShBed t={t} id="h1" p={{reachR: handPhone(), reachL: [BedX + 30, F + 40 - 585], look: [0, 0.7], mouth: 'flat'}} /><PhoneB c={handPhone()} />{m === 'night' && <Night a={0.6} />}</Cam>;}],
	[29.58, (t, lt) => <Cam {...pan(CUc('saSh14', BedX, 1, F + 40, 2.4), CUc('saSh14', BedX, 1, F + 40, 2.8), lt, 0, 2.2)}><Bedroom t={t} m="warm" /><ShBed t={t} id="i1" p={{reachR: handPhone(), reachL: [BedX + 30, F + 40 - 585], look: [0, 0.7], mouth: lt > 0.5 ? 'sad' : 'flat', brows: lt > 0.5 ? 0.6 : 0, noBlink: true}} /><PhoneB c={handPhone()} /><circle cx={BedX} cy={F - 600} r={260} fill="#bfe0ff" opacity={0.18} style={{mixBlendMode: 'screen'}} /></Cam>],
	/* she tries to be angry: paces, then sits */
	[31.78, (t, lt) => {const x = lt < 2.4 ? L(200, 860, k(lt, 0, 2.4)) : L(860, 600, k(lt, 2.4, 4.3));
		return <Cam {...pan({fx: 520, fy: 1040, z: 1.1}, {fx: 560, fy: 1020, z: 1.2}, lt, 0, 4.8)}><Bedroom t={t} m="warm" /><C w="saSh14" id="j1" t={t} x={x} turn={lt < 2.4 ? 0.55 : -0.55} walkAmt={lt < 4.3 ? 1 : 0} mouth="frown" brows={-0.9} look={[lt < 2.4 ? 0.6 : -0.6, 0.1]} /></Cam>;}],
	[36.54, (t, lt) => <Cam {...pan({fx: -250, fy: 1050, z: 1.1}, {fx: 100, fy: 1060, z: 1.2}, lt, 0, 4.4)}><Walk4 t={t} lt={lt + 1} mem /><MemEdge /></Cam>, 0.4],
	[40.9, (t, lt) => <Cam {...pan(MSc('saSh14', 540, 1, F, 1.4), CUc('saSh14', 560, 1, F, 2.3), lt, 0, 5.3)}><WindowRoom t={t} m="loss" /><C w="saSh14" id="k1" t={t} x={560} turn={0.6} look={[0.9, -0.1]} mouth="sad" brows={-0.4} lid={0.2} /><Cold a={0.4} /></Cam>],
	[46.22, (t, lt) => <Cam {...pan(MSc('saSh14', BedX, 1, F + 40, 1.6), CUc('saSh14', BedX, 1, F + 40, 2.4), lt, 0, 3.4)}><Bedroom t={t} m="warm" /><ShBed t={t} id="l1" p={{reachR: handPhone(), reachL: [BedX + 30, F + 40 - 585], look: [0, 0.7], mouth: lt > 1.4 ? 'open' : 'flat', brows: lt > 1.4 ? 0.8 : 0}} /><PhoneB c={handPhone()} /></Cam>],
	[49.64, (t, lt) => <Cam {...pan(CUc('saSh14', BedX, 1, F + 40, 2.5), CUc('saSh14', BedX, 1, F + 40, 2.8), lt, 0, 3.5)}><Bedroom t={t} m="warm" /><ShBed t={t} id="m1" p={{reachR: handPhone(), look: [0.3, -0.3], mouth: 'grin', blush: 0.6, brows: 0.3}} /><PhoneB c={handPhone()} /><Warm a={0.4 + k(lt, 0, 2) * 0.8} /></Cam>],
	[53.16, (t, lt) => {const x = L(BedX, 120, k(lt, 1.2, 3.6)); const st = lt < 1.2;
		return <Cam {...pan(CUc('saSh14', BedX, 1, F + 40, 2.4), {fx: 300, fy: 1000, z: 1.3}, lt, 0.8, 3.6)}><Bedroom t={t} m="warm" /><Mirror cx={-150} cy={720} rx={170} ry={240} id="mr1"><rect x={-400} y={400} width={500} height={700} fill="#cdd6da" /></Mirror>
			{st ? <ShBed t={t} id="n1" p={{look: [0.2, 0.3], mouth: lt < 0.6 ? 'smile' : 'flat', brows: -0.3}} /> : <C w="saSh14" id="n2" t={t} x={x} turn={-0.55} walkAmt={lt < 3.6 ? 1 : 0} mouth="sad" brows={-0.5} look={[-0.7, 0]} />}</Cam>;}],
	[56.94, (t, lt) => <Cam {...pan({fx: -150, fy: 720, z: 2.7}, {fx: -150, fy: 730, z: 3.0}, lt, 0, 2.6)}><Bedroom t={t} m="warm" />
		<Mirror cx={-150} cy={720} rx={170} ry={240} id="mr2"><g transform="translate(-150,0) scale(-1,1) translate(150,0)"><C w="saSh14" id="o1" t={t} x={-150} y={F - 20} s={1} turn={0.1} look={[0, -0.1]} mouth={lt < 2.2 ? 'talk' : 'sad'} talk={osc(t, 7, 0.16)} brows={-0.9} tear={k(lt, 0.6, 2)} lid={0.15} /></g></Mirror><Grade_ /></Cam>],
	[59.56, (t, lt) => <Cam {...{fx: 540, fy: 960, z: 1.05}} l={{z: 0.56}}><PhonePOV t={t} thumb={[700, 1500 + Math.sin(lt * 14) * (lt < 3 ? 12 : 0)]}><Typing p={k(lt, 0.2, 3.0)} erase={k(lt, 3.3, 5.0)} /></PhonePOV></Cam>],
	[65.02, (t, lt) => <Cam {...pan(MSc('saSh14', BedX, 1, F + 40, 1.5), MSc('saSh14', BedX, 1, F + 40, 1.6), lt, 0, 1.4)}><Bedroom t={t} m="night" lamp={1 - k(lt, 0.7, 1)} /><ShBed t={t} id="p1" p={{look: [0.2, 0.6], mouth: 'sad', brows: -0.6, lid: 0.3, reachR: lt < 0.6 ? handPhone() : [BedX - 150, F - 330]}} />{lt < 0.6 ? <PhoneB c={handPhone()} /> : <rect x={BedX - 230} y={F - 320} width={60} height={14} rx={4} fill="#1b1d24" />}<Night a={0.5 + k(lt, 0.7, 1) * 0.4} /></Cam>],
	/* later: her sister brings news */
	[66.4, (t, lt) => <Cam {...pan({fx: 600, fy: 960, z: 1.4}, {fx: 600, fy: 950, z: 1.55}, lt, 0, 5.9)}><LivingRoom t={t} m="warm" />
		<C w="saSis" id="q1" t={t} x={400} turn={0.35} mouth={lt < 5.2 ? 'talk' : 'flat'} talk={osc(t, 8, 0.3)} armR={[-20, -80 + Math.sin(lt * 3) * 10]} look={[0.7, 0]} />
		<C w="saSh14" id="q2" t={t} x={800} turn={-0.35} mouth="flat" look={[-0.8, 0]} brows={lt > 3.7 ? 0.5 : 0} /></Cam>],
	[72.32, (t, lt) => <Cam {...pan(CUc('saSh14', 800, 1, F, 2.6), CUc('saSh14', 800, 1, F, 3.2), lt, 0, 0.6)}><LivingRoom t={t} m="warm" /><C w="saSh14" id="r1" t={t} x={800} turn={-0.3} mouth="frown" brows={1} lid={-0.2} look={[-0.8, 0]} noBlink /></Cam>, 0],
	[73.3, (t, lt) => <Cam {...pan({fx: 520, fy: 900, z: 0.85}, {fx: 520, fy: 1000, z: 1.05}, lt, 0, 6)}><Building t={t} />
		<C w="saCouK" id="s1" t={t} x={360} y={1420} s={0.5} turn={0.4} mouth="grin" armR={[100, 55 + Math.sin(lt * 8) * 14]} opacity={0.9} />
		<C w="saSh8" id="s2" t={t} x={520} y={1420} s={0.5} turn={-0.3} mouth="grin" />
		<C w="saAd11" id="s3" t={t} x={760} y={1440} s={0.52} turn={-0.3} mouth="smile" /><Memory /><MemEdge /></Cam>, 0.4],
	/* the doorbell: someone comes to the house */
	[79.34, (t, lt) => <Cam {...pan(MSc('saSh16', 560, 1, F, 1.4), MSc('saSh16', 600, 1, F, 1.5), lt, 0, 2.5)}><LivingRoom t={t} m="warm" /><C w="saSh16" id="t1" t={t} x={560} turn={lt < 0.8 ? 0 : 0.55} look={lt < 0.8 ? [0, 0.1] : [0.9, -0.05]} mouth="flat" brows={lt > 0.8 ? 0.6 : 0} /></Cam>],
	[81.84, (t, lt) => {const op = k(lt, 0.1, 1.3);
		return <Cam {...pan({fx: 1250, fy: 960, z: 1.15}, {fx: 1260, fy: 980, z: 1.3}, lt, 0, 3.3)} l={{fx: 1030, z: 1.0}}><LivingRoom t={t} m="warm" />
			<Door x={1250} open={op} />
			<defs><clipPath id="dop"><rect x={1062} y={332} width={376} height={1118} /></clipPath></defs>
			<g clipPath="url(#dop)" opacity={op}><rect x={1062} y={332} width={376} height={1118} fill="#fff3d6" /><C w="saFiaDad" id="u1" t={t} x={1150} turn={-0.2} tint="#140c08" tintA={0.93} /><C w="saFiaMom" id="u2" t={t} x={1345} turn={-0.2} tint="#140c08" tintA={0.93} /><C w="saFia" id="u3" t={t} x={1250} y={F + 10} turn={-0.2} tint="#140c08" tintA={0.95} /></g>
			<C w="saDad" id="u4" t={t} x={850} turn={0.5} armR={[70, 50]} mouth="grin" look={[0.8, 0]} />
			<path d={`M1060,1450 L1440,1450 L1700,1700 L800,1700 Z`} fill="#fff3d6" opacity={0.35 * op} /></Cam>;}],
	[85.14, (t, lt) => <g><Cam {...pan(CUc('saSh16', 560, 1, F, 2.6), CUc('saSh16', 560, 1, F, 3.0), lt, 0, 2)}><LivingRoom t={t} m="warm" /><C w="saSh16" id="v1" t={t} x={560} turn={0.55} look={[0.9, -0.05]} mouth="flat" brows={0.7} noBlink /></Cam><Card t={lt} a={1.2} text="منو هذا الشخص؟" sub="تابعونا… الجزء الأخير" /></g>],
];
function Grade_() {return <rect x={-3000} y={-3000} width={9000} height={9000} fill="#7f8da0" opacity={0.18} style={{mixBlendMode: 'color'}} />;}
export const EP2 = seq(ep2, EP2_END + 2);
