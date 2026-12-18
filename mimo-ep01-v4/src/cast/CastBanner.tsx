// TikTok profile background (1920×1080). Centre kept clear for the round profile photo; faces stay in the middle band so a wider crop still works.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
import {GirlA, GirlB, poseAt} from '../hh/HHDance';
import {Mimo} from '../Mimo';
type P = [ZWho, number, number, number, number, number];
const BACK: P[] = [['granny', 80, 930, 0.56, 0.35, 0.6], ['aseel', 240, 915, 0.58, 0.3, 0.5], ['zBride', 410, 905, 0.6, 0.25, 0.6], ['zfAdult', 580, 905, 0.6, -0.25, -0.6],
	['zTeen', 1340, 915, 0.6, 0.3, 0.5], ['zfTeen', 1505, 915, 0.6, -0.3, -0.5], ['suha', 1670, 915, 0.58, -0.3, -0.5], ['mom', 1840, 930, 0.56, -0.35, -0.6]];
const FRONT: P[] = [['sisA', 140, 1065, 0.55, 0.35, 0.6], ['zKid', 640, 1070, 0.6, -0.2, -0.4], ['sisB', 1790, 1065, 0.55, -0.35, -0.6]];
export const CastBanner: React.FC = () => {
	const dots = Array.from({length: 60}, (_, i) => ({x: (i * 331.7) % 1920, y: 40 + ((i * 197.3) % 1000), r: 6 + (i * 7) % 20, c: ['#f2c6c2', '#fbe7c9', '#d9e4cf', '#f7d9e4'][i % 4], o: 0.3 + ((i * 13) % 40) / 100}));
	return (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #fff6ea 0%, #f6e3cf 45%, #e9c9b4 100%)'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
			{dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} opacity={d.o} />)}
			{Array.from({length: 30}, (_, i) => { const a = Math.PI * i / 29, x = 960 - Math.cos(a) * 330, y = 760 - Math.sin(a) * 420 + (i % 2) * 12; const c = ['#f4c3c0', '#fffaf2', '#f7d7e0', '#fbe3c4'][i % 4]; return <g key={'g' + i} transform={`translate(${x},${y})`}><circle cx={-14} cy={11} r={20} fill="#a9c29a" opacity={0.85} /><circle r={27} fill={c} stroke="#e3b3ad" strokeWidth={2} /><circle r={8} fill="#f0c890" /></g>; })}
			<ellipse cx={960} cy={1080} rx={1100} ry={120} fill="#d8b49c" opacity={0.35} />
			{[...BACK, ...FRONT].map(([w, x, y, s, turn, lx], i) => <Z key={w} id={'cb' + i} who={w} t={1.3 + i} seed={i * 1.7} x={x} y={y} s={s} turn={turn} look={[lx, 0]} mouth="smile" />)}
			<g transform="translate(400,1085) scale(0.42)"><GirlA p={poseAt(13.3, false)} blink={false} t={13.3} hair={0} skirt={0} /></g>
			<g transform="translate(1545,1085) scale(0.44)"><GirlB p={poseAt(13.3, true)} blink={false} t={13.3} hair={0} skirt={0} /></g>
			<Mimo x={1310} y={1068} scale={0.62} pose={{t: 2.2, hold: 0.3, tailFlick: 0.3, ear: 1}} />
		</svg>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: 'multiply', opacity: 0.28}} />
	</AbsoluteFill>);
};
