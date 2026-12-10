import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Person, Who} from './Person';
const W: Who[] = ['reem12', 'reem18', 'reemUni', 'zaid', 'sara', 'abu', 'um'];
export const CastTest: React.FC = () => (<AbsoluteFill style={{background: '#e8dfd2'}}>
	<svg width={2000} height={1250} viewBox="0 0 2000 1250">
		{W.map((w, i) => <Person key={w} id={'c' + i} who={w} x={150 + i * 280} y={1150} s={1.15} />)}
	</svg></AbsoluteFill>);
