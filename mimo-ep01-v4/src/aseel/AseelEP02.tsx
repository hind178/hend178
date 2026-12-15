// «أسيل وسُهى» — الحلقة ٢ «الدعوة اللي غيّرت كلشي» (112.34 – 210.92 s of the original narration)
import React from 'react';
import {Cam} from '../lastcall/LastCallEP01';
import {Z} from '../zahraa/Rig';
import {Shot, k, L, Chair} from '../zahraa/Common';
import {ARoom, Majlis, Hall, Outside, Gather, BookC, Sil} from './ASets';
import {PhoneHand, PhoneDesk, Claim, Distress} from './AProps';
import {AEp, AGrade, Dark, epFrames} from './AEp';

export const AE2_FRAMES = epFrames(1);
const PhoneS = () => <g transform="translate(0,-36)"><rect x={-24} y={-44} width={48} height={88} rx={9} fill="#1b1c20" /><rect x={-20} y={-38} width={40} height={74} rx={5} fill="#f6efe2" /><rect x={-14} y={-20} width={28} height={30} fill="#c98a86" /></g>;
const LAP: [number, number] = [-4, -16];
const FACE: [number, number] = [18, -168];
/** Suha's outburst on the floor: hands over her face, shoulders shaking (non-graphic) */
const SuhaFloor: React.FC<{t: number; id: string; x: number; y: number; up?: number; point?: number}> = ({t, id, x, y, up = 0, point = 0}) => {
	const sh = Math.sin(t * 26) * 5 * (1 - up * 0.5);
	return <Z id={id} who="suha" t={t} x={x + sh} y={y} sit="floor" armL={point > 0 ? [L(FACE[0], 75, point), L(FACE[1], -8, point)] : FACE} armR={up > 0 ? [L(FACE[0], -4, up), L(FACE[1], -16, up)] : FACE} armsFront
		mouth="open" brows={point > 0 ? 0.9 : -0.8} blink={point > 0 ? 0 : 1} look={point > 0 ? [0.9, -0.3] : [0, 0.3]} turn={point > 0 ? 0.4 : 0} tilt={Math.sin(t * 13) * 3 - 6} lean={Math.sin(t * 9) * 2} seed={4} />;
};

