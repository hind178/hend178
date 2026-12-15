// «أسيل وسُهى» — character model sheet (locks proportions, palettes, expressions before animating).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
import {useFonts} from '../lastcall/LastCallEP01';

export const Cane: React.FC<{len?: number}> = ({len = 372}) => (<g><path d={`M-4,-10 L-4,${len}`} stroke="#8a5a32" strokeWidth={12} strokeLinecap="round" /><path d="M-4,-10 Q-4,-40 22,-40 Q44,-40 44,-18" stroke="#8a5a32" strokeWidth={12} fill="none" strokeLinecap="round" /></g>);

const L: [ZWho, string][] = [['aseel', 'أسيل'], ['suha', 'سُهى'], ['aMom', 'أم أسيل'], ['aDad', 'أبو أسيل'], ['bro', 'أخو أسيل'], ['sDad', 'أبو سُهى'], ['granny', 'الجدّة']];
const L2: [ZWho, string][] = [['aunt', 'عمّة'], ['uncle', 'عم'], ['cousin', 'قريبة'], ['st1', 'طالبة'], ['st2', 'طالبة'], ['st3', 'طالبة']];

export const AModelSheet: React.FC = () => {
	useFonts();
	const t = useCurrentFrame() / 30 + 0.4;
	const ex = (['soft', 'grin', 'open', 'sad', 'frown'] as const);
	return (<AbsoluteFill style={{background: '#f5ece0'}}>
		<svg width={2400} height={1700} viewBox="0 0 2400 1700" style={{position: 'absolute'}}>
			{L.map(([w], i) => <Z key={w} id={'ms' + i} who={w} t={t + i} x={190 + i * 330} y={1010} s={0.9} mouth={w === 'granny' ? 'smile' : 'soft'}
				armR={w === 'granny' ? [22, -20] : undefined} itemR={w === 'granny' ? <Cane /> : undefined} />)}
			{ex.map((m, i) => <Z key={'a' + m} id={'ea' + i} who="aseel" t={t} x={110 + i * 165} y={1720} s={0.5} legsOff mouth={m} brows={m === 'sad' ? -1 : m === 'frown' ? 0.9 : m === 'open' ? -0.4 : 0} blink={m === 'grin' ? 1 : 0} tear={m === 'sad' ? 1 : 0} />)}
			{ex.map((m, i) => <Z key={'s' + m} id={'es' + i} who="suha" t={t} x={960 + i * 165} y={1720} s={0.5} legsOff mouth={m} brows={m === 'sad' ? -1 : m === 'frown' ? 0.9 : m === 'open' ? -0.4 : 0} blink={m === 'grin' ? 1 : 0} look={m === 'frown' ? [-0.8, 0] : [0, 0]} />)}
			{L2.map(([w], i) => <Z key={w} id={'m2' + i} who={w} t={t + i} x={1820 + (i % 3) * 190} y={i < 3 ? 1390 : 1690} s={0.3} />)}
		</svg>
		{L.map(([, n], i) => <div key={n} dir="rtl" style={{position: 'absolute', left: 190 + i * 330 - 150, top: 1030, width: 300, textAlign: 'center', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 34, color: '#4a3a30'}}>{n}</div>)}
		<div dir="rtl" style={{position: 'absolute', left: 40, top: 1090, fontFamily: 'Tajawal', fontWeight: 700, fontSize: 28, color: '#7a5a48'}}>تعابير أسيل · تعابير سُهى · العائلة والطالبات</div>
		<div dir="rtl" style={{position: 'absolute', right: 40, top: 16, fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 62, color: '#4a3a30'}}>أسيل وسُهى · ورقة الشخصيات</div>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', width: 2400, height: 1700, mixBlendMode: 'multiply', opacity: 0.45}} />
	</AbsoluteFill>);
};
