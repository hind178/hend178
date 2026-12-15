// «أسيل وسُهى» — الحلقة ٤ «تسامحينها؟» (338.67 – 459.311 s of the original narration)
// Present = cool (e4), flashbacks = warm (mem), the dream = misty abstract space, clearly not reality.
import React from 'react';
import {Cam} from '../lastcall/LastCallEP01';
import {Z} from '../zahraa/Rig';
import {Shot, k, L} from '../zahraa/Common';
import {ARoom, Majlis, Hall, Outside, Dream, BookStack, BookC, Sil} from './ASets';
import {PhoneHand, PhoneDesk, Claim, ASEEL2_H} from './AProps';
import {AEp, AGrade, Dark, epFrames} from './AEp';

export const AE4_FRAMES = epFrames(3);
const LAP: [number, number] = [-4, -16];
const CHEST: [number, number] = [0, -150];
const PhoneS = () => <g transform="translate(0,-36)"><rect x={-24} y={-44} width={48} height={88} rx={9} fill="#1b1c20" /><rect x={-20} y={-38} width={40} height={74} rx={5} fill="#9fb8e6" /></g>;
const MSG_LAST = 'خليني أحچي وياچ، بس مرة وحدة.';
/** soft vertical light through the window */
const Glow: React.FC<{a: number; c?: string}> = ({a, c = '#fff4dc'}) => <g opacity={a}><path d="M600,330 L980,330 L1300,1900 L300,1900 Z" fill={c} opacity={0.35} filter="url(#soft)" /><ellipse cx={790} cy={650} rx={300} ry={360} fill={c} opacity={0.4} filter="url(#soft)" /></g>;
/** warm memory: the two girls laughing together (EP1 look) */
const Laugh: React.FC<{t: number}> = ({t}) => (<g>
	<ARoom t={t} m="mem" />
	<Z id="ml_a" who="aseel" t={t} x={380} y={1660} sit="floor" armL={LAP} armR={[0, -150]} armsFront itemR={<g transform="translate(10,0)"><BookC c="#c98a86" w={90} h={120} /></g>} mouth="grin" look={[0.7, 0]} turn={0.3} tilt={Math.sin(t * 5) * 3} seed={2} />
	<Z id="ml_s" who="suha" t={t} x={680} y={1660} sit="floor" armL={LAP} armR={LAP} armsFront mouth="grin" look={[-0.7, 0]} turn={-0.3} tilt={-Math.sin(t * 5 + 1) * 3} seed={4} />
</g>);

