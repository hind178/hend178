// «Mimo» — the three episodes as one 16:9 YouTube film, Hind without hijab.
import React from 'react';
import {AbsoluteFill, Series, Freeze, Img, staticFile} from 'remotion';
import {useFonts} from './lastcall/LastCallEP01';
import {LandFrame} from './zahraa/Common';
import {MLand} from './Sets4';
import {Episode5} from './Episode5';
import {Episode02, EP02_FRAMES} from './Episode02';
import {Episode03, EP03_FRAMES} from './Episode03';
export const MIMO1_FRAMES = 2928;
/* native 16:9: the 1080×1920 stage seen through a wide window (sets are drawn wide for this) */
export const WIN = {h: 1500, y: 230};
const WS = 1080 / WIN.h;
export const MLandFrame: React.FC<{children: React.ReactNode}> = ({children}) => (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
	<style>{'svg{overflow:visible}'}</style>
	<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${960 - 540 * WS}px,${-WIN.y * WS}px) scale(${WS})`}}>
		<MLand.Provider value={true}>{children}</MLand.Provider>
	</div></AbsoluteFill>);
export const MimoLand: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Series>
		<Series.Sequence durationInFrames={MIMO1_FRAMES}><MLandFrame><Episode5 /></MLandFrame></Series.Sequence>
		<Series.Sequence durationInFrames={EP02_FRAMES}><MLandFrame><Episode02 /></MLandFrame></Series.Sequence>
		<Series.Sequence durationInFrames={EP03_FRAMES}><MLandFrame><Episode03 /></MLandFrame></Series.Sequence>
	</Series>
</AbsoluteFill>);
export const MimoYTTest: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<style>{'svg{overflow:visible}'}</style>
	<Series>
		<Series.Sequence durationInFrames={MIMO1_FRAMES}><LandFrame land><Episode5 /></LandFrame></Series.Sequence>
		<Series.Sequence durationInFrames={EP02_FRAMES}><LandFrame land><Episode02 /></LandFrame></Series.Sequence>
		<Series.Sequence durationInFrames={EP03_FRAMES}><LandFrame land><Episode03 /></LandFrame></Series.Sequence>
	</Series>
</AbsoluteFill>);

/* 16:9 cover: Hind (new look) with Mimo on her hand, title on the right */
export const MimoCoverYT: React.FC<{fr?: number; z?: number; oy?: number}> = ({fr = 2100, z = 1.05, oy = 300}) => {
	useFonts();
	return (<AbsoluteFill style={{background: '#2a1a12', overflow: 'hidden'}}>
		<div style={{position: 'absolute', left: -60, top: -oy, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: '0 0'}}>
			<Episode5 />
		</div>
		<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 45%, rgba(46,26,18,0.8) 50.5%, rgba(42,26,18,1) 53%, rgba(42,26,18,1) 100%)'}} />
		<div dir="rtl" style={{position: 'absolute', right: 60, top: 150, width: 820, textAlign: 'center'}}>
			<div style={{display: 'inline-block', padding: '6px 34px 10px', borderRadius: 40, background: 'rgba(214,150,110,0.95)', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 46, color: '#3a1c10'}}>القصة كاملة</div>
			<div style={{marginTop: 10, fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 210, lineHeight: 1.1, color: '#fff6e8', textShadow: '0 8px 40px rgba(30,10,0,0.8)'}}>ميمو</div>
			<div style={{marginTop: 0, fontFamily: 'Tajawal', fontWeight: 700, fontSize: 70, lineHeight: 1.3, color: '#fff3e0', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>السنجاب اللي<br /><span style={{color: '#f2b77e'}}>علّم هند أصعب درس</span></div>
		</div>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: 'multiply', opacity: 0.2, objectFit: 'cover'}} />
	</AbsoluteFill>);
};
