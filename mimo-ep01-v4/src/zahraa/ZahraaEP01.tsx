// «زهراء» — الحلقة 1 (92.6 s). The mother is alive at the end: no empty bed, no funeral.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {useFonts, Cam} from '../lastcall/LastCallEP01';
import {Z} from './Rig';
import {SetDefs, LivingRoom, Kitchen, Bedroom, BedFront, WindowRoom, Dust, Mood} from './Sets';
import {Captions, Title, Grade, Vig, Paper, Shots, Shot, k, L, Plate, Tray, Glass, Spoon, Broom, Cloth, Ball, Comb, Book, Chair, Pillows, WashClose, HoldClose, MOM_H, TEEN_H, FreeArm, LandFrame, FadeBlack} from './Common';

export const ZE1_FRAMES = 2778;

export const CAP1: [number, number, string][] = [
	[0.1, 4.44, 'لو زهراء تگدر ترجع بالزمن، ما راح تختار أسعد يوم بحياتها'],
	[4.44, 8.08, 'بالعكس… راح تختار واحد من أصعب أيامها'],
	[8.08, 9.6, 'بس ليش؟'],
	[9.86, 12.62, 'زهراء چانت البنت الوحيدة بين ثلاث إخوان'],
	[12.62, 15.58, 'ومن چانت صغيرة، چانت تحس بالوحدة'],
	[15.58, 18.48, 'بس چان أكو شخص يعوضها عن هذا الشعور'],
	[18.48, 19.26, 'أمها'],
	[19.26, 21.06, 'چانت مدللة أمها'],
	[21.06, 25.0, 'وأمها تخاف عليها وتدير بالها على كل تفاصيل حياتها'],
	[25.0, 28.66, 'بس زهراء چانت تعتبر كل هذا الاهتمام شي طبيعي'],
	[28.66, 31.52, 'وما چانت تفكر شگد أمها تتعب على مودها'],
	[31.52, 35.44, 'وأحياناً من الضوجة چانت تحچي وياها بعصبية'],
	[35.44, 38.3, 'بدون ما تنتبه إن كلامها ممكن يجرحها'],
	[38.3, 41.6, 'إلى أن إجا يوم تغيرت بيه الأدوار'],
	[41.6, 43.28, 'أم زهراء مرضت'],
	[43.28, 46.44, 'والبنت اللي طول عمرها متعودة أمها تداريها'],
	[46.44, 48.36, 'صار لازم هي تداري أمها'],
	[48.36, 53.28, 'رغم صغر عمرها، بدت تطبخ وتنظف البيت وتهتم بأمها'],
	[53.28, 55.18, 'ومع كل شغلة تسويها'],
	[55.18, 58.38, 'چانت تكتشف شگد أمها چانت تتعب على مودهم'],
	[58.38, 60.44, 'ولأول مرة بحياتها'],
	[60.44, 63.5, 'فهمت إن أمها مو بس إنسانة تداري الكل'],
	[63.5, 66.26, 'وإنما هي هم تحتاج أحد يداريها'],
	[66.26, 72.28, 'وبدت تحاول تردلها ولو جزء بسيط من كل الحب والاهتمام اللي عطتها إياه'],
	[72.28, 77.48, 'بس زهراء ما چانت تدري إن الحياة مخبيتلها شي راح يغير حياتها كلها'],
	[77.48, 81.96, 'وإن كل أحلامها وأمنياتها راح تنختصر بأمنية وحدة'],
	[81.96, 85.1, 'أمنية تتمنى تتحقق ولو للحظة'],
	[85.1, 88.0, 'بس يا ترى شنو اللي صار لزهراء؟'],
	[88.0, 92.4, 'وليش صارت تتمنى ترجع لأصعب أيام حياتها بدل أسعدها؟'],
];

