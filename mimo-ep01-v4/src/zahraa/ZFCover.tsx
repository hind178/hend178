// Covers (vertical 1080×1920) for «زهراء وصديقتها زهراء» EP1 / EP2. Text lives only on the covers, never in the videos.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useFonts} from '../lastcall/LastCallEP01';
import {SetDefs} from './Sets';
import {WedTwo, HallTwo} from './ZFScenes';

const Scene: React.FC<{children: React.ReactNode; vb?: string; w?: number; h?: number}> = ({children, vb = '0 0 1080 1920', w = 1080, h = 1920}) => (
	<svg width={w} height={h} viewBox={vb} style={{position: 'absolute', left: 0, top: 0, filter: 'saturate(1.18) contrast(1.06)'}}><SetDefs />{children}</svg>);

const Titles: React.FC<{ep: 1 | 2; title: string; hook: React.ReactNode}> = ({ep, title, hook}) => (<>
	<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(42,24,20,0.82) 0%, rgba(42,24,20,0.35) 20%, rgba(0,0,0,0) 33%, rgba(0,0,0,0) 68%, rgba(42,24,20,0.6) 82%, rgba(42,24,20,0.9) 100%)'}} />
	<div dir="rtl" style={{position: 'absolute', top: 110, width: 1080, textAlign: 'center'}}>
		<div style={{fontFamily: 'Tajawal', fontWeight: 800, fontSize: 46, letterSpacing: 1, color: '#f6d3c8', textShadow: '0 3px 18px rgba(0,0,0,0.6)'}}>زهراء وصديقتها زهراء</div>
		<div style={{marginTop: 4, fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: title.length > 12 ? 128 : 150, lineHeight: 1.15, color: '#fff8ee', textShadow: '0 6px 36px rgba(40,10,10,0.75)'}}>{title}</div>
		<div style={{display: 'inline-block', marginTop: 14, padding: '6px 34px 10px', borderRadius: 40, background: 'rgba(214,150,150,0.92)', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 42, color: '#3a1c1c'}}>{ep === 1 ? 'الحلقة الأولى' : 'الحلقة الثانية'}</div>
	</div>
	<div dir="rtl" style={{position: 'absolute', bottom: 190, width: 1080, padding: '0 70px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 66, lineHeight: 1.35, color: '#fff7ea', textShadow: '0 4px 24px rgba(0,0,0,0.75)'}}>{hook}</div>
	<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.25}} />
</>);

export const ZFCover1: React.FC = () => {
	useFonts();
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Scene><WedTwo t={4.2} lt={4.2} id="cv1" fx={552} fy={650} z={1.32} bTurn={0.45} bLook={[1, 0]} bMouth="smile" fTurn={-0.45} fLook={[-1, 0]} fMouth="smile" /></Scene>
		<Titles ep={1} title="الأخت اللي تمنّيتها" hook={<>ما كان عندها أخت…<br /><span style={{color: '#f6c9b8'}}>فمنو هاي اللي يمها؟</span></>} />
	</AbsoluteFill>);
};

export const ZFCover2: React.FC = () => {
	useFonts();
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Scene><WedTwo t={2.6} lt={2.6} id="cv2" fx={548} fy={600} z={1.5} hug={1} bTurn={0.45} bLook={[1, 0.1]} bMouth="smile" bBlink={1} fTurn={-0.45} fLook={[-1, 0.1]} fMouth="smile" fBlink={1} /></Scene>
		{/* memory inset: the two of them at school */}
		<div style={{position: 'absolute', left: 60, top: 1130, width: 330, height: 330, borderRadius: '50%', overflow: 'hidden', border: '10px solid #fbefe2', boxShadow: '0 10px 40px rgba(0,0,0,0.5)'}}>
			<Scene vb="230 690 620 620" w={330} h={330}><HallTwo t={1} lt={1} id="cv2m" g="mem" fx={550} fy={640} z={1.0} /></Scene>
		</div>
		<Titles ep={2} title="صديقتي وأختي" hook={<>الأخت اللي تمنّتها…<br /><span style={{color: '#f6c9b8'}}>كانت يمها من زمان</span></>} />
	</AbsoluteFill>);
};

// Landscape YouTube thumbnail (1920×1080) for the full film (both episodes).
export const ZFCoverYT: React.FC = () => {
	useFonts();
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Scene vb="130 460 1300 731" w={1920} h={1080}><WedTwo t={2.6} lt={2.6} id="cvy" fx={548} fy={700} z={0.95} hug={1} bTurn={0.45} bLook={[1, 0.1]} bMouth="smile" bBlink={1} fTurn={-0.45} fLook={[-1, 0.1]} fMouth="smile" fBlink={1} /></Scene>
		<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(42,24,20,0.55) 58%, rgba(42,24,20,0.88) 100%)'}} />
		<div style={{position: 'absolute', left: 70, bottom: 70, width: 300, height: 300, borderRadius: '50%', overflow: 'hidden', border: '10px solid #fbefe2', boxShadow: '0 10px 40px rgba(0,0,0,0.5)'}}>
			<Scene vb="230 690 620 620" w={300} h={300}><HallTwo t={1} lt={1} id="cvym" g="mem" fx={550} fy={640} z={1.0} /></Scene>
		</div>
		<div dir="rtl" style={{position: 'absolute', right: 70, top: 120, width: 860, textAlign: 'center'}}>
			<div style={{display: 'inline-block', padding: '6px 34px 10px', borderRadius: 40, background: 'rgba(214,150,150,0.95)', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 44, color: '#3a1c1c'}}>القصة كاملة</div>
			<div style={{marginTop: 18, fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 132, lineHeight: 1.12, color: '#fff8ee', textShadow: '0 6px 36px rgba(40,10,10,0.8)'}}>زهراء<br />وصديقتها زهراء</div>
			<div style={{marginTop: 30, fontFamily: 'Tajawal', fontWeight: 800, fontSize: 62, lineHeight: 1.35, color: '#fff7ea', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>الأخت اللي تمنّتها…<br /><span style={{color: '#f6c9b8'}}>كانت يمها من زمان</span></div>
		</div>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: 'multiply', opacity: 0.22}} />
	</AbsoluteFill>);
};
