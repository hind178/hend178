// covers (1080×1920) from a real frame of each episode + YouTube thumbnail (1280×720) from the 16:9 cut
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HDEp} from './Kit';
import {LISTS, FR, TITLES} from './Eps';
import {useFonts} from './Text';
const AR = ['', '١', '٢', '٣', '٤', '٥', '٦'];
export const COVER_AT = [0, 5.6, 3.6, 28.2, 35.5, 1.6, 53.5];
export const HDMCover: React.FC<{ep: number}> = ({ep}) => {
	useFonts();
	return (<AbsoluteFill>
		<HDEp list={LISTS[ep]} frames={FR[ep]} vig={0.5} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,14,12,0.72) 0%, rgba(20,14,12,0) 34%, rgba(20,14,12,0) 70%, rgba(20,14,12,0.55) 100%)'}} />
		<AbsoluteFill style={{alignItems: 'center', paddingTop: 170}}>
			<div dir="rtl" style={{textAlign: 'center'}}>
				<div style={{display: 'inline-block', padding: '6px 34px 14px', borderRadius: 40, background: '#d98f7a', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 52, color: '#fff8ec'}}>الحلقة {AR[ep]}</div>
				<div style={{marginTop: 26, maxWidth: 940, fontFamily: 'Alexandria', fontWeight: 800, fontSize: 104, lineHeight: 1.22, color: '#fff8ec', textShadow: '0 6px 28px rgba(0,0,0,0.75)'}}>{TITLES[ep]}</div>
			</div>
		</AbsoluteFill>
		<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 150}}>
			<div dir="rtl" style={{fontFamily: 'Alexandria', fontWeight: 600, fontSize: 50, color: '#fff3e0', textShadow: '0 3px 14px rgba(0,0,0,0.8)'}}>هند وديمَن</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};
export const HDMThumb: React.FC = () => {
	useFonts();
	const sc = 1280 / 1920;
	return (<AbsoluteFill style={{background: '#000'}}>
		<div style={{position: 'absolute', width: 1920, height: 1080, transform: `translate(-560px, -50px) scale(${sc * 1.45})`, transformOrigin: '0 0'}}>
			<HDEp list={LISTS[1]} frames={FR[1]} land vig={0.5} />
		</div>
		<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(20,14,12,0) 42%, rgba(20,14,12,0.85) 72%)'}} />
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'flex-end', paddingRight: 56}}>
			<div dir="rtl" style={{textAlign: 'right', maxWidth: 520}}>
				<div style={{fontFamily: 'Alexandria', fontWeight: 800, fontSize: 100, lineHeight: 1.15, color: '#fff8ec', textShadow: '0 5px 22px rgba(0,0,0,0.8)'}}>عبالي بس آني هيچ</div>
				<div style={{marginTop: 18, fontFamily: 'Alexandria', fontWeight: 600, fontSize: 40, color: '#f2c9b8', textShadow: '0 3px 12px rgba(0,0,0,0.8)'}}>هند وديمَن</div>
			</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};

/* v2 covers: one per merged episode, from a real frame of that episode */
import {HDMM, MTITLES} from './Merge';
export const COVER2_AT = [0, 168, 2879, 2530];
export const HDMCover2: React.FC<{m: number}> = ({m}) => {
	useFonts();
	return (<AbsoluteFill>
		<HDMM m={m} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,14,12,0.72) 0%, rgba(20,14,12,0) 34%, rgba(20,14,12,0) 70%, rgba(20,14,12,0.55) 100%)'}} />
		<AbsoluteFill style={{alignItems: 'center', paddingTop: 170}}>
			<div dir="rtl" style={{textAlign: 'center'}}>
				<div style={{display: 'inline-block', padding: '6px 34px 14px', borderRadius: 40, background: '#d98f7a', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 52, color: '#fff8ec'}}>الحلقة {AR[m]}</div>
				<div style={{marginTop: 26, maxWidth: 940, fontFamily: 'Alexandria', fontWeight: 800, fontSize: 104, lineHeight: 1.22, color: '#fff8ec', textShadow: '0 6px 28px rgba(0,0,0,0.75)'}}>{MTITLES[m]}</div>
			</div>
		</AbsoluteFill>
		<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 150}}>
			<div dir="rtl" style={{fontFamily: 'Alexandria', fontWeight: 600, fontSize: 50, color: '#fff3e0', textShadow: '0 3px 14px rgba(0,0,0,0.8)'}}>هند وديمَن</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};
