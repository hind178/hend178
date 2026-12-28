// «البنية اللي لعبت وياها» — EP2 «رجعت مرة ثانية». Shots timed to public/bnt/ep2.mp3 (measured pauses).
// No reveal, no supernatural link: the girl only stands, walks and stays silent; the room glimpse is a short, unclear cut.
import React from 'react';
import {HDEp, Shot, Cam, k, L} from '../hd/Kit';
import {Hosp} from '../hd/Sets';
import {Z} from '../zahraa/Rig';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {TitleCard} from '../hdm/Text';
import {Majlis, ARoom} from '../aseel/ASets';
import {Corr, depthS, Front, NightGrade, Car} from './Sets';
import {MomBaby} from './Kit';

const NT = '#3a4a7a';
const CAR_X = -470, CAR_Y = 1520;
/* warm lamp-lit night over a daytime plate: dark window + amber multiply */
const NightIn: React.FC<{a?: number}> = ({a = 1}) => (<>
	<rect x={-2000} y={-2000} width={6000} height={6000} fill="#6a5a7a" opacity={0.22 * a} style={{mixBlendMode: 'multiply'}} />
	<rect x={-2000} y={-2000} width={6000} height={6000} fill="#ffcf8a" opacity={0.08 * a} style={{mixBlendMode: 'screen'}} />
</>);
const MajlisNight: React.FC<{t: number}> = ({t}) => (<g>
	<Majlis t={t} m="e1" noSun />
	<rect x={574} y={314} width={372} height={612} fill="#1c2646" />
	{Array.from({length: 12}).map((_, i) => <circle key={i} cx={600 + ((i * 97) % 330)} cy={340 + ((i * 53) % 260)} r={2} fill="#fff" opacity={0.6} />)}
	<circle cx={-300} cy={700} r={260} fill="#ffd690" opacity={0.18} filter="url(#soft)" /><circle cx={1380} cy={700} r={260} fill="#ffd690" opacity={0.18} filter="url(#soft)" />
</g>);

