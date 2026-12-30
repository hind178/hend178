/* Character review boards for «شمس وآدم — سرّ الصورة» (stills). */
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {useHHFonts} from '../hh/Core';
import {ShamsHead, AdamHead, BroHead, FianceHead} from './Heads';
import {Shams, Adam, Brother, Fiance} from './Bodies';

const T: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; children: React.ReactNode; a?: 'middle' | 'start' | 'end'}> = ({x, y, s = 40, c = '#3a2a22', w = 700, children, a = 'middle'}) =>
	<text x={x} y={y} fontFamily="Alexandria" fontWeight={w} fontSize={s} fill={c} textAnchor={a} direction="rtl">{children}</text>;
const Card: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => <rect x={x} y={y} width={w} height={h} rx={28} fill="#fffaf3" stroke="#eadccb" strokeWidth={3} />;

type Row = {name: string; note: string; front: React.ReactNode; q: React.ReactNode; ex: [React.ReactNode, string][]; bodies: [React.ReactNode, string][]};
const ROWS: Row[] = [
	{name: 'شمس', note: 'وجه بيضاوي قصير • عيون كبيرة مدوّرة • حواجب رفيعة • شعر كستنائي مموّج', front: <ShamsHead age={17} />, q: <ShamsHead age={17} v="3q" />,
		ex: [[<ShamsHead key="a" age={17} ex="happy" />, 'فرحانة'], [<ShamsHead key="b" age={14} ex="nervous" />, 'متوترة (14)'], [<ShamsHead key="c" age={17} ex="sad" />, 'حزينة']],
		bodies: [[<Shams key="a" age={8} />, '8 سنوات'], [<Shams key="b" age={14} />, '14 سنة'], [<Shams key="c" age={17} />, '17 سنة']]},
	{name: 'آدم', note: 'وجه طويل نحيف • ذقن ضيّق • عيون لوزية • حواجب مستقيمة كثيفة • شعر أسود مموّج للأعلى', front: <AdamHead age={20} />, q: <AdamHead age={20} v="3q" />,
		ex: [[<AdamHead key="a" age={20} ex="smile" />, 'ابتسامة مايلة'], [<AdamHead key="b" age={11} ex="laugh" />, 'يضحك (11)'], [<AdamHead key="c" age={20} ex="think" />, 'يفكّر']],
		bodies: [[<Adam key="a" age={11} />, '11 سنة'], [<Adam key="b" age={20} />, '20 سنة']]},
	{name: 'أخو شمس', note: 'وجه عريض • فك مربّع • عيون صغيرة • حواجب كثيفة مقوّسة • أنف عريض • فرق جانبي', front: <BroHead />, q: <BroHead v="3q" />,
		ex: [[<BroHead key="a" ex="surprised" />, 'مستغرب بهدوء'], [<BroHead key="b" ex="warm" />, 'يطمّنها'], [<BroHead key="c" ex="serious" />, 'جدّي']],
		bodies: [[<Brother key="a" />, '16 سنة']]},
	{name: 'خطيب شمس', note: 'وجه مستطيل ليّن • عيون هادئة • حواجب متباعدة • أنف مدوّر • شفايف أعرض • لحية قصيرة مرتّبة', front: <FianceHead />, q: <FianceHead v="3q" />,
		ex: [[<FianceHead key="a" ex="smile" />, 'ابتسامة هادئة'], [<FianceHead key="b" ex="laugh" />, 'يضحك'], [<FianceHead key="c" ex="attentive" />, 'منتبه']],
		bodies: [[<Fiance key="a" />, 'شاب']]},
];