/* grade per mood: warm = honey, mem = gold bloom, ill = muted olive-grey, night = blue */
export const MoodGrade: React.FC<{m: Mood; a?: number}> = ({m, a = 1}) => {
	if (m === 'warm') return <><Grade c="#ffcf8a" a={0.16 * a} mode="soft-light" /><Grade c="#fff0d0" a={0.06 * a} mode="screen" /></>;
	if (m === 'mem') return <><Grade c="#ffc46a" a={0.26 * a} mode="soft-light" /><Grade c="#fff2c8" a={0.14 * a} mode="screen" /></>;
	if (m === 'ill') return <><Grade c="#8f8f74" a={0.2 * a} mode="color" /><Grade c="#cfc6ae" a={0.1 * a} mode="multiply" /></>;
	if (m === 'loss') return <><Grade c="#6f8aa6" a={0.26 * a} mode="color" /><Grade c="#c9d6e2" a={0.12 * a} mode="multiply" /></>;
	return <><Grade c="#4a5a8a" a={0.3 * a} mode="multiply" /></>;
};

/* reusable two-shot of mother propped in bed */
export const MomInBed: React.FC<{t: number; m: Mood; id: string; pale?: number; lid?: number; mouth?: 'soft' | 'smile' | 'sad' | 'flat' | 'open' | 'talk'; look?: [number, number]; armR?: [number, number]; armL?: [number, number]; itemR?: React.ReactNode; itemL?: React.ReactNode; talk?: number; blink?: number; tilt?: number; reachR?: [number, number]; armsFront?: boolean}> = ({t, m, id, pale = 0.6, lid = 0.25, mouth = 'soft', look = [0, 0.2], armR = [12, -78], armL = [12, -78], itemR, itemL, talk, blink, tilt = -4, reachR, armsFront}) => (<>
	<Pillows m={m} />
	<Z id={id} who="mom" t={t} x={540} y={1560} sit="chair" legsOff pale={pale} lid={lid} mouth={mouth} look={look} armR={armR} armL={armL} itemR={itemR} itemL={itemL} talk={talk} blink={blink} tilt={tilt} reachR={reachR} armsFront={armsFront} breathe={0.7} seed={3} />
</>);

const ballPos = (t: number, ax: number, bx: number, y: number) => {
	const P = 1.15, n = Math.floor(t / P), f = (t / P) % 1;
	const from = n % 2 ? bx : ax, to = n % 2 ? ax : bx;
	return [L(from, to, f), y - Math.sin(f * Math.PI) * 230] as const;
};

