// «Sofi World» — cast check sheet against the user's reference
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
const F = 1250;
const row: [ZWho, number, number][] = [['swRawan', 180, 0.2], ['swRawan', 430, 0.7], ['swSara', 720, 0], ['swSara', 970, 0.6], ['swMaryam', 1270, 0], ['swMom', 1560, 0], ['swMom', 1830, 0.6], ['swMomK', 2120, 0]];
export const SWSheet: React.FC = () => (<AbsoluteFill style={{background: '#fbf3e6'}}><svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{position: 'absolute'}}>
	{row.map(([w, x, tu], i) => <Z key={i} id={'s' + i} who={w} t={0.4} x={x} y={F} s={1} turn={tu} breathe={0} seed={i} mouth="smile" />)}
	{(['swK1', 'swK2', 'swK3', 'swK4'] as ZWho[]).map((w, i) => <Z key={w} id={w} who={w} t={0.4} x={1700 + i * 170} y={1390} s={0.45} breathe={0} seed={i} mouth="smile" />)}
</svg></AbsoluteFill>);
