// YouTube cover (1920x1080): Omar at his desk, car key in hand, balance 160,000 → 0.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {ZLand} from '../zahraa/Common';
import {useFonts} from '../lastcall/LastCallEP01';
import {OfficeSeat} from './Scenes';
import {CarKey} from './Kit';

export const OMThumb: React.FC = () => {
	useFonts();
	const t = 2;
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
			<SetDefs />
			<ZLand.Provider value={true}>
				<g transform="translate(560,560) scale(1.5) translate(-540,-900)">
					<OfficeSeat t={t} id="th" v={0.35} phoneUp={1} item={<g transform="scale(1.2)"><CarKey /></g>} p={{look: [-0.4, 0.55], brows: -0.7, mouth: 'flat'}} bits={{flat: 1, office: 1, phone: 1, t}} />
				</g>
			</ZLand.Provider>
		</svg>
		<AbsoluteFill style={{background: 'linear-gradient(270deg, rgba(18,24,34,0.96) 0%, rgba(18,24,34,0.85) 40%, rgba(18,24,34,0) 64%)'}} />
		<div dir="rtl" style={{position: 'absolute', right: 50, top: 110, width: 860, textAlign: 'center'}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 200, lineHeight: 1.0, color: '#fff6e6', textShadow: '0 6px 40px rgba(0,0,0,0.7)'}}>عمر</div>
			<div style={{marginTop: 10, fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 78, color: '#f3e7d1'}}>لازم أرجّعهن…</div>
			<div dir="ltr" style={{marginTop: 36, fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 110, lineHeight: 1, color: '#7fd1a4', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>
				$160,000 <span style={{color: '#fff7ea', fontSize: 90}}>→</span> <span style={{color: '#ff7a6a'}}>$0</span>
			</div>
			<div style={{display: 'inline-block', marginTop: 46, padding: '8px 40px 12px', borderRadius: 40, background: 'rgba(63,111,108,0.95)', fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 46, color: '#fff7ea'}}>الحلقتين كاملة</div>
		</div>
	</AbsoluteFill>);
};
