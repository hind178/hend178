// Vertical covers, each an actual frame of its episode (same shot code) with the title on top.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HDEp} from '../hd/Kit';
import {useFonts} from '../hdm/Text';
import {EP1_SHOTS, BNT_EP1_FRAMES} from './EP1';
import {EP2_SHOTS, BNT_EP2_FRAMES} from './EP2';

const AR = ['', '١', '٢'];
const TT = ['', 'ليش ما تحچين؟', 'رجعت مرة ثانية'];
export const BNTCover: React.FC<{ep: 1 | 2}> = ({ep}) => {
	useFonts();
	return (<AbsoluteFill>
		{ep === 1 ? <HDEp list={EP1_SHOTS} frames={BNT_EP1_FRAMES} vig={0.45} /> : <HDEp list={EP2_SHOTS} frames={BNT_EP2_FRAMES} vig={0.45} />}
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(12,14,28,0.72) 0%, rgba(12,14,28,0) 34%, rgba(12,14,28,0) 72%, rgba(12,14,28,0.5) 100%)'}} />
		<AbsoluteFill style={{alignItems: 'center', paddingTop: 190}}>
			<div dir="rtl" style={{textAlign: 'center'}}>
				<div style={{display: 'inline-block', padding: '6px 34px 14px', borderRadius: 40, background: '#8a78b8', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 52, color: '#fbf6ff'}}>الحلقة {AR[ep]}</div>
				<div style={{marginTop: 26, maxWidth: 940, fontFamily: 'Alexandria', fontWeight: 800, fontSize: 108, lineHeight: 1.22, color: '#fbf6ff', textShadow: '0 6px 28px rgba(0,0,0,0.75)'}}>{TT[ep]}</div>
			</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};
