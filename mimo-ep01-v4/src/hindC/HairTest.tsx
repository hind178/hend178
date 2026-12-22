import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AdultHind, AdultHindHijab} from './rig';
import {Hind34} from './Hind34';
import {HindBack} from '../Backs';
export const HairTest: React.FC = () => (<AbsoluteFill style={{background: '#efe4d2'}}>
	<svg width={2000} height={1400} viewBox="0 0 2000 1400">
		<AdultHindHijab x={250} y={1360} scale={0.6} pose={{t: 1}} />
		<AdultHind x={650} y={1360} scale={0.6} pose={{t: 1, smile: 0.5}} />
		<Hind34 x={1150} y={760} s={0.95} P={{t: 1, smile: 0.6}} />
		<HindBack x={1700} y={800} s={0.7} t={1} />
	</svg></AbsoluteFill>);
