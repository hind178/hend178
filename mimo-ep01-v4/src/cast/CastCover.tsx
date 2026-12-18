// TikTok cast cover (1080×1920): every character drawn with our Z rig. Textless; TikTok grid crops to the centre 3:4.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
import {GirlA, GirlB, poseAt} from '../hh/HHDance';
import {Mimo} from '../Mimo';
type P = [ZWho, number, number, number, number, number]; // who, x, y, s, turn, lookX
const BACK: P[] = [['granny', 100, 960, 0.58, 0.35, 0.6], ['aseel', 268, 940, 0.6, 0.3, 0.5], ['zBride', 450, 930, 0.62, 0.25, 0.6], ['zfAdult', 630, 930, 0.62, -0.25, -0.6], ['suha', 812, 940, 0.6, -0.3, -0.5], ['mom', 982, 960, 0.58, -0.35, -0.6]];
const MID: P[] = [['sisA', 95, 1330, 0.6, 0.35, 0.6], ['zTeen', 330, 1310, 0.64, 0.3, 0.5], ['zfTeen', 750, 1310, 0.64, -0.3, -0.5], ['sisB', 985, 1330, 0.6, -0.35, -0.6]];
const FRONT: P[] = [['zKid', 540, 1620, 0.74, 0, 0]];
const Petal: React.FC<{x: number; y: number; r: number; c: string; o: number}> = ({x, y, r, c, o}) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} />;
export const CastCover: React.FC = () => {
	const dots = Array.from({length: 46}, (_, i) => ({x: (i * 233.7) % 1080, y: 80 + ((i * 419.3) % 1780), r: 6 + (i * 7) % 22, c: ['#f2c6c2', '#fbe7c9', '#d9e4cf', '#f7d9e4'][i % 4], o: 0.35 + ((i * 13) % 40) / 100}));
	return (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #fff6ea 0%, #f6e3cf 45%, #e9c9b4 100%)'}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
			{dots.map((d, i) => <Petal key={i} {...d} />)}
			{Array.from({length: 34}, (_, i) => { const u = i / 33, a = Math.PI * u, x = 540 - Math.cos(a) * 500, y = 740 - Math.sin(a) * 430 + (i % 2) * 14; const c = ['#f4c3c0', '#fffaf2', '#f7d7e0', '#fbe3c4'][i % 4]; return <g key={'g' + i} transform={`translate(${x},${y})`}><circle cx={-16} cy={12} r={22} fill="#a9c29a" opacity={0.85} /><circle r={30} fill={c} stroke="#e3b3ad" strokeWidth={2} /><circle r={9} fill="#f0c890" /></g>; })}
			<ellipse cx={540} cy={1630} rx={620} ry={150} fill="#d8b49c" opacity={0.35} />
			{[...BACK, ...MID, ...FRONT].map(([w, x, y, s, turn, lx], i) => <Z key={w} id={'cc' + i} who={w} t={1.3 + i} seed={i * 1.7} x={x} y={y} s={s} turn={turn} look={[lx, 0]} mouth="smile" />)}
			{/* Hind & Huda (dance) and Mimo, in their own styles */}
			<g transform="translate(205,1640) scale(0.5)"><GirlA p={poseAt(13.3, false)} blink={false} t={13.3} hair={0} skirt={0} /></g>
			<g transform="translate(880,1640) scale(0.52)"><GirlB p={poseAt(13.3, true)} blink={false} t={13.3} hair={0} skirt={0} /></g>
			<Mimo x={690} y={1655} scale={0.75} flip pose={{t: 2.2, hold: 0.3, tailFlick: 0.3, ear: 1}} />
		</svg>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.3}} />
	</AbsoluteFill>);
};