export const EP2_SHOTS: Shot[] = [
	/* 1 — straight on from EP1: the corridor; she backs a step away from the far figure */
	{a: 0, b: 3.0, f: (t, lt) => <Cam fx={540} fy={1090} z={1.05}>
		<Corr t={t} />
		<Z id="b1g" who="bGirl" t={t} x={470} y={1250} s={depthS(1250)} turn={0.1} look={[0.1, 0]} mouth="flat" breathe={0.3} seed={7} />
		<Z id="b1k" who="bKid" t={t} x={L(640, 680, k(lt, 0.6, 1.6))} y={L(1760, 1800, k(lt, 0.6, 1.6))} s={depthS(L(1760, 1800, k(lt, 0.6, 1.6)))} walkAmt={k(lt, 0.6, 0.8) * (1 - k(lt, 1.4, 1.6))} walkFree walk={lt * 6} turn={-0.1} look={[-0.2, -0.1]} mouth="flat" brows={0.6} seed={1} />
	</Cam>},
	/* 2 — «صرت أريد ألگى أبوي وبس»: close; she turns away from the girl, looking for Dad */
	{a: 3.0, b: 7.0, x: 0, f: (t, lt) => {const g = Math.sin(lt * 1.5);
		return <Cam fx={520} fy={1180} z={2.25}>
			<Corr t={t} />
			<Z id="b2k" who="bKid" t={t} x={520} y={1700} s={0.92} turn={g * 0.55} look={[g * 0.9, -0.1]} mouth={lt > 2.2 ? 'sad' : 'flat'} brows={0.55} seed={1} />
		</Cam>;}},
	/* 3 — «أدور على دكتورة أسألها، وأباوع للممرات…»: a doctor crosses far down the hall; she follows her with her eyes */
	{a: 7.0, b: 10.4, f: (t, lt) => {const w = k(lt, 0, 3.4);
		return <Cam fx={540} fy={1100} z={1.15}>
			<Corr t={t} />
			<Z id="b3d" who="bDoc" t={t} x={L(380, 720, w)} y={1300} s={depthS(1300)} walkAmt={1} turn={0.75} look={[0.8, 0]} mouth="soft" seed={8} />
			<Z id="b3k" who="bKid" t={t} x={560} y={1780} s={depthS(1780)} turn={L(-0.3, 0.4, w)} look={[L(-0.5, 0.6, w), -0.1]} mouth={lt > 0.5 && lt < 1.6 ? 'open' : 'flat'} brows={0.5} armR={[L(6, 30, k(lt, 0.4, 0.8) * (1 - k(lt, 1.6, 2.0))), -30]} seed={1} />
		</Cam>;}},
	/* 4 — «لحد ما شفته»: Dad, by the delivery-room doors */
	{a: 10.4, b: 11.65, x: 0, f: (t) => <Cam fx={640} fy={1060} z={1.5}>
		<Hosp t={t} />
		<Z id="b4d" who="bDad" t={t} x={640} y={1470} s={0.96} turn={-0.2} look={[-0.4, 0]} mouth="soft" brows={0.2} seed={3} />
		<MoodGrade m="warm" a={0.5} />
	</Cam>},
	/* 5 — «ركضت إله، وبديت أحچيله عن اللي صار»: she runs to him and tells him, hands moving; he bends to listen */
	{a: 11.65, b: 14.45, f: (t, lt) => {const run = k(lt, 0, 1.0), talk = lt > 1.0;
		return <Cam fx={820} fy={1080} z={1.25}>
			<Hosp t={t} />
			<Z id="b5d" who="bDad" t={t} x={640} y={1470} s={0.96} turn={L(-0.1, 0.45, run)} look={[L(-0.3, 0.7, run), L(0, 0.45, k(lt, 1.0, 1.4))]} tilt={L(0, 6, k(lt, 1.0, 1.4))} lean={L(0, 8, k(lt, 1.0, 1.4))} mouth="soft" brows={0.3} seed={3} />
			<Z id="b5k" who="bKid" t={t} x={L(1400, 860, run)} y={1490} s={0.96} walkAmt={1 - k(lt, 0.85, 1.05)} turn={-0.6} look={[-0.8, L(0, -0.45, k(lt, 0.9, 1.2))]} mouth={talk ? 'talk' : 'open'} talk={talk ? t : 0} brows={0.55}
				armL={talk ? [24 + Math.sin(lt * 5) * 14, -60 - Math.sin(lt * 4) * 20] : [16, -20]} armR={talk ? [24 + Math.cos(lt * 5) * 14, -60 - Math.cos(lt * 4) * 20] : [16, -20]} seed={1} />
			<MoodGrade m="warm" a={0.5} />
		</Cam>;}},
	/* 6 — «وبعدها طلعت أمي، وصار لازم نرجع»: Mom comes out with the baby, the doctor beside her; they turn to her */
	{a: 14.45, b: 17.3, f: (t, lt) => {const w = k(lt, 0, 1.6);
		return <Cam fx={760} fy={1080} z={1.15}>
			<Hosp t={t} />
			<Z id="b6doc" who="bDoc" t={t} x={330} y={1440} s={0.92} turn={0.3} look={[0.5, 0]} mouth="smile" seed={8} />
			<MomBaby id="b6m" t={t} x={540} y={L(1440, 1480, w)} s={0.95} walkAmt={1 - k(lt, 1.3, 1.6)} walkFree walk={lt * 5} />
			<Z id="b6d" who="bDad" t={t} x={860} y={1480} s={0.96} turn={-0.5} look={[-0.7, 0.2]} mouth="smile" seed={3} />
			<Z id="b6k" who="bKid" t={t} x={1040} y={1500} s={0.96} turn={-0.6} look={[-0.8, -0.1]} mouth={lt > 1.2 ? 'smile' : 'soft'} brows={0.2} seed={1} />
			<MoodGrade m="warm" a={0.5} />
		</Cam>;}},
	/* 7 — «بس خالي مو موجود»: Dad looks around; the uncle's chair is empty */
	{a: 17.3, b: 18.75, f: (t, lt) => <Cam fx={1060} fy={1100} z={1.45}>
		<Hosp t={t} />
		<Z id="b7d" who="bDad" t={t} x={860} y={1480} s={0.96} turn={L(-0.2, 0.6, k(lt, 0.1, 0.7))} look={[L(-0.3, 0.9, k(lt, 0.1, 0.7)), 0]} mouth="soft" brows={0.35} seed={3} />
		<MoodGrade m="warm" a={0.5} />
	</Cam>},
	/* 8 — «أبوي گال: يمكن راح للسيارة»: Dad, closer, to Mom and the girl */
	{a: 18.75, b: 21.0, f: (t, lt) => <Cam fx={760} fy={1010} z={1.75}>
		<Hosp t={t} />
		<MomBaby id="b8m" t={t} x={560} y={1480} s={0.95} />
		<Z id="b8d" who="bDad" t={t} x={860} y={1480} s={0.96} turn={-0.4} look={[-0.6, 0.15]} mouth={lt > 0.6 && lt < 1.9 ? 'talk' : 'soft'} talk={lt > 0.6 && lt < 1.9 ? t : 0} armR={[18, -50]} seed={3} />
		<MoodGrade m="warm" a={0.5} />
	</Cam>},
	/* 9 — «رحنا ندور عليه…»: out through the entrance into the night */
	{a: 21.0, b: 22.35, f: (t, lt) => {const w = k(lt, 0, 1.35);
		return <Cam fx={420} fy={1180} z={1.1}>
			<Front t={t} />
			<Z id="b9d" who="bDad" t={t} x={L(560, 300, w)} y={1440} s={0.78} walkAmt={1} turn={-0.7} look={[-0.8, 0]} mouth="soft" tint={NT} tintA={0.18} seed={3} />
			<MomBaby id="b9m" t={t} x={600} y={L(1340, 1420, w)} s={0.72} walkAmt={1} walkFree walk={lt * 5} tint={NT} tintA={0.18} />
			<Z id="b9k" who="bKid" t={t} x={L(700, 450, w)} y={1500} s={0.8} walkAmt={1} turn={-0.7} look={[-0.8, -0.1]} mouth="flat" brows={0.4} tint={NT} tintA={0.14} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 10a — «وآني كل ما ألتفت…»: by the car; she glances back over her shoulder */
	{a: 22.35, b: 23.9, f: (t, lt) => {const back = k(lt, 0.7, 1.2);
		return <Cam fx={-200} fy={1230} z={1.2}>
			<Front t={t} />
			<Car x={CAR_X} y={CAR_Y} s={0.95} />
			<Z id="bad" who="bDad" t={t} x={-190} y={1560} s={0.84} turn={-0.6} look={[-0.8, 0]} mouth="soft" tint={NT} tintA={0.18} seed={3} />
			<Z id="bak" who="bKid" t={t} x={L(200, 60, k(lt, 0, 0.8))} y={1700} s={0.92} walkAmt={1 - k(lt, 0.6, 0.8)} turn={L(-0.7, 0.85, back)} look={[L(-0.8, 0.95, back), -0.1]} brows={L(0.3, 0.6, back)} mouth="flat" tint={NT} tintA={0.14} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 10b — «أشوف البنية قريبة منّي»: there she is, standing on the plaza behind them — no appearing, just there */
	{a: 23.9, b: 25.4, x: 0, f: (t, lt) => <Cam fx={300} fy={1240} z={1.35}>
		<Front t={t} />
		<Z id="bbg" who="bGirl" t={t} x={360} y={1620} s={0.86} turn={-0.2} look={[-0.4, 0]} mouth="flat" breathe={0.3} tint={NT} tintA={0.12} seed={7} />
		<NightGrade />
	</Cam>},
	/* 11 — «گلت يمكن بعدها تريد تلعب»: she wavers */
	{a: 25.4, b: 27.5, x: 0, f: (t, lt) => <Cam fx={80} fy={1290} z={2.3}>
		<Front t={t} />
		<Car x={CAR_X} y={CAR_Y} s={0.95} />
		<Z id="bck" who="bKid" t={t} x={60} y={1700} s={0.92} turn={0.75} look={[0.9, L(-0.05, 0.2, k(lt, 0.8, 1.6))]} tilt={L(0, 5, k(lt, 0.6, 1.4))} mouth="flat" brows={0.5} tint={NT} tintA={0.12} seed={1} />
		<NightGrade />
	</Cam>},
	/* 12 — «بس آني چنت خايفة، وصحت عليها حتى تبتعد … راحت»: she shouts and waves her away; the girl turns and walks out of frame */
	{a: 27.5, b: 31.8, x: 0, f: (t, lt) => {const shout = lt > 0.9 && lt < 3.0, leave = k(lt, 3.3, 4.3);
		return <Cam fx={240} fy={1260} z={1.3}>
			<Front t={t} />
			<Car x={CAR_X} y={CAR_Y} s={0.95} />
			<Z id="bdg" who="bGirl" t={t} x={L(400, 760, leave)} y={1620} s={0.86} walkAmt={k(lt, 3.3, 3.5)} turn={L(-0.2, 0.75, k(lt, 3.1, 3.4))} look={[L(-0.4, 0.8, k(lt, 3.1, 3.4)), 0]} mouth="flat" breathe={0.3} tint={NT} tintA={0.12} seed={7} />
			<Z id="bdk" who="bKid" t={t} x={60} y={1700} s={0.92} turn={0.7} look={[0.9, -0.05]} mouth={shout ? 'open' : 'flat'} talk={shout ? t * 0.6 : 0} brows={0.75}
				armL={shout ? [L(14, 50, k(lt, 0.9, 1.2)) + Math.sin(lt * 9) * 8, -40] : [12, -16]} armR={[12, -16]} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 13 — «حسبت خلص الموضوع…»: she breathes out */
	{a: 31.8, b: 33.5, x: 0, f: (t, lt) => <Cam fx={80} fy={1290} z={2.3}>
		<Front t={t} />
		<Car x={CAR_X} y={CAR_Y} s={0.95} />
		<Z id="bek" who="bKid" t={t} x={60} y={1700} s={0.92} turn={L(0.6, 0.1, k(lt, 0.3, 1.0))} look={[L(0.8, 0, k(lt, 0.3, 1.0)), 0.25]} mouth="soft" brows={0.25} breathe={1.6} tint={NT} tintA={0.12} seed={1} />
		<NightGrade />
	</Cam>},
	/* 14 — «إلى أن رجعت مرة ثانية. وهالمرة… خالي جان وياها»: she walks back in — beside the uncle, both perfectly ordinary */
	{a: 33.5, b: 37.9, f: (t, lt) => {const w = k(lt, 0, 3.0);
		return <Cam fx={240} fy={1250} z={1.2}>
			<Front t={t} />
			<Car x={CAR_X} y={CAR_Y} s={0.95} />
			<Z id="bfu" who="bUncle" t={t} x={L(980, 560, w)} y={1600} s={0.86} walkAmt={1 - k(lt, 2.8, 3.1)} turn={-0.7} look={[-0.8, 0]} mouth="smile" tint={NT} tintA={0.16} seed={5} />
			<Z id="bfg" who="bGirl" t={t} x={L(820, 400, w)} y={1630} s={0.86} walkAmt={1 - k(lt, 2.8, 3.1)} turn={-0.7} look={[-0.8, 0]} mouth="flat" tint={NT} tintA={0.12} seed={7} />
			<Z id="bfk" who="bKid" t={t} x={40} y={1720} s={0.92} turn={0.7} look={[0.9, -0.05]} mouth="open" brows={0.7} tint={NT} tintA={0.12} seed={1} />
			<NightGrade />
		</Cam>;}},
	/* 15a — «أبوي سألها: بنيتي، وين أهلچ؟»: Dad bends a little and asks */
	{a: 37.9, b: 40.85, x: 0, f: (t, lt) => {const ask = lt > 1.05 && lt < 2.55;
		return <Cam fx={300} fy={1200} z={1.5}>
			<Front t={t} />
			<Z id="bgd" who="bDad" t={t} x={140} y={1600} s={0.86} turn={0.55} look={[0.7, 0.45]} tilt={6} lean={L(0, 10, k(lt, 0.2, 0.8))} mouth={ask ? 'talk' : 'soft'} talk={ask ? t : 0} armR={[14, -40]} tint={NT} tintA={0.16} seed={3} />
			<Z id="bgg" who="bGirl" t={t} x={420} y={1630} s={0.86} turn={-0.3} look={[-0.5, -0.2]} mouth="flat" breathe={0.3} tint={NT} tintA={0.12} seed={7} />
			<Z id="bgu" who="bUncle" t={t} x={600} y={1600} s={0.86} turn={-0.5} look={[-0.7, 0.2]} mouth="soft" tint={NT} tintA={0.16} seed={5} />
			<NightGrade />
		</Cam>;}},
	/* 15b — «ما ردّت»: her face, silent */
	{a: 40.85, b: 41.95, x: 0, f: (t) => <Cam fx={420} fy={1170} z={2.6}>
		<Front t={t} />
		<Z id="bhg" who="bGirl" t={t} x={420} y={1630} s={0.86} turn={-0.2} look={[-0.4, -0.15]} mouth="flat" breathe={0.2} tint={NT} tintA={0.1} seed={7} />
		<NightGrade a={0.8} />
	</Cam>},
	/* 16 — «رجعنا لبيت جدي»: a clean cut to grandpa's sitting room, late at night */
	{a: 41.95, b: 44.95, x: 0, f: (t, lt) => <Cam fx={20} fy={1080} z={0.95}>
		<MajlisNight t={t} />
		<Z id="bi1" who="bGpa" t={t} x={-470} y={1440} s={0.9} sit="floor" turn={0.4} look={[0.6, 0]} mouth="soft" seed={11} />
		<Z id="bi2" who="bGma" t={t} x={-220} y={1440} s={0.9} sit="floor" turn={0.4} look={[0.6, 0]} mouth="soft" seed={12} />
		<Z id="bi3" who="bUncle" t={t} x={260} y={1440} s={0.9} sit="floor" turn={-0.4} look={[-0.5, 0.2]} mouth="soft" seed={5} />
				<Z id="bi5" who="bKid" t={t} x={380} y={1800} s={1.0} sit="floor" turn={L(0.1, -0.2, k(lt, 1, 2))} look={[L(0.2, -0.4, k(lt, 1, 2)), -0.1]} mouth="flat" brows={0.4} seed={1} />
		<NightIn />
	</Cam>},
	/* 17a — «حتى نظرات الموجودين لخالي…»: grandma's glance toward the uncle */
	{a: 44.95, b: 46.4, x: 0, f: (t, lt) => <Cam fx={-330} fy={1100} z={2.0}>
		<MajlisNight t={t} />
		<Z id="bj1" who="bGpa" t={t} x={-470} y={1440} s={0.9} sit="floor" turn={L(0.2, 0.5, k(lt, 0.2, 0.8))} look={[L(0.2, 0.9, k(lt, 0.2, 0.8)), 0]} mouth="flat" brows={0.3} seed={11} />
		<Z id="bj2" who="bGma" t={t} x={-220} y={1440} s={0.9} sit="floor" turn={0.5} look={[0.9, 0]} mouth="flat" brows={0.35} seed={12} />
		<NightIn />
	</Cam>},
	/* 17b — the uncle, quiet, eyes down — an ordinary tired man */
	{a: 46.4, b: 47.9, x: 0, f: (t, lt) => <Cam fx={270} fy={1100} z={2.2}>
		<MajlisNight t={t} />
		<Z id="bk3" who="bUncle" t={t} x={260} y={1440} s={0.9} sit="floor" turn={-0.2} look={[-0.2, 0.55]} mouth="flat" seed={5} />
				<NightIn />
	</Cam>},
	/* 17c — «وما فهمت ليش»: her, looking from one to the other */
	{a: 47.9, b: 50.5, x: 0, f: (t, lt) => {const g = Math.sin(lt * 1.8);
		return <Cam fx={380} fy={1310} z={2.2}>
			<MajlisNight t={t} />
			<Z id="blk" who="bKid" t={t} x={380} y={1800} s={1.0} sit="floor" turn={g * 0.4} look={[g * 0.8, -0.15]} mouth="flat" brows={0.5} seed={1} />
			<NightIn />
		</Cam>;}},
	/* 18 — «رحت للغرفة، ولمحت حركة بطرف عيني. التفت…»: the bedroom at night; a soft shadow slides across the wall; she turns */
	{a: 50.5, b: 54.55, x: 0, f: (t, lt) => {const sx = L(1500, -300, k(lt, 1.2, 2.6)), turn = k(lt, 3.1, 3.5);
		return <Cam fx={420} fy={1150} z={1.1}>
			<ARoom t={t} m="nt" />
			<ellipse cx={sx} cy={820} rx={170} ry={420} fill="#14142a" opacity={0.28 * k(lt, 1.0, 1.4) * (1 - k(lt, 2.4, 2.8))} filter="url(#soft)" />
			<Z id="bmk" who="bKid" t={t} x={260} y={1720} s={1.0} sit="floor" turn={L(-0.3, 0.7, turn)} look={[L(-0.5, 0.95, turn), L(0.3, -0.05, turn)]} mouth={turn > 0.5 ? 'open' : 'flat'} brows={L(0.3, 0.7, k(lt, 1.6, 2.2))} tint="#3a3a6a" tintA={0.12} seed={1} />
		</Cam>;}},
	/* 19a — «خُيّل إليّ إن البنية گدامي»: a brief, unclear glimpse by the window — as she remembers it */
	{a: 54.55, b: 55.5, x: 0, f: (t, lt) => <Cam fx={820} fy={1120} z={1.4}>
		<ARoom t={t} m="nt" />
		<g opacity={0.92} filter="url(#soft)"><Z id="bng" who="bGirl" t={t} x={820} y={1520} s={0.9} turn={-0.2} look={[-0.5, 0]} mouth="flat" noBlink tint="#3a3a6a" tintA={0.35} seed={7} /></g>
	</Cam>},
	/* 19b — her, terrified */
	{a: 55.5, b: 56.5, x: 0, f: (t) => <Cam fx={270} fy={1390} z={2.4}>
		<ARoom t={t} m="nt" />
		<Z id="bok" who="bKid" t={t} x={260} y={1720} s={1.0} sit="floor" turn={0.7} look={[0.95, -0.1]} mouth="open" brows={0.9} lid={-0.2} tint="#3a3a6a" tintA={0.12} seed={1} />
	</Cam>},
	/* 19c — the same corner: nobody there */
	{a: 56.5, b: 57.65, x: 0, f: (t) => <Cam fx={820} fy={1120} z={1.4}>
		<ARoom t={t} m="nt" />
	</Cam>},
	/* 20 — «صرت أصيح … وظلّيت أنتظر الصبح وأردد…»: curled up on the floor; slowly, dawn comes through the window */
	{a: 57.65, b: 64.5, f: (t, lt) => {const dawn = k(lt, 2.5, 6.8), cry = lt < 2.3, whisper = lt > 4.8 && lt < 6.5;
		return <Cam fx={420} fy={L(1200, 1260, k(lt, 0, 6.8))} z={L(1.25, 1.45, k(lt, 0, 6.8))}>
			<ARoom t={t} m="nt" />
			<g opacity={dawn}><ARoom t={t} m="e1" /><rect x={-2000} y={-2000} width={6000} height={6000} fill="#ffb98a" opacity={0.16} style={{mixBlendMode: 'multiply'}} /></g>
			<Z id="bpk" who="bKid" t={t} x={260} y={1720} s={1.0} sit="floor" turn={0.2} look={[0.3, cry ? -0.1 : 0.35]} mouth={cry ? 'open' : whisper ? 'talk' : 'sad'} talk={cry ? t * 0.7 : whisper ? t * 0.6 : 0} brows={0.8} tear={cry ? 0.6 : 0.4}
 tint="#3a3a6a" tintA={0.12 * (1 - dawn)} seed={1} />
		</Cam>;}},
	/* 21 — «لهسه، ما عندي تفسير أكيد للي صار…»: morning light on her tired face */
	{a: 64.5, b: 70.95, f: (t, lt) => <Cam fx={270} fy={L(1400, 1390, k(lt, 0, 6.4))} z={L(2.3, 2.45, k(lt, 0, 6.4))}>
		<ARoom t={t} m="e1" /><rect x={-2000} y={-2000} width={6000} height={6000} fill="#ffb98a" opacity={0.14} style={{mixBlendMode: 'multiply'}} />
		<Z id="bqk" who="bKid" t={t} x={260} y={1720} s={1.0} sit="floor" turn={0.25} look={[0.4, L(0.1, 0.3, k(lt, 2, 5))]} lid={0.35} mouth="flat" brows={0.4} breathe={0.8} seed={1} />
	</Cam>},
	/* 22 — «بس أتذكر إني رحت للمستشفى أنتظر أشوف وجه أخوي الجديد…»: memory — her joy in the garden at the news */
	{a: 70.95, b: 75.4, f: (t, lt) => <Cam fx={1400} fy={1290} z={L(2.2, 2.35, k(lt, 0, 4.4))}>
		<Front t={t} />
		<Z id="brk" who="bKid" t={t} x={1400} y={1800} s={1} turn={0.1} look={[0.2, -0.35]} mouth="grin" brows={-0.2} tilt={Math.sin(lt * 3) * 4} armL={[30, -120]} armR={[30, -120]} tint={NT} tintA={0.08} seed={1} />
		<NightGrade a={0.5} /><MoodGrade m="warm" a={0.6} />
	</Cam>},
	/* 23 — «ورجعت بوجه بنية ثانية، ما نسيته لليوم»: back to her face in the morning; hold, then fade */
	{a: 75.4, b: 80.7, f: (t, lt) => <Cam fx={270} fy={1395} z={L(2.45, 2.6, k(lt, 0, 5.3))}>
		<ARoom t={t} m="e1" /><rect x={-2000} y={-2000} width={6000} height={6000} fill="#ffb98a" opacity={0.14} style={{mixBlendMode: 'multiply'}} />
		<Z id="bsk" who="bKid" t={t} x={260} y={1720} s={1.0} sit="floor" turn={0.15} look={[0.15, 0.05]} lid={0.3} mouth="flat" brows={0.45} breathe={0.8} seed={1} />
	</Cam>},
];

export const BNT_EP2_FRAMES = 2421;
export const BNTEP2: React.FC = () => (<>
	<HDEp list={EP2_SHOTS} frames={BNT_EP2_FRAMES} vig={0.4} />
	<TitleCard ep={2} title="رجعت مرة ثانية" a={0.35} b={3.0} />
</>);
