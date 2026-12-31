// episode shells + compositions for «شمس وآدم — سبع سنوات»
import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {SetDefs, PlateCtx} from '../zahraa/Sets';
import {Shots, Shot} from '../zahraa/Common';
import {HHDefs} from '../hh/Sets';
import {OCtx, useO, useHHFonts} from '../hh/Core';
import {SA7Test} from './Test';
import {EP1B, EP1B_END} from './Ep1';
import {EP2, EP2_END} from './Ep2';
import {EP3, EP3_END} from './Ep3';

export type Sfx = [string, number, number, number?]; // file, start s, volume, duration s (loops)
const Vg: React.FC = () => {const o = useO(); const W = o === 'l' ? 1920 : 1080, H = o === 'l' ? 1080 : 1920;
	return <><defs><radialGradient id="sa7vg" cx="50%" cy="46%" r="70%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#0a0610" stopOpacity={0.55} /></radialGradient></defs><rect x={0} y={0} width={W} height={H} fill="url(#sa7vg)" /></>;};
export const Frame7: React.FC<{list: Shot[]; t: number}> = ({list, t}) => {
	const o = useO(); const W = o === 'l' ? 1920 : 1080, H = o === 'l' ? 1080 : 1920;
	return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
		<SetDefs /><HHDefs />
		<PlateCtx.Provider value={true}><Shots t={t} list={list} /></PlateCtx.Provider>
		<Vg />
	</svg>);
};
export const SfxLayer: React.FC<{list: Sfx[]; off?: number}> = ({list, off = 0}) => <>{list.map(([f, a, v, d], i) => <Sequence key={i} from={Math.round((a + off) * 30)} durationInFrames={Math.round((d ?? 4) * 30)}><Audio src={staticFile('sa7/' + f)} volume={v} loop={!!d && d > 4} /></Sequence>)}</>;
/** a story part: world list + its VO (+ sfx), timed from 0 */
export const Part: React.FC<{list: Shot[]; vo: string; sfx: Sfx[]; t0?: number; end: number; o?: 'p' | 'l'}> = ({list, vo, sfx, t0 = 0, end, o = 'p'}) => {
	useHHFonts();
	const t = Math.min(useCurrentFrame() / 30 + t0, end);
	return (<OCtx.Provider value={o}><AbsoluteFill style={{background: '#000'}}>
		<Frame7 list={list} t={t} />
		<Audio src={staticFile('sa7/' + vo)} startFrom={Math.round(t0 * 30)} />
		<SfxLayer list={sfx} off={-t0} />
	</AbsoluteFill></OCtx.Provider>);
};

export const SFX1: Sfx[] = [['birds.mp3', 3.8, 0.22, 10.2], ['steps.mp3', 9.4, 0.25], ['yard.mp3', 14.0, 0.3, 8.9], ['yard.mp3', 22.9, 0.16, 6.6], ['birds.mp3', 25.2, 0.15, 2.1],
	['home.mp3', 34.4, 0.32, 10.5], ['pour.mp3', 41.2, 0.35], ['rustle.wav', 45.2, 0.5], ['car.mp3', 47.3, 0.45], ['roomnt.mp3', 49.6, 0.35, 16.2], ['pick.wav', 59.3, 0.6], ['thump.wav', 65.8, 0.55]];
export const SFX2: Sfx[] = [['roomnt.mp3', 0, 0.35, 25.7], ['pick.wav', 21.0, 0.5], ['ping.mp3', 26.3, 0.4], ['roomnt.mp3', 25.7, 0.25, 20.5], ['yard.mp3', 36.6, 0.14, 4.3], ['ping.mp3', 46.6, 0.35],
	['tap.mp3', 60.2, 0.5], ['tap.mp3', 62.4, 0.4], ['rustle.wav', 65.1, 0.4], ['home.mp3', 66.4, 0.22, 7.0], ['birds.mp3', 73.3, 0.18, 6.0], ['home.mp3', 79.3, 0.15, 3.0], ['ring.mp3', 80.0, 0.5], ['door.mp3', 82.0, 0.45], ['steps.mp3', 82.6, 0.3], ['thump.wav', 85.1, 0.5]];
export const SFX3: Sfx[] = [['birds.mp3', 0, 0.2, 5.4], ['roomnt.mp3', 5.4, 0.2, 3.6], ['home.mp3', 9.0, 0.28, 11.1], ['pour.mp3', 11.4, 0.35], ['home.mp3', 22.2, 0.25, 3.2], ['roomnt.mp3', 25.4, 0.18, 7.9],
	['roomnt.mp3', 33.3, 0.3, 6.6], ['home.mp3', 39.9, 0.2, 2.5], ['birds.mp3', 42.4, 0.18, 6.2], ['home.mp3', 48.6, 0.2, 3.3], ['birds.mp3', 56.0, 0.15, 2.4], ['steps.mp3', 58.4, 0.22], ['yard.mp3', 63.2, 0.25, 6.4],
	['birds.mp3', 69.6, 0.2, 31]];

const HOOK = 795; // frames of the approved test used as EP1's opening (ends just before its fade)
export const ep1Frames = HOOK + Math.round((EP1B_END + 0.4) * 30);
export const SA7Ep1: React.FC = () => <AbsoluteFill style={{background: '#000'}}>
	<Sequence durationInFrames={HOOK}><SA7Test /></Sequence>
	<Sequence from={HOOK}><Part list={EP1B} vo="vo_ep1b.mp3" sfx={SFX1} end={EP1B_END} /></Sequence>
</AbsoluteFill>;
export const SA7Ep1B: React.FC = () => <Part list={EP1B} vo="vo_ep1b.mp3" sfx={SFX1} end={EP1B_END} />;
export const SA7Ep2: React.FC = () => <Part list={EP2} vo="vo_ep2.mp3" sfx={SFX2} end={EP2_END} />;
export const SA7Ep3: React.FC = () => <Part list={EP3} vo="vo_ep3.mp3" sfx={SFX3} end={EP3_END} />;

const V = {fps: 30, width: 1080, height: 1920};
export const SA7EpComps: React.FC = () => <>
	<Composition id="SA7Ep1" component={SA7Ep1} durationInFrames={ep1Frames} {...V} />
	<Composition id="SA7Ep1B" component={SA7Ep1B} durationInFrames={Math.round((EP1B_END + 0.4) * 30)} {...V} />
	<Composition id="SA7Ep2" component={SA7Ep2} durationInFrames={Math.round((EP2_END + 0.4) * 30)} {...V} />
	<Composition id="SA7Ep3" component={SA7Ep3} durationInFrames={Math.round((EP3_END + 1.2) * 30)} {...V} />
</>;