const W = 3000, RH = 1060, TOP = 220;
export const SABoard: React.FC = () => {
	useHHFonts();
	return (<AbsoluteFill style={{background: '#f3ebe0'}}><svg width={W} height={TOP + RH * 4 + 60} viewBox={`0 0 ${W} ${TOP + RH * 4 + 60}`}>
		<T x={W / 2} y={110} s={78} w={900}>شمس وآدم — سرّ الصورة</T>
		<T x={W / 2} y={175} s={36} w={500} c="#7a6656">لوحة تصميم الشخصيات • وجه أمامي • ثلاثة أرباع • ثلاث تعابير • الجسم كامل</T>
		{ROWS.map((r, i) => {
			const y0 = TOP + i * RH;
			return (<g key={i}>
				<Card x={40} y={y0} w={W - 80} h={RH - 40} />
				<T x={W - 90} y={y0 + 80} s={64} w={900} a="start">{r.name}</T>
				<T x={W - 90} y={y0 + 130} s={27} w={500} c="#7a6656" a="start">{r.note}</T>
				{/* faces: right side (RTL reading) */}
				<g transform={`translate(${W - 300},${y0 + 400}) scale(1.35)`}>{r.front}</g>
				<T x={W - 300} y={y0 + 735} s={28} w={600} c="#7a6656">أمامي</T>
				<g transform={`translate(${W - 680},${y0 + 400}) scale(1.35)`}>{r.q}</g>
				<T x={W - 680} y={y0 + 735} s={28} w={600} c="#7a6656">ثلاثة أرباع</T>
				{r.ex.map(([e, l], j) => <g key={j}>
					<g transform={`translate(${W - 1020 - j * 280},${y0 + 430}) scale(0.92)`}>{e}</g>
					<T x={W - 1020 - j * 280} y={y0 + 735} s={26} w={600} c="#7a6656">{l}</T>
				</g>)}
				{/* bodies: left side, shared ground line → real relative heights */}
				<line x1={90} x2={1240} y1={y0 + 960} y2={y0 + 960} stroke="#d8c7b2" strokeWidth={4} />
				{r.bodies.map(([b, l], j) => <g key={j}>
					<g transform={`translate(${1100 - j * 360},${y0 + 950}) scale(0.92)`}>{b}</g>
					<T x={1100 - j * 360} y={y0 + 1000} s={28} w={600} c="#7a6656">{l}</T>
				</g>)}
			</g>);
		})}
	</svg></AbsoluteFill>);
};

/* faces only: same size, neutral, no names / clothes */
const FACES = [<ShamsHead key={0} age={17} />, <AdamHead key={1} age={20} />, <BroHead key={2} />, <FianceHead key={3} />];
export const SAFaces: React.FC = () => (<AbsoluteFill style={{background: '#f3ebe0'}}><svg width={2400} height={760} viewBox="0 0 2400 760">
	{FACES.map((f, i) => <g key={i} transform={`translate(${300 + i * 600},360) scale(1.6)`}>{f}</g>)}
</svg></AbsoluteFill>);

/* identity check: faces (no names) + one-colour silhouettes of the bodies */
const SIL: [React.ReactNode, number][] = [[<Shams key={0} age={8} />, 0], [<Shams key={1} age={17} />, 1], [<Adam key={2} age={11} />, 2], [<Adam key={3} age={20} />, 3], [<Brother key={4} />, 4], [<Fiance key={5} />, 5]];
export const SACheck: React.FC = () => (<AbsoluteFill style={{background: '#f3ebe0'}}><svg width={2400} height={1900} viewBox="0 0 2400 1900">
	<defs><filter id="sil"><feFlood floodColor="#2f3640" /><feComposite in2="SourceAlpha" operator="in" /></filter></defs>
	{FACES.map((f, i) => <g key={i} transform={`translate(${300 + i * 600},380) scale(1.6)`}>{f}</g>)}
	<line x1={80} x2={2320} y1={1820} y2={1820} stroke="#c9b8a2" strokeWidth={4} />
	{SIL.map(([b], i) => <g key={i} transform={`translate(${260 + i * 376},1820) scale(1)`} filter="url(#sil)">{b}</g>)}
</svg></AbsoluteFill>);

import {SARigTest} from './RigTest';
import {SATestComp} from './Test20';
import {SAEpisodes} from './Episodes';
import {SACovers} from './Covers';
export const SAComps: React.FC = () => (<>
	<SARigTest />
	<SATestComp />
	<SAEpisodes />
	<SACovers />
	<Composition id="SABoard" component={SABoard} durationInFrames={1} fps={30} width={W} height={TOP + RH * 4 + 60} />
	<Composition id="SAFaces" component={SAFaces} durationInFrames={1} fps={30} width={2400} height={760} />
	<Composition id="SACheck" component={SACheck} durationInFrames={1} fps={30} width={2400} height={1900} />
</>);
