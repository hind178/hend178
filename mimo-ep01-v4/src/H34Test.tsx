import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Hind34} from './hindC/Hind34';
import {Defs} from './kit';
export const H34Test: React.FC = () => (
	<AbsoluteFill style={{background: '#efe2cc'}}>
		<svg viewBox="0 0 2400 1400" width={2400} height={1400}>
			<Defs />
			<Hind34 x={380} y={760} s={0.95} P={{t: 1, smile: 0.4, gx: 4}} />
			<Hind34 x={1180} y={760} s={0.95} P={{t: 1, smile: 0.7, gx: 6, gy: 4, far: [-58, -42, 8], farHand: 'offer', farInFront: true}} />
			<Hind34 x={1980} y={760} s={0.95} P={{t: 1, happyEyes: 1, laugh: 1, headTilt: 6, far: [-20, -150, -10], farHand: "offer", farInFront: true, near: [-8, -125, 0]}} />
		</svg>
	</AbsoluteFill>
);
