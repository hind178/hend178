/* Character reference + identity check for «سبع سنوات». */
import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame} from 'remotion';
import {useHHFonts} from '../hh/Core';
import {Char, Who, CAST, headUnit, Pose} from './Rig';
import {Head, FACES, Ex} from './Heads';

const T: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, s = 34, c = '#3a2a22', w = 700, children}) =>
	<text x={x} y={y} fontFamily="Alexandria" fontWeight={w} fontSize={s} fill={c} textAnchor="middle" direction="rtl">{children}</text>;

const POSES: Partial<Record<Who, Pose>> = {
	shams8: {l: {m: 'strap'}, r: {m: 'strap'}, head: {ex: 'laugh'}},
	shams10: {l: {m: 'hang'}, r: {m: 'hang'}, head: {ex: 'smile'}},
	shams14: {view: '3q', face: 1, l: {m: 'phone'}, r: {m: 'phone'}, phone: true, head: {ex: 'smile', look: [0.2, 0.5]}},
	shams17: {l: {m: 'pocket'}, r: {m: 'pocket'}, head: {ex: 'tender', t: 0.25}},
	adam11: {l: {m: 'strap'}, r: {m: 'strap'}, head: {ex: 'smile'}},
	adam17: {view: '3q', face: 1, l: {m: 'pocket'}, r: {m: 'pocket'}, head: {ex: 'calm'}},
	adam20: {view: '3q', face: 1, l: {m: 'hang'}, r: {m: 'pocket'}, head: {ex: 'smile', look: [0.4, -0.2]}},
	bro16: {l: {m: 'pocket'}, r: {m: 'pocket'}, head: {ex: 'calm'}},
	fiance: {l: {m: 'pocket'}, r: {m: 'pocket'}, head: {ex: 'tender'}},
	sister: {l: {m: 'clasp'}, r: {m: 'clasp'}, head: {ex: 'tender', t: 0.15}},
	cousin: {l: {m: 'pocket'}, r: {m: 'pocket'}, head: {ex: 'smile'}},
};
const NAME: Partial<Record<Who, string>> = {shams8: 'شمس ٨', shams10: 'شمس ١٠', shams14: 'شمس ١٤', shams17: 'شمس ١٧', adam11: 'آدم ١١', adam17: 'آدم ١٧', adam20: 'آدم ٢٠', bro16: 'أخو شمس', fiance: 'خطيب شمس', sister: 'أخت شمس', cousin: 'بنت خال آدم'};

export const SYLineup: React.FC = () => {
	useHHFonts();
	const fr = useCurrentFrame();
	const row1: Who[] = ['shams8', 'shams10', 'shams14', 'shams17', 'adam11', 'adam17', 'adam20'];
	const row2: Who[] = ['bro16', 'fiance', 'sister', 'cousin'];
	return (<AbsoluteFill style={{background: '#f5ede2'}}><svg width={3000} height={2000} viewBox="0 0 3000 2000">
		<line x1={60} x2={2940} y1={900} y2={900} stroke="#d8c7b2" strokeWidth={3} />
		{row1.map((w, i) => <g key={w}><Char who={w} x={230 + i * 425} y={880} s={1.25} pose={POSES[w]} time={fr} /><T x={230 + i * 425} y={960}>{NAME[w]}</T></g>)}
		<line x1={60} x2={2940} y1={1880} y2={1880} stroke="#d8c7b2" strokeWidth={3} />
		{row2.map((w, i) => <g key={w}><Char who={w} x={420 + i * 720} y={1860} s={1.25} pose={POSES[w]} time={fr} /><T x={420 + i * 720} y={1940}>{NAME[w]}</T></g>)}
	</svg></AbsoluteFill>);
};

const FACE_IDS: [keyof typeof FACES, string, boolean][] = [['shams8', 'شمس ٨', true], ['shams14', 'شمس ١٤', true], ['shams17', 'شمس ١٧', true], ['adam11', 'آدم ١١', false], ['adam20', 'آدم ٢٠', false], ['bro', 'الأخ', false], ['fiance', 'الخطيب', false], ['sister', 'الأخت', true], ['cousin', 'بنت الخال', true]];
/* bald, no clothes: compare skull, jaw, eyes, brows, nose, mouth only */
export const SYFaces: React.FC<{bald?: boolean; ex?: Ex; t?: number}> = ({bald = true, ex = 'neutral', t = 0}) => {
	useHHFonts();
	return (<AbsoluteFill style={{background: '#f5ede2'}}><svg width={3000} height={700} viewBox="0 0 3000 700">
		{FACE_IDS.map(([id, n, fem], i) => {
			return <g key={id}><g transform={`translate(${170 + i * 330},300) scale(2.3)`}><Head face={FACES[id]} noHair={bald} female={fem} st={{ex, t}} /></g><T x={170 + i * 330} y={640} s={36}>{n}</T></g>;
		})}
	</svg></AbsoluteFill>);
};

