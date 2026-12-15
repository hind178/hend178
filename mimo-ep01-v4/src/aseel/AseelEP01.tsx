// «أسيل وسُهى» — الحلقة ١ «صديقتي أو منافستي؟» (0 – 112.34 s of the original narration)
import React from 'react';
import {Cam} from '../lastcall/LastCallEP01';
import {Z} from '../zahraa/Rig';
import {Shot, k, L, TeaCup, ZLand} from '../zahraa/Common';
import {ARoom, Majlis, BroRoom, Hall, Outside, BookC, BookStack} from './ASets';
import {PhoneHand, Calendar} from './AProps';
import {AEp, AGrade, Dark, epFrames} from './AEp';

export const AE1_FRAMES = epFrames(0);
const Bk = ({c = '#4f6f98', r = 0}: {c?: string; r?: number}) => <g transform="translate(0,-30)"><BookC c={c} w={70} h={96} r={r} /></g>;
const PhoneS = () => <g transform="translate(0,-36)"><rect x={-24} y={-44} width={48} height={88} rx={9} fill="#1b1c20" /><rect x={-20} y={-38} width={40} height={74} rx={5} fill="#f6efe2" /><rect x={-14} y={-20} width={28} height={30} fill="#c98a86" /></g>;
/** a split-screen pair: Aseel on the left, the copy on the right */
const Split: React.FC<{t: number; lt: number; left: (t: number) => React.ReactNode; right: (t: number) => React.ReactNode}> = ({t, lt, left, right}) => {
	const land = React.useContext(ZLand), e = land ? 1200 : 0, o = land ? 443 : 0;
	return (<g>
		<clipPath id="spL"><rect x={-e} y={0} width={536 + e} height={1920} /></clipPath><clipPath id="spR"><rect x={544} y={0} width={536 + e} height={1920} /></clipPath>
		<g clipPath="url(#spL)"><g transform={`translate(${-270 - o - L(10, 0, k(lt, 0, 0.5)) * 30},0)`}>{left(t)}</g></g>
		<g clipPath="url(#spR)"><g transform={`translate(${270 + o + L(10, 0, k(lt, 0, 0.5)) * 30},0)`}>{right(t)}</g></g>
		<rect x={536} y={-400} width={8} height={2720} fill="#fff7ea" />
	</g>);
};

