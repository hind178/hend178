import React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {ZahraaEP01} from './ZahraaEP01';
import {ZahraaEP02} from './ZahraaEP02';

export const ZCover: React.FC<{ep: 1 | 2; frame: number; hook: string; ox?: number; oy?: number; z?: number}> = ({ep, frame, hook, ox = 0, oy = 0, z = 1}) => {
	const E = ep === 1 ? ZahraaEP01 : ZahraaEP02;
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<AbsoluteFill style={{transform: `translate(${ox}px,${oy}px) scale(${z})`, transformOrigin: '50% 50%'}}>
			<Freeze frame={frame}><E noText /></Freeze>
		</AbsoluteFill>
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,12,8,0.78) 0%, rgba(20,12,8,0.15) 26%, rgba(0,0,0,0) 55%, rgba(20,12,8,0.55) 80%, rgba(20,12,8,0.85) 100%)'}} />
		<div dir="rtl" style={{position: 'absolute', top: 150, width: 1080, textAlign: 'center'}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 210, lineHeight: 1.1, color: '#fff6e6', textShadow: '0 6px 40px rgba(0,0,0,0.65)'}}>زهراء</div>
			<div style={{display: 'inline-block', marginTop: 10, padding: '6px 34px 10px', borderRadius: 40, background: 'rgba(200,150,90,0.85)', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 46, color: '#2a1a10'}}>{ep === 1 ? 'الحلقة الأولى' : 'الحلقة الثانية'}</div>
		</div>
		<div dir="rtl" style={{position: 'absolute', bottom: 210, width: 1080, padding: '0 70px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 64, lineHeight: 1.35, color: '#fff7ea', textShadow: '0 4px 24px rgba(0,0,0,0.7)'}}>{hook}</div>
	</AbsoluteFill>);
};
