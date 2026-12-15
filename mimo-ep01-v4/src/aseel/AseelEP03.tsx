// «أسيل وسُهى» — الحلقة ٣ «الإشاعة اللي فرّقت العائلة» (210.92 – 338.67 s of the original narration)
import React from 'react';
import {Cam} from '../lastcall/LastCallEP01';
import {Z} from '../zahraa/Rig';
import {Shot, k, L} from '../zahraa/Common';
import {ARoom, Majlis, Outside, School, BusBack, BusSeat, BookC, Sil} from './ASets';
import {PhoneHand, PhoneDesk, Calendar, Whisper, ASEEL2_H} from './AProps';
import {AEp, AGrade, Dark, epFrames} from './AEp';
import {Cane} from './ModelSheet';
import {rnd} from '../kit';

export const AE3_FRAMES = epFrames(2);
const LAP: [number, number] = [-4, -16];
const Rain: React.FC<{t: number; x: number; y: number; w: number; h: number; a?: number}> = ({t, x, y, w, h, a = 0.5}) => (<g opacity={a}>
	{Array.from({length: 40}).map((_, i) => {const px = x + rnd(i, 1) * w, py = y + ((rnd(i, 2) * h + t * 900) % h); return <line key={i} x1={px} y1={py} x2={px - 8} y2={py + 40} stroke="#e8f0f8" strokeWidth={3} />;})}
</g>);
const Phone2 = () => <g transform="translate(0,-36)"><rect x={-24} y={-44} width={48} height={88} rx={9} fill="#1b1c20" /><rect x={-20} y={-38} width={40} height={74} rx={5} fill="#9fb8e6" /></g>;

