// «حنين ودعاء» model sheet — check the cast against the user's reference sheet.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';

const L: ZWho[] = ['han', 'duaa', 'duaa2', 'hdMom', 'hdDad', 'duaa2k', 'teacher', 'hanA', 'hdMomO', 'hdDadO'];
export const HDSheet: React.FC = () => {
	const t = useCurrentFrame() / 30 + 0.3;
	return (<AbsoluteFill style={{background: '#f4ead8'}}>
		<svg width={2400} height={1500} viewBox="0 0 2400 1500" style={{position: 'absolute'}}>
			{L.map((w, i) => <Z key={w} id={'s' + i} who={w} t={t} x={130 + i * 236} y={1020} s={0.82} />)}
			{(['han', 'duaa', 'duaa2', 'hdMom', 'hdDad'] as ZWho[]).map((w, i) => <g key={w}>
				<Z id={'q' + i} who={w} t={t} x={150 + i * 470} y={1480} s={0.5} turn={0.6} look={[0.5, 0]} mouth="smile" />
				<Z id={'c' + i} who={w} t={t} x={310 + i * 470} y={1480} s={0.5} turn={-0.4} look={[-0.4, 0.2]} mouth="sad" brows={-0.8} />
			</g>)}
		</svg>
	</AbsoluteFill>);
};
