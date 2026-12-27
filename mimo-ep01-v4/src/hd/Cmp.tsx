// comparison sheet: the «حنين ودعاء» cast in a row, same order as the user's reference sheets
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
const L: ZWho[] = ['han', 'duaa', 'hanA', 'hdDad', 'hdMom', 'teacher', 'duaa2k'];
export const HDCmp: React.FC = () => (<AbsoluteFill style={{background: '#fbf3e4'}}>
	<svg width={2400} height={1100} viewBox="0 0 2400 1100" style={{position: 'absolute'}}>
		{L.map((w, i) => <Z key={w} id={'c' + i} who={w} t={0.4} x={190 + i * 335} y={1060} s={1} mouth="smile" breathe={0} />)}
	</svg></AbsoluteFill>);
