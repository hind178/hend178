import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Char} from './Rig';
import {Phone} from './Props';
const W: React.FC = () => {
	const ph = [0, 0.8, 1.6, 2.4, 3.2, 4.0, 4.8, 5.6];
	return (<AbsoluteFill style={{background: '#f3ebe0'}}>
		<svg viewBox="0 0 2400 1600" width="100%" height="100%">
			<line x1={0} x2={2400} y1={700} y2={700} stroke="#bba" strokeWidth={3} />
			{ph.map((w, i) => <g key={i} transform={`translate(${150 + i * 150},700) scale(0.55)`}><Char who="shams8" body="side" walk={w} /></g>)}
			{ph.map((w, i) => <g key={i} transform={`translate(${1350 + i * 140},700) scale(0.48)`}><Char who="adam11" body="side" walk={w} flip /></g>)}
			<line x1={0} x2={2400} y1={1550} y2={1550} stroke="#bba" strokeWidth={3} />
			<g transform="translate(300,1550) scale(0.6)"><Char who="shams14" body="3q" ex="nervous" armL={{t: [-30, -560]}} armR={{t: [10, -560]}} propL={<Phone on />} /></g>
			<g transform="translate(700,1550) scale(0.6)"><Char who="shams14" body="f" ex="n" blink armL={{t: [-18, -600]}} armR={{t: [18, -600]}} propR={<Phone on />} /></g>
			<g transform="translate(1100,1550) scale(0.6)"><Char who="bro16" body="3q" ex="surprised" talk={0.7} armR={{a: -20, b: -150}} /></g>
			<g transform="translate(1500,1550) scale(0.6)"><Char who="bro16" body="f" ex="warm" /></g>
			<g transform="translate(1900,1550) scale(0.6)"><Char who="adam20" body="side" walk={1} /></g>
			<g transform="translate(2200,1550) scale(0.6)"><Char who="shams17" body="3q" ex="sad" sit /></g>
		</svg></AbsoluteFill>);
};
export const SARigTest = () => <Composition id="SARigTest" component={W} width={2400} height={1600} fps={30} durationInFrames={1} />;
