import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z} from '../zahraa/Rig';
import {Bench} from './Sets';
import {lap} from './Kit';
const F = 1300;
export const BNTSit: React.FC = () => (<AbsoluteFill style={{background: '#fbf7f0'}}><svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{position: 'absolute'}}>
	{[0, 0.4, 0.8].map((tu, i) => <g key={i}><Bench x={300 + i * 700} y={F} s={1} />
		<Z id={'u' + i} who="bUncle" t={0.4} x={200 + i * 700} y={F} s={0.9} sit="chair" seatY={-290} turn={tu} breathe={0} seed={5} {...lap('bUncle', 200 + i * 700, F, 0.9, -290)} />
		<Z id={'k' + i} who="bKid" t={0.4} x={420 + i * 700} y={F} s={0.9} sit="chair" seatY={-290} turn={-tu} breathe={0} seed={1} {...lap('bKid', 420 + i * 700, F, 0.9, -290)} /></g>)}
</svg></AbsoluteFill>);
