// «زهراء» — الحلقة 2 (90.28 s). Loss is shown only through symbols: empty bed, folded blanket, quiet light.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts, Cam} from '../lastcall/LastCallEP01';
import {Z, ZWho} from './Rig';
import {SetDefs, LivingRoom, Kitchen, Bedroom, BedFront, WindowRoom, Dust, Mood, PAL} from './Sets';
import {Captions, Title, Grade, Vig, Paper, Shots, Shot, k, L, Spoon, Cloth, Comb, Chair, Pillows, HoldClose, FreeArm, Phone, TeaCup, WashClose, MOM_H, TEEN_H, LandFrame, FadeBlack} from './Common';
import {MoodGrade, MomInBed} from './ZahraaEP01';
import {ZC} from './Rig';

export const ZE2_FRAMES = 2709;

export const CAP2: [number, number, string][] = [
	[0.1, 2.28, 'لو عطوا زهراء فرصة ترجع بالزمن'],
	[2.28, 5.54, 'راح تختار الأيام اللي چانت أمها مريضة بيها'],
	[5.54, 7.78, 'مو لأن هاي الأيام چانت حلوة'],
	[7.78, 10.3, 'بس لأن أمها چانت بعدها موجودة'],
	[10.3, 11.8, 'من مرضت أمها'],
	[11.8, 14.86, 'زهراء بدت تتحمل مسؤوليات أكبر من عمرها'],
	[14.86, 18.4, 'چانت تطبخ وتنظف البيت وتهتم بأمها'],
	[18.4, 19.96, 'وكل يوم چان يمر'],
	[19.96, 22.6, 'چانت تكتشف شگد أمها تعبت على مودها'],
	[22.6, 26.5, 'بدت تفهم قيمة كل التفاصيل اللي چانت تعتبرها عادية'],
	[26.5, 31.76, 'بس للأسف الحياة ما انطتها وقت كافي حتى تعوض أمها عن كل هذا التعب'],
	[31.76, 33.66, 'أم زهراء توفت'],
	[33.66, 36.72, 'والبنت اللي چانت تحس بالوحدة من طفولتها'],
	[36.72, 39.96, 'فقدت الإنسان اللي چان يعوضها عن هذا الشعور'],
	[39.96, 41.4, 'تعبت نفسيتها'],
	[41.4, 45.62, 'وصارت تتمنى لو ترجع الأيام اللي چانت تعيشها بدون ما تعرف قيمتها'],
	[45.62, 46.98, 'تسمع صوت أمها'],
	[46.98, 48.08, 'تگعد يمها'],
	[48.08, 48.98, 'تحضنها'],
	[48.98, 50.54, 'وحتى تسمع عتابها'],
	[50.54, 55.16, 'تخيلوا شلون أبسط التفاصيل ممكن تتحول لأمنيات مستحيلة'],
	[55.16, 57.38, 'ومن حچتلي زهراء قصتها'],
	[57.38, 60.88, 'ما چانت تريد منكم شي غير إنكم تسمعون رسالتها'],
	[60.88, 62.86, 'ديروا بالكم على أمهاتكم'],
	[62.86, 66.18, 'لا تخلون ضغوط الحياة تخليكم تنسون اهتمامهن'],
	[66.18, 69.06, 'ولا تأجلون كلمة حلوة تگدرون تگولوها اليوم'],
	[69.06, 70.58, 'اسألوهن عن يومهن'],
	[70.58, 71.64, 'اگعدوا يمهن'],
	[71.64, 74.08, 'وساعدوهن حتى لو بأبسط الأشياء'],
	[74.08, 75.76, 'هيه زهراء اليوم'],
	[75.76, 78.84, 'ما تتمنى شي بالدنيا غير إن أمها ترجع'],
	[78.84, 80.2, 'ولو للحظة وحدة'],
	[80.2, 82.76, 'ويمكن إنت من تخلص هذا الفيديو'],
	[82.76, 84.48, 'تگدر تروح وتحضن أمك'],
	[84.48, 87.74, 'الشي اللي بالنسبة إلك يحتاج بس خطوات قليلة'],
	[87.74, 90.1, 'هو أكبر أمنية بحياة زهراء'],
];

