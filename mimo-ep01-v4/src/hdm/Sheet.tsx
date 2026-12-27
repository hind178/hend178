// «هند وديمَن» — character check sheet (front, 3/4, side, sitting, expressions)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z} from '../zahraa/Rig';
const F = 1000;
export const HDMSheet: React.FC = () => (<AbsoluteFill style={{background: '#fbf7f0'}}><svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{position: 'absolute'}}>
	<Z id="s1" who="hnd" t={0.4} x={160} y={F} s={0.9} mouth="smile" breathe={0} seed={1} />
	<Z id="s2" who="hnd" t={0.4} x={400} y={F} s={0.9} turn={0.5} look={[0.5, 0]} mouth="soft" breathe={0} seed={1} />
	<Z id="s3" who="hnd" t={0.4} x={640} y={F} s={0.9} turn={1} look={[1, 0]} mouth="soft" breathe={0} seed={1} />
	<Z id="s4" who="hnd" t={0.4} x={900} y={F} s={0.9} sit="chair" seatY={-262} sitAmt={1} mouth="smile" breathe={0} seed={1} />
	<Z id="d1" who="dmn" t={0.4} x={1300} y={F} s={0.9} mouth="smile" breathe={0} seed={2} />
	<Z id="d2" who="dmn" t={0.4} x={1540} y={F} s={0.9} turn={-0.5} look={[-0.5, 0]} mouth="soft" breathe={0} seed={2} />
	<Z id="d3" who="dmn" t={0.4} x={1780} y={F} s={0.9} turn={-1} look={[-1, 0]} mouth="soft" breathe={0} seed={2} />
	<Z id="d4" who="dmn" t={0.4} x={2040} y={F} s={0.9} sit="chair" seatY={-262} sitAmt={1} mouth="smile" breathe={0} seed={2} />
	{(['grin', 'open', 'sad', 'frown', 'soft'] as const).map((m, i) => <g key={m}>
		<Z id={'eh' + i} who="hnd" t={0.4} x={130 + i * 210} y={1720} s={0.62} mouth={m} brows={[0.3, -0.2, 0.5, -0.5, 0.2][i]} look={[0, 0, 0.2, -0.2, 0.6][i] as number === 0 ? undefined : [[0, 0, 0.2, -0.2, 0.6][i], -0.3] as [number, number]} breathe={0} seed={1} />
		<Z id={'ed' + i} who="dmn" t={0.4} x={1270 + i * 210} y={1720} s={0.62} mouth={m} brows={[0.3, -0.2, 0.5, -0.5, 0.2][i]} breathe={0} seed={2} />
	</g>)}
</svg></AbsoluteFill>);
