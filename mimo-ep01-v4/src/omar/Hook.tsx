// 1.5 s silent hooks for the trial versions (no narration touched)
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {useFonts} from '../lastcall/LastCallEP01';
import {PhoneClose, CallClose, k, L} from './Kit';
export const HOOK_FRAMES = 45;
export const OMHook: React.FC<{ep?: number}> = ({ep = 1}) => {
	useFonts();
	const f = useCurrentFrame(), t = f / 30;
	return (<AbsoluteFill style={{background: '#000'}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920">
			<SetDefs />
			{ep === 1
				? <PhoneClose t={t} lt={t} sc={t < 0.75 ? {bal: '$160,000', trend: 1, up: 1} : {bal: '$0', empty: true, up: 1}} cool={t < 0.75 ? 0 : 0.7} zoom={L(1.12, 1.18, k(t, 0, 1.5))} buzz={t > 0.75 && t < 1.05 ? 1 : 0} />
				: <CallClose t={t} lt={t} ring={1} n={3} />}
		</svg>
	</AbsoluteFill>);
};
