import React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {ZahraaEP01} from './ZahraaEP01';

export const ZThumb: React.FC = () => (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
	<AbsoluteFill style={{transform: 'translate(330px,60px) scale(1.35)', transformOrigin: '50% 50%'}}>
		<Freeze frame={1890}><ZahraaEP01 land noText /></Freeze>
	</AbsoluteFill>
	<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(25,15,10,0.92) 0%, rgba(25,15,10,0.75) 32%, rgba(25,15,10,0) 55%)'}} />
	<div dir="rtl" style={{position: 'absolute', left: 60, top: 180, width: 820, textAlign: 'center'}}>
		<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 230, lineHeight: 1.05, color: '#fff6e6', textShadow: '0 6px 40px rgba(0,0,0,0.7)'}}>زهراء</div>
		<div style={{marginTop: 30, fontFamily: 'Tajawal', fontWeight: 800, fontSize: 76, lineHeight: 1.3, color: '#fff7ea', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>أكبر أمنية بحياتها…<br /><span style={{color: '#f0c27a'}}>حضن أمها</span></div>
		<div style={{display: 'inline-block', marginTop: 34, padding: '8px 36px 12px', borderRadius: 40, background: 'rgba(200,150,90,0.9)', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 44, color: '#2a1a10'}}>القصة كاملة</div>
	</div>
</AbsoluteFill>);
