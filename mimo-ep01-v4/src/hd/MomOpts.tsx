import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
export const HDMomOpts: React.FC = () => (<AbsoluteFill style={{background: '#f4ead8'}}>
	<svg width={2000} height={1200} viewBox="0 0 2000 1200" style={{position: 'absolute'}}>
		{(['momV1', 'momV2', 'momV3'] as ZWho[]).map((w, i) => <g key={w}>
			<Z id={'m' + i} who={w} t={0.4} x={300 + i * 680} y={1130} s={1.0} mouth="smile" />
			<Z id={'d' + i} who={i === 2 ? 'duaa2' : 'duaa'} t={0.9} x={520 + i * 680} y={1130} s={0.95} mouth="soft" bagOff />
		</g>)}
	</svg>
	{['1', '2', '3'].map((n, i) => <div key={n} style={{position: 'absolute', left: 60 + i * 680, top: 30, fontSize: 90, fontWeight: 800, color: '#5a3b2e', fontFamily: 'sans-serif'}}>{n}</div>)}
</AbsoluteFill>);
