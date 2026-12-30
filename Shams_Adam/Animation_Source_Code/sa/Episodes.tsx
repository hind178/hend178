import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile} from 'remotion';
import {useHHFonts} from '../hh/Core';
import {Orient, EpTitle, CTA, sec} from './Kit';
import {EP1_SHOTS, EP1_LEN} from './Ep1';
import {EP2_SHOTS, EP2_LEN} from './Ep2';
import {EP3_SHOTS, EP3_LEN} from './Ep3';

type Shot = [number, React.FC<{d: number}>];
export type Sfx = {src: string; at: number; to?: number; vol: number; loop?: boolean};
export type EpDef = {shots: Shot[]; len: number; vo: string; title: string; n: string; cta?: [number, string]; sfx: Sfx[]};

export const Episode: React.FC<{id: string; o?: 'p' | 'l'; cutEnd?: number}> = ({id, o = 'p', cutEnd}) => {
	useHHFonts();
	const ep = EPS[id];
	const end = sec(cutEnd ?? ep.len);
	const cuts = ep.shots.map(([s]) => sec(s));
	return (<Orient.Provider value={o}><AbsoluteFill style={{background: '#000'}}>
		{ep.shots.map(([, C], i) => {
			const a = cuts[i], b = Math.min(end, i + 1 < cuts.length ? cuts[i + 1] : end);
			return b > a ? <Sequence key={i} from={a} durationInFrames={b - a}><AbsoluteFill><C d={b - a} /></AbsoluteFill></Sequence> : null;
		})}
		<Sequence from={0} durationInFrames={Math.min(cuts[1] + 30, 100)}><EpTitle title={ep.title} n={ep.n} d={Math.min(cuts[1] + 30, 100)} /></Sequence>
		{ep.cta && !cutEnd && <Sequence from={sec(ep.cta[0])} durationInFrames={end - sec(ep.cta[0])}><CTA text={ep.cta[1]} d={end - sec(ep.cta[0])} /></Sequence>}
		<Audio src={staticFile(ep.vo)} endAt={end} />
		{ep.sfx.filter((s) => sec(s.at) < end).map((s, i) => {
			const d = Math.min(end, s.to !== undefined ? sec(s.to) : end) - sec(s.at);
			return <Sequence key={i} from={sec(s.at)} durationInFrames={d}><Audio src={staticFile(`sa/sfx/${s.src}.mp3`)} loop={s.loop} volume={(f) => s.vol * Math.min(1, f / 10, (d - f) / 12)} /></Sequence>;
		})}
	</AbsoluteFill></Orient.Provider>);
};

export const EP1: EpDef = {shots: EP1_SHOTS, len: EP1_LEN, vo: 'sa/ep1_vo.mp3', title: 'صورة مو إلها', n: 'سرّ الصورة · الحلقة الأولى', cta: [79.6, 'تابعونا… الحلقة الثانية: أخوها عرف'],
	sfx: [
		{src: 'roomnt', at: 0, to: 14.42, vol: 0.3, loop: true},
		{src: 'door', at: 14.5, vol: 0.3},
		{src: 'birds', at: 14.42, to: 35.66, vol: 0.28, loop: true},
		{src: 'steps', at: 17.5, to: 23.88, vol: 0.32, loop: true},
		{src: 'yard', at: 23.88, to: 26.44, vol: 0.22, loop: true},
		{src: 'room', at: 35.66, to: 40.14, vol: 0.25, loop: true},
		{src: 'home', at: 40.14, to: 60.4, vol: 0.22, loop: true},
		{src: 'car', at: 60.4, to: 64.14, vol: 0.2},
		{src: 'roomnt', at: 64.14, to: 83.8, vol: 0.3, loop: true},
		{src: 'steps', at: 70.3, to: 72.5, vol: 0.25, loop: true},
	]};