/* mother seated on the floor cushion with a child held in front of her; her arms wrap over the child */
const Embrace: React.FC<{t: number; mom: ZWho; kid: ZWho; id: string; m: Mood; wrap: number; kidX?: number; kidWalk?: number; kidSit?: number}> = ({t, mom, kid, id, m, wrap, kidX = 540, kidWalk = 0, kidSit = 1}) => {
	const c = ZC[mom];
	const kidS = kid === 'zKid' ? 1 : 0.86;
	const hx = (a: number, b: number) => L(a, b, wrap);
	return (<>
		<LivingRoom t={t} m={m} />
		<Z id={id + 'm'} who={mom} t={t} x={540} y={1330} sit="floor" mouth="smile" blink={wrap > 0.6 ? 1 : 0} look={[0, 0.5]} tilt={wrap * 6} armL={[6, -8]} armR={[6, -8]} seed={3} />
		<Z id={id + 'k'} who={kid} t={t} x={kidX} y={L(1450, 1470, kidSit)} s={kidS} sit="floor" sitAmt={kidSit} walk={t * 6.5} walkAmt={kidWalk} mouth="smile" blink={wrap > 0.5 ? 1 : 0} tilt={-wrap * 8} look={[0, -0.6]} armL={[L(6, 40, wrap), L(-8, -100, wrap)]} armR={[L(6, 40, wrap), L(-8, -100, wrap)]} seed={1} />
		{wrap > 0.02 && <g opacity={k(wrap, 0, 0.3)}>
			<FreeArm pts={[[610, 985], [hx(660, 700), hx(1120, 1130)], [hx(640, 520), hx(1200, 1200)]]} sleeve={c.topS} skin={c.skinS} r={21} />
			<FreeArm pts={[[470, 985], [hx(420, 380), hx(1120, 1120)], [hx(440, 580), hx(1200, 1230)]]} sleeve={c.top} skin={c.skin} r={21} />
		</g>}
	</>);
};
/* the adult Zahraa at her window — the frame the whole story is told from */
const Adult: React.FC<{t: number; id: string; look?: [number, number]; turn?: number; blink?: number; mouth?: 'flat' | 'soft' | 'smile' | 'sad'; m?: Mood; tear?: number}> = ({t, id, look = [0.9, -0.35], turn = 0.6, blink, mouth = 'flat', m = 'loss', tear = 0}) => (<>
	<WindowRoom t={t} m={m} />
	<Z id={id} who="zAdult" t={t} x={330} y={1470} look={look} turn={turn} mouth={mouth} lid={0.2} blink={blink} tear={tear} armL={[150, -20]} handL={-30} />
	<MoodGrade m={m} a={0.6} /><Grade c="#ffe2b0" a={0.12} mode="screen" />
</>);

