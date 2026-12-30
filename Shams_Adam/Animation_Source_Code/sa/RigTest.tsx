import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Char, Who} from './Rig';
const ROW1: Who[] = ['shams8', 'bro10', 'adam11', 'adamKid', 'shams11', 'bro12', 'adam15', 'shams14', 'bro16'];
const ROW2: Who[] = ['sister', 'adamBig', 'cousin', 'momA', 'dadA', 'momB', 'dadB', 'fiance', 'shams17', 'adam20'];
const W: React.FC = () => (<AbsoluteFill style={{background: '#f3ebe0'}}>
	<svg viewBox="0 0 2400 1600" width="100%" height="100%">
		<line x1={0} x2={2400} y1={740} y2={740} stroke="#bba" strokeWidth={3} />
		{ROW1.map((w, i) => <g key={w} transform={`translate(${140 + i * 260},740) scale(0.62)`}><Char who={w} ex={i % 2 ? 'n' : 'smile'} /></g>)}
		<line x1={0} x2={2400} y1={1560} y2={1560} stroke="#bba" strokeWidth={3} />
		{ROW2.map((w, i) => <g key={w} transform={`translate(${130 + i * 236},1560) scale(0.62)`}><Char who={w} body={i === 2 ? '3q' : 'f'} ex={i % 2 ? 'n' : 'smile'} /></g>)}
	</svg></AbsoluteFill>);
export const SARigTest = () => <Composition id="SARigTest" component={W} width={2400} height={1600} fps={30} durationInFrames={1} />;
