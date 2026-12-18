// TikTok profile background (1920×1080). Centre kept clear for the round profile photo; faces stay in the middle band so a wider crop still works.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
import {GirlA, GirlB, poseAt} from '../hh/HHDance';
import {Mimo} from '../Mimo';
type P = [ZWho, number, number, number, number, number];
// One small parade along the top band (the part TikTok shows clearly); below it a soft wash so the name and stats read.
const FY = 690;
const ROW: P[] = [['granny', 260, FY, 0.25, 0.3, 0.48], ['mom', 340, FY, 0.25, 0.3, 0.48], ['aseel', 420, FY, 0.26, 0.3, 0.48], ['suha', 500, FY, 0.26, 0.3, 0.48], ['sisA', 580, FY, 0.28, 0.3, 0.48], ['zKid', 660, FY, 0.29, 0.3, 0.48], ['zTeen', 820, FY, 0.27, 0.3, 0.48], ['zBride', 900, FY, 0.27, -0.3, -0.48], ['zfAdult', 980, FY, 0.27, -0.3, -0.48], ['zfTeen', 1060, FY, 0.27, -0.3, -0.48], ['sisB', 1220, FY, 0.28, -0.3, -0.48]];
export const CastBanner: React.FC = () => {
	const dots = Array.from({length: 60}, (_, i) => ({x: (i * 331.7) % 1920, y: 40 + ((i * 197.3) % 1000), r: 6 + (i * 7) % 20, c: ['#f2c6c2', '#fbe7c9', '#d9e4cf', '#f7d9e4'][i % 4], o: 0.3 + ((i * 13) % 40) / 100}));
	return (<AbsoluteFill style={{background: 'linear-gradient(180deg, #f3dccb 0%, #f8e8da 45%, #fbf3ea 80%)'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
			{dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r * 0.8} fill={d.c} opacity={d.o * 0.7} />)}
			{/* flower swag across the top */}
			{Array.from({length: 44}, (_, i) => { const u = i / 43, x = u * 1920, y = 300 + Math.sin(u * Math.PI * 4) ** 2 * 60; const c = ['#f4c3c0', '#fffaf2', '#f7d7e0', '#fbe3c4'][i % 4]; return <g key={'g' + i} transform={`translate(${x},${y})`}><circle cx={-12} cy={10} r={17} fill="#a9c29a" opacity={0.8} /><circle r={23} fill={c} stroke="#e3b3ad" strokeWidth={2} /><circle r={7} fill="#f0c890" /></g>; })}
			<ellipse cx={800} cy={FY + 6} rx={600} ry={24} fill="#d8b49c" opacity={0.35} />
			{ROW.map(([w, x, y, s, turn, lx], i) => <Z key={w} id={'cb' + i} who={w} t={1.3 + i} seed={i * 1.7} x={x} y={y} s={s} turn={turn} look={[lx, 0]} mouth="smile" />)}
			<g transform={`translate(740,${FY + 4}) scale(0.22)`}><GirlA p={poseAt(13.3, false)} blink={false} t={13.3} hair={0} skirt={0} /></g>
			<g transform={`translate(1140,${FY + 4}) scale(0.23)`}><GirlB p={poseAt(13.3, true)} blink={false} t={13.3} hair={0} skirt={0} /></g>
			<Mimo x={1320} y={FY} scale={0.36} pose={{t: 2.2, hold: 0.3, tailFlick: 0.3, ear: 1}} />
			<rect x={0} y={0} width={1920} height={1080} fill="url(#wash)" />
			<defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0.66" stopColor="#fbf3ea" stopOpacity={0} /><stop offset="0.8" stopColor="#fbf3ea" stopOpacity={0.85} /><stop offset="1" stopColor="#fbf3ea" stopOpacity={1} /></linearGradient></defs>
		</svg>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: 'multiply', opacity: 0.28}} />
	</AbsoluteFill>);
};
