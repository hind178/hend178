// YouTube thumbnail (1920x1080) for «حنين ودعاء»: the two girls at Duaa's door in the morning.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {ZLand} from '../zahraa/Common';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Z} from '../zahraa/Rig';
import {Outside} from '../aseel/ASets';
import {DoorBack, DoorLeaves} from './Kit';
import {useFonts} from '../lastcall/LastCallEP01';

export const HDThumb: React.FC = () => {
	useFonts();
	const t = 2;
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
			<SetDefs />
			<ZLand.Provider value={true}>
				<g transform="translate(560,640) scale(1.55) translate(-430,-1080)">
					<Outside t={t} m="e1" v="home" />
					<DoorBack open={0} id="th" />
					<DoorLeaves open={0} id="th" />
					<Z id="th_d" who="duaa" t={t} x={560} y={1500} s={0.74} look={[-0.7, 0]} turn={-0.3} mouth="smile" brows={0.2} seed={5} />
					<Z id="th_h" who="han" t={t} x={330} y={1505} s={0.76} look={[0.75, 0]} turn={0.3} tilt={-3} mouth="smile" seed={2} />
				</g>
				<MoodGrade m="mem" a={0.8} />
			</ZLand.Provider>
		</svg>
		<AbsoluteFill style={{background: 'linear-gradient(270deg, rgba(26,18,32,0.95) 0%, rgba(26,18,32,0.82) 38%, rgba(26,18,32,0) 62%)'}} />
		<div dir="rtl" style={{position: 'absolute', right: 40, top: 130, width: 860, textAlign: 'center'}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 180, lineHeight: 1.05, color: '#fff6e6', textShadow: '0 6px 40px rgba(0,0,0,0.7)'}}>حنين ودعاء</div>
			<div style={{marginTop: 24, fontFamily: 'Tajawal', fontWeight: 800, fontSize: 84, lineHeight: 1.22, color: '#fff7ea', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>آخر مشوار…<br /><span style={{color: '#c9a6e8'}}>ونفس الاسم</span></div>
			<div style={{display: 'inline-block', marginTop: 36, padding: '8px 40px 12px', borderRadius: 40, background: 'rgba(170,140,210,0.95)', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 46, color: '#1e1428'}}>قصة حقيقية · كاملة</div>
		</div>
	</AbsoluteFill>);
};