export const ZahraaEP02: React.FC<{noText?: boolean; land?: boolean; yt?: boolean}> = ({noText, land, yt}) => {
	useFonts();
	const t = useCurrentFrame() / 30;
	const S: Shot[] = [
		/* 0 — the same hands that closed EP1 */
		{a: 0, b: 5.54, f: (t, lt) => (<Cam fx={540} fy={1040} z={L(1.26, 1.12, k(lt, 0, 5.5))}>
			<HoldClose t={t} m="ill" /><MoodGrade m="ill" a={0.6} /><MoodGrade m="night" a={0.4 * (1 - k(lt, 0, 4))} />
		</Cam>)},
		/* 1 — pull back: the two of them, mother still here */
		{a: 5.54, b: 10.3, x: 0.6, f: (t, lt) => (<Cam fx={L(330, 420, k(lt, 0, 4.7))} fy={L(1080, 980, k(lt, 0, 4.7))} z={L(1.7, 1.15, k(lt, 0, 4.7))}>
			<Bedroom t={t} m="ill" />
			<Chair x={150} y={1700} s={1.02} />
			<MomInBed t={t} m="ill" id="m1" pale={0.65} lid={0.3} mouth="smile" look={[-0.6, 0.3]} armR={[52, -28]} />
			<BedFront m="ill" />
			<Z id="t1" who="zTeen" t={t} x={150} y={1700} sit="chair" mouth="soft" look={[0.8, 0.2]} armL={[62, -18]} seed={2} />
			<MoodGrade m="ill" /><Grade c="#ffd9a0" a={0.08} mode="soft-light" />
		</Cam>)},
		/* 2 — cooking, too young for it */
		{a: 10.3, b: 14.86, f: (t, lt) => (<Cam fx={L(0, 60, k(lt, 0, 4.5))} fy={L(1000, 940, k(lt, 0, 4.5))} z={L(1.2, 1.45, k(lt, 0, 4.5))}>
			<Kitchen t={t} m="ill" />
			<Z id="t2" who="zTeen" t={t} x={10} y={1560} mouth="flat" brows={-0.3} look={[-0.3, 0.7]} armL={[42 + Math.sin(t * 6) * 8, -98]} itemL={<g transform="rotate(170)"><Spoon /></g>} armR={[30, -70]} seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 3 — washing, then at the bedside fixing the pillow */
		{a: 14.86, b: 16.6, f: (t) => (<><WashClose t={t} h={TEEN_H} /><MoodGrade m="ill" /></>)},
		{a: 16.6, b: 18.4, f: (t, lt) => (<Cam fx={440} fy={960} z={1.35}>
			<Bedroom t={t} m="ill" />
			<MomInBed t={t} m="ill" id="m3" pale={0.65} lid={0.35} mouth="soft" look={[-0.4, 0]} tilt={6} />
			<BedFront m="ill" />
			<Z id="t3" who="zTeen" t={t} x={300} y={1700} mouth="soft" look={[0.7, 0.2]} armL={[L(80, 110, 0.5 + 0.5 * Math.sin(lt * 3)), -50]} armR={[40, -60]} seed={2} />
			<MoodGrade m="ill" />
		</Cam>)},
		/* 4 — days pass: light comes and goes at the window */
		{a: 18.4, b: 22.6, f: (t, lt) => {
			const q = 0.5 - 0.5 * Math.cos(lt * 1.5 * Math.PI);
			return (<Cam fx={300} fy={L(980, 940, k(lt, 0, 4))} z={1.2}>
				<g opacity={1 - q}><Bedroom t={t} m="ill" /></g><g opacity={q}><Bedroom t={t} m="night" lamp={1} /></g>
				<Chair x={150} y={1700} s={1.02} />
				<MomInBed t={t} m="ill" id="m4" pale={0.7} lid={0.85} mouth="flat" look={[0, 0.5]} />
				<BedFront m="ill" />
				<Z id="t4" who="zTeen" t={t} x={150} y={1700} sit="chair" mouth="flat" lid={0.4 + q * 0.5} tilt={q * 10} look={[0.6, 0.5]} armL={[62, -18]} seed={2} />
				<MoodGrade m="ill" a={1 - q} /><MoodGrade m="night" a={q * 0.8} />
			</Cam>);
		}},
		/* 5 — folding her mother's clothes; the details she never noticed */
		{a: 22.6, b: 26.5, f: (t, lt) => (<Cam fx={L(560, 540, k(lt, 0, 3.9))} fy={L(980, 900, k(lt, 0, 3.9))} z={L(1.3, 1.7, k(lt, 0, 3.9))}>
			<LivingRoom t={t} m="ill" />
			<Z id="t5" who="zTeen" t={t} x={540} y={1330} sit="floor" mouth="flat" brows={-0.4} look={[0, 0.8]} armL={[24, -112]} armR={[24, -112]} itemL={<g transform="translate(-60,10) scale(0.9)"><Cloth /></g>} seed={2} />
			<g transform="translate(820,1320)"><g transform="scale(0.9)"><Cloth /></g><g transform="translate(0,-40) scale(0.9)"><Cloth /></g></g>
			<MoodGrade m="ill" />
		</Cam>)},
		/* 6 — night lamp; light lowers, the music thins */
		{a: 26.5, b: 31.76, x: 0.6, f: (t, lt) => (<Cam fx={L(420, 470, k(lt, 0, 5.2))} fy={L(980, 940, k(lt, 0, 5.2))} z={L(1.2, 1.45, k(lt, 0, 5.2))}>
			<Bedroom t={t} m="night" lamp={L(1, 0.25, k(lt, 1, 5))} />
			<Chair x={150} y={1700} s={1.02} />
			<MomInBed t={t} m="night" id="m6" pale={0.75} blink={1} mouth="flat" armR={[52, -28]} />
			<BedFront m="night" />
			<Z id="t6" who="zTeen" t={t} x={150} y={1700} sit="chair" mouth="flat" blink={1} tilt={12} armL={[62, -18]} seed={2} />
			<MoodGrade m="night" a={0.8} />
			<rect x={-1000} y={-1000} width={3000} height={4000} fill="#05060c" opacity={k(lt, 1.5, 5.2) * 0.55} />
		</Cam>)},
		/* 7 — morning: the bed is made and empty, the blanket folded */
		{a: 31.76, b: 36.72, x: 1.0, f: (t, lt) => (<Cam fx={540} fy={L(1000, 1080, k(lt, 0, 5))} z={L(1.05, 1.2, k(lt, 0, 5))}>
			<Bedroom t={t} m="loss" />
			<Pillows m="loss" />
			<BedFront m="loss" empty folded />
			<MoodGrade m="loss" />
		</Cam>)},
		/* 8 — alone on the cushions; the place beside her is empty */
		{a: 36.72, b: 39.96, f: (t, lt) => (<Cam fx={L(540, 430, k(lt, 0, 3.2))} fy={L(960, 1020, k(lt, 0, 3.2))} z={L(1.0, 1.3, k(lt, 0, 3.2))}>
			<LivingRoom t={t} m="loss" />
			<Z id="t8" who="zTeen" t={t} x={300} y={1330} sit="floor" mouth="sad" brows={-0.7} lid={0.3} look={[0.6, 0.5]} armL={[-24, -118]} armR={[-24, -118]} seed={2} />
			<ellipse cx={540} cy={1300} rx={110} ry={20} fill={PAL.loss.cush} opacity={0.6} />
			<MoodGrade m="loss" />
		</Cam>)},
		/* 9 — close: breathing, holding it in */
		{a: 39.96, b: 45.62, f: (t, lt) => (<Cam fx={300} fy={L(930, 900, k(lt, 0, 5.6))} z={L(2.6, 2.9, k(lt, 0, 5.6))}>
			<LivingRoom t={t} m="loss" />
			<Z id="t9" who="zTeen" t={t} x={300} y={1330} sit="floor" mouth="sad" brows={-0.8} lid={0.35} look={[0.2, 0.6]} tear={k(lt, 1.5, 4)} breathe={1.6} armL={[-24, -118]} armR={[-24, -118]} seed={2} />
			<MoodGrade m="loss" />
		</Cam>)},
		/* 10a — memory: her mother's voice */
		{a: 45.62, b: 46.98, x: 0.5, f: (t, lt) => (<Cam fx={540} fy={L(600, 580, k(lt, 0, 1.4))} z={2.4}>
			<LivingRoom t={t} m="mem" />
			<Z id="mm1" who="mom" t={t} x={540} y={1470} mouth="talk" talk={t} look={[0, 0.1]} seed={3} />
			<MoodGrade m="mem" /><Dust t={t} x={0} y={0} w={1080} h={1920} n={40} c="#fff2c0" a={0.8} />
		</Cam>)},
		/* 10b — memory: sitting beside her */
		{a: 46.98, b: 48.08, f: (t) => (<Cam fx={420} fy={1000} z={1.45}>
			<LivingRoom t={t} m="mem" />
			<Z id="mm2" who="mom" t={t} x={520} y={1330} sit="floor" mouth="smile" look={[-0.8, 0.2]} armR={[62, 46]} seed={3} />
			<Z id="km2" who="zKid" t={t} x={300} y={1330} sit="floor" armL={[-24, -118]} armR={[-24, -118]} look={[0.9, -0.3]} mouth="smile" tilt={9} blush={0.6} />
			<MoodGrade m="mem" />
		</Cam>)},
		/* 10c — memory: the embrace */
		{a: 48.08, b: 48.98, f: (t, lt) => (<Cam fx={540} fy={1000} z={1.5}><Embrace t={t} mom="mom" kid="zKid" id="e10" m="mem" wrap={k(lt, 0, 0.5)} /><MoodGrade m="mem" /></Cam>)},
		/* 10d — memory: even her gentle scolding */
		{a: 48.98, b: 50.54, f: (t, lt) => (<Cam fx={540} fy={L(700, 680, k(lt, 0, 1.5))} z={1.9}>
			<Kitchen t={t} m="mem" />
			<Z id="mm4" who="mom" t={t} x={540} y={1520} mouth="talk" talk={t} brows={0.6} look={[0.3, 0.3]} armL={[40 + Math.sin(t * 7) * 6, -150]} armR={[20, -100]} seed={3} />
			<MoodGrade m="mem" />
		</Cam>)},
		/* 11 — present: she holds her mother's comb */
		{a: 50.54, b: 55.16, x: 0.6, f: (t, lt) => (<Cam fx={L(160, 200, k(lt, 0, 4.6))} fy={L(1100, 1060, k(lt, 0, 4.6))} z={L(1.6, 1.9, k(lt, 0, 4.6))}>
			<Bedroom t={t} m="loss" />
			<Pillows m="loss" />
			<BedFront m="loss" empty folded />
			<Chair x={150} y={1700} s={1.02} />
			<Z id="t11" who="zTeen" t={t} x={150} y={1700} sit="chair" mouth="sad" brows={-0.6} look={[0, 0.8]} armL={[22, -118]} armR={[22, -118]} itemL={<g transform="translate(-50,0)"><Comb /></g>} seed={2} />
			<MoodGrade m="loss" />
		</Cam>)},
		/* 12 — today: Zahraa at the window, then she turns to us */
		{a: 55.16, b: 60.88, f: (t, lt) => {
			const q = k(lt, 2.0, 3.0);
			return (<Cam fx={L(540, 330, k(lt, 0, 5.7))} fy={L(960, 640, k(lt, 0, 5.7))} z={L(1.0, 2.0, k(lt, 0, 5.7))}>
				<Adult t={t} id="a12" look={[L(0.9, 0, q), L(-0.35, 0, q)]} turn={L(0.6, 0, q)} mouth={lt > 3 ? 'soft' : 'flat'} />
			</Cam>);
		}},
		/* 13 — message: a daughter brings her mother tea */
		{a: 60.88, b: 62.86, f: (t, lt) => (<Cam fx={600} fy={980} z={1.25}>
			<LivingRoom t={t} m="warm" />
			<Z id="mb13" who="momB" t={t} x={360} y={1330} sit="floor" mouth="smile" look={[0.8, -0.2]} armL={[L(6, 40, k(lt, 1.2, 1.8)), L(-8, -60, k(lt, 1.2, 1.8))]} seed={4} />
			<Z id="gb13" who="girlB" t={t} x={L(980, 680, k(lt, 0, 1.3))} y={1450} walk={t * 6.5} walkAmt={1 - k(lt, 1.0, 1.3)} mouth="smile" look={[-0.8, 0.4]} armR={[L(20, 50, k(lt, 0.9, 1.6)), -70]} itemR={<TeaCup />} seed={6} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 14 — another daughter puts her phone down and turns to her mother */
		{a: 62.86, b: 66.18, f: (t, lt) => {
			const q = k(lt, 1.2, 2.0);
			return (<Cam fx={L(520, 480, k(lt, 0, 3.3))} fy={980} z={L(1.3, 1.5, k(lt, 0, 3.3))}>
				<LivingRoom t={t} m="warm" />
				<Z id="mc14" who="momC" t={t} x={260} y={1330} sit="floor" mouth={q > 0.6 ? 'smile' : 'soft'} look={[0.8, -0.1]} seed={4} />
				<Z id="gc14" who="girlC" t={t} x={560} y={1330} sit="floor" mouth={q > 0.6 ? 'smile' : 'flat'} look={[L(0, -0.9, q), L(0.8, -0.1, q)]} turn={L(0, -0.5, q)} armL={[L(24, 10, q), L(-120, -20, q)]} armR={[24, -112]} itemL={q < 0.5 ? <Phone /> : undefined} seed={6} />
				{q >= 0.5 && <g transform="translate(700,1340) rotate(80)"><Phone glow={0.3} /></g>}
				<MoodGrade m="warm" />
			</Cam>);
		}},
		/* 15 — a kind word today; the mother's smile */
		{a: 66.18, b: 69.06, f: (t, lt) => (<Cam fx={L(470, 420, k(lt, 0, 2.9))} fy={L(900, 880, k(lt, 0, 2.9))} z={L(1.8, 2.0, k(lt, 0, 2.9))}>
			<LivingRoom t={t} m="warm" />
			<Z id="mb15" who="momB" t={t} x={360} y={1330} sit="floor" mouth={lt > 1.4 ? 'smile' : 'soft'} blush={k(lt, 1.4, 2.2) * 0.6} look={[0.8, -0.2]} armL={[40, -60]} itemL={<TeaCup />} seed={4} />
			<Z id="gb15" who="girlB" t={t} x={610} y={1330} sit="floor" mouth={lt < 1.5 ? 'talk' : 'smile'} talk={lt < 1.5 ? t : 0} look={[-0.8, 0]} seed={6} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 16 — ask about her day, and listen */
		{a: 69.06, b: 70.58, f: (t) => (<Cam fx={420} fy={920} z={1.75}>
			<LivingRoom t={t} m="warm" />
			<Z id="mc16" who="momC" t={t} x={260} y={1330} sit="floor" mouth="talk" talk={t} look={[0.8, -0.1]} armL={[30 + Math.sin(t * 4) * 12, -70]} seed={4} />
			<Z id="gc16" who="girlC" t={t} x={560} y={1330} sit="floor" mouth="smile" look={[-0.9, -0.1]} turn={-0.5} tilt={-6} seed={6} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 17 — sit beside her */
		{a: 70.58, b: 71.64, f: (t, lt) => (<Cam fx={480} fy={1000} z={1.35}>
			<LivingRoom t={t} m="warm" />
			<Z id="mb17" who="momB" t={t} x={360} y={1330} sit="floor" mouth="smile" look={[0.8, 0]} seed={4} />
			<Z id="gb17" who="girlB" t={t} x={560} y={L(1450, 1330, k(lt, 0, 0.6))} sit="floor" sitAmt={k(lt, 0, 0.6)} mouth="smile" look={[-0.8, 0]} tilt={-6 * k(lt, 0.4, 1)} seed={6} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 18 — help her, even with the smallest things */
		{a: 71.64, b: 74.08, f: (t) => (<Cam fx={780} fy={960} z={1.45}>
			<Kitchen t={t} m="warm" steam={0} />
			<Z id="mc18" who="momC" t={t} x={660} y={1560} mouth="smile" look={[0.8, 0]} armL={[30 + Math.sin(t * 5) * 8, -70]} seed={4} />
			<Z id="gc18" who="girlC" t={t} x={900} y={1560} mouth="smile" look={[-0.8, 0.3]} armR={[40, -80]} itemR={<g transform="scale(0.5)"><Cloth /></g>} armL={[20, -60]} seed={6} />
			<MoodGrade m="warm" />
		</Cam>)},
		/* 19 — Zahraa today; the golden memory rises and fades */
		{a: 74.08, b: 80.2, f: (t, lt) => {
			const mem = Math.min(k(lt, 1.0, 2.4), 1 - k(lt, 4.6, 6.0));
			return (<>
				<Cam fx={330} fy={L(700, 640, k(lt, 0, 6))} z={L(1.7, 1.95, k(lt, 0, 6))}>
					<Adult t={t} id="a19" look={[0.9, -0.3]} turn={0.6} blink={k(lt, 3.0, 3.6)} tear={k(lt, 3.6, 5.6)} />
				</Cam>
				<g opacity={mem * 0.62}><Cam fx={540} fy={980} z={1.25}><Embrace t={t} mom="mom" kid="zKid" id="e19" m="mem" wrap={1} /><MoodGrade m="mem" /></Cam></g>
			</>);
		}},
		/* 20 — a door ajar, warm light: a daughter goes to her mother and holds her */
		{a: 80.2, b: 87.74, x: 0.6, f: (t, lt) => {
			const z = L(1.0, 1.9, k(lt, 0, 3.4));
			const walk = 1 - k(lt, 2.6, 3.1), sit = k(lt, 3.0, 3.7), wrap = k(lt, 3.8, 4.8);
			return (<Cam fx={540} fy={L(960, 1000, k(lt, 0, 3.4))} z={z}>
				<clipPath id="door20"><rect x={330} y={520} width={420} height={1060} /></clipPath>
				<g clipPath="url(#door20)"><g transform="translate(540,1050) scale(0.55) translate(-540,-1000)">
					<Embrace t={t} mom="momB" kid="girlB" id="e20" m="warm" wrap={wrap} kidX={L(1100, 540, k(lt, 0.6, 3.0))} kidWalk={walk} kidSit={sit} />
					<MoodGrade m="warm" /><Grade c="#ffcf8a" a={0.18} mode="screen" />
				</g></g>
				<path d="M-1200,-1200 L2300,-1200 L2300,3200 L-1200,3200 Z M330,520 L330,1580 L750,1580 L750,520 Z" fill={PAL.loss.wall} fillRule="evenodd" filter="url(#wc)" />
				<path d="M-1200,-1200 L2300,-1200 L2300,3200 L-1200,3200 Z M330,520 L330,1580 L750,1580 L750,520 Z" fill="#1a2030" opacity={0.45} fillRule="evenodd" />
				<rect x={310} y={500} width={460} height={20} fill="#5a5048" /><rect x={310} y={500} width={20} height={1080} fill="#5a5048" /><rect x={750} y={500} width={20} height={1080} fill="#5a5048" />
				<path d="M750,520 L880,470 L880,1640 L750,1580 Z" fill="#6a5a4e" />
				<path d="M330,1580 L750,1580 L1100,2100 L-100,2100 Z" fill="#ffcf8a" opacity={0.28} filter="url(#soft)" style={{mixBlendMode: 'screen'}} />
			</Cam>);
		}},
		/* 21 — Zahraa closes her eyes. Fade to black. */
		{a: 87.74, b: 90.3, x: 0.6, f: (t, lt) => (<Cam fx={330} fy={L(640, 620, k(lt, 0, 2.5))} z={L(2.0, 2.15, k(lt, 0, 2.5))}>
			<Adult t={t} id="a21" look={[0.9, -0.3]} turn={0.6} blink={k(lt, 0.3, 0.9)} mouth="soft" tear={1} />
		</Cam>)},
	];
	const fadeOut = k(t, 88.9, 90.15);
	return (<LandFrame land={land}><AbsoluteFill style={{background: '#000', overflow: land ? 'visible' : undefined}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: land ? 'visible' : undefined}}>
			<SetDefs />
			<Shots t={t} list={yt ? S.map((s) => (s.a === 26.5 ? {...s, x: 0} : s)) : S} />
			<Vig a={0.45 + k(t, 26, 31) * 0.2 - k(t, 45, 47) * 0.2} />
		</svg>
		<Paper a={0.4} />
		{!noText && !yt && <Title t={t} a={0.6} b={4.6} big="زهراء" small="الحلقة ٢" y={260} />}
		{!noText && <Captions lines={CAP2} />}
		<FadeBlack o={fadeOut} />
	</AbsoluteFill></LandFrame>);
};
