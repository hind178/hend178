// Shared frame for every «أسيل وسُهى» episode: grade, vignette, paper, narration, captions, title, fades.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../lastcall/LastCallEP01';
import {SetDefs} from '../zahraa/Sets';
import {Captions, Title, Grade, Vig, Paper, Shots, Shot, k, FadeBlack, LandFrame} from '../zahraa/Common';
import {AM} from './ASets';
import {CAP, EP_LEN} from './Caps';

export const FPS = 30;
export const epFrames = (i: number) => Math.ceil((EP_LEN[i] + 1.2) * FPS);

/** colour grade per mood (EP1 honey · EP2 olive · EP3 blue-grey · EP4 cool → neutral; mem = warm flashback) */
export const AGrade: React.FC<{m: AM; a?: number}> = ({m, a = 1}) => {
	if (m === 'e1') return <><Grade c="#ffcf9a" a={0.16 * a} mode="soft-light" /><Grade c="#fff0dc" a={0.05 * a} mode="screen" /></>;
	if (m === 'mem') return <><Grade c="#ffc46a" a={0.28 * a} mode="soft-light" /><Grade c="#fff2c8" a={0.14 * a} mode="screen" /></>;
	if (m === 'e2') return <><Grade c="#8f8f6c" a={0.22 * a} mode="color" /><Grade c="#d6d0b8" a={0.1 * a} mode="multiply" /></>;
	if (m === 'e3') return <><Grade c="#6f86a2" a={0.3 * a} mode="color" /><Grade c="#c6d2de" a={0.14 * a} mode="multiply" /></>;
	if (m === 'e4') return <><Grade c="#9fb0bf" a={0.14 * a} mode="color" /><Grade c="#eef2f4" a={0.05 * a} mode="screen" /></>;
	return <Grade c="#3e4a7a" a={0.32 * a} mode="multiply" />;
};
export const Dark: React.FC<{a: number}> = ({a}) => <Grade c="#1a1420" a={a} mode="multiply" />;

export const AEp: React.FC<{ep: number; shots: Shot[]; title: [string, string]; titleAt: [number, number]; noText?: boolean; vig?: (t: number) => number; endBlack?: number; land?: boolean}> = ({ep, shots, title, titleAt, noText, vig, endBlack, land}) => {
	useFonts();
	const t = useCurrentFrame() / FPS;
	const len = EP_LEN[ep];
	const fadeOut = endBlack != null ? (t >= endBlack ? 1 : 0) : k(t, len - 0.9, len + 0.1);
	return (<LandFrame land={land}><AbsoluteFill style={{background: '#000', overflow: land ? 'visible' : undefined}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: land ? 'visible' : undefined}}>
			<SetDefs />
			<Shots t={t} list={shots} />
			<Vig a={vig ? vig(t) : 0.45} />
		</svg>
		<Paper a={0.36} />
		{!noText && <Title t={t} a={titleAt[0]} b={titleAt[1]} big={title[0]} small={title[1]} y={250} />}
		{!noText && <Captions lines={CAP[ep]} />}
		<FadeBlack o={fadeOut} />
	</AbsoluteFill></LandFrame>);
};
