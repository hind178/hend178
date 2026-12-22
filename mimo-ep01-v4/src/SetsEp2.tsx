import React from 'react';
import {rnd, wave} from './kit';

const L = '#4a2812';

/* wooden chair seen from the front; seat top at (x, seatY) */
export const Chair: React.FC<{x: number; seatY: number; s?: number}> = ({x, seatY, s = 1}) => (
	<g transform={`translate(${x},${seatY}) scale(${s})`}>
		<ellipse cx={0} cy={230} rx={150} ry={16} fill="#2a160a" opacity={0.35} filter="url(#sB12)" />
		<rect x={-110} y={-260} width={22} height={490} rx={6} fill="url(#sWood)" stroke={L} strokeWidth={1.4} />
		<rect x={88} y={-260} width={22} height={490} rx={6} fill="url(#sWood)" stroke={L} strokeWidth={1.4} />
		{[-220, -160, -100].map((y) => <rect key={y} x={-92} y={y} width={184} height={16} rx={5} fill="#a8693c" stroke={L} strokeWidth={1.2} />)}
		<path d="M -124,0 L 124,0 L 116,30 L -116,30 Z" fill="#c88a57" stroke={L} strokeWidth={1.6} />
		<rect x={-120} y={-8} width={240} height={14} rx={6} fill="#d9a06a" stroke={L} strokeWidth={1.2} />
		<rect x={-100} y={30} width={20} height={200} fill="#7a4724" stroke={L} strokeWidth={1.2} />
		<rect x={80} y={30} width={20} height={200} fill="#7a4724" stroke={L} strokeWidth={1.2} />
		<path d="M -90,140 L 90,140" stroke="#7a4724" strokeWidth={10} />
	</g>
);

/* falling snow inside a rectangle (a window, or the whole frame outdoors) */
export const Snow: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; seed?: number}> = ({t, x, y, w, h, n = 60, seed = 3}) => (
	<g>
		<clipPath id={`snow${seed}`}><rect x={x} y={y} width={w} height={h} /></clipPath>
		<g clipPath={`url(#snow${seed})`}>{Array.from({length: n}, (_, i) => {
			const r = (k: number) => rnd(i + seed * 97, k);
			const sx = x + ((r(1) * w + 20 * Math.sin(t * (0.6 + r(2)) + i)) % w + w) % w;
			const sy = y + ((r(3) * h + t * (40 + 50 * r(4))) % h);
			return <circle key={i} cx={sx} cy={sy} r={2 + 4 * r(5)} fill="#fff" opacity={0.6 + 0.4 * r(6)} />;
		})}</g>
	</g>
);