export const AseelEP02: React.FC<{noText?: boolean; land?: boolean}> = ({noText, land}) => {
	const S: Shot[] = [
		/* 0 — the invitation, once more */
		{a: 0, b: 3.24, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#e2d2b6" />
			<PhoneHand t={t} s={{kind: 'invite', open: 1}} x={540} y={920} sc={L(1.06, 0.98, k(lt, 0, 3.2))} />
			<AGrade m="e1" a={L(1, 0.5, k(lt, 0, 3.2))} /><AGrade m="e2" a={k(lt, 0, 3.2) * 0.4} />
		</g>)},
		/* 1 — she hurries in to tell Suha */
		{a: 3.24, b: 5.36, f: (t, lt) => (<Cam fx={L(480, 540, k(lt, 0, 2.1))} fy={1080} z={1.15}>
			<Majlis t={t} m="e1" />
			<Z id="s1" who="suha" t={t} x={720} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.8, -0.2]} turn={-0.3} mouth="soft" seed={4} />
			<Z id="a1" who="aseel" t={t} x={L(60, 380, k(lt, 0, 1.4))} y={1660} walk={t * 8} walkAmt={1 - k(lt, 1.2, 1.5)} armR={[10, -125]} armsFront itemR={<PhoneS />} mouth="grin" look={[0.8, 0.3]} turn={0.4} seed={2} />
			<AGrade m="e1" a={0.6} /><AGrade m="e2" a={0.4} />
		</Cam>)},
		/* 2 — Suha throws herself to the floor */
		{a: 5.36, b: 7.9, f: (t, lt) => {
			const d = k(lt, 0.1, 0.8);
			return (<Cam fx={560} fy={L(1100, 1140, k(lt, 0, 2.5))} z={L(1.15, 1.25, k(lt, 0, 2.5))}>
				<Majlis t={t} m="e2" />
				{d < 1 ? <Z id="s2a" who="suha" t={t} x={L(720, 700, d)} y={L(1360, 1600, d)} sit="floor" armL={[L(-4, 18, d), L(-16, -168, d)]} armR={[L(-4, 18, d), L(-16, -168, d)]} armsFront mouth="open" brows={-0.6} lean={L(0, -8, d)} seed={4} />
					: <SuhaFloor t={t} id="s2b" x={700} y={1600} />}
				<Distress t={t} x={700} y={1250} a={k(lt, 0.8, 1.2)} />
				<Z id="a2" who="aseel" t={t} x={330} y={1680} armR={[10, -125]} armsFront itemR={<PhoneS />} mouth={lt > 0.5 ? 'open' : 'grin'} brows={lt > 0.5 ? -0.45 : 0} look={[0.8, 0.4]} turn={0.4} seed={2} />
				<AGrade m="e2" />
			</Cam>);
		}},
		{a: 7.9, b: 10.54, f: (t, lt) => (<Cam fx={700} fy={L(1150, 1120, k(lt, 0, 2.6))} z={L(1.9, 2.15, k(lt, 0, 2.6))}>
			<Majlis t={t} m="e2" />
			<SuhaFloor t={t} id="s3" x={700} y={1600} />
			<Distress t={t} x={700} y={1250} a={1} r={230} />
			<AGrade m="e2" />
		</Cam>)},
		/* 4 — she accuses Aseel (the words are the narrator's, not shown) */
		{a: 10.54, b: 12.8, f: (t, lt) => (<Cam fx={L(620, 560, k(lt, 0, 2.2))} fy={1130} z={1.5}>
			<Majlis t={t} m="e2" />
			<SuhaFloor t={t} id="s4" x={700} y={1600} up={k(lt, 0, 0.5)} point={k(lt, 0.2, 0.7)} />
			<Z id="a4" who="aseel" t={t} x={300} y={1690} armR={[10, -125]} armsFront itemR={<PhoneS />} mouth="open" brows={-0.5} pale={0.3} look={[0.8, 0.4]} turn={0.4} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 5 — the invitation's glow dims in her hand */
		{a: 12.8, b: 14.8, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#b8b29a" />
			<PhoneHand t={t} s={{kind: 'invite', open: 1}} x={540} y={L(920, 1180, k(lt, 0.3, 2))} sc={0.95} rot={L(0, 10, k(lt, 0.3, 2))} glow={L(1, 0.35, k(lt, 0.2, 1.8))} />
			<AGrade m="e2" /><Dark a={0.15} />
		</g>)},
		/* 6 — Aseel, in shock */
		{a: 14.8, b: 17.64, f: (t, lt) => (<Cam fx={330} fy={L(760, 740, k(lt, 0, 2.8))} z={L(2.4, 2.65, k(lt, 0, 2.8))}>
			<Majlis t={t} m="e2" />
			<Z id="a6" who="aseel" t={t} x={330} y={1690} mouth="open" brows={-0.5} pale={0.35} look={[0.7, 0.45]} turn={0.3} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 7 — no answer; she does not know what to do */
		{a: 17.64, b: 20.44, f: (t, lt) => (<Cam fx={520} fy={1120} z={L(1.12, 1.05, k(lt, 0, 2.8))}>
			<Majlis t={t} m="e2" />
			<SuhaFloor t={t} id="s7" x={700} y={1600} />
			<Z id="a7" who="aseel" t={t} x={L(320, 250, k(lt, 0.4, 1.4))} y={1690} walk={t * 4} walkAmt={0.4 * (k(lt, 0.4, 0.6) - k(lt, 1.2, 1.4))} armR={[10, -40]} armL={[10, -20]} mouth="flat" brows={-0.5} pale={0.3} look={[0.7, 0.4]} turn={0.3} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 8-10 — her mother comes in */
		{a: 20.44, b: 22.6, f: (t, lt) => (<Cam fx={L(300, 420, k(lt, 0, 2.1))} fy={1100} z={1.1}>
			<Majlis t={t} m="e2" />
			<SuhaFloor t={t} id="s8" x={700} y={1600} />
			<Z id="a8" who="aseel" t={t} x={250} y={1690} mouth="flat" brows={-0.5} look={[0.7, 0.4]} seed={2} />
			<Z id="m8" who="aMom" t={t} x={L(-160, 80, k(lt, 0, 1.4))} y={1620} walk={t * 6.5} walkAmt={1 - k(lt, 1.2, 1.5)} mouth={lt > 1.2 ? 'open' : 'soft'} brows={lt > 1.2 ? -0.4 : 0} look={[0.8, 0.3]} turn={0.4} seed={6} />
			<AGrade m="e2" />
		</Cam>)},
		{a: 22.6, b: 24.5, f: (t, lt) => (<Cam fx={80} fy={L(700, 690, k(lt, 0, 1.9))} z={2.5}>
			<Majlis t={t} m="e2" />
			<Z id="m9" who="aMom" t={t} x={80} y={1620} mouth="open" brows={-0.5} look={[0.9, 0.5]} turn={0.4} armR={[20, -100]} armsFront seed={6} />
			<AGrade m="e2" />
		</Cam>)},
		{a: 24.5, b: 26.64, f: (t, lt) => (<Cam fx={L(160, 220, k(lt, 0, 2.1))} fy={1050} z={1.45}>
			<Majlis t={t} m="e2" />
			<Z id="m10" who="aMom" t={t} x={80} y={1620} mouth="talk" talk={t} brows={-0.4} look={lt > 1 ? [0.6, 0.1] : [0.9, 0.5]} turn={0.4} armL={[30, -40]} seed={6} />
			<Z id="a10" who="aseel" t={t} x={330} y={1690} mouth="flat" brows={-0.5} look={[-0.6, 0]} turn={-0.3} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 11 — Aseel signals: "later" */
		{a: 26.64, b: 30.04, f: (t, lt) => (<Cam fx={330} fy={L(760, 750, k(lt, 0, 3.4))} z={2.5}>
			<Majlis t={t} m="e2" />
			<Z id="a11" who="aseel" t={t} x={330} y={1690} mouth="flat" brows={-0.35} look={[-0.9, 0.1]} turn={-0.4} tilt={Math.sin(k(lt, 0.8, 2.4) * Math.PI * 3) * 6} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 12 — alone with her mother, she tells her everything */
		{a: 30.04, b: 33.82, f: (t, lt) => (<Cam fx={L(560, 600, k(lt, 0, 3.8))} fy={1170} z={L(1.3, 1.42, k(lt, 0, 3.8))}>
			<ARoom t={t} m="e2" lamp={1} />
			<Z id="m12" who="aMom" t={t} x={720} y={1600} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.8, 0.2]} turn={-0.3} mouth="soft" brows={-0.25} seed={6} />
			<Z id="a12" who="aseel" t={t} x={420} y={1600} sit="floor" armL={LAP} armR={[L(-4, 40, (Math.sin(t * 2.2) + 1) / 2), L(-16, -110, (Math.sin(t * 2.2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.4} look={[0.8, 0.1]} turn={0.3} seed={2} />
			<AGrade m="e2" /><Dark a={0.12} />
		</Cam>)},
		/* 13 — her mother's advice: stay close, help her */
		{a: 33.82, b: 38.1, f: (t, lt) => (<Cam fx={570} fy={L(1100, 1080, k(lt, 0, 4.3))} z={L(1.75, 1.9, k(lt, 0, 4.3))}>
			<ARoom t={t} m="e2" lamp={1} />
			<Z id="a13" who="aseel" t={t} x={420} y={1600} sit="floor" armL={LAP} armR={LAP} armsFront mouth="flat" brows={-0.3} look={[0.8, 0]} turn={0.3} seed={2} />
			<Z id="m13" who="aMom" t={t} x={720} y={1600} sit="floor" reachR={[L(640, 520, k(lt, 0.3, 1.2)), L(1420, 1360, k(lt, 0.3, 1.2))]} armL={LAP} armsFront mouth="talk" talk={t} brows={-0.1} look={[-0.8, 0.1]} turn={-0.3} seed={6} />
			<AGrade m="e2" a={0.8} /><AGrade m="e1" a={0.2} />
		</Cam>)},
		/* 14 — but be careful */
		{a: 38.1, b: 40.24, f: (t, lt) => (<Cam fx={720} fy={L(1000, 990, k(lt, 0, 2.1))} z={2.6}>
			<ARoom t={t} m="e2" lamp={1} />
			<Z id="m14" who="aMom" t={t} x={720} y={1600} sit="floor" armL={LAP} armR={LAP} armsFront mouth="talk" talk={t} brows={-0.35} look={[-0.8, 0.1]} turn={-0.3} seed={6} />
			<AGrade m="e2" />
		</Cam>)},
		/* 15 — she listens */
		{a: 40.24, b: 42.26, f: (t, lt) => (<Cam fx={420} fy={1000} z={2.6}>
			<ARoom t={t} m="e2" lamp={1} />
			<Z id="a15" who="aseel" t={t} x={420} y={1600} sit="floor" armL={LAP} armR={LAP} armsFront mouth="soft" brows={-0.2} look={[0.8, L(0, 0.4, (Math.sin(lt * 6) + 1) / 2 * k(lt, 0.3, 1.5))]} turn={0.3} tilt={Math.sin(lt * 6) * 3 * k(lt, 0.3, 1.5)} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 16 — Suha comes over, not meeting her eyes */
		{a: 42.26, b: 45.44, f: (t, lt) => (<Cam fx={L(520, 600, k(lt, 0, 3.2))} fy={1100} z={1.05}>
			<Outside t={t} m="e2" v="home" />
			<Z id="s16" who="suha" t={t} x={L(1150, 560, k(lt, 0, 3.0))} y={1700} walk={t * 6} walkAmt={1} look={[-0.3, 0.6]} turn={-0.2} mouth="flat" brows={-0.2} seed={4} />
			<AGrade m="e2" />
		</Cam>)},
		/* 17 — the bathroom door closes */
		{a: 45.44, b: 47.4, f: (t, lt) => (<Cam fx={L(820, 880, k(lt, 0, 2))} fy={1000} z={1.2}>
			<Hall t={t} m="e2" bd={k(lt, 0.9, 1.6)} />
			{lt < 1.2 && <Z id="s17" who="suha" t={t} x={L(600, 930, k(lt, 0, 1.0))} y={1640} walk={t * 6.5} walkAmt={1} look={[0.5, 0.4]} mouth="flat" seed={4} opacity={1 - k(lt, 0.9, 1.2)} />}
			<AGrade m="e2" />
		</Cam>)},
		/* 18 — and stays a long time; Aseel waits */
		{a: 47.4, b: 49.06, f: (t, lt) => (<Cam fx={L(420, 380, k(lt, 0, 1.7))} fy={950} z={1.15}>
			<Hall t={t} m="e2" bd={1} clock={t * 9} />
			<Z id="a18" who="aseel" t={t} x={320} y={1660} armL={[-4, -16]} armR={[-4, -16]} armsFront look={[0.9, 0]} turn={0.4} mouth="flat" brows={-0.3} seed={2} />
			<AGrade m="e2" />
		</Cam>)},
		/* 19 — or she goes off to the old family house */
		{a: 49.06, b: 51.78, f: (t, lt) => (<Cam fx={L(440, 520, k(lt, 0, 2.7))} fy={1080} z={1.05}>
			<Outside t={t} m="e2" v="old" />
			<Z id="s19" who="suha" t={t} x={L(80, 520, k(lt, 0, 2.6))} y={L(1720, 1560, k(lt, 0, 2.6))} s={L(1, 0.85, k(lt, 0, 2.6))} walk={t * 6} walkAmt={1} look={[0.6, 0]} turn={0.3} mouth="flat" opacity={1 - k(lt, 2.1, 2.6)} seed={4} />
			<AGrade m="e2" />
		</Cam>)},
		/* 20 — Aseel alone, not knowing why */
		{a: 51.78, b: 54.86, f: (t, lt) => (<Cam fx={L(380, 320, k(lt, 0, 3))} fy={1110} z={L(1.4, 1.6, k(lt, 0, 3))}>
			<Majlis t={t} m="e2" />
			<Z id="a20" who="aseel" t={t} x={300} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront mouth="flat" brows={-0.45} look={[0.5, 0.3]} tilt={-5} seed={2} />
			<AGrade m="e2" /><Dark a={0.1} />
		</Cam>)},
		/* 21 — at the old house, Suha tells the family a different story */
		{a: 54.86, b: 59.76, f: (t, lt) => (<Cam fx={L(200, 560, k(lt, 0.5, 4.5))} fy={1100} z={1.15}>
			<Majlis t={t} m="e2" old />
			<Z id="g21" who="granny" t={t} x={240} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0.1]} turn={0.3} mouth="flat" brows={-0.2} seed={9} />
			<Z id="au21" who="aunt" t={t} x={460} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0.1]} turn={0.3} mouth="flat" brows={-0.3} seed={10} />
			<Z id="s21" who="suha" t={t} x={740} y={1360} sit="floor" armL={LAP} armR={[L(-4, 50, (Math.sin(t * 2) + 1) / 2), L(-16, -100, (Math.sin(t * 2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.3} look={[-0.8, 0]} turn={-0.4} seed={4} />
			<Z id="c21" who="cousin" t={t} x={980} y={1380} sit="floor" armL={LAP} armR={LAP} armsFront look={[-0.7, 0.1]} turn={-0.3} mouth="flat" seed={11} />
			<AGrade m="e2" />
		</Cam>)},
		{a: 59.76, b: 62.62, f: (t, lt) => (<Cam fx={L(640, 680, k(lt, 0, 2.8))} fy={1030} z={L(1.9, 2.05, k(lt, 0, 2.8))}>
			<Majlis t={t} m="e2" old />
			<Z id="au22" who="aunt" t={t} x={460} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0.1]} turn={0.3} mouth="flat" brows={-0.4} tilt={Math.sin(lt * 3) * 2} seed={10} />
			<Z id="s22" who="suha" t={t} x={740} y={1360} sit="floor" armL={LAP} armR={[L(-4, 50, (Math.sin(t * 2) + 1) / 2), L(-16, -100, (Math.sin(t * 2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.5} look={[-0.8, 0]} turn={-0.4} seed={4} />
			<AGrade m="e2" />
		</Cam>)},
		/* 23 — her version, told as a story (hazy frame): a door shut in her face */
		{a: 62.62, b: 65.64, f: (t, lt) => (<g>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#8f8a74" />
			<Claim t={t} a={k(lt, 0, 0.4) * (1 - k(lt, 2.6, 3.0))}>
				<Cam fx={180} fy={1000} z={0.9}><Hall t={t} m="e2" rd={L(0.12, 1, k(lt, 0.8, 1.5))} />
					<Sil id="c23" who="suha" t={t} x={420} y={1640} look={[-0.6, 0]} mouth="flat" c="#4a4038" />
				</Cam>
			</Claim>
		</g>)},
		/* 24 — the family's eyes turn */
		{a: 65.64, b: 68.4, f: (t, lt) => (<Cam fx={560} fy={L(1060, 1000, k(lt, 0, 2.8))} z={L(1.2, 1.35, k(lt, 0, 2.8))}>
			<Majlis t={t} m="e2" old />
			<Z id="g24" who="granny" t={t} x={240} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[L(0.8, -0.2, k(lt, 0.4, 1.2)), 0]} turn={0} mouth="flat" brows={-0.5} seed={9} />
			<Z id="au24" who="aunt" t={t} x={460} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[L(0.8, -0.1, k(lt, 0.6, 1.4)), 0]} mouth="frown" brows={0.6} seed={10} />
			<Z id="s24" who="suha" t={t} x={740} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront mouth="flat" brows={-0.3} look={[-0.4, 0.4]} seed={4} />
			<Z id="c24" who="cousin" t={t} x={980} y={1380} sit="floor" armL={LAP} armR={LAP} armsFront look={[L(-0.7, -0.1, k(lt, 0.8, 1.6)), 0]} mouth="flat" brows={0.3} seed={11} />
			<AGrade m="e2" /><AGrade m="e3" a={0.2} />
		</Cam>)},
		/* 25 — suddenly, she is the one accused */
		{a: 68.4, b: 71.02, f: (t, lt) => (<Cam fx={540} fy={L(1000, 960, k(lt, 0, 2.6))} z={L(1.25, 1.5, k(lt, 0, 2.6))}>
			<ARoom t={t} m="e2" />
			<Z id="a25" who="aseel" t={t} x={540} y={1640} mouth="flat" brows={-0.6} pale={0.3} look={[0, 0.6]} armL={[0, -130]} armR={[0, -130]} armsFront seed={2} />
			<AGrade m="e2" /><Dark a={0.15} />
		</Cam>)},
		/* 26-27 — still, she goes to the readers' gathering */
		{a: 71.02, b: 73.8, f: (t, lt) => (<Cam fx={L(380, 520, k(lt, 0, 2.8))} fy={1080} z={1.1}>
			<Gather t={t} m="mem" />
			<Z id="a26" who="aseel" t={t} x={L(0, 420, k(lt, 0, 1.8))} y={1700} walk={t * 6.5} walkAmt={1 - k(lt, 1.6, 1.9)} armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,10)"><BookC c="#4f6f98" w={80} h={110} /></g>} mouth="smile" look={[0.6, -0.2]} turn={0.3} seed={2} />
			<AGrade m="mem" a={0.7} />
		</Cam>)},
		{a: 73.8, b: 76.44, f: (t, lt) => (<Cam fx={540} fy={L(1150, 1120, k(lt, 0, 2.6))} z={L(1.05, 1.15, k(lt, 0, 2.6))}>
			<Gather t={t} m="mem" />
			{[[150, 'st1'], [930, 'uncle']].map(([x, w], i) => <g key={i}><Chair x={x as number} y={1560} c="#8a5a3a" c2="#6e452b" /><Z id={'g27' + i} who={w as any} t={t} x={x as number} y={1560} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c={i ? '#7d9a7a' : '#e8c48a'} w={100} h={74} /></g>} look={[i ? -0.3 : 0.3, 0.5]} mouth="soft" seed={12 + i} /></g>)}
			<Chair x={540} y={1640} c="#8a5a3a" c2="#6e452b" />
			<Z id="a27" who="aseel" t={t} x={540} y={1640} sit="chair" armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,0)"><BookC c="#4f6f98" w={110} h={80} /></g>} look={[Math.sin(lt) * 0.3, 0.5]} mouth="smile" blush={0.4} seed={2} />
			<AGrade m="mem" a={0.7} />
		</Cam>)},
		/* 28 — but it had not ended: her phone on the table */
		{a: 76.44, b: 79.94, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1.0, 1.1, k(lt, 0, 3.5))}>
			<PhoneDesk t={t} s={{kind: 'group', n: L(0, 3, k(lt, 0.8, 3.2))}} buzz={lt > 0.8 && lt < 3 ? (Math.sin(lt * 7) > 0.6 ? 1 : 0) : 0} wood="#9a6a48" />
			<AGrade m="mem" a={L(0.6, 0, k(lt, 0, 3.5))} /><AGrade m="e2" a={k(lt, 0, 3.5)} />
		</Cam>)},
		/* 29-31 — a tense family conversation */
		{a: 79.94, b: 82.86, f: (t, lt) => (<Cam fx={L(600, 520, k(lt, 0, 2.9))} fy={1080} z={1.15}>
			<Majlis t={t} m="e2" old />
			<Z id="u29" who="uncle" t={t} x={200} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="flat" brows={0.6} seed={13} />
			<Z id="g29" who="granny" t={t} x={420} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="sad" brows={-0.5} seed={9} />
			<Z id="au29" who="aunt" t={t} x={640} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="frown" brows={0.6} seed={10} />
			<Z id="s29" who="suha" t={t} x={900} y={1370} sit="floor" armL={LAP} armR={[L(-4, 50, (Math.sin(t * 2) + 1) / 2), L(-16, -100, (Math.sin(t * 2) + 1) / 2)]} armsFront mouth="talk" talk={t} brows={-0.4} look={[-0.8, 0]} turn={-0.4} seed={4} />
			<AGrade m="e2" /><Dark a={0.1} />
		</Cam>)},
		{a: 82.86, b: 85.2, f: (t, lt) => (<Cam fx={640} fy={L(1030, 1020, k(lt, 0, 2.3))} z={2.7}>
			<Majlis t={t} m="e2" old />
			<Z id="au30" who="aunt" t={t} x={640} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="frown" brows={0.7} seed={10} />
			<AGrade m="e2" /><Dark a={0.12} />
		</Cam>)},
		{a: 85.2, b: 87.52, f: (t, lt) => (<Cam fx={L(200, 420, k(lt, 0.2, 2.1))} fy={1030} z={2.5}>
			<Majlis t={t} m="e2" old />
			<Z id="u31" who="uncle" t={t} x={200} y={1360} sit="floor" armL={LAP} armR={LAP} armsFront look={[0.8, 0]} turn={0.3} mouth="flat" brows={0.7} seed={13} />
			<Z id="g31" who="granny" t={t} x={420} y={1360} sit="floor" armL={LAP} armR={[0, -150]} armsFront look={[0.8, 0.1]} turn={0.3} mouth="sad" brows={-0.6} seed={9} />
			<AGrade m="e2" /><Dark a={0.12} />
		</Cam>)},
		/* 32 — the messages keep coming */
		{a: 87.52, b: 89.86, f: (t, lt) => (<Cam fx={540} fy={960} z={L(1.15, 1.3, k(lt, 0, 2.3))}>
			<PhoneDesk t={t} s={{kind: 'group', n: L(3, 8, k(lt, 0, 2.2))}} buzz={Math.sin(lt * 8) > 0.5 ? 1 : 0} wood="#7a6a52" />
			<AGrade m="e2" /><AGrade m="e3" a={0.25} />
		</Cam>)},
		/* 33 — Aseel notices that something has changed */
		{a: 89.86, b: 91.68, f: (t, lt) => (<Cam fx={540} fy={L(860, 820, k(lt, 0, 1.8))} z={1.9}>
			<ARoom t={t} m="e2" />
			<Z id="a33" who="aseel" t={t} x={540} y={1640} armR={[10, -125]} armsFront itemR={<PhoneS />} mouth={lt > 0.6 ? 'flat' : 'soft'} brows={L(0, -0.55, k(lt, 0.3, 1.2))} look={[0.2, 0.55]} seed={2} />
			<AGrade m="e2" /><AGrade m="e3" a={0.2} />
		</Cam>)},
		/* 34 — the whole family, standing apart */
		{a: 91.68, b: 95.0, f: (t, lt) => (<Cam fx={540} fy={1040} z={L(1.0, 1.08, k(lt, 0, 3.3))}>
			<rect x={-1500} y={-1000} width={4080} height={4000} fill="#b9b6a2" />
			<ellipse cx={540} cy={700} rx={700} ry={500} fill="#fff8e8" opacity={0.6} filter="url(#soft)" />
			{(['uncle', 'aunt', 'granny', 'suha', 'cousin', 'sDad'] as const).map((w, i) => <Sil key={w} id={'sl' + i} who={w} t={t} x={60 + i * 192} y={1500 + (i % 2) * 40} s={0.82} look={[0, 0.1]} seed={20 + i} c="#3a3a40" />)}
			<rect x={-1500} y={1500} width={4080} height={600} fill="#8a8774" opacity={0.6} />
			<AGrade m="e2" /><AGrade m="e3" a={0.3} />
		</Cam>)},
		/* 35 — before she has said a single word: push-in, black */
		{a: 95.0, b: 98.58, f: (t, lt) => (<Cam fx={540} fy={L(760, 720, k(lt, 0, 3.5))} z={L(2.4, 3.1, k(lt, 0, 3.5))}>
			<ARoom t={t} m="e2" />
			<Z id="a35" who="aseel" t={t} x={540} y={1640} mouth="flat" brows={-0.6} pale={0.25} lid={0.15} look={[0, 0.1]} seed={2} />
			<AGrade m="e2" /><AGrade m="e3" a={0.3} /><Dark a={k(lt, 1.5, 3.5) * 0.3} />
		</Cam>)},
	];
	return <AEp ep={1} shots={S} title={['أسيل وسُهى', 'الحلقة ٢ · الدعوة اللي غيّرت كلشي']} titleAt={[0.3, 3.1]} noText={noText} land={land} vig={(t) => 0.5 + k(t, 85, 97) * 0.25} />;
};
