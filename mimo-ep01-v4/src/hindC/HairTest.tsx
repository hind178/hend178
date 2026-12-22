import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AdultHind, HindHairSide, HindHairPony} from './rig';
const L = ['1', '2', '3'];
export const HairTest: React.FC = () => (<AbsoluteFill style={{background: '#efe4d2'}}>
	<svg width={2400} height={1500} viewBox="0 0 2400 1500">
		{[AdultHind, HindHairSide, HindHairPony].map((H, i) => (<g key={i}>
			<H x={180 + i * 800} y={1440} scale={0.62} pose={{t: 1, smile: 0.5}} />
			<g><clipPath id={`cl${i}`}><rect x={330 + i * 800} y={40} width={440} height={760} rx={30} /></clipPath>
				<rect x={330 + i * 800} y={40} width={440} height={760} rx={30} fill="#f7eee0" />
				<g clipPath={`url(#cl${i})`}><H x={550 + i * 800} y={2740} scale={1.45} pose={{t: 1, smile: 0.5}} /></g></g>
			<text x={550 + i * 800} y={870} fontSize={70} fontWeight={700} textAnchor="middle" fill="#5a3a28">{L[i]}</text>
		</g>))}
	</svg></AbsoluteFill>);