/* the family house at night in the snow, one warm window */
export const SnowyHouse: React.FC<{t: number; mimo?: boolean}> = ({t, mimo = true}) => (
	<g>
		<defs>
			<linearGradient id="eNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2440" /><stop offset="1" stopColor="#4a5274" /></linearGradient>
			<linearGradient id="eWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9a487" /><stop offset="1" stopColor="#d9c6a6" /></linearGradient>
			<radialGradient id="eWarm" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#ffd98f" /><stop offset="1" stopColor="#e89a4a" /></radialGradient>
		</defs>
		<rect x={-1400} width={3880} height={1920} fill="url(#eNight)" />
		<circle cx={860} cy={260} r={60} fill="#f6f1dc" opacity={0.9} /><circle cx={860} cy={260} r={140} fill="#f6f1dc" opacity={0.12} filter="url(#sB30)" />
		<rect x={80} y={520} width={920} height={1100} fill="url(#eWall)" stroke="#5a4630" strokeWidth={3} />
		{Array.from({length: 14}, (_, i) => <path key={i} d={`M 80,${560 + i * 76} H 1000`} stroke="#9a8466" strokeWidth={2} opacity={0.4} />)}
		<path d="M 40,530 L 1040,530 L 1040,500 L 40,500 Z" fill="#7a5a3a" />
		<path d="M 30,505 C 200,470 880,470 1050,505 L 1050,520 L 30,520 Z" fill="#fbfdff" />
		{/* warm window */}
		<rect x={340} y={760} width={400} height={480} rx={10} fill="url(#eWarm)" stroke="#5a3a22" strokeWidth={14} />
		<circle cx={540} cy={1000} r={340} fill="#ffcf8a" opacity={0.25 + 0.03 * wave(t, 0.6)} filter="url(#sB30)" />
		<path d="M 540,760 V 1240 M 340,1000 H 740" stroke="#5a3a22" strokeWidth={10} />
		<path d="M 350,770 C 380,900 370,1100 400,1232 L 350,1232 Z M 730,770 C 700,900 710,1100 680,1232 L 730,1232 Z" fill="#c97c74" opacity={0.85} />
		<path d="M 320,1240 L 760,1240 L 760,1262 L 320,1262 Z" fill="#7a5a3a" />
		<path d="M 316,1242 C 420,1222 660,1222 764,1242 L 764,1252 L 316,1252 Z" fill="#fbfdff" />
		{/* Mimo curled on the inner sill, warm */}
		{mimo && <g transform="translate(600,1228) scale(0.42)" opacity={0.9}><path d="M -90,0 C -100,-80 -20,-130 50,-110 C 120,-90 130,-20 100,0 Z" fill="#7a3a1c" /><path d="M -90,0 C -150,-40 -150,-140 -70,-150 C -20,-150 -10,-100 -40,-70" fill="#8a4520" /></g>}
		<rect x={-1400} y={1600} width={3880} height={320} fill="#eef3fa" />
		<path d="M -1400,1590 C -600,1570 0,1600 200,1570 C 400,1590 560,1580 760,1570 C 900,1590 1080,1580 1500,1585 L 2480,1580 L 2480,1620 L -1400,1620 Z" fill="#fbfdff" />
		<ellipse cx={540} cy={1640} rx={260} ry={30} fill="#ffcf8a" opacity={0.25} filter="url(#sB12)" />
		<Snow t={t} x={-1400} y={0} w={3880} h={1920} n={420} seed={7} />
	</g>
);

/* looking into Mimo's wooden house through the round door: his blanket, a few shells — empty */
export const HouseInside: React.FC<{t: number; empty?: boolean}> = ({t}) => (
	<g>
		<defs>
			<radialGradient id="hiDark" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#5a3a22" /><stop offset="1" stopColor="#1e120a" /></radialGradient>
		</defs>
		<rect x={-1400} width={3880} height={1920} fill="#b97b48" />
		{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${i * 130 - 20},0 V 1920`} stroke="#8a5530" strokeWidth={4} opacity={0.5} />)}
		{Array.from({length: 60}, (_, i) => <path key={i} d={`M ${-1400 + rnd(i, 1) * 3880},${rnd(i, 2) * 1920} c 20,60 -10,120 10,180`} stroke="#8a5530" strokeWidth={2} opacity={0.35} fill="none" />)}
		<circle cx={540} cy={900} r={420} fill="url(#hiDark)" stroke="#4a2812" strokeWidth={14} />
		<path d="M 150,900 A 390 390 0 0 1 930,900" stroke="#d6a271" strokeWidth={14} fill="none" opacity={0.6} />
		<clipPath id="hiHole"><circle cx={540} cy={900} r={410} /></clipPath>
		<g clipPath="url(#hiHole)">
			<rect x={100} y={1050} width={880} height={300} fill="#3a2414" />
			<path d="M 250,1120 C 320,1040 560,1030 700,1080 C 790,1110 820,1160 780,1190 C 640,1230 360,1230 260,1190 Z" fill="#b8423a" stroke="#6e1f1a" strokeWidth={4} />
			{[300, 380, 460, 540, 620, 700].map((x) => <path key={x} d={`M ${x},1060 L ${x + 20},1210`} stroke="#e8c88e" strokeWidth={4} opacity={0.6} />)}
			<path d="M 300,1130 C 420,1100 600,1100 760,1140" stroke="#e8c88e" strokeWidth={4} opacity={0.6} fill="none" />
			<ellipse cx={520} cy={1110} rx={150} ry={34} fill="#6e1f1a" opacity={0.45} />
			{[[330, 1240], [700, 1250], [780, 1230]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) rotate(${i * 40}) scale(2)`}><path d="M -10,0 C -10,-10 10,-10 10,0 Z" fill="#ab7a44" stroke="#5e3a1a" strokeWidth={1} /></g>)}
			<ellipse cx={540} cy={760} rx={260} ry={120} fill="#fff" opacity={0.04 + 0.02 * wave(t, 0.3)} />
		</g>
	</g>
);