export const AseelEP01: React.FC<{noText?: boolean; land?: boolean}> = ({noText, land}) => {
	const S: Shot[] = [
		/* 0 — hook: hiding books in the wardrobe, glancing at the door */
		{a: 0, b: 4.0, f: (t, lt) => (<Cam fx={L(1180, 1240, k(lt, 0, 4))} fy={1020} z={L(1.22, 1.38, k(lt, 0, 4))}>
			<ARoom t={t} m="e1" wd={1} stash={L(0.25, 0.7, k(lt, 0.6, 3.2))} />
			<Z id="h0" who="aseel" t={t} x={1250} y={1560} reachR={[L(1330, 1390, Math.sin(lt * 2.2) * 0.5 + 0.5), L(980, 1010, Math.sin(lt * 2.2) * 0.5 + 0.5)]} itemR={lt < 1.6 ? <Bk c="#c98a86" /> : lt > 2.6 ? <Bk c="#7d9a7a" /> : undefined} armL={[-4, -16]} armsFront
				look={lt > 2.4 ? [-0.95, -0.05] : [0.5, 0.2]} turn={lt > 2.4 ? -0.5 : 0.3} brows={-0.3} mouth="flat" seed={2} />
			<AGrade m="e1" /><Dark a={0.18} />
		</Cam>)},
		/* 1 — Suha comes down the hallway */
		{a: 4.0, b: 6.3, f: (t, lt) => (<Cam fx={L(700, 560, k(lt, 0, 2.3))} fy={1000} z={1.15}>
			<Hall t={t} m="e1" rd={0.3} />
			<Z id="s1" who="suha" t={t} x={L(1180, 640, k(lt, 0, 2.3))} y={1620} walk={t * 6.5} walkAmt={1} mouth="soft" look={[-0.6, 0]} turn={-0.3} seed={4} />
			<AGrade m="e1" /><Dark a={0.12} />
		</Cam>)},
		/* 2 — wardrobe shut, a quick smile as Suha appears */
		{a: 6.3, b: 8.38, f: (t, lt) => (<Cam fx={L(1100, 900, k(lt, 0.5, 2))} fy={1030} z={1.18}>
			<ARoom t={t} m="e1" wd={1 - k(lt, 0, 0.45)} stash={0.7} />
			<Z id="h2" who="aseel" t={t} x={1260} y={1570} armR={lt < 0.5 ? [70, -20] : [8, -10]} look={[-0.9, 0]} turn={-0.4} mouth={lt > 0.9 ? 'smile' : 'flat'} brows={-0.2} seed={2} />
			<Z id="s2" who="suha" t={t} x={L(320, 520, k(lt, 0.4, 1.6))} y={1600} walk={t * 6.5} walkAmt={1 - k(lt, 1.4, 1.7)} mouth="smile" look={[0.8, 0]} turn={0.4} seed={4} />
			<AGrade m="e1" /><Dark a={0.12} />
		</Cam>)},
		/* 3 — title over her room: Aseel reading in her chair */
		{a: 8.38, b: 10.84, f: (t, lt) => (<Cam fx={560} fy={L(1000, 960, k(lt, 0, 2.5))} z={L(1.0, 1.06, k(lt, 0, 2.5))}>
			<ARoom t={t} m="e1" />
			<Z id="r3" who="aseel" t={t} x={820} y={1450} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#4f6f98" w={110} h={80} /></g>} look={[0, 0.5]} mouth="smile" seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 4 — her hand along the spines, choosing a book */
		{a: 10.84, b: 13.2, f: (t, lt) => (<Cam fx={L(-140, 0, k(lt, 0, 2.4))} fy={900} z={1.7}>
			<ARoom t={t} m="e1" />
			<Z id="r4" who="aseel" t={t} x={-60} y={1580} reachR={[L(-300, 60, k(lt, 0.1, 1.6)), L(850, 820, k(lt, 1.6, 2.2))]} armL={[10, -20]} look={[L(-0.8, 0.2, k(lt, 0.1, 1.6)), -0.5]} turn={-0.3} mouth="smile" seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 5 — reading, smiling */
		{a: 13.2, b: 15.46, f: (t, lt) => (<Cam fx={820} fy={L(960, 990, k(lt, 0, 2.3))} z={L(1.75, 1.9, k(lt, 0, 2.3))}>
			<ARoom t={t} m="e1" />
			<Z id="r5" who="aseel" t={t} x={820} y={1450} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#e8c48a" w={110} h={80} /></g>} look={[Math.sin(lt * 1.6) * 0.3, 0.55]} mouth="smile" blush={0.4} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 6 — her escape: the window light swells around her */
		{a: 15.46, b: 18.54, f: (t, lt) => (<Cam fx={L(820, 860, k(lt, 0, 3))} fy={L(1060, 980, k(lt, 0, 3))} z={L(1.3, 1.6, k(lt, 0, 3))}>
			<ARoom t={t} m="mem" />
			<Z id="r6" who="aseel" t={t} x={820} y={1450} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#e8c48a" w={110} h={80} /></g>} look={[0.4, -0.4]} lid={0.35} tilt={6} mouth="smile" blush={0.5} seed={2} />
			{Array.from({length: 7}).map((_, i) => {const f = ((lt * 0.35 + i / 7) % 1); return <path key={i} d="M0,0 q14,-14 28,0 q14,-14 28,0" stroke="#fff6dc" strokeWidth={5} fill="none" opacity={Math.sin(f * Math.PI) * 0.8} transform={`translate(${760 + Math.sin(i * 2) * 120 + f * 60},${1150 - f * 520}) scale(${0.6 + f})`} />;})}
			<AGrade m="mem" a={0.8} />
		</Cam>)},
		/* 7 — she looks up: someone is here */
		{a: 18.54, b: 20.9, f: (t, lt) => (<Cam fx={790} fy={1000} z={L(1.6, 1.7, k(lt, 0, 2.3))}>
			<ARoom t={t} m="e1" />
			<Z id="r7" who="aseel" t={t} x={820} y={1450} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#e8c48a" w={110} h={80} /></g>} look={lt > 0.6 ? [-0.9, -0.1] : [0, 0.5]} turn={lt > 0.6 ? -0.4 : 0} mouth={lt > 1.0 ? 'grin' : 'smile'} brows={lt > 0.6 ? 0.3 : 0} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 8 — Suha, her cousin, comes in waving */
		{a: 20.9, b: 23.46, f: (t, lt) => (<Cam fx={L(480, 540, k(lt, 0, 2.5))} fy={1000} z={1.1}>
			<Majlis t={t} m="e1" />
			<Z id="s8" who="suha" t={t} x={L(-120, 360, k(lt, 0, 1.6))} y={1620} walk={t * 6.5} walkAmt={1 - k(lt, 1.4, 1.7)} armR={[L(10, 150, k(lt, 1.2, 1.6)), L(-10, -30, k(lt, 1.2, 1.6)) + Math.sin(t * 9) * 14 * k(lt, 1.4, 1.6)]} mouth="grin" look={[0.7, 0]} turn={0.4} seed={4} />
			<Z id="a8" who="aseel" t={t} x={760} y={1640} armL={[L(8, 40, k(lt, 1.4, 2.2)), -20]} armR={[L(8, 40, k(lt, 1.4, 2.2)), -20]} mouth="grin" look={[-0.8, 0]} turn={-0.4} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 9 — their weekly day: tea and laughter on the floor cushions */
		{a: 23.46, b: 26.0, f: (t, lt) => (<Cam fx={460} fy={L(1120, 1080, k(lt, 0, 2.5))} z={1.35}>
			<Majlis t={t} m="e1" />
			<Z id="a9" who="aseel" t={t} x={300} y={1360} sit="floor" armL={[-4, -16]} armR={[0, -140]} armsFront itemR={<g transform="translate(0,-20)"><TeaCup /></g>} mouth={Math.sin(t * 2) > 0 ? 'grin' : 'smile'} blink={Math.sin(t * 2) > 0.5 ? 1 : 0} look={[0.8, 0]} tilt={4} seed={2} />
			<Z id="s9" who="suha" t={t} x={600} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront mouth="talk" talk={t} look={[-0.8, 0]} tilt={-3} seed={4} />
			<AGrade m="e1" />
		</Cam>)},
		/* 10 — from morning to sunset, side by side */
		{a: 26.0, b: 28.54, f: (t, lt) => (<Cam fx={L(420, 640, k(lt, 0, 2.5))} fy={1080} z={1.05}>
			<Outside t={t} m="e1" v="home" dusk={k(lt, 0, 2.5)} />
			<Z id="a10" who="aseel" t={t} x={L(150, 560, k(lt, 0, 2.6))} y={1680} walk={t * 6} walkAmt={1} mouth="grin" look={[0.8, 0]} turn={0.4} seed={2} />
			<Z id="s10" who="suha" t={t} x={L(380, 790, k(lt, 0, 2.6))} y={1700} walk={t * 6 + 1.6} walkAmt={1} mouth="talk" talk={t} look={[-0.6, 0]} turn={-0.2} seed={4} />
			<AGrade m="e1" />
		</Cam>)},
		/* 11 — more than cousins: head on her shoulder */
		{a: 28.54, b: 31.5, f: (t, lt) => (<Cam fx={460} fy={L(1000, 980, k(lt, 0, 3))} z={L(1.9, 2.05, k(lt, 0, 3))}>
			<Majlis t={t} m="e1" />
			<Z id="a11" who="aseel" t={t} x={360} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront tilt={L(0, 13, k(lt, 0.2, 1.2))} lean={L(0, 4, k(lt, 0.2, 1.2))} mouth="smile" lid={0.3} blush={0.5} look={[0.4, 0.2]} seed={2} />
			<Z id="s11" who="suha" t={t} x={590} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront tilt={-5} mouth="smile" look={[-0.5, 0.2]} seed={4} />
			<AGrade m="e1" /><AGrade m="mem" a={0.35} />
		</Cam>)},
		/* 12 — sisters, reading one book together (warm memory) */
		{a: 31.5, b: 34.56, f: (t, lt) => (<Cam fx={L(380, 420, k(lt, 0, 3))} fy={1160} z={1.4}>
			<ARoom t={t} m="mem" />
			<Z id="a12" who="aseel" t={t} x={300} y={1600} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront itemR={<g transform="translate(40,-26)"><BookC c="#4f6f98" w={150} h={100} /></g>} look={[0.4, 0.5]} mouth="smile" seed={2} />
			<Z id="s12" who="suha" t={t} x={530} y={1600} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront look={[-0.5, 0.5]} tilt={-6} mouth={lt > 1.5 ? 'grin' : 'smile'} seed={4} />
			<AGrade m="mem" a={0.8} />
		</Cam>)},
		/* 13 — something changes: Suha lingers at the shelf */
		{a: 34.56, b: 38.22, f: (t, lt) => (<Cam fx={L(500, 460, k(lt, 0, 3.6))} fy={1020} z={L(1.06, 1.2, k(lt, 0, 3.6))}>
			<ARoom t={t} m="e1" />
			<Z id="s13" who="suha" t={t} x={140} y={1580} look={[-0.6, -0.5]} turn={-0.3} armL={[30, -60]} mouth="flat" seed={4} />
			<Z id="a13" who="aseel" t={t} x={820} y={1450} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#e8c48a" w={110} h={80} /></g>} look={lt > 1.4 ? [-0.9, -0.1] : [0, 0.5]} turn={lt > 1.4 ? -0.3 : 0} brows={lt > 1.8 ? -0.3 : 0} mouth={lt > 1.8 ? 'flat' : 'smile'} seed={2} />
			<AGrade m="e1" a={0.7} /><AGrade m="e2" a={0.15} />
		</Cam>)},
		/* 14 — Suha's eyes moving along the titles */
		{a: 38.22, b: 40.4, f: (t, lt) => (<Cam fx={150} fy={L(640, 625, k(lt, 0, 2.2))} z={2.7}>
			<ARoom t={t} m="e1" />
			<Z id="s14" who="suha" t={t} x={150} y={1580} look={[L(-0.9, 0.6, (lt * 0.7) % 1), -0.45]} turn={-0.2} mouth={Math.sin(lt * 7) > 0.3 ? 'talk' : 'flat'} talk={t * 0.6} brows={0.15} seed={4} />
			<AGrade m="e1" a={0.7} /><AGrade m="e2" a={0.15} />
		</Cam>)},
		/* 15 — her fingers running across the spines */
		{a: 40.4, b: 42.52, f: (t, lt) => (<Cam fx={L(-20, 180, k(lt, 0, 2.1))} fy={860} z={1.9}>
			<ARoom t={t} m="e1" />
			<Z id="s15" who="suha" t={t} x={160} y={1580} reachL={[L(-260, 300, k(lt, 0, 2.1)), 860]} look={[L(-0.8, 0.6, k(lt, 0, 2.1)), -0.3]} mouth="flat" seed={4} />
			<AGrade m="e1" a={0.7} /><AGrade m="e2" a={0.15} />
		</Cam>)},
		/* 16 — a week passes */
		{a: 42.52, b: 44.3, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1.0, 1.08, k(lt, 0, 1.8))}>
			<Calendar t={t} flips={L(0, 1, k(lt, 0.2, 1.4))} />
			<AGrade m="e1" />
		</Cam>)},
		/* 17 — Suha arrives with the very same books */
		{a: 44.3, b: 46.2, f: (t, lt) => (<Cam fx={500} fy={1040} z={1.2}>
			<ARoom t={t} m="e1" />
			<Z id="s17" who="suha" t={t} x={L(200, 330, k(lt, 0, 0.8))} y={1600} walk={t * 6.5} walkAmt={1 - k(lt, 0.6, 0.9)} armL={[15, -100]} armR={[15, -100]} armsFront itemL={<g transform="translate(-40,-10)"><BookStack n={4} seed={2} /></g>} mouth="grin" look={[0.7, 0]} turn={0.3} seed={4} />
			<Z id="a17" who="aseel" t={t} x={760} y={1620} mouth={lt > 0.9 ? 'open' : 'soft'} brows={lt > 0.9 ? -0.4 : 0} look={[-0.7, 0.3]} turn={-0.3} seed={2} />
			<g transform="translate(-200,1460)"><BookStack n={4} seed={2} /></g>
			<AGrade m="e1" />
		</Cam>)},
		{a: 46.2, b: 47.72, f: (t, lt) => (<Cam fx={760} fy={L(700, 690, k(lt, 0, 1.5))} z={2.6}>
			<ARoom t={t} m="e1" />
			<Z id="a17b" who="aseel" t={t} x={760} y={1620} mouth="open" brows={-0.45} look={[-0.6, 0.35]} turn={-0.3} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 18 — at first, she is glad: reading side by side */
		{a: 47.72, b: 52.4, f: (t, lt) => (<Cam fx={L(440, 480, k(lt, 0, 4.6))} fy={1160} z={L(1.3, 1.5, k(lt, 0, 4.6))}>
			<ARoom t={t} m="e1" />
			<Z id="a18" who="aseel" t={t} x={300} y={1600} sit="floor" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#4f6f98" w={100} h={76} /></g>} look={lt > 2.2 ? [0.8, 0] : [0, 0.5]} mouth={lt > 2.2 ? 'grin' : 'smile'} seed={2} />
			<Z id="s18" who="suha" t={t} x={600} y={1600} sit="floor" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#4f6f98" w={100} h={76} /></g>} look={[0, 0.5]} mouth="smile" seed={4} />
			<AGrade m="e1" />
		</Cam>)},
		/* 19 — not only books: Suha now dresses like her */
		{a: 52.4, b: 54.76, f: (t, lt) => (<Cam fx={540} fy={1040} z={L(1.12, 1.2, k(lt, 0, 2.3))}>
			<Majlis t={t} m="e1" />
			<Z id="a19" who="aseel" t={t} x={300} y={1640} mouth={lt > 1.2 ? 'flat' : 'smile'} brows={lt > 1.2 ? -0.35 : 0} look={[0.8, 0.1]} turn={0.4} seed={2} />
			<Z id="s19" who="suhaC" t={t} x={L(1150, 760, k(lt, 0, 1.4))} y={1660} walk={t * 6.5} walkAmt={1 - k(lt, 1.2, 1.5)} mouth="smile" look={[-0.8, 0]} turn={-0.4} seed={4} />
			<AGrade m="e1" a={0.8} />
		</Cam>)},
		/* 20-22 — the copying montage, split screen */
		{a: 54.76, b: 56.9, x: 0, f: (t, lt) => <Split t={t} lt={lt}
			left={(t) => <Cam fx={270} fy={1000} z={1.25}><ARoom t={t} m="e1" /><Z id="m20a" who="aseel" t={t} x={270} y={1640} armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#4f6f98" w={90} h={120} /></g>} mouth="smile" look={[0.3, 0]} seed={2} /><AGrade m="e1" /></Cam>}
			right={(t) => <Cam fx={810} fy={1000} z={1.25}><Majlis t={t} m="e1" /><Z id="m20b" who="suhaC" t={t} x={810} y={1640} armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#4f6f98" w={90} h={120} /></g>} mouth="smile" look={[-0.3, 0]} seed={4} /><AGrade m="e1" /></Cam>} />},
		{a: 56.9, b: 58.94, x: 0, f: (t, lt) => <Split t={t} lt={lt}
			left={(t) => <Cam fx={270} fy={940} z={1.6}><Majlis t={t} m="e1" /><Z id="m21a" who="aseel" t={t} x={270} y={1640} armR={[L(10, -40, k(lt, 0.2, 0.8)), L(-10, -120, k(lt, 0.2, 0.8))]} armsFront itemR={<g transform="translate(0,-16)"><TeaCup /></g>} mouth="smile" look={[0.2, 0.3]} seed={2} /><AGrade m="e1" /></Cam>}
			right={(t) => <Cam fx={810} fy={940} z={1.6}><ARoom t={t} m="e1" /><Z id="m21b" who="suhaC" t={t} x={810} y={1640} armR={[L(10, -40, k(lt, 0.7, 1.3)), L(-10, -120, k(lt, 0.7, 1.3))]} armsFront itemR={<g transform="translate(0,-16)"><TeaCup /></g>} mouth="smile" look={[-0.2, 0.3]} seed={4} /><AGrade m="e1" /></Cam>} />},
		{a: 58.94, b: 60.84, x: 0, f: (t, lt) => <Split t={t} lt={lt}
			left={(t) => <Cam fx={270} fy={760} z={2.1}><ARoom t={t} m="e1" /><Z id="m22a" who="aseel" t={t} x={270} y={1640} armR={[L(10, 150, k(lt, 0.1, 0.6)), L(-10, -150, k(lt, 0.1, 0.6))]} mouth="soft" look={lt > 1.0 ? [0.9, 0] : [0, 0]} brows={lt > 1.0 ? -0.3 : 0} seed={2} /><AGrade m="e1" /></Cam>}
			right={(t) => <Cam fx={810} fy={760} z={2.1}><Majlis t={t} m="e1" /><Z id="m22b" who="suhaC" t={t} x={810} y={1640} armR={[L(10, 150, k(lt, 0.5, 1.0)), L(-10, -150, k(lt, 0.5, 1.0))]} mouth="smile" look={[-0.2, 0]} seed={4} /><AGrade m="e1" /></Cam>} />},
		/* 23 — her book-review account */
		{a: 60.84, b: 64.96, x: 0, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#e9d6bc" />
			<PhoneHand t={t} s={{kind: 'feed', who: 'aseel', scroll: L(0, 260, k(lt, 0.3, 3.2)), like: lt > 2.6 ? k(lt, 2.6, 3.8) : 0}} x={540} y={L(940, 900, k(lt, 0, 4))} sc={L(1.0, 1.06, k(lt, 0, 4))} thumb={Math.sin(lt * 3) * 0.5 + 0.5} />
			<AGrade m="e1" />
		</g>)},
		/* 24 — and then, an account just like it */
		{a: 64.96, b: 68.14, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#dcc8b0" />
			<PhoneHand t={t} s={{kind: 'feed', who: 'aseel', scroll: 120}} x={L(540, 300, k(lt, 0.2, 1.2))} y={900} sc={0.72} rot={-4} />
			<PhoneHand t={t} s={{kind: 'feed', who: 'suha', scroll: L(0, 120, k(lt, 1.0, 3))}} x={L(1500, 790, k(lt, 0.4, 1.5))} y={960} sc={0.72} rot={5} h={{skin: '#f0cdb0', skinS: '#ddb08e', sleeve: '#b8a2cf', sleeveS: '#a38cbb'}} />
			<AGrade m="e1" a={0.8} />
		</g>)},
		/* 25 — laughing with her mother; Suha watching */
		{a: 68.14, b: 70.5, f: (t, lt) => (<Cam fx={L(540, 580, k(lt, 0, 2.4))} fy={1080} z={1.12}>
			<Majlis t={t} m="e1" />
			<Z id="mo25" who="aMom" t={t} x={560} y={1360} sit="floor" armL={[-4, -16]} armR={[20, -60]} armsFront mouth="grin" blink={Math.sin(t * 3) > 0.3 ? 1 : 0} look={[-0.8, 0]} tilt={-4} seed={6} />
			<Z id="a25" who="aseel" t={t} x={300} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront mouth="grin" blink={Math.sin(t * 3 + 1) > 0.2 ? 1 : 0} look={[0.8, 0]} tilt={8} seed={2} />
			<Z id="s25" who="suha" t={t} x={890} y={1390} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront mouth="flat" look={[-0.9, 0.1]} seed={4} />
			<AGrade m="e1" />
		</Cam>)},
		{a: 70.5, b: 72.76, f: (t, lt) => (<Cam fx={880} fy={L(1060, 1040, k(lt, 0, 2.3))} z={L(2.0, 2.35, k(lt, 0, 2.3))}>
			<Majlis t={t} m="e1" />
			<Z id="s26" who="suha" t={t} x={890} y={1390} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront mouth="flat" look={[-0.95, 0.1]} turn={-0.3} lid={0.15} brows={-0.15} seed={4} />
			<AGrade m="e1" a={0.8} /><AGrade m="e2" a={0.2} />
		</Cam>)},
		/* 27-28 — her questions */
		{a: 72.76, b: 75.0, f: (t, lt) => (<Cam fx={680} fy={L(720, 710, k(lt, 0, 2.2))} z={2.3}>
			<ARoom t={t} m="e1" />
			<Z id="s27" who="suha" t={t} x={680} y={1640} mouth="talk" talk={t} look={[-0.8, 0]} turn={-0.4} brows={0.2} tilt={-3} armL={[30, -70]} seed={4} />
			<AGrade m="e1" a={0.8} />
		</Cam>)},
		{a: 75.0, b: 77.72, f: (t, lt) => (<Cam fx={360} fy={L(720, 700, k(lt, 0, 2.7))} z={L(2.3, 2.5, k(lt, 0, 2.7))}>
			<ARoom t={t} m="e1" />
			<Z id="a28" who="aseel" t={t} x={360} y={1640} mouth="flat" look={lt > 1.2 ? [0.4, 0.45] : [0.85, 0]} turn={0.3} brows={-0.4} armR={[10, -130]} armsFront seed={2} />
			<AGrade m="e1" a={0.8} /><AGrade m="e2" a={0.12} />
		</Cam>)},
		/* 29 — carrying her books to the wardrobe */
		{a: 77.72, b: 80.3, f: (t, lt) => (<Cam fx={L(500, 1050, k(lt, 0, 2.6))} fy={1040} z={1.2}>
			<ARoom t={t} m="e1" wd={k(lt, 1.6, 2.4)} gaps={1} />
			<Z id="a29" who="aseel" t={t} x={L(250, 1150, k(lt, 0, 2.4))} y={1600} walk={t * 6.5} walkAmt={1 - k(lt, 2.2, 2.5)} armL={[15, -100]} armR={[15, -100]} armsFront itemL={<g transform="translate(-40,-10)"><BookStack n={5} seed={5} /></g>} mouth="flat" look={[0.6, 0.1]} turn={0.3} brows={-0.2} seed={2} />
			<AGrade m="e1" a={0.8} />
		</Cam>)},
		/* 30 — tucked away, door shut */
		{a: 80.3, b: 82.84, f: (t, lt) => (<Cam fx={1290} fy={1000} z={L(1.35, 1.45, k(lt, 0, 2.5))}>
			<ARoom t={t} m="e1" wd={1 - k(lt, 1.7, 2.3)} stash={L(0.4, 1, k(lt, 0.2, 1.4))} gaps={1} />
			<Z id="a30" who="aseel" t={t} x={1250} y={1580} reachR={lt < 1.5 ? [L(1330, 1390, k(lt, 0, 1.2)), 1000] : undefined} armR={lt >= 1.5 ? [L(70, 10, k(lt, 1.7, 2.3)), -20] : undefined} itemR={lt < 1.2 ? <Bk c="#a8584c" /> : undefined} armL={[8, -10]} look={lt > 1.9 ? [-0.9, 0] : [0.5, 0.2]} turn={lt > 1.9 ? -0.4 : 0.2} mouth="flat" brows={-0.3} seed={2} />
			<AGrade m="e1" a={0.8} />
		</Cam>)},
		/* 31 — and on her brother's shelf */
		{a: 82.84, b: 86.14, f: (t, lt) => (<Cam fx={L(960, 1080, k(lt, 0, 3.3))} fy={1020} z={1.2}>
			<BroRoom t={t} m="e1" stash={k(lt, 0.4, 2.0)} />
			<Z id="b31" who="bro" t={t} x={1400} y={1460} sit="chair" armL={[0, -130]} armR={[0, -130]} armsFront look={lt > 1.6 ? [-0.9, 0] : [0, 0.6]} turn={lt > 1.6 ? -0.3 : 0} mouth={lt > 2.2 ? 'smile' : 'soft'} brows={lt > 1.6 ? 0.4 : 0} seed={8} />
			<Z id="a31" who="aseel" t={t} x={880} y={1600} reachR={[L(900, 1050, k(lt, 0.3, 1.8)), 900]} itemR={lt < 1.8 ? <Bk c="#7d9a7a" r={90} /> : undefined} armL={[8, -10]} look={lt > 2.0 ? [0.9, 0] : [0.4, -0.3]} turn={0.3} mouth={lt > 2.4 ? 'smile' : 'flat'} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 32-33 — hiding what she loves, to keep someone she loves */
		{a: 86.14, b: 89.3, f: (t, lt) => (<Cam fx={L(1240, 1300, k(lt, 0, 3.2))} fy={1160} z={L(1.3, 1.45, k(lt, 0, 3.2))}>
			<ARoom t={t} m="e1" lamp={1} gaps={1} />
			<Z id="a32" who="aseel" t={t} x={1390} y={1560} sit="floor" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#c98a86" w={100} h={130} /></g>} look={[-0.3, 0.4]} mouth="sad" brows={-0.5} tilt={-6} seed={2} />
			<AGrade m="e1" /><Dark a={0.22} />
		</Cam>)},
		{a: 89.3, b: 92.48, f: (t, lt) => (<Cam fx={1390} fy={L(1040, 1020, k(lt, 0, 3.2))} z={L(2.5, 2.8, k(lt, 0, 3.2))}>
			<ARoom t={t} m="e1" lamp={1} gaps={1} />
			<Z id="a33" who="aseel" t={t} x={1390} y={1560} sit="floor" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#c98a86" w={100} h={130} /></g>} look={[-0.2, 0.5]} lid={0.25} mouth="sad" brows={-0.6} tilt={-6} seed={2} />
			<AGrade m="e1" /><Dark a={0.25} />
		</Cam>)},
		/* 34 — an invitation to a readers' gathering */
		{a: 92.48, b: 95.0, x: 0.25, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#ead6ba" />
			<PhoneHand t={t} s={{kind: 'invite', open: k(lt, 0.5, 2.2)}} x={540} y={920} sc={L(0.98, 1.05, k(lt, 0, 2.5))} />
			<AGrade m="e1" />
		</g>)},
		/* 35 — joy */
		{a: 95.0, b: 97.5, f: (t, lt) => (<Cam fx={600} fy={L(860, 840, k(lt, 0, 2.5))} z={1.6}>
			<ARoom t={t} m="e1" />
			<Z id="a35" who="aseel" t={t} x={600} y={1620 - Math.max(0, Math.sin(lt * 7)) * 22 * (1 - k(lt, 1.2, 2))} armR={[L(20, 120, k(lt, 0.1, 0.5)), -40]} itemR={<PhoneS />} armL={[L(10, 40, k(lt, 0.1, 0.5)), -30]} mouth="grin" blink={lt < 0.8 ? 1 : 0} blush={0.6} look={[0.1, -0.2]} seed={2} />
			<AGrade m="e1" /><AGrade m="mem" a={0.3} />
		</Cam>)},
		/* 36 — she hurries to share it */
		{a: 97.5, b: 99.8, f: (t, lt) => (<Cam fx={L(380, 720, k(lt, 0, 2.3))} fy={1010} z={1.15}>
			<Hall t={t} m="e1" rd={0.15} />
			<Z id="a36" who="aseel" t={t} x={L(0, 1100, k(lt, 0, 2.3))} y={1640} walk={t * 9} walkAmt={1.1} armR={[10, -125]} armsFront itemR={<PhoneS />} mouth="grin" look={[0.8, 0]} turn={0.4} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 37 — to the friend closest to her */
		{a: 99.8, b: 102.0, f: (t, lt) => (<Cam fx={L(500, 560, k(lt, 0, 2.2))} fy={1080} z={1.2}>
			<Majlis t={t} m="e1" />
			<Z id="s37" who="suha" t={t} x={720} y={1360} sit="floor" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#4f6f98" w={100} h={76} /></g>} look={lt > 0.8 ? [-0.8, -0.3] : [0, 0.5]} turn={-0.3} mouth={lt > 1.1 ? 'smile' : 'soft'} seed={4} />
			<Z id="a37" who="aseel" t={t} x={L(80, 400, k(lt, 0, 1.3))} y={1660} walk={t * 8} walkAmt={1 - k(lt, 1.1, 1.4)} reachR={lt > 1.3 ? [L(470, 560, k(lt, 1.3, 1.9)), L(1260, 1220, k(lt, 1.3, 1.9))] : undefined} armR={lt <= 1.3 ? [-10, -100] : undefined} itemR={<PhoneS />} armsFront mouth="grin" look={[0.8, 0.3]} turn={0.4} seed={2} />
			<AGrade m="e1" />
		</Cam>)},
		/* 38 — Suha's face changes */
		{a: 102.0, b: 106.0, f: (t, lt) => (<Cam fx={720} fy={L(1000, 975, k(lt, 0, 4))} z={L(2.2, 2.75, k(lt, 0, 4))}>
			<Majlis t={t} m="e1" />
			<Z id="s38" who="suha" t={t} x={720} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront look={lt > 1.6 ? [0.1, 0.1] : [-0.6, -0.4]} turn={lt > 1.6 ? 0 : -0.3} mouth={lt < 1.0 ? 'smile' : lt < 1.8 ? 'soft' : 'flat'} brows={L(0, 0.55, k(lt, 1.4, 2.6))} lid={L(0, 0.2, k(lt, 1.6, 2.6))} seed={4} />
			<AGrade m="e1" a={L(1, 0.4, k(lt, 1, 4))} /><AGrade m="e2" a={k(lt, 1.5, 4) * 0.6} />
		</Cam>)},
		/* 39 — Aseel's smile fading; slow push on Suha; cut to black */
		{a: 106.0, b: 108.6, f: (t, lt) => (<Cam fx={L(560, 620, k(lt, 0, 2.6))} fy={1060} z={L(1.5, 1.65, k(lt, 0, 2.6))}>
			<Majlis t={t} m="e1" />
			<Z id="s39" who="suha" t={t} x={720} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront look={[0.05, 0.1]} mouth="flat" brows={0.55} lid={0.2} seed={4} />
			<Z id="a39" who="aseel" t={t} x={400} y={1660} reachR={[560, 1220]} itemR={<PhoneS />} armsFront mouth={lt > 0.8 ? 'flat' : 'soft'} brows={L(0, -0.45, k(lt, 0.5, 2))} look={[0.8, 0.3]} turn={0.4} seed={2} />
			<AGrade m="e1" a={0.35} /><AGrade m="e2" a={0.7} />
		</Cam>)},
		{a: 108.6, b: 112.34, x: 0, f: (t, lt) => (<Cam fx={720} fy={L(990, 965, k(lt, 0, 3.2))} z={L(2.7, 3.6, k(lt, 0, 3.2))}>
			<Majlis t={t} m="e1" />
			<Z id="s40" who="suha" t={t} x={720} y={1360} sit="floor" armL={[-4, -16]} armR={[-4, -16]} armsFront look={[0, 0.05]} mouth="flat" brows={0.6} lid={0.22} seed={4} />
			<AGrade m="e2" a={L(0.7, 1, k(lt, 0, 3))} /><Dark a={k(lt, 0, 3) * 0.35} />
		</Cam>)},
	];
	return <AEp ep={0} shots={S} title={['أسيل وسُهى', 'الحلقة ١ · صديقتي أو منافستي؟']} titleAt={[8.45, 10.8]} noText={noText} land={land} endBlack={111.85} vig={(t) => 0.45 + k(t, 100, 111) * 0.25} />;
};
