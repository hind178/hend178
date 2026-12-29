// «هند وهدى» remake — character model sheet (front / three-quarter / walk / sit + expressions)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z, ZWho, ZMouth} from '../zahraa/Rig';
const FONT = 'Alexandria, Tajawal, sans-serif';
const L: React.FC<{x: number; y: number; t: string; s?: number}> = ({x, y, t, s = 34}) => <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s} fill="#5a3b2e" direction="rtl">{t}</text>;
const EXP: [string, ZMouth, number, number, number, number][] = [ // label, mouth, brows, lid, tear, pale
	['سعيدة', 'grin', 0.1, 0, 0, 0], ['متفاجئة', 'open', -0.7, -0.25, 0, 0], ['قلقة', 'sad', -0.6, 0.1, 0, 0],
	['تعبانة', 'flat', -0.35, 0.45, 0, 1], ['معصبة', 'frown', 0.8, 0.15, 0, 0], ['تبچي', 'sad', -0.7, 0.3, 1, 0.4]];
export const HHSheet: React.FC = () => (<AbsoluteFill style={{background: '#fbf3e6'}}><svg width={3000} height={2000} viewBox="0 0 3000 2000" style={{position: 'absolute'}}>
	<L x={1500} y={70} t="حكاية هند وهدى — ورقة الشخصيات" s={56} />
	{([['hhHind', 'هند — الأخت الصغرى', 80], ['hhHuda', 'هدى — الأخت الكبرى', 720]] as [ZWho, string, number][]).map(([w, lab, x0], k) => <g key={w}>
		<L x={x0 + 260} y={170} t={lab} s={40} />
		<Z id={w + 'f'} who={w} t={0.4} x={x0 + 40} y={1180} s={0.8} breathe={0} mouth="smile" />
		<Z id={w + 'q'} who={w} t={0.4} x={x0 + 250} y={1180} s={0.8} turn={0.6} breathe={0} mouth="soft" />
		<Z id={w + 'w'} who={w} t={0.4} x={x0 + 460} y={1180} s={0.8} turn={-0.7} walk={0.5} walkAmt={1} walkFree breathe={0} mouth="soft" />
		{EXP.map(([lb, m, br, ld, te, pa], i) => <g key={i} transform={`translate(${1520 + i * 250},${k * 520})`}>
			<rect x={-120} y={150} width={240} height={250} rx={24} fill="#fff8ee" stroke="#e4d2bc" strokeWidth={3} />
			<clipPath id={w + 'c' + i}><rect x={-120} y={150} width={240} height={250} rx={24} /></clipPath><g clipPath={`url(#${w}c${i})`}><Z id={w + 'e' + i} who={w} t={0.4 + i} x={0} y={w === 'hhHuda' ? 1280 : 1230} s={1.05} breathe={0} mouth={m} brows={br} lid={ld} tear={te} pale={pa} noBlink legsOff /></g>
			<L x={0} y={440} t={lb} s={28} /></g>)}
	</g>)}
	<g transform="translate(1420,1150)"><rect x={-130} y={-30} width={1560} height={820} rx={30} fill="#f4e6d2" />
		{([['hhMom', 'الأم'], ['hhDad', 'الأب'], ['hhProf', 'أستاذ الجامعة'], ['hhDoc', 'طبيب الجامعة'], ['hhProc', 'المراقب'], ['hhHindK', 'هند صغيرة'], ['hhHudaK', 'هدى صغيرة']] as [ZWho, string][]).map(([w, lab], i) => <g key={w}>
			<Z id={w} who={w} t={0.4} x={i * 215} y={i >= 5 ? 690 : 700} s={i >= 5 ? 0.62 : 0.6} breathe={0} mouth="smile" />
			<L x={i * 215} y={760} t={lab} s={26} /></g>)}
	</g>
	<g transform="translate(150,1350)"><L x={500} y={0} t="قاعدة على كرسي / متعبة" s={32} />
		<Z id="sitH" who="hhHind" t={0.4} x={200} y={560} s={0.55} sit="chair" pale={1} lid={0.4} brows={-0.4} mouth="flat" breathe={0} />
		<Z id="sitD" who="hhHuda" t={0.4} x={520} y={560} s={0.55} sit="chair" mouth="soft" breathe={0} />
		<Z id="stH2" who="hhHind" t={0.4} x={820} y={600} s={0.55} armL={[20, -120]} mouth="talk" talk={0.5} breathe={0} />
		<Z id="stD2" who="hhHuda" t={0.4} x={1000} y={600} s={0.55} armR={[40, -30]} brows={0.7} mouth="frown" breathe={0} />
	</g>
</svg></AbsoluteFill>);
