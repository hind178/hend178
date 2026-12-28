// on-screen words: short episode title at the start, the closing line when it is spoken. Arabic RTL (Tajawal, joined letters).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, delayRender, continueRender, staticFile} from 'remotion';
/* Alexandria covers the Iraqi letters (چ گ) that Tajawal's Arabic subset lacks */
let loaded: Promise<void> | null = null;
export const useFonts = () => {
	const [h] = React.useState(() => delayRender('alexandria'));
	React.useEffect(() => {
		loaded = loaded ?? new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-arabic-wght-normal.woff2')})`, {weight: '100 900'}).load().then((f) => {document.fonts.add(f);});
		loaded.then(() => continueRender(h)).catch(() => continueRender(h));
	}, [h]);
};
import {k} from '../zahraa/Common';
const AR = ['', '١', '٢', '٣', '٤', '٥', '٦'];
export const TitleCard: React.FC<{ep: number; title: string; a?: number; b?: number; land?: boolean}> = ({ep, title, a = 0.3, b = 3.2, land}) => {
	useFonts();
	const t = useCurrentFrame() / 30, o = k(t, a, a + 0.5) * (1 - k(t, b - 0.5, b));
	if (o <= 0) return null;
	return (<AbsoluteFill style={{alignItems: 'center', paddingTop: land ? 28 : 210, opacity: o}}>
		<div dir="rtl" style={{textAlign: 'center', transform: `translateY(${(1 - k(t, a, a + 0.6)) * 16}px)`}}>
			<div style={{display: 'inline-block', padding: '4px 30px 10px', borderRadius: 40, background: 'rgba(40,30,26,0.55)', fontFamily: 'Alexandria', fontWeight: 700, fontSize: land ? 30 : 40, color: '#f6ead6'}}>الحلقة {AR[ep]}</div>
			<div style={{marginTop: land ? 8 : 18, maxWidth: land ? 1400 : 860, fontFamily: 'Alexandria', fontWeight: 700, fontSize: land ? 58 : 82, lineHeight: 1.2, color: '#fff8ec', textShadow: '0 4px 22px rgba(0,0,0,0.7), 0 0 4px rgba(0,0,0,0.5)'}}>{title}</div>
		</div>
	</AbsoluteFill>);
};
export const EndLine: React.FC<{a: number; b: number; text?: string}> = ({a, b, text = 'تابعونا حتى تشوفون باقي الأجزاء.'}) => {
	useFonts();
	const t = useCurrentFrame() / 30, o = k(t, a, a + 0.4) * (1 - k(t, b - 0.3, b));
	if (o <= 0) return null;
	return (<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 300, opacity: o}}>
		<div dir="rtl" style={{maxWidth: 1000, whiteSpace: 'pre-line', padding: '14px 34px 20px', borderRadius: 26, background: 'rgba(36,28,24,0.6)', fontFamily: 'Alexandria', fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: '#fff8ec', textAlign: 'center'}}>{text}</div>
	</AbsoluteFill>);
};