export const ZahraaEP01: React.FC<{noText?: boolean; land?: boolean}> = ({noText, land}) => {
	useFonts();
	const t = useCurrentFrame() / 30;
	const S: Shot[] = [
		/* 0 — adult Zahraa at the window, today */
		{a: 0, b: 4.44, f: (t, lt) => (<Cam fx={540} fy={L(960, 760, k(lt, 0, 4.4))} z={L(1, 1.22, k(lt, 0, 4.4))}>
			<WindowRoom t={t} m="loss" />
			<Z id="a0" who="zAdult" t={t} x={330} y={1470} look={[0.9, -0.35]} turn={0.6} mouth="flat" lid={0.2} armL={[150, -20]} handL={-30} />
			<MoodGrade m="loss" a={0.6} /><Grade c="#ffe2b0" a={0.12} mode="screen" />
		</Cam>)},
		/* 1 — dust carries us into the memory */
		{a: 4.44, b: 8.08, x: 0.25, f: (t, lt) => (<>
			<Cam fx={L(650, 560, k(lt, 0, 3.6))} fy={L(700, 1100, k(lt, 0, 3.6))} z={L(1.9, 1.05, k(lt, 0.2, 3.6))}>
				<g opacity={1 - k(lt, 0.8, 2.4)}><WindowRoom t={t} m="loss" /><Z id="a1" who="zAdult" t={t} x={330} y={1470} look={[0.9, -0.35]} turn={0.6} mouth="flat" blink={k(lt, 0.4, 0.9)} armL={[150, -20]} handL={-30} /><MoodGrade m="loss" a={0.6} /></g>
				<g opacity={k(lt, 0.8, 2.4)}><LivingRoom t={t} m="mem" /><Z id="k1" who="zKid" t={t} x={300} y={1330} sit="floor" armL={[-24, -118]} armR={[-24, -118]} look={[0.7, 0.2]} mouth="flat" /><MoodGrade m="mem" /></g>
			</Cam>
			<g opacity={Math.sin(k(lt, 0.3, 3.0) * Math.PI)}><Dust t={t * 1.6} x={0} y={0} w={1080} h={1920} n={90} c="#fff2c8" a={0.95} /><rect x={-1500} y={-500} width={4080} height={2900} fill="#fff4d8" opacity={0.35 * Math.sin(k(lt, 0.5, 2.6) * Math.PI)} /></g>
		</>)},
		/* 2 — «بس ليش؟» adult face close-up + title */
		{a: 8.08, b: 9.86, f: (t, lt) => (<Cam fx={330} fy={L(600, 585, k(lt, 0, 1.8))} z={2.7}>
			<WindowRoom t={t} m="loss" />
			<Z id="a2" who="zAdult" t={t} x={330} y={1470} look={[-0.1, 0.1]} turn={0.2} mouth="flat" brows={-0.5} lid={0.15} armL={[150, -20]} handL={-30} />
			<MoodGrade m="loss" a={0.6} /><Grade c="#ffe2b0" a={0.12} mode="screen" />
		</Cam>)},
		/* 3 — lonely girl, three brothers playing */
		{a: 9.86, b: 15.58, f: (t, lt) => {
			const [bx, by] = ballPos(lt, 640, 940, 1560);
			const cz = L(1, 1.55, k(lt, 2.8, 5.6));
			return (<Cam fx={L(540, 330, k(lt, 2.8, 5.6))} fy={L(960, 1050, k(lt, 2.8, 5.6))} z={cz}>
				<LivingRoom t={t} m="warm" />
				<Z id="k3" who="zKid" t={t} x={300} y={1330} sit="floor" armL={[-24, -118]} armR={[-24, -118]} look={[0.8, 0.25]} mouth={lt > 2.8 ? 'sad' : 'flat'} brows={lt > 2.8 ? -0.6 : -0.2} tilt={-4} />
				<Z id="b3" who="b3" t={t} x={800} y={1600} s={0.82} mouth="grin" armL={[50 + Math.sin(t * 9) * 30, -60]} armR={[50 - Math.sin(t * 9) * 30, -60]} look={[-0.3, -0.3]} seed={7} />
				<Z id="b1" who="b1" t={t} x={980} y={1770} s={0.9} mouth="grin" armL={[70, -50]} armR={[25, -30]} look={[-0.8, -0.4]} seed={2} />
				<Z id="b2" who="b2" t={t} x={600} y={1800} s={0.9} mouth="smile" armR={[70, -50]} armL={[30, -40]} look={[0.8, -0.4]} seed={5} />
				<g transform={`translate(${bx},${by})`}><Ball r={30} /></g>
				<MoodGrade m="warm" />
			</Cam>);
		}},
		/* 4 — mother comes, sits beside her, arm around her */
		{a: 15.58, b: 21.06, f: (t, lt) => {
			const wk = k(lt, 0, 2.2), sitA = k(lt, 2.1, 2.9);
			const mx = L(1250, 520, wk), my = L(1450, 1330, sitA);
			const hug = k(lt, 2.8, 3.6);
			return (<Cam fx={L(600, 420, k(lt, 2.6, 5.4))} fy={L(960, 1000, k(lt, 2.6, 5.4))} z={L(1, 1.45, k(lt, 2.6, 5.4))}>
				<LivingRoom t={t} m="warm" />
				<Z id="m4" who="mom" t={t} x={mx} y={my} walk={t * 6.5} walkAmt={1 - k(lt, 1.9, 2.3)} sit="floor" sitAmt={sitA} mouth="smile" look={[-0.8, 0.2]} armR={[L(6, 62, hug), L(-8, 46, hug)]} armL={[L(6, -10, hug), L(-8, -80, hug)]} seed={3} />
				<Z id="k4" who="zKid" t={t} x={300} y={1330} sit="floor" armL={[-24, -118]} armR={[-24, -118]} look={[L(0.8, 0.9, hug), L(0.25, -0.3, hug)]} mouth={lt > 3.4 ? 'smile' : 'sad'} brows={lt > 3.4 ? 0 : -0.5} tilt={L(-4, 9, hug)} blush={hug * 0.6} />
				<MoodGrade m="warm" a={1} /><Grade c="#ffb86a" a={0.14 * k(lt, 2.8, 4.5)} mode="soft-light" />
			</Cam>);
		}},
		/* 5a — breakfast: mother hands her a plate */
		{a: 21.06, b: 23.1, f: (t, lt) => (<Cam fx={540} fy={1000} z={1.15}>
			<Kitchen t={t} m="warm" steam={1} />
			<Z id="m5" who="mom" t={t} x={360} y={1520} mouth="smile" look={[0.8, 0.3]} armL={[L(20, 58, k(lt, 0.2, 1.0)), -40]} itemL={<Plate />} seed={3} />
			<Z id="k5" who="zKid" t={t} x={760} y={1560} mouth="grin" look={[-0.7, -0.4]} armR={[L(10, 45, k(lt, 0.7, 1.3)), -40]} seed={1} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 5b — she combs and ties her hair */
		{a: 23.1, b: 25.0, f: (t, lt) => (<Cam fx={500} fy={L(880, 840, k(lt, 0, 2))} z={1.55}>
			<LivingRoom t={t} m="warm" />
			<Z id="m5b" who="mom" t={t} x={520} y={1330} sit="floor" mouth="smile" look={[0, 0.6]} tilt={6} armL={[48 + Math.sin(t * 5) * 6, -118]} itemL={<g transform="rotate(-20)"><Comb /></g>} armR={[30, -112]} seed={3} />
			<Z id="k5b" who="zKid" t={t} x={520} y={1470} sit="floor" mouth="smile" blink={0.9} armL={[-24, -118]} armR={[-24, -118]} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 6 — older now: mother brings ironed clothes, she takes them without looking */
		{a: 25.0, b: 28.66, f: (t, lt) => {
			const wk = k(lt, 0, 1.5), give = k(lt, 1.6, 2.2), took = lt > 2.45;
			return (<Cam fx={560} fy={960} z={1.12}>
				<LivingRoom t={t} m="warm" />
				<Z id="t6" who="zTeen" t={t} x={330} y={1330} sit="floor" mouth="flat" look={[0, 0.7]} armL={took ? [L(55, 20, k(lt, 2.5, 3.1)), -100] : [L(20, 62, k(lt, 2.0, 2.4)), L(-120, -40, k(lt, 2.0, 2.4))]} armR={[20, -120]} itemR={<Book />} itemL={took ? <g transform="scale(0.6)"><Cloth /></g> : undefined} seed={2} />
				<Z id="m6" who="mom" t={t} x={L(1150, 700, wk)} y={1450} walk={t * 6.5} walkAmt={1 - k(lt, 1.2, 1.6)} mouth={lt > 2.8 ? 'soft' : 'smile'} look={[-0.8, 0.4]} armR={took ? [10, -10] : [L(30, 62, give), L(-90, -40, give)]} itemR={took ? undefined : <g transform="scale(0.6)"><Cloth /></g>} armL={[20, -90]} seed={3} />
				<MoodGrade m="warm" />
			</Cam>);
		}},
		/* 7a — night: mother still working in the kitchen, hand on her back */
		{a: 28.66, b: 30.2, f: (t, lt) => (<Cam fx={760} fy={L(980, 940, k(lt, 0, 1.6))} z={1.3}>
			<Kitchen t={t} m="night" steam={0} />
			<Z id="m7" who="mom" t={t} x={780} y={1520} mouth="flat" lid={0.45} look={[0.3, 0.6]} armL={[25, -70]} armR={[40, -150]} handR={40} tilt={-5} seed={3} />
			<MoodGrade m="night" /><circle cx={820} cy={700} r={420} fill="#ffcf8a" opacity={0.12} filter="url(#soft)" />
		</Cam>)},
		/* 7b — her tired hands at the sink */
		{a: 30.2, b: 31.52, f: (t, lt) => (<Cam fx={540} fy={1200} z={L(1.05, 1.15, k(lt, 0, 1.3))}>
			<WashClose t={t} h={MOM_H} still={0.45} /><MoodGrade m="night" a={0.7} />
		</Cam>)},
		/* 8 — sharp words, she turns away */
		{a: 31.52, b: 35.44, f: (t, lt) => {
			const away = k(lt, 2.3, 2.9);
			return (<Cam fx={L(540, 600, k(lt, 0, 3.9))} fy={900} z={1.25}>
				<LivingRoom t={t} m="warm" />
				<Z id="m8" who="mom" t={t} x={330} y={1470} mouth={lt > 1.2 ? 'soft' : 'smile'} look={[0.8, 0]} armL={[30, -95]} armR={[30, -95]} itemL={<Glass />} brows={lt > 1.2 ? -0.5 : 0} seed={3} />
				<Z id="t8" who="zTeen" t={t} x={L(720, 1010, k(lt, 2.8, 3.9))} y={1470} walk={t * 6.5} walkAmt={k(lt, 2.8, 3.1)} mouth={lt < 2.4 ? 'talk' : 'frown'} talk={lt < 2.4 ? t : 0} brows={0.9} look={[L(-0.8, 0.9, away), L(0, 0.2, away)]} turn={L(-0.3, 0.9, away)} armL={[L(40 + Math.sin(t * 6) * 15, 8, away), L(-70, -8, away)]} armR={[12, -10]} seed={2} />
				<MoodGrade m="warm" a={0.6} /><Grade c="#9a9486" a={0.12} mode="color" />
			</Cam>);
		}},
		/* 9 — close on the mother: her smile fades */
		{a: 35.44, b: 38.3, f: (t, lt) => (<Cam fx={330} fy={L(590, 570, k(lt, 0, 2.8))} z={L(2.5, 2.8, k(lt, 0, 2.8))}>
			<LivingRoom t={t} m="warm" />
			<Z id="m9" who="mom" t={t} x={330} y={1470} mouth={lt > 1.0 ? 'sad' : 'soft'} look={[L(0.8, 0.1, k(lt, 0.8, 1.6)), L(0, 0.7, k(lt, 0.8, 1.6))]} brows={-0.7} lid={k(lt, 1.0, 2.0) * 0.35} armL={[30, -95]} armR={[30, -95]} itemL={<Glass />} seed={3} />
			<MoodGrade m="warm" a={0.5} /><Grade c="#9a9486" a={0.18} mode="color" />
		</Cam>)},
		/* 10 — the roles change: colour drains, mother in bed */
		{a: 38.3, b: 41.6, f: (t, lt) => {
			const q = k(lt, 0.2, 2.8);
			return (<Cam fx={540} fy={L(960, 1000, q)} z={L(1, 1.12, q)}>
				<g opacity={1 - q}><Bedroom t={t} m="warm" /></g><g opacity={q}><Bedroom t={t} m="ill" /></g>
				<MomInBed t={t} m="ill" id="m10" pale={L(0.1, 0.7, q)} lid={L(0, 0.45, q)} mouth="flat" look={[0, 0.4]}  />
				<BedFront m="ill" />
				<MoodGrade m="warm" a={1 - q} /><MoodGrade m="ill" a={q} />
			</Cam>);
		}},
		/* 11 — «أم زهراء مرضت» */
		{a: 41.6, b: 43.28, f: (t, lt) => (<Cam fx={540} fy={L(880, 860, k(lt, 0, 1.7))} z={2.0}>
			<Bedroom t={t} m="ill" />
			<MomInBed t={t} m="ill" id="m11" pale={0.75} lid={0.55} mouth="flat" look={[0.2, 0.4]} />
			<BedFront m="ill" /><MoodGrade m="ill" />
		</Cam>)},
		/* 12 — she comes to the bedside, worried */
		{a: 43.28, b: 48.36, f: (t, lt) => {
			const wk = k(lt, 0, 2.0);
			return (<Cam fx={L(540, 440, k(lt, 1.5, 5))} fy={L(980, 940, k(lt, 1.5, 5))} z={L(1.0, 1.35, k(lt, 1.5, 5))}>
				<Bedroom t={t} m="ill" />
				<MomInBed t={t} m="ill" id="m12" pale={0.75} lid={0.45} mouth="soft" look={[L(0, -0.8, k(lt, 1.6, 2.4)), 0.2]} />
				<BedFront m="ill" />
				<Z id="t12" who="zTeen" t={t} x={L(-200, 150, wk)} y={1660} walk={t * 6} walkAmt={1 - k(lt, 1.7, 2.1)} mouth="flat" brows={-0.8} look={[0.85, -0.2]} armL={[L(6, 40, k(lt, 2.4, 3.2)), L(-8, -30, k(lt, 2.4, 3.2))]} seed={2} />
				<MoodGrade m="ill" />
			</Cam>);
		}},
		/* 13a — cooking */
		{a: 48.36, b: 50.0, f: (t) => (<Cam fx={20} fy={960} z={1.3}>
			<Kitchen t={t} m="ill" />
			<Z id="t13" who="zTeen" t={t} x={10} y={1560} mouth="flat" brows={-0.3} look={[-0.3, 0.7]} armL={[42 + Math.sin(t * 6) * 8, -98]} itemL={<g transform="rotate(170)"><Spoon /></g>} armR={[30, -70]} seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 13b — dishes */
		{a: 50.0, b: 51.6, f: (t) => (<><WashClose t={t} h={TEEN_H} /><MoodGrade m="ill" /></>)},
		/* 13c — sweeping */
		{a: 51.6, b: 53.28, f: (t, lt) => (<Cam fx={540} fy={960} z={1.05}>
			<LivingRoom t={t} m="ill" />
			<Z id="t13c" who="zTeen" t={t} x={L(780, 560, k(lt, 0, 1.6))} y={1600} mouth="flat" look={[-0.4, 0.8]} armL={[-10 + Math.sin(t * 5) * 14, -60]} armR={[22 + Math.sin(t * 5) * 14, -70]} itemL={<g transform="rotate(-18)"><Broom /></g>} seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 14a — she stops at the sink and looks at her hands */
		{a: 53.28, b: 55.18, f: (t, lt) => (<Cam fx={780} fy={L(900, 860, k(lt, 0, 1.9))} z={1.45}>
			<Kitchen t={t} m="ill" steam={0} />
			<Z id="t14" who="zTeen" t={t} x={780} y={1560} mouth="flat" brows={-0.5} look={[0, 0.9]} armL={[25, L(-70, -110, k(lt, 0.4, 1.2))]} armR={[25, L(-70, -110, k(lt, 0.4, 1.2))]} seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 14b — her hands go still… */
		{a: 55.18, b: 56.7, f: (t, lt) => (<Cam fx={540} fy={1200} z={L(1.0, 1.1, k(lt, 0, 1.5))}><WashClose t={t} h={TEEN_H} still={k(lt, 0, 0.8)} /><MoodGrade m="ill" /></Cam>)},
		/* 14c — …match cut: her mother's hands, golden memory */
		{a: 56.7, b: 58.38, x: 0.6, f: (t, lt) => (<Cam fx={540} fy={1200} z={L(1.1, 1.18, k(lt, 0, 1.7))}><WashClose t={t} h={MOM_H} warm={1} still={0.2} /><MoodGrade m="mem" /><Dust t={t} x={0} y={600} w={1080} h={1200} n={30} c="#fff2c0" a={0.8} /></Cam>)},
		/* 15a — she carries a tray to her mother */
		{a: 58.38, b: 61.4, f: (t, lt) => (<Cam fx={L(380, 480, k(lt, 0, 3))} fy={980} z={1.12}>
			<Bedroom t={t} m="ill" />
			<MomInBed t={t} m="ill" id="m15" pale={0.7} lid={0.35} mouth={lt > 1.8 ? 'smile' : 'soft'} look={[-0.7, 0.1]} />
			<BedFront m="ill" />
			<Z id="t15" who="zTeen" t={t} x={L(-250, 170, k(lt, 0, 2.2))} y={1680} walk={t * 6} walkAmt={1 - k(lt, 1.8, 2.2)} mouth="soft" look={[0.8, 0]} armL={[22, -100]} armR={[22, -100]} itemL={<g transform="translate(-40,0)"><Tray /></g>} armsFront seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 15b — mother sips water from her hand */
		{a: 61.4, b: 63.5, f: (t, lt) => (<Cam fx={380} fy={940} z={1.6}>
			<Bedroom t={t} m="ill" />
			<MomInBed t={t} m="ill" id="m15b" pale={0.7} lid={L(0.3, 0.6, k(lt, 0.6, 1.2))} mouth="soft" look={[-0.2, 0.5]} armsFront reachR={[L(470, 522, k(lt, 0.1, 0.8)), L(1090, 978, k(lt, 0.1, 0.8))]} itemR={<g transform="rotate(-8)"><Glass /></g>} />
			<BedFront m="ill" />
			<Z id="t15b" who="zTeen" t={t} x={250} y={1690} mouth="soft" brows={-0.4} look={[0.8, -0.3]} reachL={[L(470, 515, k(lt, 0.1, 0.8)), L(1120, 1012, k(lt, 0.1, 0.8))]} seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 15c — she tucks the blanket; mother looks at her */
		{a: 63.5, b: 66.26, f: (t, lt) => (<Cam fx={L(430, 470, k(lt, 0, 2.7))} fy={L(940, 900, k(lt, 0, 2.7))} z={L(1.4, 1.6, k(lt, 0, 2.7))}>
			<Bedroom t={t} m="ill" />
			<MomInBed t={t} m="ill" id="m15c" pale={0.65} lid={0.25} mouth="smile" look={[-0.7, 0.1]} tilt={-8} />
			<BedFront m="ill" />
			<Z id="t15c" who="zTeen" t={t} x={260} y={1700} mouth="soft" look={[0.6, 0.6]} armL={[L(55, 70, 0.5 + 0.5 * Math.sin(t * 2.4)), -40]} armR={[30, -60]} seed={2} />
			<MoodGrade m="ill" a={0.85} /><Grade c="#ffd9a0" a={0.08} mode="soft-light" />
		</Cam>)},
		/* 16 — spoon-feeding (mirror of breakfast) */
		{a: 66.26, b: 72.28, f: (t, lt) => {
			const sp = Math.pow(0.5 + 0.5 * Math.sin(lt * 1.6 - 1.4), 1.4);
			return (<Cam fx={L(420, 440, k(lt, 0, 6))} fy={L(1060, 1000, k(lt, 0, 6))} z={L(1.3, 1.6, k(lt, 0, 6))}>
				<Bedroom t={t} m="ill" />
				<MomInBed t={t} m="ill" id="m16" pale={0.6} lid={0.3} mouth={sp > 0.82 ? 'open' : 'smile'} look={[L(-0.6, -0.3, sp), L(0.2, 0.5, sp)]} />
				<BedFront m="ill" />
				<Chair x={210} y={1700} s={1.02} />
				<Z id="t16" who="zTeen" t={t} x={210} y={1700} sit="chair" mouth="smile" look={[L(0.5, 0.9, sp), L(0.5, -0.3, sp)]} reachL={[L(262, 500, sp), L(1290, 980, sp)]} itemL={<g transform={`rotate(${L(60, 35, sp)})`}><Spoon /></g>} reachR={[215, 1310]} itemR={<g transform="scale(0.75)"><Plate food /></g>} armsFront seed={2} />
				<MoodGrade m="ill" a={0.8} /><Grade c="#ffd9a0" a={0.1} mode="soft-light" />
			</Cam>);
		}},
		/* 17a — holding hands by the bed; light lowers */
		{a: 72.28, b: 77.48, f: (t, lt) => (<Cam fx={L(400, 330, k(lt, 0, 5))} fy={L(980, 1080, k(lt, 0, 5))} z={L(1.2, 1.6, k(lt, 0, 5))}>
			<Bedroom t={t} m="ill" lamp={k(lt, 1, 4)} />
			<Chair x={150} y={1700} s={1.02} />
			<MomInBed t={t} m="ill" id="m17" pale={0.65} lid={L(0.3, 0.7, k(lt, 1, 4.5))} mouth="soft" look={[-0.6, 0.3]} armR={[52, -28]} />
			<BedFront m="ill" />
			<Z id="t17" who="zTeen" t={t} x={150} y={1700} sit="chair" mouth="soft" brows={-0.4} look={[0.8, 0.2]} armL={[62, -18]} seed={2} />
			<MoodGrade m="ill" a={1 - k(lt, 2, 5)} /><MoodGrade m="night" a={k(lt, 2, 5) * 0.6} />
			<rect x={-1000} y={-1000} width={3000} height={4000} fill="#000" opacity={k(lt, 2, 5) * 0.15} />
		</Cam>)},
		/* 17b — the joined hands, close */
		{a: 77.48, b: 85.1, f: (t, lt) => (<Cam fx={540} fy={L(1000, 1040, k(lt, 0, 7.6))} z={L(1.0, 1.18, k(lt, 0, 7.6))}>
			<HoldClose t={t} m="ill" /><MoodGrade m="ill" a={1 - k(lt, 2, 7)} /><MoodGrade m="night" a={k(lt, 2, 7) * 0.5} />
		</Cam>)},
		/* 18a — her thoughtful face */
		{a: 85.1, b: 88.0, f: (t, lt) => (<Cam fx={150} fy={L(980, 960, k(lt, 0, 2.9))} z={2.7}>
			<Bedroom t={t} m="ill" lamp={1} />
			<Chair x={150} y={1700} s={1.02} />
			<Z id="t18" who="zTeen" t={t} x={150} y={1700} sit="chair" mouth="flat" brows={-0.6} look={[0.7, 0.1]} lid={0.15} tear={k(lt, 1.2, 2.6)} armL={[62, -18]} seed={2} />
			<MoodGrade m="ill" a={0.5} /><MoodGrade m="night" a={0.5} />
		</Cam>)},
		/* 18b — back to the hands: her mother's thumb moves. Fade to black. */
		{a: 88.0, b: 92.62, f: (t, lt) => (<Cam fx={540} fy={1040} z={L(1.18, 1.26, k(lt, 0, 4.6))}>
			<HoldClose t={t} m="ill" /><MoodGrade m="ill" a={0.5} /><MoodGrade m="night" a={0.5} />
		</Cam>)},
	];
	const fadeOut = k(t, 91.0, 92.4);
	return (<LandFrame land={land}><AbsoluteFill style={{background: '#000', overflow: land ? 'visible' : undefined}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: land ? 'visible' : undefined}}>
			<SetDefs />
			<Shots t={t} list={S} />
			<Vig a={0.45 + k(t, 72, 85) * 0.25} />
			<rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={k(t, 0, 0.001) < 1 ? 0 : 0} />
		</svg>
		<Paper a={0.4} />
		{!noText && <Title t={t} a={8.1} b={9.85} big="زهراء" small="الحلقة ١" y={260} />}
		{!noText && <Captions lines={CAP1} />}
		<FadeBlack o={fadeOut} />
	</AbsoluteFill></LandFrame>);
};
