import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AdultHind, Mother, Father, Bust} from './hindC/rig';
export const Lineup: React.FC = () => {
	const t = useCurrentFrame() / 30 + 1;
	return (
		<AbsoluteFill style={{background: '#f3e9da'}}>
			<svg viewBox="0 0 2400 1500" width={2400} height={1500}>
				<Mother x={330} y={1420} scale={0.74} pose={{t, smile: 0.6, armL: [-12, -75], armR: [12, 75]}} />
				<AdultHind x={800} y={1420} scale={0.72} pose={{t, smile: 0.5}} />
				<Father x={1290} y={1420} scale={0.78} pose={{t, smile: 0.5, browIn: 0}} />
				<Bust who="hind" x={1730} y={470} scale={0.62} t={t} smile={0.6} />
				<Bust who="sister" x={2140} y={470} scale={0.62} t={t} smile={0.5} />
				<Bust who="brother" x={1730} y={1150} scale={0.62} t={t} smile={0.6} />
				<g transform="translate(1950,780) scale(1.25) translate(-500,-300)" />
			</svg>
		</AbsoluteFill>
	);
};