const EXROW: [keyof typeof FACES, Ex, string, boolean][] = [['shams14', 'smile', 'تبتسم', true], ['shams14', 'tender', 'تشتاق', true], ['shams14', 'cry', 'تبچي', true], ['shams14', 'shocked', 'منصدمة', true], ['shams17', 'calm', 'مرتاحة (١٧)', true], ['adam20', 'smile', 'آدم يبتسم', false], ['adam20', 'laugh', 'آدم يضحك', false], ['bro', 'serious', 'الأخ جدّي', false], ['bro', 'tender', 'الأخ يطمّنها', false]];
export const SYReference: React.FC = () => {
	useHHFonts();
	const row1: Who[] = ['shams8', 'shams10', 'shams14', 'shams17', 'adam11', 'adam17', 'adam20'];
	const row2: Who[] = ['bro16', 'fiance', 'sister', 'cousin'];
	return (<AbsoluteFill style={{background: '#f5ede2'}}><svg width={3000} height={3150} viewBox="0 0 3000 3150">
		<T x={1500} y={100} s={76} w={900}>شمس وآدم — سبع سنوات من الحب الصامت</T>
		<T x={1500} y={160} s={34} w={500} c="#7a6656">ورقة الشخصيات المعاد رسمها بالكود • الأطوال الحقيقية على نفس خط الأرض</T>
		<line x1={60} x2={2940} y1={1000} y2={1000} stroke="#d8c7b2" strokeWidth={3} />
		{row1.map((w, i) => <g key={w}><Char who={w} x={230 + i * 425} y={980} s={1.25} pose={POSES[w]} /><T x={230 + i * 425} y={1060}>{NAME[w]}</T></g>)}
		<line x1={60} x2={2940} y1={1930} y2={1930} stroke="#d8c7b2" strokeWidth={3} />
		{row2.map((w, i) => <g key={w}><Char who={w} x={420 + i * 720} y={1910} s={1.25} pose={POSES[w]} /><T x={420 + i * 720} y={1990}>{NAME[w]}</T></g>)}
		<rect x={40} y={2060} width={2920} height={500} rx={30} fill="#fffaf3" stroke="#eadccb" strokeWidth={3} />
		<T x={1500} y={2115} s={34} w={800}>فحص الهوية: الوجوه بدون شعر ولا ملابس</T>
		{FACE_IDS.map(([id, n, fem], i) => <g key={id}><g transform={`translate(${200 + i * 325},2310) scale(1.9)`}><Head face={FACES[id]} noHair female={fem} /></g><T x={200 + i * 325} y={2520} s={30}>{n}</T></g>)}
		<rect x={40} y={2590} width={2920} height={520} rx={30} fill="#fffaf3" stroke="#eadccb" strokeWidth={3} />
		<defs><clipPath id="exclip"><rect x={40} y={2590} width={2920} height={520} rx={30} /></clipPath></defs>
		<T x={1500} y={2645} s={34} w={800}>التعابير</T>
		{EXROW.map(([id, ex, n, fem], i) => <g key={i}><g clipPath="url(#exclip)"><g transform={`translate(${200 + i * 325},2850) scale(1.9)`}><Head face={FACES[id]} female={fem} st={{ex, tear: ex === 'cry' ? 0.8 : 0, t: i % 3 === 1 ? 0.3 : 0}} /></g><rect x={60 + i * 325} y={3045} width={280} height={55} fill="#fffaf3" /></g><T x={200 + i * 325} y={3080} s={30}>{n}</T></g>)}
	</svg></AbsoluteFill>);
};

export const SYComps: React.FC = () => (<>
	<Composition id="SYReference" component={SYReference} durationInFrames={1} fps={30} width={3000} height={3150} />
	<Composition id="SYLineup" component={SYLineup} durationInFrames={1} fps={30} width={3000} height={2000} />
	<Composition id="SYFaces" component={SYFaces} durationInFrames={1} fps={30} width={3000} height={700} />
	<Composition id="SYFacesHair" component={SYFaces} defaultProps={{bald: false}} durationInFrames={1} fps={30} width={3000} height={700} />
	<Composition id="SYFacesQ" component={SYFaces} defaultProps={{bald: false, t: 0.55, ex: 'smile' as Ex}} durationInFrames={1} fps={30} width={3000} height={700} />
</>);
