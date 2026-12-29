// covers (1080×1920) and YouTube thumbnail (1280×720): a real frame of the story world + curiosity title
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Frame, OCtx, TITLES, TITLES4, useHHFonts, sa} from './Core';
import {HHWorld} from './Story';
const AR = ['', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨'];
export const COVER_T = [0, sa(10) + 1, sa(28) + 1, sa(49) + 2, sa(85) + 4.2, sa(131) + 1.5, sa(141) + 4, sa(181) + 2, sa(205) + 2];
const HOOK = ['', 'هند تعبانة… والامتحان ما يتأجل!', 'شنو قال الطبيب؟', 'هدى دخلت عند الطبيب…', 'هند قررت تمتحن!', 'الحروف بدت تدور…', 'منو كان ينتظرها؟', 'سؤال غيّر كلشي…', 'النهاية'];
export const HHCover: React.FC<{n: number}> = ({n}) => {
	useHHFonts();
	return (<OCtx.Provider value="p"><AbsoluteFill style={{background: '#000'}}>
		<Frame W={HHWorld} ta={COVER_T[n]} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 58%, rgba(20,10,8,0.82) 100%)'}} />
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 190}}>
			<div dir="rtl" style={{padding: '10px 30px', borderRadius: 40, background: '#c25f78', color: '#fff', fontFamily: 'Alexandria', fontWeight: 800, fontSize: 44}}>حكاية هند وهدى • الحلقة {AR[n]}</div>
		</AbsoluteFill>
		<AbsoluteFill dir="rtl" style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 300, textAlign: 'center'}}>
			<div style={{fontFamily: 'Alexandria', fontWeight: 900, fontSize: 112, lineHeight: 1.2, color: '#fffaf0', textShadow: '0 6px 24px rgba(0,0,0,0.7)'}}>{TITLES[n]}</div>
			<div style={{marginTop: 22, padding: '10px 30px', borderRadius: 24, background: 'rgba(255,248,236,0.94)', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 52, color: '#5a2f2a'}}>{HOOK[n]}</div>
			<div style={{marginTop: 30, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 40, color: '#fff8ec', opacity: 0.85}}>Sofi World</div>
		</AbsoluteFill>
	</AbsoluteFill></OCtx.Provider>);
};
/** 1280×720 thumbnail: the 1920×1080 landscape frame scaled to fit */
export const HHThumb: React.FC = () => {
	useHHFonts();
	return (<AbsoluteFill style={{background: '#000'}}>
		<div style={{width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0', position: 'absolute'}}><OCtx.Provider value="l"><Frame W={HHWorld} ta={sa(205) + 2} /></OCtx.Provider></div>
		<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 35%, rgba(20,10,8,0.85) 100%)'}} />
		<AbsoluteFill dir="rtl" style={{alignItems: 'flex-start', justifyContent: 'center', paddingRight: 50}}>
			<div style={{fontFamily: 'Alexandria', fontWeight: 900, fontSize: 104, lineHeight: 1.15, color: '#fffaf0', textShadow: '0 5px 20px rgba(0,0,0,0.7)'}}>حكاية<br />هند وهدى</div>
			<div style={{marginTop: 18, padding: '8px 24px', borderRadius: 20, background: '#c25f78', fontFamily: 'Alexandria', fontWeight: 800, fontSize: 44, color: '#fff'}}>ليش جيتي وياي؟</div>
			<div style={{marginTop: 18, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 34, color: '#fff8ec'}}>Sofi World</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};

const COVER4_T = [0, sa(10) + 1, sa(49) + 2, sa(141) + 4, sa(205) + 2];
const HOOK4 = ['', 'هند تعبانة… والامتحان ما يتأجل!', 'هدى دخلت عند الطبيب…', 'منو كان ينتظرها ورا الباب؟', 'النهاية'];
export const HHCover4: React.FC<{n: number}> = ({n}) => {
	useHHFonts();
	return (<OCtx.Provider value="p"><AbsoluteFill style={{background: '#000'}}>
		<Frame W={HHWorld} ta={COVER4_T[n]} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 58%, rgba(20,10,8,0.82) 100%)'}} />
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 190}}>
			<div dir="rtl" style={{padding: '10px 30px', borderRadius: 40, background: '#c25f78', color: '#fff', fontFamily: 'Alexandria', fontWeight: 800, fontSize: 44}}>حكاية هند وهدى • الحلقة {AR[n]}</div>
		</AbsoluteFill>
		<AbsoluteFill dir="rtl" style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 300, textAlign: 'center'}}>
			<div style={{fontFamily: 'Alexandria', fontWeight: 900, fontSize: 112, lineHeight: 1.2, color: '#fffaf0', textShadow: '0 6px 24px rgba(0,0,0,0.7)'}}>{TITLES4[n]}</div>
			<div style={{marginTop: 22, padding: '10px 30px', borderRadius: 24, background: 'rgba(255,248,236,0.94)', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 52, color: '#5a2f2a'}}>{HOOK4[n]}</div>
			<div style={{marginTop: 30, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 40, color: '#fff8ec', opacity: 0.85}}>Sofi World</div>
		</AbsoluteFill>
	</AbsoluteFill></OCtx.Provider>);
};
