// Character model sheet for «زهراء» — locks proportions, palettes and expressions.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Z, ZWho} from './Rig';
import {useFonts} from '../lastcall/LastCallEP01';

const L: [ZWho, string][] = [['zKid', 'زهراء · 8 سنين'], ['zTeen', 'زهراء · 13 سنة'], ['zAdult', 'زهراء · اليوم'], ['mom', 'الأم'], ['dad', 'الأب'], ['b1', 'الأخ الكبير'], ['b2', 'الأخ الوسطاني'], ['b3', 'الأخ الصغير']];
const L2: [ZWho, string][] = [['girlB', 'بنت (رسالة)'], ['momB', 'أم (رسالة)'], ['girlC', 'بنت (رسالة)'], ['momC', 'أم (رسالة)']];

export const ZModelSheet: React.FC = () => {
	useFonts();
	const t = useCurrentFrame() / 30;
	return (<AbsoluteFill style={{background: '#f4ead8'}}>
		<svg width={2400} height={1700} viewBox="0 0 2400 1700" style={{position: 'absolute'}}>
			{L.map(([w], i) => <Z key={w} id={'ms' + i} who={w} t={t + i} x={170 + i * 290} y={1080} s={0.92} />)}
			{/* expressions: kid + teen + mom */}
			{(['soft', 'smile', 'sad', 'frown', 'open'] as const).map((m, i) => <g key={m}><Z id={'ex' + i} who="zKid" t={t} x={150 + i * 210} y={1560} s={0.42} mouth={m} brows={m === 'sad' ? -1 : m === 'frown' ? 0.9 : 0} blink={m === 'smile' ? 1 : 0} look={m === 'frown' ? [-0.8, 0] : [0, 0]} /></g>)}
			{L2.map(([w], i) => <Z key={w} id={'ms2' + i} who={w} t={t} x={1260 + i * 180} y={1520} s={0.42} />)}
			<Z id="pz1" who="mom" t={t} x={2080} y={1520} s={0.42} sit="chair" />
			<Z id="pz2" who="zKid" t={t} x={2250} y={1520} s={0.48} sit="floor" armL={[-20, -120]} armR={[-20, -120]} />
			<Z id="pz3" who="mom" t={t} x={2320} y={1080} s={0.7} walk={1} walkAmt={1} />
			<Z id="pz4" who="zTeen" t={t} x={2150} y={1080} s={0.7} armL={[20, -110]} armR={[20, -110]} pale={0} />
		</svg>
		{L.map(([, n], i) => <div key={n} dir="rtl" style={{position: 'absolute', left: 170 + i * 290 - 140, top: 1100, width: 280, textAlign: 'center', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 30, color: '#4a3a30'}}>{n}</div>)}
		<div dir="rtl" style={{position: 'absolute', right: 40, top: 20, fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 60, color: '#4a3a30'}}>زهراء · ورقة الشخصيات</div>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', width: 2400, height: 1600, mixBlendMode: 'multiply', opacity: 0.5}} />
	</AbsoluteFill>);
};