export const AseelEP04: React.FC<{noText?: boolean; land?: boolean}> = ({noText, land}) => {
	const S: Shot[] = [
		/* 0 — hook: the phone lights up, she hesitates */
		{a: 0, b: 3.4, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#8e98a6" />
			<PhoneHand t={t} s={{kind: 'msgs', n: L(3, 6, k(lt, 0, 3)), who: 'many'}} x={540} y={L(980, 940, k(lt, 0, 3.4))} sc={1.0} h={ASEEL2_H} thumb={Math.max(0, Math.sin(lt * 2.4)) * 0.6} />
			<AGrade m="e4" />
		</g>)},
		{a: 3.4, b: 5.79, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1.0, 1.08, k(lt, 0, 2.4))}>
			<PhoneDesk t={t} s={{kind: 'msgs', n: 6, who: 'many'}} glow={1 - k(lt, 0.8, 2.2) * 0.7} buzz={lt < 0.6 ? 1 : 0} wood="#7a706a" />
			<AGrade m="e4" />
		</Cam>)},
		/* 1 — after years: older Aseel at the window */
		{a: 5.79, b: 8.09, f: (t, lt) => (<Cam fx={L(700, 780, k(lt, 0, 2.3))} fy={1000} z={1.4}>
			<ARoom t={t} m="e4" />
			<Z id="a1" who="aseel2" t={t} x={790} y={1640} armL={CHEST} armR={CHEST} armsFront look={[0.2, -0.3]} turn={0.15} mouth="flat" brows={-0.3} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 2 — does time alone heal? */
		{a: 8.09, b: 11.41, f: (t, lt) => (<Cam fx={790} fy={L(740, 720, k(lt, 0, 3.3))} z={L(2.4, 2.7, k(lt, 0, 3.3))}>
			<ARoom t={t} m="e4" />
			<Glow a={0.5} />
			<Z id="a2" who="aseel2" t={t} x={790} y={1640} armL={CHEST} armR={CHEST} armsFront look={[0.4, -0.2]} turn={0.25} mouth="flat" brows={-0.4} lid={0.15} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 3 — attempts from different accounts */
		{a: 11.41, b: 14.81, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#8a94a2" />
			<PhoneHand t={t} s={{kind: 'msgs', n: L(6, 12, k(lt, 0, 3.2)), who: 'many'}} x={540} y={920} sc={L(1.0, 1.08, k(lt, 0, 3.4))} h={ASEEL2_H} />
			<AGrade m="e4" />
		</g>)},
		/* 4 — Suha comes to the house */
		{a: 14.81, b: 17.29, f: (t, lt) => (<Cam fx={L(640, 560, k(lt, 0, 2.5))} fy={1080} z={1.05}>
			<Outside t={t} m="e4" v="home" />
			<Z id="s4" who="suha2" t={t} x={L(1120, 660, k(lt, 0, 2.2))} y={1700} walk={t * 5} walkAmt={1 - k(lt, 2.0, 2.4)} look={[-0.6, -0.1]} turn={-0.3} mouth="flat" brows={-0.2} seed={4} />
			<AGrade m="e4" />
		</Cam>)},
		/* 5 — Aseel refuses: her door stays closed */
		{a: 17.29, b: 18.91, f: (t, lt) => (<Cam fx={140} fy={1000} z={1.35}>
			<Hall t={t} m="e4" bd={1} rd={L(0.35, 1, k(lt, 0.2, 1.1))} />
			<AGrade m="e4" /><Dark a={0.06} />
		</Cam>)},
		/* 6 — not just a quarrel between friends */
		{a: 18.91, b: 22.95, f: (t, lt) => (<Cam fx={L(820, 760, k(lt, 0, 4))} fy={1150} z={L(1.3, 1.45, k(lt, 0, 4))}>
			<ARoom t={t} m="e4" />
			<Z id="a6" who="aseel2" t={t} x={820} y={1450} sit="chair" armL={LAP} armR={LAP} armsFront look={[-0.2, 0.6]} mouth="flat" brows={-0.5} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 7 — warm flashbacks: the friendship, the silhouettes, the tears */
		{a: 22.95, b: 24.6, f: (t, lt) => (<Cam fx={530} fy={1200} z={L(1.4, 1.5, k(lt, 0, 1.6))}>
			<Laugh t={t} /><AGrade m="mem" /><AGrade m="e4" a={0.3} />
		</Cam>)},
		{a: 24.6, b: 26.1, f: (t, lt) => (<Cam fx={540} fy={1000} z={L(1.1, 1.18, k(lt, 0, 1.5))}>
			<Majlis t={t} m="e3" old />
			{(['uncle', 'aunt', 'granny', 'cousin'] as const).map((w, i) => <Sil key={w} id={'f7' + i} who={w} t={t} x={180 + i * 240} y={1600} turn={k(lt, 0.2 + i * 0.2, 0.9 + i * 0.2)} look={[1, 0]} seed={20 + i} c="#2c3240" />)}
			<AGrade m="mem" a={0.6} />
		</Cam>)},
		{a: 26.1, b: 27.69, f: (t, lt) => (<Cam fx={760} fy={1300} z={2.5}>
			<ARoom t={t} m="mem" />
			<Z id="f7c" who="aseel" t={t} x={760} y={1620} sit="floor" armL={LAP} armR={LAP} armsFront mouth="sad" brows={-0.8} lid={0.3} look={[0.3, 0.5]} tear={1} seed={2} />
			<AGrade m="mem" a={0.7} /><AGrade m="e4" a={0.3} />
		</Cam>)},
		/* 8 — Suha turned it around: "she's the one making accounts" (shown as a told story) */
		{a: 27.69, b: 30.87, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#8a94a2" />
			<PhoneHand t={t} s={{kind: 'group', n: L(2, 7, k(lt, 0.2, 3))}} x={540} y={940} sc={1.0} h={ASEEL2_H} />
			<AGrade m="e4" />
		</g>)},
		{a: 30.87, b: 33.85, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#cfd3d6" />
			<Claim t={t} a={k(lt, 0, 0.6)}>
				<Majlis t={t} m="e4" />
				<Z id="c8" who="suha2" t={t} x={540} y={1500} s={0.9} armL={LAP} armR={[L(-4, 50, (Math.sin(t * 2) + 1) / 2), L(-16, -100, (Math.sin(t * 2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.3} look={[0.3, 0]} seed={4} />
			</Claim>
			<AGrade m="e4" a={0.6} />
		</g>)},
		/* 9 — Aseel denies it */
		{a: 33.85, b: 36.45, f: (t, lt) => (<Cam fx={790} fy={L(760, 740, k(lt, 0, 2.6))} z={2.6}>
			<ARoom t={t} m="e4" />
			<Z id="a9" who="aseel2" t={t} x={790} y={1640} armR={[10, -125]} armL={CHEST} armsFront itemR={<PhoneS />} turn={Math.sin(lt * 3) * 0.18 * (1 - k(lt, 1.6, 2.4))} look={[Math.sin(lt * 3) * 0.3, 0.2]} mouth="flat" brows={-0.5} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 10 — night: something else followed her */
		{a: 36.45, b: 40.93, f: (t, lt) => (<Cam fx={820} fy={L(1150, 1080, k(lt, 0, 4.4))} z={L(1.2, 1.6, k(lt, 0, 4.4))}>
			<ARoom t={t} m="nt" lamp={0.7} />
			<Z id="a10" who="aseel2" t={t} x={820} y={1450} sit="chair" armL={LAP} armR={LAP} armsFront tilt={L(0, 14, k(lt, 1.5, 3.8))} lid={k(lt, 1.2, 3.8)} mouth="flat" brows={-0.2} seed={2} breathe={0.6} />
			<AGrade m="nt" a={0.7} />
		</Cam>)},
		/* 11 — into the dream (white mist dissolve) */
		{a: 40.93, b: 44.35, f: (t, lt) => (<Cam fx={540} fy={1000} z={L(1.2, 1.05, k(lt, 0, 3.4))}>
			<Dream t={t} />
			<g opacity={k(lt, 0.9, 2.4) * 0.75}><Z id="d11" who="suha2" t={t} x={540} y={L(1560, 1530, k(lt, 0, 3.4))} s={0.7} armL={LAP} armR={LAP} armsFront mouth="flat" brows={-0.2} look={[0, 0]} seed={4} tint="#e6e0f2" tintA={0.25} /></g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#fff" opacity={1 - k(lt, 0, 0.9)} />
		</Cam>)},
		/* 12 — she pleads for forgiveness */
		{a: 44.35, b: 47.15, f: (t, lt) => (<Cam fx={L(500, 540, k(lt, 0, 2.8))} fy={1000} z={L(1.7, 1.9, k(lt, 0, 2.8))}>
			<Dream t={t} />
			<g opacity={0.85}><Z id="d12" who="suha2" t={t} x={540} y={1560} s={0.8} armL={CHEST} armR={CHEST} armsFront mouth="sad" brows={-0.6} look={[0.2, -0.1]} tilt={-4} seed={4} tint="#e6e0f2" tintA={0.2} /></g>
		</Cam>)},
		/* 13 — every time, Aseel turns away */
		{a: 47.15, b: 49.19, f: (t, lt) => (<Cam fx={540} fy={1040} z={1.3}>
			<Dream t={t} />
			<g opacity={0.6}><Z id="d13s" who="suha2" t={t} x={760} y={1500} s={0.65} armL={CHEST} armR={CHEST} armsFront mouth="sad" brows={-0.6} look={[-0.6, 0]} seed={4} tint="#e6e0f2" tintA={0.3} /></g>
			<g opacity={0.92}><Z id="d13a" who="aseel2" t={t} x={360} y={1660} s={0.85} turn={L(0, -1, k(lt, 0.3, 1.2))} look={[-0.8, 0]} armL={CHEST} armR={CHEST} armsFront mouth="flat" brows={-0.5} seed={2} tint="#e6e0f2" tintA={0.15} /></g>
		</Cam>)},
		/* 14 — even in dreams the wound stays; she wakes */
		{a: 49.19, b: 51.8, f: (t, lt) => (<Cam fx={540} fy={1000} z={L(1.3, 1.1, k(lt, 0, 2.6))}>
			<Dream t={t} a={1 - k(lt, 1.4, 2.6)} />
			<g opacity={(1 - k(lt, 0, 1.6)) * 0.5}><Z id="d14s" who="suha2" t={t} x={760} y={1500} s={0.65} armL={CHEST} armR={CHEST} armsFront mouth="sad" look={[-0.6, 0]} seed={4} tint="#e6e0f2" tintA={0.4} /></g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#1c2440" opacity={k(lt, 1.4, 2.6)} />
		</Cam>)},
		{a: 51.8, b: 54.29, f: (t, lt) => (<Cam fx={820} fy={L(1080, 1100, k(lt, 0, 2.5))} z={1.6}>
			<ARoom t={t} m="e4" lamp={0.4} />
			<Z id="a14" who="aseel2" t={t} x={820} y={1450} sit="chair" armL={LAP} armR={[L(-4, 0, k(lt, 0.5, 1.2)), L(-16, -150, k(lt, 0.5, 1.2))]} armsFront tilt={L(14, 0, k(lt, 0, 0.5))} lid={L(1, 0, k(lt, 0, 0.45))} look={[0.2, 0]} mouth="open" brows={-0.4} seed={2} />
			<AGrade m="e4" /><Dark a={0.25 * (1 - k(lt, 0, 2))} />
		</Cam>)},
		/* 15 — her view of relationships changed */
		{a: 54.29, b: 58.87, f: (t, lt) => (<Cam fx={790} fy={L(1000, 880, k(lt, 0, 4.6))} z={L(1.2, 1.7, k(lt, 0, 4.6))}>
			<ARoom t={t} m="e4" />
			<Glow a={0.35} />
			<Z id="a15" who="aseel2" t={t} x={790} y={1640} armL={CHEST} armR={CHEST} armsFront look={[0.3, -0.2]} turn={0.2} mouth="flat" brows={-0.2} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 16 — afraid to trust, even the closest; a little apart */
		{a: 58.87, b: 62.85, f: (t, lt) => (<Cam fx={L(420, 520, k(lt, 0, 4))} fy={1100} z={1.15}>
			<Majlis t={t} m="e4" />
			<Z id="m16" who="aMom" t={t} x={160} y={1360} sit="floor" armL={LAP} armR={[0, -140]} armsFront look={[0.7, 0]} turn={0.3} mouth="talk" talk={t * 0.6} seed={6} />
			<Z id="c16" who="aunt" t={t} x={380} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.7, 0]} turn={-0.3} mouth="soft" seed={10} />
			<Z id="a16" who="aseel2" t={t} x={820} y={1370} sit="floor" armL={LAP} armR={[0, -140]} armsFront look={[-0.5, 0.3]} turn={-0.2} mouth="soft" brows={-0.2} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 17 — boundaries: she gently pulls her door half closed */
		{a: 62.85, b: 65.49, f: (t, lt) => (<Cam fx={200} fy={1000} z={1.25}>
			<Hall t={t} m="e4" bd={1} rd={L(0.12, 0.6, k(lt, 0.4, 2.0))} />
			<Z id="a17" who="aseel2" t={t} x={L(400, 260, k(lt, 0, 1.2))} y={1660} walk={t * 5} walkAmt={1 - k(lt, 1.0, 1.3)} reachL={[L(180, 90, k(lt, 0.4, 2.0)), 940]} look={[-0.7, 0]} turn={-0.4} mouth="flat" seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 18 — what eased her: by the window, at peace */
		{a: 65.49, b: 68.65, f: (t, lt) => (<Cam fx={790} fy={L(1060, 1000, k(lt, 0, 3.1))} z={L(1.15, 1.35, k(lt, 0, 3.1))}>
			<ARoom t={t} m="e4" />
			<Glow a={L(0.35, 0.6, k(lt, 0, 3))} />
			<Z id="a18" who="aseel2" t={t} x={790} y={1640} armL={CHEST} armR={CHEST} armsFront look={[0.2, -0.4]} mouth="soft" lid={0.3} seed={2} breathe={0.8} />
			<AGrade m="e4" />
		</Cam>)},
		{a: 68.65, b: 73.69, f: (t, lt) => (<Cam fx={790} fy={L(760, 730, k(lt, 0, 5))} z={L(2.3, 2.6, k(lt, 0, 5))}>
			<ARoom t={t} m="e4" />
			<Glow a={0.7} />
			<Z id="a19" who="aseel2" t={t} x={790} y={1640} armL={CHEST} armR={CHEST} armsFront look={[0.1, -0.4]} mouth="soft" blink={1} brows={0.1} seed={2} breathe={0.8} />
			<AGrade m="e4" a={0.7} />
		</Cam>)},
		/* 19 — the lesson: not everyone close will hurt us */
		{a: 73.69, b: 79.61, f: (t, lt) => (<Cam fx={L(100, 420, k(lt, 0, 5.9))} fy={1000} z={L(1.15, 1.0, k(lt, 0, 5.9))}>
			<ARoom t={t} m="e4" wd={1} stash={1} gaps={1} />
			<Z id="a20" who="aseel2" t={t} x={L(700, 1180, k(lt, 0.5, 4))} y={1660} walk={t * 5} walkAmt={k(lt, 0.5, 0.8) * (1 - k(lt, 3.7, 4.1))} look={[0.7, 0]} turn={0.4} mouth="soft" seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 20 — she brings the hidden books back to the shelf */
		{a: 79.61, b: 84.17, f: (t, lt) => (<Cam fx={L(900, 300, k(lt, 0, 4.4))} fy={1050} z={1.15}>
			<ARoom t={t} m="e4" wd={1} gaps={1} />
			<Z id="a21" who="aseel2" t={t} x={L(1150, 330, k(lt, 0, 3.8))} y={1640} walk={t * 5.5} walkAmt={1 - k(lt, 3.6, 4.0)} armL={[15, -100]} armR={[15, -100]} armsFront itemL={<g transform="translate(-40,-10)"><BookStack n={5} seed={3} /></g>} look={[-0.7, 0]} turn={-0.35} flip mouth="soft" seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 21 — friendship is not a race (warm memory, then the invite going dark) */
		{a: 84.17, b: 88.53, f: (t, lt) => (<Cam fx={530} fy={1200} z={L(1.3, 1.45, k(lt, 0, 4.3))}>
			<Laugh t={t} /><AGrade m="mem" /><AGrade m="e4" a={0.2} />
		</Cam>)},
		{a: 88.53, b: 91.49, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#cbbfa8" />
			<PhoneHand t={t} s={lt < 1.8 ? {kind: 'invite', open: 1} : {kind: 'off'}} x={540} y={920} sc={1.0} glow={1 - k(lt, 1.2, 1.8)} />
			<AGrade m="mem" a={0.6 * (1 - k(lt, 1.2, 2.4))} /><AGrade m="e4" a={0.4 + 0.5 * k(lt, 1.2, 2.4)} />
		</g>)},
		/* 22 — forgiving doesn't mean going back */
		{a: 91.49, b: 94.45, f: (t, lt) => (<Cam fx={150} fy={L(1050, 1000, k(lt, 0, 3))} z={1.6}>
			<ARoom t={t} m="e4" gaps={1} />
			<Z id="a22" who="aseel2" t={t} x={330} y={1640} reachR={[L(330, 180, k(lt, 0.3, 1.6)), L(1250, 1040, k(lt, 0.3, 1.6))]} itemR={k(lt, 0.3, 1.8) < 1 ? <g transform="rotate(-90)"><BookC c="#4f6f98" w={70} h={100} /></g> : undefined} armL={LAP} armsFront look={[-0.6, -0.3]} turn={-0.4} flip mouth="soft" seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		{a: 94.45, b: 97.67, f: (t, lt) => (<Cam fx={L(0, 120, k(lt, 0, 3.2))} fy={900} z={L(1.05, 1.15, k(lt, 0, 3.2))}>
			<ARoom t={t} m="e4" />
			<Glow a={0.3} />
			<Z id="a23" who="aseel2" t={t} x={330} y={1640} armL={LAP} armR={LAP} armsFront look={[-0.5, -0.4]} turn={-0.3} flip mouth="soft" brows={0.1} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 23 — she lost a friend she called a sister: the memory fades */
		{a: 97.67, b: 101.33, f: (t, lt) => (<Cam fx={L(540, 420, k(lt, 0, 3.6))} fy={1120} z={1.3}>
			<g opacity={1 - k(lt, 0.4, 3.0)}><Laugh t={t} /><AGrade m="mem" /></g>
			<g opacity={k(lt, 0.4, 3.0)}><ARoom t={t} m="e4" /><Z id="a24" who="aseel2" t={t} x={330} y={1640} armR={[10, -125]} armL={LAP} armsFront itemR={<PhoneS />} look={[0.4, 0.3]} turn={0.2} mouth="flat" brows={-0.3} seed={2} /><AGrade m="e4" /></g>
		</Cam>)},
		{a: 101.33, b: 104.63, f: (t, lt) => (<Cam fx={330} fy={L(820, 760, k(lt, 0, 3.3))} z={L(1.9, 2.2, k(lt, 0, 3.3))}>
			<ARoom t={t} m="e4" />
			<Z id="a25" who="aseel2" t={t} x={330} y={1640} armR={[10, -125]} armL={LAP} armsFront itemR={<PhoneS />} look={[0.1, 0.6]} mouth="flat" brows={-0.4} lid={0.1} seed={2} />
			<AGrade m="e4" />
		</Cam>)},
		/* 24 — the question: if it were you… */
		{a: 104.63, b: 109.61, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#7e8896" />
			<PhoneHand t={t} s={{kind: 'msgs', n: 11, last: MSG_LAST}} x={540} y={L(960, 900, k(lt, 0, 5))} sc={L(1.0, 1.12, k(lt, 0, 5))} h={ASEEL2_H} thumb={Math.max(0, Math.sin(lt * 1.6)) * 0.7} />
			<AGrade m="e4" a={0.8} />
		</g>)},
		{a: 109.61, b: 113.89, f: (t, lt) => (<Cam fx={330} fy={L(750, 730, k(lt, 0, 4.3))} z={L(2.5, 2.8, k(lt, 0, 4.3))}>
			<ARoom t={t} m="e4" />
			<Z id="a26" who="aseel2" t={t} x={330} y={1640} armR={[10, -125]} armL={LAP} armsFront itemR={<PhoneS />} look={[0.5, 0]} turn={0.25} mouth="flat" brows={-0.3} seed={2} />
			<ellipse cx={360} cy={820} rx={240} ry={200} fill="#9fb8ff" opacity={0.15} filter="url(#soft)" />
			<AGrade m="e4" />
		</Cam>)},
		/* 25 — some doors, once closed… (unresolved; slow push-in, fade) */
		{a: 113.89, b: 120.64, f: (t, lt) => (<Cam fx={L(220, 50, k(lt, 0, 6.7))} fy={L(980, 940, k(lt, 0, 6.7))} z={L(1.1, 1.75, k(lt, 0, 6.7))}>
			<Hall t={t} m="e4" bd={1} rd={1} />
			<rect x={-120} y={1454} width={340} height={8} fill="#ffe2a8" opacity={0.7} filter="url(#soft)" />
			<AGrade m="e4" /><Dark a={k(lt, 2, 6.5) * 0.35} />
		</Cam>)},
	];
	return <AEp ep={3} shots={S} title={['أسيل وسُهى', 'الحلقة ٤ · تسامحينها؟']} titleAt={[0.4, 4.3]} noText={noText} land={land} vig={(t) => 0.45 + k(t, 112, 120) * 0.25} />;
};
