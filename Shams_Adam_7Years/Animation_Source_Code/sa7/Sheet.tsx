import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame} from 'remotion';
import {Z, ZWho, ZC} from '../zahraa/Rig';
import {useHHFonts} from '../hh/Core';

const T: React.FC<{x: number; y: number; s?: number; c?: string; children: React.ReactNode}> = ({x, y, s = 38, c = '#4a3026', children}) => <text x={x} y={y} textAnchor="middle" fontFamily="Tajawal, sans-serif" fontWeight={800} fontSize={s} fill={c} direction="rtl">{children}</text>;
const ROW1: [ZWho, string][] = [['saSh8', 'شمس ٨'], ['saSh10', 'شمس ١٠'], ['saSh14', 'شمس ١٤'], ['saSh17', 'شمس ١٧'], ['saAd11', 'آدم ١١'], ['saAd17', 'آدم ١٧'], ['saAd20', 'آدم ٢٠']];
const ROW2: [ZWho, string][] = [['saBro', 'أخو شمس'], ['saFia', 'خطيب شمس'], ['saSis', 'أخت شمس'], ['saCou', 'بنت خال آدم']];
const POSE: Partial<Record<ZWho, object>> = {
	saSh8: {mouth: 'grin'}, saSh14: {mouth: 'smile', look: [0.2, 0.4]}, saSh17: {mouth: 'smile', tilt: 3},
	saAd11: {mouth: 'grin'}, saAd17: {mouth: 'soft', turn: 0.2}, saAd20: {mouth: 'smile', turn: 0.25},
	saBro: {mouth: 'soft'}, saFia: {mouth: 'smile'}, saSis: {mouth: 'soft'}, saCou: {mouth: 'smile'},
};
const FACES: [ZWho, string, object][] = [['saSh14', 'تبتسم', {mouth: 'smile'}], ['saSh14', 'تشتاق', {mouth: 'soft', lid: 0.35, look: [0, 0.4]}], ['saSh14', 'تبچي', {mouth: 'sad', tear: 0.9, brows: -1}], ['saSh14', 'منصدمة', {mouth: 'open', brows: 1}], ['saSh17', 'قلقة', {mouth: 'frown', brows: -1, look: [0.5, 0]}], ['saSh17', 'سعيدة', {mouth: 'grin'}], ['saAd20', 'آدم يبتسم', {mouth: 'smile', turn: 0.25}], ['saAd20', 'آدم يضحك', {mouth: 'grin'}]];

export const SA7Sheet: React.FC = () => {
	useHHFonts();
	const t = useCurrentFrame() / 30;
	return <AbsoluteFill style={{background: '#f7efe3'}}>
		<svg width={3000} height={2900} viewBox="0 0 3000 2900">
			<T x={1500} y={95} s={70}>شمس وآدم — سبع سنوات من الحب الصامت</T>
			<T x={1500} y={150} s={32} c="#7a6656">نفس أسلوب رسم «هند وهدى» • ألوان وتسريحات الصورة المرجعية</T>
			{ROW1.map(([w, n], i) => <g key={w}><Z who={w} id={`r1${i}`} t={t} x={230 + i * 425} y={1180} s={0.95} noBlink {...(POSE[w] || {})} /><T x={230 + i * 425} y={1250}>{n}</T></g>)}
			<line x1={60} x2={2940} y1={1195} y2={1195} stroke="#dccab2" strokeWidth={3} />
			{ROW2.map(([w, n], i) => <g key={w}><Z who={w} id={`r2${i}`} t={t} x={420 + i * 720} y={2280} s={0.95} noBlink {...(POSE[w] || {})} /><T x={420 + i * 720} y={2350}>{n}</T></g>)}
			<line x1={60} x2={2940} y1={2295} y2={2295} stroke="#dccab2" strokeWidth={3} />
			<rect x={40} y={2400} width={2920} height={470} rx={30} fill="#fffaf2" stroke="#eadccb" strokeWidth={3} />
			<defs><clipPath id="fc"><rect x={40} y={2400} width={2920} height={470} rx={30} /></clipPath></defs>
			<g clipPath="url(#fc)">{FACES.map(([w, n, p], i) => <g key={i}><Z who={w} id={`f${i}`} t={t} x={220 + i * 365} y={2440 + (ZC[w].H) * 1.0} s={1.0} noBlink {...p} /><rect x={60 + i * 365} y={2790} width={320} height={80} fill="#fffaf2" /><T x={220 + i * 365} y={2845} s={34}>{n}</T></g>)}</g>
		</svg>
	</AbsoluteFill>;
};
export const SA7Comps: React.FC = () => <Composition id="SA7Sheet" component={SA7Sheet} durationInFrames={300} fps={30} width={3000} height={2900} />;