export const EP2: EpDef = {shots: EP2_SHOTS, len: EP2_LEN, vo: 'sa/ep2_vo.mp3', title: 'أخوها عرف', n: 'سرّ الصورة · الحلقة الثانية', cta: [79.2, 'تابعونا… الحلقة الثالثة: مو كل ذكرى وعد'],
	sfx: [
		{src: 'roomnt', at: 0, to: 33.96, vol: 0.3, loop: true},
		{src: 'steps', at: 8.9, to: 11.0, vol: 0.25, loop: true},
		{src: 'home', at: 33.96, to: 36.86, vol: 0.2, loop: true},
		{src: 'room', at: 36.86, to: 40.82, vol: 0.22, loop: true},
		{src: 'birds', at: 40.82, to: 43.1, vol: 0.25, loop: true},
		{src: 'room', at: 43.1, to: 49.24, vol: 0.22, loop: true},
		{src: 'yard', at: 49.24, to: 52.9, vol: 0.18, loop: true},
		{src: 'room', at: 52.9, to: 56.34, vol: 0.2, loop: true},
		{src: 'birds', at: 56.34, to: 61.64, vol: 0.25, loop: true},
		{src: 'room', at: 61.64, to: 66.28, vol: 0.2, loop: true},
		{src: 'birds', at: 66.28, to: 69.42, vol: 0.25, loop: true},
		{src: 'home', at: 69.42, to: 72.36, vol: 0.2, loop: true},
		{src: 'home', at: 72.36, to: 83.23, vol: 0.12, loop: true},
		{src: 'steps', at: 72.5, to: 74.3, vol: 0.22, loop: true},
	]};
export const EP3: EpDef = {shots: EP3_SHOTS, len: EP3_LEN, vo: 'sa/ep3_vo.mp3', title: 'مو كل ذكرى وعد', n: 'سرّ الصورة · الحلقة الثالثة',
	sfx: [
		{src: 'birds', at: 0, to: 11.02, vol: 0.25, loop: true},
		{src: 'steps', at: 5.4, to: 10.9, vol: 0.22, loop: true},
		{src: 'room', at: 11.02, to: 16.54, vol: 0.22, loop: true},
		{src: 'home', at: 16.54, to: 19.36, vol: 0.2, loop: true},
		{src: 'room', at: 19.36, to: 26.56, vol: 0.2, loop: true},
		{src: 'home', at: 26.56, to: 41.04, vol: 0.2, loop: true},
		{src: 'birds', at: 41.04, to: 44.88, vol: 0.25, loop: true},
		{src: 'room', at: 44.88, to: 54.1, vol: 0.2, loop: true},
		{src: 'yard', at: 54.1, to: 57.4, vol: 0.15, loop: true},
		{src: 'home', at: 60.04, to: 63.68, vol: 0.14, loop: true},
		{src: 'yard', at: 63.68, to: 69.62, vol: 0.15, loop: true},
		{src: 'room', at: 69.62, to: 73.06, vol: 0.2, loop: true},
		{src: 'birds', at: 73.06, to: 82.7, vol: 0.25, loop: true},
		{src: 'steps', at: 73.06, to: 80.9, vol: 0.25, loop: true},
		{src: 'home', at: 82.7, to: 87.78, vol: 0.2, loop: true},
		{src: 'room', at: 87.78, to: 91.79, vol: 0.18, loop: true},
	]};
const EPS: Record<string, EpDef> = {ep1: EP1, ep2: EP2, ep3: EP3};
export const SAEpisodes = () => (<>
	<Composition id="SA-EP1" component={Episode} defaultProps={{id: 'ep1'}} width={1080} height={1920} fps={30} durationInFrames={sec(EP1.len)} />
	<Composition id="SA-EP2" component={Episode} defaultProps={{id: 'ep2'}} width={1080} height={1920} fps={30} durationInFrames={sec(EP2.len)} />
	<Composition id="SA-EP3" component={Episode} defaultProps={{id: 'ep3'}} width={1080} height={1920} fps={30} durationInFrames={sec(EP3.len)} />
</>);
