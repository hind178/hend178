import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, rnd, wave} from './kit';
import {HindC} from './hindC/HindC';
import {Mimo} from './Mimo';
import {CloseBg, House, RoomWide} from './Room';

const useT = () => useCurrentFrame() / FPS;
const Stage: React.FC<{children: React.ReactNode; s?: number; fx?: number; fy?: number}> = ({children, s = 1, fx = 540, fy = 960}) => (
	<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
		<Defs />
		<g transform={`translate(${fx},${fy}) scale(${s}) translate(${-fx},${-fy})`}>{children}</g>
	</svg>
);

/* 63.12–67.62 "Hind, as soon as she gets home, goes to see what Mimo is doing" */
export const ShotVisit: React.FC = () => {
	const t = useT();
	// Hind walks in toward the camera and eases to a stop below the wardrobe
	const k = ez(t, 0, 2.7, 0, 1);
	const hx = lerp(230, 330, k), hy = lerp(1560, 1835, k), hs = lerp(0.56, 0.77, k);
	const walk = ez(t, 2.3, 2.75, 1, 0);
	const p = t * Math.PI * 2 * 0.95;
	// Mimo scampers out from behind his house on top of the wardrobe, then sits up and looks down at her
	const hopK = ez(t, 1.4, 2.6, 0, 1);
	const mx = lerp(830, 690, hopK);
	const hop = t > 1.4 && t < 2.6 ? -Math.abs(Math.sin(((t - 1.4) / 1.2) * Math.PI * 3)) * 26 : 0;
	const sit = ez(t, 2.55, 2.95, 0, 1);
	return (
		<Stage s={ez(t, 0, 4.8, 1, 1.05)} fx={560} fy={900}>
			<RoomWide />
			<Mimo x={mx} y={555 + hop} scale={0.82} flip pose={{t, tilt: 26 * (1 - sit), hold: sit * 0.25, headTurn: -14 * sit, tailFlick: t > 2.9 ? 0.8 : 0.3, ear: t > 3.4 ? 1 : 0}} />
			<House x={820} y={560} />
			<HindC x={hx} y={hy} scale={hs} pose={{t, p, walk, look: ez(t, 2.4, 3.0, 0, 1), smile: ez(t, 2.8, 3.3, 0.2, 1), wave: ez(t, 3.1, 3.6, 0, 1) * (1 - ez(t, 4.3, 4.5, 0, 0.25))}} />
		</Stage>
	);
};

/* 67.62–73.12 "she enjoyed watching his little hands holding a pistachio or walnut and eating it" */
export const ShotNibble: React.FC = () => {
	const t = useT();
	// at ~70.9 s he sets the pistachio down and picks up the walnut
	const swap = t > 3.2 && t < 4.0;
	const hold = swap ? 1 - Math.sin(((t - 3.2) / 0.8) * Math.PI) * 0.9 : 1;
	const food = t < 3.6 ? 'pistachio' : 'walnut';
	const bits = Array.from({length: 10}, (_, i) => {
		const t0 = 0.3 + i * 0.32 + rnd(i) * 0.1;
		const dt = t - t0;
		if (dt < 0 || dt > 0.9 || t0 > 3.2) return null;
		return <ellipse key={i} cx={lerp(700, 745, rnd(i, 2)) + dt * (rnd(i, 3) - 0.5) * 120} cy={870 + 600 * dt * dt + 200 * dt} rx={5} ry={3.5} fill="#cdb27a" stroke="#8a6a3a" strokeWidth={1} />;
	});
	return (
		<Stage s={ez(t, 0, 5.8, 1, 1.035)} fx={460} fy={900}>
			<CloseBg />
			<House x={1040} y={1440} s={2.4} />
			{/* top of the wardrobe */}
			<g filter="url(#wc)">
				<rect x={-20} y={1440} width={1120} height={60} fill="#8a5530" stroke="#4f2b12" strokeWidth={4} />
				<rect x={-20} y={1500} width={1120} height={420} fill="#a9693a" />
				<path d="M -20,1520 H 1100" stroke="#c08250" strokeWidth={14} />
			</g>
			{t < 3.6 && <g transform="translate(730,1430)" filter="url(#wc)"><g transform="scale(3.2)"><circle r={15} fill="#a9763f" stroke="#5e3a1a" strokeWidth={2} /><path d="M 0,-15 C -3,-5 3,5 0,15 M -9,-9 C -5,-6 -7,0 -10,2 M 8,-10 C 4,-5 7,2 10,4" stroke="#6e4520" strokeWidth={1.6} fill="none" /></g></g>}
			{bits}
			<Mimo x={420} y={1440} scale={3.9} pose={{t, hold, nibble: swap ? 0 : 1, food, headTurn: swap ? -8 : 2 * wave(t, 0.2), tailFlick: 0.2, ear: (t > 1.1 && t < 1.5) || (t > 4.4 && t < 4.8) ? 1 : 0, turnNut: food === 'pistachio' ? ez(t, 1.8, 2.3, 0, 40) : 10 * wave(t, 0.3)}} />
		</Stage>
	);
};

const START = 63.12;
export const Preview: React.FC = () => (
	<AbsoluteFill style={{background: '#f1e1c3'}}>
		<Sequence durationInFrames={Math.round(4.5 * FPS) + 9}><ShotVisit /></Sequence>
		<Sequence from={Math.round(4.5 * FPS)}><Fade><ShotNibble /></Fade></Sequence>
		<Img src={staticFile('grain.png')} style={{position: 'absolute', width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.16}} />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(110,70,40,0.22))'}} />
		<Audio src={staticFile('audio/Mimo_EP01.mp3')} startFrom={Math.round(START * FPS)} endAt={Math.round((START + 10) * FPS)} />
	</AbsoluteFill>
);
const Fade: React.FC<{children: React.ReactNode}> = ({children}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: Math.min(1, f / 9)}}>{children}</AbsoluteFill>;
};
