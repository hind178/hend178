// YouTube (1920x1080) versions of «أسيل وسُهى»: each episode in landscape, joined later into one film.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {ZLand} from '../zahraa/Common';
import {Z} from '../zahraa/Rig';
import {ARoom, BookStack} from './ASets';
import {AGrade} from './AEp';
import {AseelEP01} from './AseelEP01';
import {AseelEP02} from './AseelEP02';
import {AseelEP03} from './AseelEP03';
import {AseelEP04} from './AseelEP04';
import {useFonts} from '../lastcall/LastCallEP01';

export const AYT1: React.FC = () => <AseelEP01 land />;
export const AYT2: React.FC = () => <AseelEP02 land />;
export const AYT3: React.FC = () => <AseelEP03 land />;
export const AYT4: React.FC = () => <AseelEP04 land />;

/** thumbnail: Aseel hugging her books, Suha just behind her shoulder watching them */
export const AThumb: React.FC = () => {
	useFonts();
	const t = 2;
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
			<SetDefs />
			<ZLand.Provider value={true}>
				<g transform="translate(560,600) scale(1.55) translate(-330,-1000)">
					<ARoom t={t} m="e1" />
					<Z id="th_s" who="suha" t={t} x={420} y={1630} s={0.97} look={[-0.75, 0.45]} turn={-0.3} tilt={-5} mouth="soft" brows={0.45} lid={0.38} armL={[-4, -16]} armR={[-4, -16]} armsFront seed={4} />
					<Z id="th_a" who="aseel" t={t} x={170} y={1730} s={1.08} look={[0.8, -0.05]} turn={0.2} tilt={4} mouth="sad" brows={-0.75} armL={[0, -150]} armR={[0, -150]} armsFront itemL={<g transform="translate(10,70)"><BookStack n={3} seed={2} /></g>} seed={2} />
				</g>
				<AGrade m="e1" />
			</ZLand.Provider>
		</svg>
		<AbsoluteFill style={{background: 'linear-gradient(270deg, rgba(24,14,18,0.95) 0%, rgba(24,14,18,0.82) 36%, rgba(24,14,18,0) 60%)'}} />
		<div dir="rtl" style={{position: 'absolute', right: 40, top: 120, width: 860, textAlign: 'center'}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 190, lineHeight: 1.05, color: '#fff6e6', textShadow: '0 6px 40px rgba(0,0,0,0.7)'}}>أسيل وسُهى</div>
			<div style={{marginTop: 24, fontFamily: 'Tajawal', fontWeight: 800, fontSize: 88, lineHeight: 1.22, color: '#fff7ea', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>صديقتي…<br /><span style={{color: '#f3a9a0'}}>أو منافستي؟</span></div>
			<div style={{display: 'inline-block', marginTop: 36, padding: '8px 40px 12px', borderRadius: 40, background: 'rgba(214,150,140,0.95)', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 46, color: '#2a1416'}}>القصة كاملة</div>
		</div>
	</AbsoluteFill>);
};
