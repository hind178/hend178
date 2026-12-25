// Covers (1080x1920) and YouTube thumbnail (1280x720) built on actual rendered episode frames (public/noor/cv/*.png).
// The frame is only zoomed/shifted (uniform scale, never stretched); Arabic text is laid out by the browser (RTL, joined letters).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useFonts} from '../lastcall/LastCallEP01';

const INK = 'rgba(16,18,34,';
const CREAM = '#fff6e6', LILAC = '#a189b6';
type CP = {img: string; title: string[]; ep: number; s?: number; tx?: number; ty?: number};
export const NRCover: React.FC<CP> = ({img, title, ep, s = 1, tx = 0, ty = 0}) => {
	useFonts();
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Img src={staticFile(`noor/cv/${img}.png`)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 960px', transform: `translate(${tx}px,${ty}px) scale(${s})`}} />
		<AbsoluteFill style={{background: `linear-gradient(180deg, ${INK}0) 48%, ${INK}0.78) 62%, ${INK}0.92) 78%, ${INK}0.55) 100%)`}} />
		<div dir="rtl" style={{position: 'absolute', left: 90, right: 90, top: 1130, textAlign: 'center'}}>
			<div style={{display: 'inline-block', padding: '6px 34px 12px', borderRadius: 40, background: LILAC, fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 50, color: CREAM}}>الحلقة {ep}</div>
			<div style={{marginTop: 34, fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 112, lineHeight: 1.18, color: CREAM, textShadow: '0 6px 30px rgba(0,0,0,0.75)'}}>{title.map((l, i) => <div key={i}>{l}</div>)}</div>
		</div>
	</AbsoluteFill>);
};
export const NRThumb: React.FC = () => {
	useFonts();
	return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Img src={staticFile('noor/cv/th4.png')} style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 720}} />
		<AbsoluteFill style={{background: `linear-gradient(270deg, ${INK}0.9) 0%, ${INK}0.72) 30%, ${INK}0) 52%)`}} />
		<div dir="rtl" style={{position: 'absolute', right: 40, top: 70, width: 560, textAlign: 'center'}}>
			<div style={{fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 104, lineHeight: 1.15, color: CREAM, textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>ليش أمها<br />ما اتصلت؟</div>
			<div style={{margin: '26px auto 0', width: 180, height: 10, borderRadius: 5, background: LILAC}} />
		</div>
	</AbsoluteFill>);
};