export const AseelEP03: React.FC<{noText?: boolean; land?: boolean}> = ({noText, land}) => {
	const S: Shot[] = [
		/* 0 — hook: relatives' silhouettes turning away */
		{a: 0, b: 4.5, f: (t, lt) => (<Cam fx={540} fy={1000} z={L(1.05, 1.15, k(lt, 0, 4.5))}>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#9aa8b8" />
			<ellipse cx={540} cy={760} rx={760} ry={560} fill="#eef3f8" opacity={0.7} filter="url(#soft)" />
			{(['uncle', 'aunt', 'granny', 'cousin', 'sDad'] as const).map((w, i) => {const tt = k(lt, 0.4 + i * 0.45, 1.6 + i * 0.45); return <Sil key={w} id={'h' + i} who={w} t={t} x={120 + i * 210 + tt * (i < 2 ? -60 : 60)} y={1540 - tt * 40} s={0.85 - tt * 0.1} flip={i < 2} turn={tt} look={[tt * (i < 2 ? -1 : 1), 0]} walk={t * 5} walkAmt={tt * 0.6} opacity={1 - tt * 0.55} seed={20 + i} c="#2c3240" />;})}
			<rect x={-1500} y={1520} width={4080} height={600} fill="#7a8494" opacity={0.6} />
			<AGrade m="e3" />
		</Cam>)},
		/* 1 — whispers passed from one to another */
		{a: 4.5, b: 9.08, f: (t, lt) => (<Cam fx={L(420, 640, k(lt, 0, 4.5))} fy={1060} z={1.3}>
			<Majlis t={t} m="e3" old />
			<Z id="u1" who="uncle" t={t} x={200} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} tilt={6} mouth="flat" brows={0.5} seed={13} />
			<Z id="au1" who="aunt" t={t} x={440} y={1360} sit="floor" armL={LAP} armR={[0, -160]} armsFront look={[0.8, 0]} turn={0.4} tilt={8} mouth="talk" talk={t * 0.7} seed={10} />
			<Z id="c1" who="cousin" t={t} x={680} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.7, 0]} turn={-0.3} tilt={-6} mouth="open" brows={-0.3} seed={11} />
			<Z id="g1" who="granny" t={t} x={920} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.8, 0]} turn={-0.3} mouth="flat" brows={-0.4} seed={9} />
			<Whisper t={t} x1={480} y1={1040} x2={640} y2={1040} /><Whisper t={t + 0.5} x1={720} y1={1040} x2={880} y2={1040} a={k(lt, 1.5, 2.2)} /><Whisper t={t + 0.2} x1={400} y1={1040} x2={250} y2={1040} a={k(lt, 2.5, 3.2)} />
			<AGrade m="e3" />
		</Cam>)},
		/* 2 — and that is what happened to Aseel */
		{a: 9.08, b: 10.98, f: (t, lt) => (<Cam fx={790} fy={L(980, 960, k(lt, 0, 1.9))} z={1.5}>
			<ARoom t={t} m="e3" />
			<Z id="a2" who="aseel" t={t} x={790} y={1640} look={[0.3, -0.3]} turn={0.2} mouth="flat" brows={-0.4} armL={[0, -130]} armR={[0, -130]} armsFront seed={2} />
			<AGrade m="e3" />
		</Cam>)},
		/* 3 — by her account, Suha went to her uncles and her grandmother */
		{a: 10.98, b: 14.56, f: (t, lt) => (<Cam fx={L(700, 560, k(lt, 0, 3.6))} fy={1080} z={1.2}>
			<Majlis t={t} m="e3" old />
			<Z id="u3" who="uncle" t={t} x={240} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="flat" brows={0.3} seed={13} />
			<Z id="g3" who="granny" t={t} x={480} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="flat" brows={-0.3} seed={9} />
			<Z id="s3" who="suha" t={t} x={780} y={1370} sit="floor" armL={LAP} armR={[L(-4, 50, (Math.sin(t * 2) + 1) / 2), L(-16, -100, (Math.sin(t * 2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.4} look={[-0.8, 0]} turn={-0.4} seed={4} />
			<AGrade m="e3" />
		</Cam>)},
		/* 4 — listeners' faces */
		{a: 14.56, b: 18.28, f: (t, lt) => (<Cam fx={L(240, 480, k(lt, 0.3, 3.4))} fy={1020} z={2.4}>
			<Majlis t={t} m="e3" old />
			<Z id="u4" who="uncle" t={t} x={240} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="frown" brows={0.7} seed={13} />
			<Z id="g4" who="granny" t={t} x={480} y={1360} sit="floor" armL={LAP} armR={[L(-4, 18, k(lt, 1.6, 2.2)), L(-16, -168, k(lt, 1.6, 2.2))]} armsFront look={[0.8, 0]} turn={0.3} mouth="open" brows={-0.6} seed={9} />
			<AGrade m="e3" /><Dark a={0.1} />
		</Cam>)},
		/* 5-6 — her account: only books and stars */
		{a: 18.28, b: 21.0, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#d8ccb8" />
			<PhoneHand t={t} s={{kind: 'feed', who: 'aseel', scroll: L(0, 300, k(lt, 0.2, 2.7))}} x={540} y={920} sc={1.02} thumb={Math.sin(lt * 3) * 0.5 + 0.5} />
			<AGrade m="e1" a={0.5} /><AGrade m="e3" a={0.35} />
		</g>)},
		{a: 21.0, b: 24.92, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#cbbfa8" />
			<PhoneHand t={t} s={{kind: 'cam', snap: lt > 2.4 && lt < 2.9 ? 1 - k(lt, 2.4, 2.9) : 0}} x={540} y={900} sc={1.0} thumb={lt > 2.2 && lt < 2.5 ? 1 : 0} />
			<AGrade m="e1" a={0.5} /><AGrade m="e3" a={0.35} />
		</g>)},
		/* 7 — and she said Aseel had insulted her */
		{a: 24.92, b: 27.4, f: (t, lt) => (<Cam fx={720} fy={L(1020, 1000, k(lt, 0, 2.5))} z={2.3}>
			<Majlis t={t} m="e3" old />
			<Z id="s7" who="suha" t={t} x={780} y={1370} sit="floor" armL={LAP} armR={[L(-4, 50, (Math.sin(t * 2) + 1) / 2), L(-16, -100, (Math.sin(t * 2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.6} look={[-0.8, 0]} turn={-0.4} seed={4} />
			<AGrade m="e3" />
		</Cam>)},
		{a: 27.4, b: 29.9, f: (t, lt) => (<Cam fx={480} fy={1020} z={L(2.3, 2.5, k(lt, 0, 2.5))}>
			<Majlis t={t} m="e3" old />
			<Z id="g8" who="granny" t={t} x={480} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="sad" brows={-0.7} tilt={-4} seed={9} />
			<AGrade m="e3" />
		</Cam>)},
		/* 8 — the family changes: doors that used to open */
		{a: 29.9, b: 33.62, f: (t, lt) => (<Cam fx={L(560, 620, k(lt, 0, 3.7))} fy={1100} z={1.05}>
			<Outside t={t} m="e3" v="old" />
			{(['uncle', 'aunt'] as const).map((w, i) => <Z key={w} id={'d8' + i} who={w} t={t} x={490 + i * 120} y={1480} s={0.85} turn={k(lt, 0.8 + i * 0.3, 1.6 + i * 0.3)} look={[k(lt, 0.8, 1.6) * (i ? 1 : -1), 0]} opacity={1 - k(lt, 1.8 + i * 0.3, 2.6 + i * 0.3)} mouth="flat" brows={0.4} seed={30 + i} />)}
			{(['aDad', 'aMom', 'aseel', 'bro'] as const).map((w, i) => <Z key={w} id={'f8' + i} who={w} t={t} x={L(-250, 60, k(lt, 0, 1.6)) + i * 170} y={1720 + (i % 2) * 30} walk={t * 6} walkAmt={1 - k(lt, 1.4, 1.7)} look={[0.6, -0.2]} turn={0.3} mouth={lt > 2.2 ? 'flat' : 'soft'} brows={lt > 2.2 ? -0.4 : 0} seed={40 + i} />)}
			<AGrade m="e3" />
		</Cam>)},
		/* 9 — uncles, aunts, grandmother */
		{a: 33.62, b: 36.42, f: (t, lt) => (<Cam fx={L(220, 900, k(lt, 0, 2.8))} fy={1000} z={2.0}>
			<Majlis t={t} m="e3" old />
			{(['uncle', 'aunt', 'granny', 'aunt'] as const).map((w, i) => <Z key={i} id={'p9' + i} who={i === 3 ? 'cousin' : w} t={t} x={220 + i * 230} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[L(-0.9, 0.9, k(lt, i * 0.6, i * 0.6 + 0.6)), 0]} turn={L(-0.4, 0.5, k(lt, i * 0.6, i * 0.6 + 0.6))} mouth="flat" brows={0.4} seed={50 + i} />)}
			<AGrade m="e3" /><Dark a={0.1} />
		</Cam>)},
		/* 10 — her family, sitting alone */
		{a: 36.42, b: 41.22, f: (t, lt) => (<Cam fx={540} fy={L(1100, 1060, k(lt, 0, 4.8))} z={L(1.0, 1.12, k(lt, 0, 4.8))}>
			<Majlis t={t} m="e3" />
			<Z id="d10" who="aDad" t={t} x={-40} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.6, 0.3]} mouth="flat" brows={-0.3} seed={41} />
			<Z id="m10" who="aMom" t={t} x={180} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.7, 0.2]} mouth="flat" brows={-0.4} seed={6} />
			<Z id="a10" who="aseel" t={t} x={400} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.4, 0.5]} mouth="flat" brows={-0.5} seed={2} />
			<AGrade m="e3" />
		</Cam>)},
		/* 11 — the rumours reach school */
		{a: 41.22, b: 43.5, f: (t, lt) => (<Cam fx={L(380, 640, k(lt, 0, 2.3))} fy={1060} z={1.1}>
			<School t={t} m="e3" />
			<Z id="st11a" who="st1" t={t} x={780} y={1620} look={[-0.7, 0]} turn={-0.3} tilt={-8} mouth="talk" talk={t} seed={60} />
			<Z id="st11b" who="st2" t={t} x={960} y={1640} look={[-0.8, 0]} turn={-0.4} tilt={6} mouth="flat" brows={0.3} seed={61} />
			<Whisper t={t} x1={830} y1={850} x2={930} y2={850} />
			<Z id="a11" who="aseel" t={t} x={L(100, 500, k(lt, 0, 2.3))} y={1700} walk={t * 6} walkAmt={1} armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#4f6f98" w={80} h={110} /></g>} look={[0.5, 0.4]} mouth="flat" brows={-0.4} seed={2} />
			<AGrade m="e3" />
		</Cam>)},
		/* 12 — and onto the school bus */
		{a: 43.5, b: 47.16, f: (t, lt) => (<Cam fx={540} fy={L(1000, 1040, k(lt, 0, 3.6))} z={L(1.0, 1.08, k(lt, 0, 3.6))}>
			<BusBack t={t} m="e3" />
			{[[380, 'st3'], [700, 'st1']].map(([x, w], i) => <g key={i}><Z id={'b12' + i} who={w as any} t={t} x={x as number} y={1200} s={0.62} sit="chair" armL={LAP} armR={LAP} armsFront look={[i ? -0.6 : 0.6, 0.2]} tilt={i ? -8 : 8} mouth={i ? 'talk' : 'flat'} talk={t} seed={70 + i} /></g>)}
			<BusSeat x={540} y={1260} s={0.62} m="e3" />
			<Whisper t={t} x1={420} y1={820} x2={660} y2={820} a={0.8} />
			<Z id="b12c" who="st2" t={t} x={800} y={1430} s={0.8} sit="chair" armL={LAP} armR={LAP} armsFront look={[-0.6, 0.3]} mouth="flat" brows={0.3} seed={72} />
			<BusSeat x={720} y={1500} s={0.8} m="e3" />
			<Z id="a12" who="aseel" t={t} x={320} y={1800} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#4f6f98" w={80} h={110} /></g>} look={[0.2, 0.6]} mouth="flat" brows={-0.5} seed={2} />
			<BusSeat x={320} y={1880} s={1.0} m="e3" />
			<AGrade m="e3" />
		</Cam>)},
		/* 13-14 — she cried, trying to understand */
		{a: 47.16, b: 50.0, f: (t, lt) => (<Cam fx={L(760, 800, k(lt, 0, 2.8))} fy={1120} z={1.3}>
			<ARoom t={t} m="e3" />
			<Rain t={t} x={600} y={330} w={380} h={640} />
			<Z id="a13" who="aseel" t={t} x={760} y={1620} sit="floor" armL={[18, -168]} armR={[18, -168]} armsFront mouth="sad" blink={1} brows={-0.8} tilt={-8} tear={1} seed={2} />
			<AGrade m="e3" /><Dark a={0.18} />
		</Cam>)},
		{a: 50.0, b: 54.14, f: (t, lt) => (<Cam fx={760} fy={L(1300, 1280, k(lt, 0, 4))} z={L(2.4, 2.7, k(lt, 0, 4))}>
			<ARoom t={t} m="e3" />
			<Rain t={t} x={600} y={330} w={380} h={640} />
			<Z id="a14" who="aseel" t={t} x={760} y={1620} sit="floor" armL={LAP} armR={LAP} armsFront mouth="sad" brows={-0.8} lid={0.3} look={[0.3, 0.5]} tilt={-6} tear={L(0.4, 1, k(lt, 0, 3))} seed={2} />
			<AGrade m="e3" /><Dark a={0.18} />
		</Cam>)},
		/* 15 — her mother and father believed her */
		{a: 54.14, b: 58.98, f: (t, lt) => (<Cam fx={540} fy={L(1150, 1110, k(lt, 0, 4.8))} z={L(1.35, 1.5, k(lt, 0, 4.8))}>
			<Majlis t={t} m="e3" />
			<Z id="d15" who="aDad" t={t} x={760} y={1370} sit="floor" reachR={[L(700, 640, k(lt, 0.6, 1.6)), 1330]} armL={LAP} armsFront look={[-0.8, 0.2]} turn={-0.3} mouth="soft" brows={-0.2} seed={41} />
			<Z id="a15" who="aseel" t={t} x={540} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.4, 0.3]} mouth="sad" brows={-0.5} tilt={L(0, -10, k(lt, 0.4, 1.4))} seed={2} />
			<Z id="m15" who="aMom" t={t} x={320} y={1360} sit="floor" reachL={[L(380, 450, k(lt, 0.3, 1.2)), 1320]} armR={LAP} armsFront look={[0.8, 0.2]} turn={0.3} mouth="soft" brows={-0.2} seed={6} />
			<AGrade m="e3" a={0.7} /><AGrade m="e1" a={0.35} />
		</Cam>)},
		/* 16 — one day, Suha's father came */
		{a: 58.98, b: 61.6, f: (t, lt) => (<Cam fx={L(600, 540, k(lt, 0, 2.6))} fy={1080} z={1.05}>
			<Outside t={t} m="e3" v="home" />
			<Z id="sd16" who="sDad" t={t} x={L(1100, 620, k(lt, 0, 2.4))} y={1700} walk={t * 5.5} walkAmt={1} look={[-0.5, 0]} turn={-0.3} mouth="flat" brows={0.5} seed={80} />
			<AGrade m="e3" />
		</Cam>)},
		/* 17-18 — finally a chance to explain */
		{a: 61.6, b: 64.0, f: (t, lt) => (<Cam fx={L(560, 480, k(lt, 0, 2.4))} fy={1100} z={1.1}>
			<Majlis t={t} m="e3" />
			<Z id="sd17" who="sDad" t={t} x={780} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.8, 0]} turn={-0.3} mouth="flat" brows={0.5} seed={80} />
			<Z id="d17" who="aDad" t={t} x={560} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.7, 0]} turn={0.3} mouth="flat" seed={41} />
			<Z id="a17" who="aseel" t={t} x={L(-120, 220, k(lt, 0, 1.6))} y={1680} walk={t * 6} walkAmt={1 - k(lt, 1.4, 1.7)} look={[0.8, 0.2]} turn={0.4} mouth="soft" brows={0.1} seed={2} />
			<AGrade m="e3" />
		</Cam>)},
		{a: 64.0, b: 68.2, f: (t, lt) => (<Cam fx={L(300, 340, k(lt, 0, 4.2))} fy={L(1000, 980, k(lt, 0, 4.2))} z={1.7}>
			<Majlis t={t} m="e3" />
			<Z id="a18" who="aseel" t={t} x={220} y={1680} armR={[L(-4, 40, (Math.sin(t * 2.4) + 1) / 2), L(-16, -110, (Math.sin(t * 2.4) + 1) / 2)]} armL={[0, -130]} armsFront mouth="talk" talk={t} brows={-0.3} look={[0.8, 0.3]} turn={0.4} seed={2} />
			<Z id="sd18" who="sDad" t={t} x={780} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.8, -0.2]} turn={-0.3} mouth="flat" brows={0.5} seed={80} />
			<AGrade m="e3" />
		</Cam>)},
		/* 19 — before she could finish, he said one sentence */
		{a: 68.2, b: 72.24, f: (t, lt) => (<Cam fx={780} fy={L(1060, 1020, k(lt, 0, 4))} z={L(2.0, 2.3, k(lt, 0, 4))}>
			<Majlis t={t} m="e3" />
			<Z id="sd19" who="sDad" t={t} x={780} y={1370} sit="floor" armL={LAP} armR={[L(-4, 70, k(lt, 0.6, 1.2)), L(-16, -70, k(lt, 0.6, 1.2))]} armsFront look={[-0.8, -0.2]} turn={-0.3} mouth={lt > 1.2 ? 'talk' : 'flat'} talk={t} brows={0.7} seed={80} />
			<AGrade m="e3" /><Dark a={0.1} />
		</Cam>)},
		/* 20 — «بنتي ما تچذب»: Aseel's face */
		{a: 72.24, b: 74.4, x: 0, f: (t, lt) => (<Cam fx={220} fy={L(730, 715, k(lt, 0, 2.1))} z={L(2.7, 3.0, k(lt, 0, 2.1))}>
			<Majlis t={t} m="e3" />
			<Z id="a20" who="aseel" t={t} x={220} y={1680} mouth="open" brows={-0.55} pale={0.35} look={[0.8, 0.3]} turn={0.4} seed={2} />
			<AGrade m="e3" /><Dark a={0.12} />
		</Cam>)},
		/* 21 — her words would change nothing */
		{a: 74.4, b: 78.72, f: (t, lt) => (<Cam fx={L(360, 420, k(lt, 0, 4.3))} fy={1060} z={L(1.5, 1.35, k(lt, 0, 4.3))}>
			<Majlis t={t} m="e3" />
			<Z id="a21" who="aseel" t={t} x={220} y={1680} armL={[0, -130]} armR={[0, -130]} armsFront mouth="flat" brows={-0.6} lid={0.2} look={[0.3, 0.6]} turn={0.2} seed={2} />
			<Z id="sd21" who="sDad" t={t} x={780} y={1370} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.2, 0]} mouth="flat" brows={0.5} seed={80} />
			<AGrade m="e3" />
		</Cam>)},
		/* 22 — they were already convinced of another version */
		{a: 78.72, b: 84.88, f: (t, lt) => (<Cam fx={540} fy={L(1060, 1000, k(lt, 0, 6))} z={L(1.25, 0.98, k(lt, 0, 6))}>
			<Majlis t={t} m="e3" old />
			{(['uncle', 'sDad', 'granny', 'aunt'] as const).map((w, i) => <Z key={i} id={'w22' + i} who={w} t={t} x={180 + i * 240} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[i < 2 ? 0.3 : -0.3, 0.3]} mouth="flat" brows={0.4} seed={90 + i} />)}
			<Z id="a22" who="aseel" t={t} x={540} y={1780} s={0.8} armL={[0, -130]} armR={[0, -130]} armsFront mouth="flat" brows={-0.6} look={[0, -0.5]} seed={2} tint="#3a4a6a" tintA={0.25} />
			<AGrade m="e3" /><Dark a={0.12} />
		</Cam>)},
		/* 23-24 — her grandmother blames her, asks her to make it up */
		{a: 84.88, b: 88.26, f: (t, lt) => (<Cam fx={L(560, 640, k(lt, 0, 3.4))} fy={1040} z={1.15}>
			<ARoom t={t} m="e3" />
			<Z id="g23" who="granny" t={t} x={L(180, 460, k(lt, 0, 2.6))} y={1640} walk={t * 4} walkAmt={0.6 * (1 - k(lt, 2.4, 2.7))} armR={[22, -20]} itemR={<Cane len={340} />} look={[0.8, 0]} turn={0.3} mouth="soft" seed={9} />
			<Z id="a23" who="aseel" t={t} x={820} y={1450} sit="chair" armL={LAP} armR={LAP} armsFront look={[-0.8, 0.1]} turn={-0.3} mouth="soft" brows={-0.2} seed={2} />
			<AGrade m="e3" />
		</Cam>)},
		{a: 88.26, b: 91.54, f: (t, lt) => (<Cam fx={L(560, 640, k(lt, 0, 3.3))} fy={1000} z={1.6}>
			<ARoom t={t} m="e3" />
			<Z id="g24" who="granny" t={t} x={460} y={1640} armR={[22, -20]} itemR={<Cane len={340} />} armL={[L(20, 40, (Math.sin(t * 4) + 1) / 2), -100]} look={[0.8, 0.2]} turn={0.3} mouth="talk" talk={t} brows={0.4} seed={9} />
			<Z id="a24" who="aseel" t={t} x={820} y={1450} sit="chair" armL={LAP} armR={LAP} armsFront look={[-0.3, 0.6]} turn={-0.1} mouth="flat" brows={-0.6} seed={2} />
			<AGrade m="e3" />
		</Cam>)},
		/* 25-26 — doubting herself */
		{a: 91.54, b: 95.32, f: (t, lt) => (<Cam fx={790} fy={L(900, 860, k(lt, 0, 3.8))} z={L(1.6, 1.9, k(lt, 0, 3.8))}>
			<ARoom t={t} m="nt" lamp={0.6} />
			<Z id="a25" who="aseel" t={t} x={790} y={1640} armL={[0, -130]} armR={[0, -130]} armsFront mouth="flat" brows={-0.7} look={[0.2, -0.3]} lid={0.15} seed={2} />
			<AGrade m="nt" a={0.6} />
		</Cam>)},
		{a: 95.32, b: 99.46, f: (t, lt) => (<Cam fx={L(560, 520, k(lt, 0, 4.1))} fy={1220} z={L(1.4, 1.6, k(lt, 0, 4.1))}>
			<ARoom t={t} m="nt" lamp={0.8} gaps={1} />
			<Z id="a26" who="aseel" t={t} x={540} y={1640} sit="floor" armL={LAP} armR={LAP} armsFront mouth="sad" brows={-0.7} look={[-0.8, -0.3]} turn={-0.3} seed={2} />
			<AGrade m="nt" a={0.6} />
		</Cam>)},
		/* 27 — years pass */
		{a: 99.46, b: 102.3, f: (t, lt) => (<Cam fx={540} fy={960} z={1.02}>
			<Calendar t={t} flips={L(0, 5.9, k(lt, 0.1, 2.7))} m="cool" />
			<AGrade m="e3" a={0.7} />
		</Cam>)},
		{a: 102.3, b: 104.84, f: (t, lt) => (<Cam fx={790} fy={L(900, 880, k(lt, 0, 2.5))} z={1.7}>
			<ARoom t={t} m={lt < 1.2 ? 'e1' : 'e3'} />
			{lt < 1.2 && <Rain t={t} x={600} y={330} w={380} h={640} a={0.4} />}
			<g opacity={1 - k(lt, 0.8, 1.6)}><Z id="a27a" who="aseel" t={t} x={790} y={1640} look={[0.3, -0.3]} mouth="flat" seed={2} /></g>
			<g opacity={k(lt, 0.8, 1.6)}><Z id="a27b" who="aseel2" t={t} x={790} y={1640} look={[0.3, -0.3]} mouth="flat" brows={-0.2} seed={2} /></g>
			<AGrade m="e3" />
		</Cam>)},
		/* 29 — and then: messages, from more than one account */
		{a: 104.84, b: 110.0, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1.0, 1.15, k(lt, 0, 5))}>
			<PhoneDesk t={t} s={{kind: 'msgs', n: L(0, 5, k(lt, 0.6, 5))}} buzz={Math.sin(lt * 4.5) > 0.6 ? 1 : 0} wood="#6e6460" />
			<AGrade m="e3" />
		</Cam>)},
		{a: 110.0, b: 116.1, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#8e98a6" />
			<PhoneHand t={t} s={{kind: 'msgs', n: L(5, 11, k(lt, 0, 5.8))}} x={540} y={940} sc={L(0.95, 1.05, k(lt, 0, 6))} h={ASEEL2_H} />
			<AGrade m="e3" a={0.8} />
		</g>)},
		/* 31 — the same request each time */
		{a: 116.1, b: 119.06, f: (t, lt) => (<Cam fx={540} fy={L(760, 740, k(lt, 0, 3))} z={L(2.1, 2.3, k(lt, 0, 3))}>
			<ARoom t={t} m="nt" />
			<Z id="a31" who="aseel2" t={t} x={540} y={1640} armR={[10, -125]} armsFront itemR={<Phone2 />} mouth="flat" brows={-0.4} look={[0.1, 0.6]} seed={2} />
			<ellipse cx={560} cy={820} rx={260} ry={220} fill="#9fb8ff" opacity={0.18} filter="url(#soft)" />
			<AGrade m="nt" a={0.7} />
		</Cam>)},
		{a: 119.06, b: 121.76, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#5a6070" />
			<PhoneHand t={t} s={{kind: 'msgs', n: 11, last: 'خليني أحچي وياچ، بس مرة وحدة.'}} x={540} y={L(960, 900, k(lt, 0, 2.7))} sc={L(1.05, 1.2, k(lt, 0, 2.7))} h={ASEEL2_H} />
			<AGrade m="nt" a={0.5} />
		</g>)},
		/* 33 — why now? push-in, black */
		{a: 121.76, b: 127.75, f: (t, lt) => (<Cam fx={540} fy={L(740, 715, k(lt, 0, 5))} z={L(2.4, 3.3, k(lt, 0, 5.5))}>
			<ARoom t={t} m="nt" />
			<Z id="a33" who="aseel2" t={t} x={540} y={1640} armR={[10, -125]} armsFront itemR={<Phone2 />} mouth="flat" brows={-0.5} look={[0, 0.3]} lid={0.1} seed={2} />
			<ellipse cx={560} cy={820} rx={260} ry={220} fill="#9fb8ff" opacity={0.2} filter="url(#soft)" />
			<AGrade m="nt" a={0.7} /><Dark a={k(lt, 3, 5.5) * 0.3} />
		</Cam>)},
	];
	return <AEp ep={2} shots={S} title={['أسيل وسُهى', 'الحلقة ٣ · الإشاعة اللي فرّقت العائلة']} titleAt={[0.4, 4.3]} noText={noText} land={land} vig={(t) => 0.5 + k(t, 116, 126) * 0.25} />;
};
