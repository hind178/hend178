import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AdultHind} from './rig';
import {Hind34} from './Hind34';
import {HindBack} from '../Backs';
export const HairTest: React.FC = () => (<AbsoluteFill style={{background: '#efe4d2'}}>
	<svg width={2400} height={1500} viewBox="0 0 2400 1500">
		<AdultHind x={300} y={1440} scale={0.62} pose={{t: 1, smile: 0.5}} />
		<g><clipPath id="c1"><rect x={560} y={60} width={600} height={900} rx={30} /></clipPath><rect x={560} y={60} width={600} height={900} rx={30} fill="#f7eee0" />
			<g clipPath="url(#c1)"><Hind34 x={860} y={840} s={1.0} P={{t: 1, smile: 0.6}} /></g></g>
		<g><clipPath id="c2"><rect x={1240} y={60} width={560} height={900} rx={30} /></clipPath><rect x={1240} y={60} width={560} height={900} rx={30} fill="#f7eee0" />
			<g clipPath="url(#c2)"><AdultHind x={1520} y={2700} scale={1.45} pose={{t: 1, smile: 0.5}} /></g></g>
		<g><clipPath id="c3"><rect x={1880} y={60} width={480} height={900} rx={30} /></clipPath><rect x={1880} y={60} width={480} height={900} rx={30} fill="#f7eee0" />
			<g clipPath="url(#c3)"><HindBack x={2120} y={520} s={0.62} t={1} /></g></g>
	</svg></AbsoluteFill>);
