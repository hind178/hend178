/* Covers from real frames + full YouTube 16:9 version + YouTube thumbnail. */
import React from 'react';
import {AbsoluteFill, Composition, Freeze, Sequence, Series} from 'remotion';
import {useHHFonts} from '../hh/Core';
import {Orient, sec} from './Kit';
import {Episode, EP1, EP2, EP3} from './Episodes';
import {E1G} from './Ep1';
import {MemWrap} from './Ep2';

type Shot = [number, React.FC<{d: number}>];
const ShotAt: React.FC<{shots: Shot[]; i: number; f: number; len: number; o?: 'p' | 'l'}> = ({shots, i, f, len, o = 'p'}) => {
	const a = sec(shots[i][0]), b = i + 1 < shots.length ? sec(shots[i + 1][0]) : sec(len);
	const C = shots[i][1];
	return <Orient.Provider value={o}><Freeze frame={f}><AbsoluteFill><C d={b - a} /></AbsoluteFill></Freeze></Orient.Provider>;
};
const Num: React.FC<{n: string; size: number}> = ({n, size}) => (
	<div style={{width: size, height: size, borderRadius: size, background: '#f0c67c', border: `${size * 0.06}px solid #fff6e4`, boxShadow: '0 6px 20px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center',
		fontFamily: 'Noto Naskh Arabic, Amiri, DejaVu Sans, serif', fontWeight: 700, fontSize: size * 0.62, color: '#6e2f3c', lineHeight: 1}}>{n}</div>);
const CoverText: React.FC<{title: string; n: string}> = ({title, n}) => (
	<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 170}}>
		<div style={{fontFamily: 'Aref Ruqaa', fontSize: 132, color: '#fff6e4', textShadow: '0 6px 24px rgba(0,0,0,.75), 0 0 4px rgba(0,0,0,.6)', direction: 'rtl', lineHeight: 1.15}}>سرّ الصورة</div>
		<div style={{display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', gap: 26, marginTop: 18}}>
			<Num n={n} size={128} />
			<div style={{fontFamily: 'Alexandria', fontWeight: 700, fontSize: 62, color: '#fff', background: 'rgba(110,47,60,.85)', padding: '14px 36px', borderRadius: 30, direction: 'rtl'}}>{title}</div>
		</div>
	</AbsoluteFill>);
const top = <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,10,30,.55) 0%, rgba(10,10,30,0) 38%)'}} />;

const Cover1: React.FC = () => { useHHFonts(); return <AbsoluteFill><ShotAt shots={EP1.shots} i={23} f={26} len={EP1.len} />{top}<CoverText title="صورة مو إلها" n="١" /></AbsoluteFill>; };
const Cover2: React.FC = () => { useHHFonts(); return <AbsoluteFill><ShotAt shots={EP2.shots} i={5} f={64} len={EP2.len} />{top}<CoverText title="أخوها عرف" n="٢" /></AbsoluteFill>; };
const Cover3: React.FC = () => {
	useHHFonts();
	return (<AbsoluteFill><ShotAt shots={EP3.shots} i={22} f={80} len={EP3.len} />
		<div style={{position: 'absolute', right: 70, top: 640, width: 360, height: 640, transform: 'rotate(4deg)', border: '14px solid #fffaf0', boxShadow: '0 10px 30px rgba(0,0,0,.4)', overflow: 'hidden', background: '#000'}}>
			<div style={{position: 'relative', width: 1080, height: 1920, transform: 'scale(0.3333)', transformOrigin: '0 0'}}><Freeze frame={70}><MemWrap><Orient.Provider value="p"><E1G d={114} /></Orient.Provider></MemWrap></Freeze></div>
		</div>
		{top}<CoverText title="مو كل ذكرى وعد" n="٣" /></AbsoluteFill>);
};

/* full YouTube 16:9: three episodes, inner «تابعونا» VO cut, no CTA cards */
const CUT1 = 79.54, CUT2 = 79.1;
const YT: React.FC = () => (<AbsoluteFill style={{background: '#000'}}><Series>
	<Series.Sequence durationInFrames={sec(CUT1)}><Episode id="ep1" o="l" cutEnd={CUT1} /></Series.Sequence>
	<Series.Sequence durationInFrames={sec(CUT2)}><Episode id="ep2" o="l" cutEnd={CUT2} /></Series.Sequence>
	<Series.Sequence durationInFrames={sec(EP3.len)}><Episode id="ep3" o="l" /></Series.Sequence>
</Series></AbsoluteFill>);
export const YT_LEN = sec(CUT1) + sec(CUT2) + sec(EP3.len);

/* YouTube thumbnail 1280×720: real landscape frame (EP1 phone moment) + title */
const Thumb: React.FC = () => {
	useHHFonts();
	return (<AbsoluteFill>
		<div style={{position: 'relative', flexShrink: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}><ShotAt shots={EP1.shots} i={23} f={26} len={EP1.len} o="l" /></div>
		<AbsoluteFill style={{background: 'linear-gradient(270deg, rgba(10,10,30,.75) 0%, rgba(10,10,30,.2) 45%, rgba(10,10,30,0) 70%)'}} />
		<AbsoluteFill style={{alignItems: 'flex-end', justifyContent: 'center', paddingRight: 60}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontSize: 150, color: '#fff6e4', textShadow: '0 6px 24px rgba(0,0,0,.8)', direction: 'rtl', lineHeight: 1.1}}>سرّ الصورة</div>
			<div style={{fontFamily: 'Alexandria', fontWeight: 700, fontSize: 44, color: '#f0c67c', direction: 'rtl', marginTop: 10, textShadow: '0 3px 12px rgba(0,0,0,.8)'}}>حكاية شمس وآدم كاملة</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};

export const SACovers = () => (<>
	<Composition id="SA-Cover1" component={Cover1} width={1080} height={1920} fps={30} durationInFrames={300} />
	<Composition id="SA-Cover2" component={Cover2} width={1080} height={1920} fps={30} durationInFrames={300} />
	<Composition id="SA-Cover3" component={Cover3} width={1080} height={1920} fps={30} durationInFrames={300} />
	<Composition id="SA-YT" component={YT} width={1920} height={1080} fps={30} durationInFrames={YT_LEN} />
	<Composition id="SA-Thumb" component={Thumb} width={1280} height={720} fps={30} durationInFrames={300} />
</>);
