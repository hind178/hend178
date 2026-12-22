import React from 'react';
import {rnd, wave} from './kit';
import {Snow} from './SetsEp2';

const L = '#4a2812';

/* a quiet street in the snow: a row of houses, and the old storehouse with its metal door (door centre at x=sx) */
export const SnowStreet: React.FC<{t: number; sx?: number; snow?: boolean; prints?: number}> = ({t, sx = 760, snow = true, prints = 0}) => (
	<g>
		<defs>
			<linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa3bd" /><stop offset="1" stopColor="#d6dde6" /></linearGradient>
			<linearGradient id="stMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5c6670" /><stop offset="0.5" stopColor="#7d8892" /><stop offset="1" stopColor="#56606a" /></linearGradient>
		</defs>
		<rect x={-1400} width={3880} height={1920} fill="url(#stSky)" />
		{/* far houses */}
		{[[-1180, 740, 280, '#b3a084'], [-880, 790, 240, '#c2ab8c'], [-620, 720, 300, '#a99579'], [-320, 800, 240, '#bba68a'], [-40, 760, 300, '#b9a487'], [250, 700, 260, '#c7b090'], [500, 780, 220, '#a89478'], [1120, 760, 260, '#bca689'], [1420, 710, 300, '#a89478'], [1760, 790, 240, '#c7b090'], [2040, 740, 300, '#b3a084']].map(([x, y, w, c], i) => (
			<g key={i}>
				<rect x={x as number} y={y as number} width={w as number} height={1300 - (y as number)} fill={c as string} stroke="#6a5640" strokeWidth={2} />
				<path d={`M ${(x as number) - 14},${y} L ${(x as number) + (w as number) + 14},${y} L ${(x as number) + (w as number) + 14},${(y as number) - 22} C ${(x as number) + (w as number) * 0.6},${(y as number) - 40} ${(x as number) + (w as number) * 0.3},${(y as number) - 40} ${(x as number) - 14},${(y as number) - 22} Z`} fill="#fbfdff" />
				<rect x={(x as number) + (w as number) * 0.3} y={(y as number) + 120} width={(w as number) * 0.4} height={150} rx={6} fill="#e8d6a8" stroke="#5a3a22" strokeWidth={6} opacity={0.9} />
			</g>
		))}
		{/* storehouse */}
		<rect x={sx - 260} y={820} width={560} height={500} fill="#8d8a80" stroke="#4a4740" strokeWidth={3} />
		{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${sx - 260},${860 + i * 50} H ${sx + 300}`} stroke="#6e6a60" strokeWidth={2} opacity={0.5} />)}
		<path d={`M ${sx - 280},822 L ${sx + 320},822 L ${sx + 320},796 C ${sx + 160},776 ${sx - 120},776 ${sx - 280},796 Z`} fill="#fbfdff" />
		<rect x={sx - 120} y={1000} width={240} height={320} fill="url(#stMetal)" stroke="#2e3338" strokeWidth={4} />
		{Array.from({length: 10}, (_, i) => <path key={i} d={`M ${sx - 120},${1030 + i * 30} H ${sx + 120}`} stroke="#3e464e" strokeWidth={2} opacity={0.6} />)}
		<path d={`M ${sx - 120},1250 L ${sx + 120},1250 L ${sx + 120},1320 L ${sx - 120},1320 Z`} fill="#1e1812" opacity={0.85} />
		{/* ground */}
		<path d="M -1400,1300 C 260,1280 760,1290 2480,1300 L 2480,2700 L -1400,2700 Z" fill="#eef3fa" />
		<path d="M -1400,1300 L 0,1300 C 260,1280 760,1290 1080,1300 L 2480,1300 L 2480,1330 L 1080,1330 C 700,1316 300,1316 0,1330 L -1400,1330 Z" fill="#fbfdff" />
		<path d="M 380,1920 C 460,1600 520,1420 560,1310 L 640,1310 C 700,1420 820,1600 960,1920 Z" fill="#dfe6ef" opacity={0.8} />
		{/* little paw prints heading to the storehouse door */}
		{Array.from({length: 14}, (_, i) => {
			const k = i / 13, px = 300 + (sx - 300) * k + (i % 2 ? 10 : -10), py = 1800 - 500 * k;
			return <g key={i} opacity={prints * (1 - k * 0.5)} transform={`translate(${px},${py}) scale(${1.4 - k * 0.8})`}><ellipse cx={-7} cy={0} rx={5} ry={7} fill="#a9b8c9" /><ellipse cx={7} cy={-4} rx={5} ry={7} fill="#a9b8c9" /></g>;
		})}
		{snow && <Snow t={t} x={-1400} y={0} w={3880} h={1920} n={360} seed={11} />}
	</g>
);

/* inside the dim storehouse: shelves of boxes, a beam of light from a high window. Box top for Mimo at (700, 1180) */
export const Storehouse: React.FC<{t: number; door?: number}> = ({t, door = 0}) => (
	<g>
		<defs>
			<linearGradient id="shBeam" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#fff2cc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff2cc" stopOpacity={0} /></linearGradient>
			<linearGradient id="shBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a62" /><stop offset="1" stopColor="#9a6c3c" /></linearGradient>
		</defs>
		<rect x={-1400} width={3880} height={1920} fill="#3a3530" />
		{Array.from({length: 12}, (_, i) => <path key={i} d={`M -1400,${200 + i * 100} H 2480`} stroke="#2c2824" strokeWidth={3} opacity={0.6} />)}
		<rect x={760} y={180} width={200} height={130} fill="#c9d6e4" stroke="#1e1a16" strokeWidth={8} />
		<path d="M 760,310 L 960,310 L 760,1600 L 300,1600 Z" fill="url(#shBeam)" opacity={0.7 + 0.05 * wave(t, 0.4)} />
		{/* door light on the left */}
		<rect x={-20} y={1000} width={180 * door} height={700} fill="#eef3fa" opacity={0.85} />
		<rect x={-1400} y={1560} width={3880} height={1200} fill="#2a2520" />
		{/* shelves */}
		{[700, 1000].map((y) => <rect key={y} x={60} y={y} width={420} height={18} fill="#6e4a2a" stroke={L} strokeWidth={1.4} />)}
		{[[90, 600, 120, 100], [230, 620, 100, 80], [340, 580, 120, 120], [100, 880, 160, 120], [300, 900, 150, 100]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="url(#shBox)" stroke="#5a3a1e" strokeWidth={2} />)}
		{/* the box pile Mimo sits on */}
		<rect x={560} y={1180} width={300} height={200} fill="url(#shBox)" stroke="#5a3a1e" strokeWidth={2} />
		<path d="M 560,1260 H 860" stroke="#7a5228" strokeWidth={6} opacity={0.6} />
		<rect x={520} y={1380} width={400} height={200} fill="url(#shBox)" stroke="#5a3a1e" strokeWidth={2} />
		<rect x={600} y={980} width={180} height={200} fill="url(#shBox)" stroke="#5a3a1e" strokeWidth={2} />
		<path d="M 600,1060 H 780" stroke="#7a5228" strokeWidth={6} opacity={0.6} />
		{/* dust in the beam */}
		{Array.from({length: 26}, (_, i) => <circle key={i} cx={500 + 300 * rnd(i, 1) + 20 * Math.sin(t * 0.5 + i)} cy={((rnd(i, 2) * 1200 + t * 12) % 1200) + 340} r={1.6 + 2 * rnd(i, 3)} fill="#fff6dc" opacity={0.35} />)}
	</g>
);

/* spring: a big tree by the village, one long branch (top at y=branchY between x 160..900) */
export const SpringTree: React.FC<{t: number; branchY?: number; melt?: number}> = ({t, branchY = 1000, melt = 1}) => (
	<g>
		<defs>
			<linearGradient id="spSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fc8e8" /><stop offset="1" stopColor="#e8f3ea" /></linearGradient>
			<linearGradient id="spBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3a22" /><stop offset="0.5" stopColor="#7d5634" /><stop offset="1" stopColor="#4a2e18" /></linearGradient>
		</defs>
		<rect x={-1400} width={3880} height={1920} fill="url(#spSky)" />
		<circle cx={860} cy={300} r={90} fill="#fff6d6" opacity={0.85} /><circle cx={860} cy={300} r={220} fill="#fff6d6" opacity={0.18} filter="url(#sB30)" />
		{/* hills */}
		<path d="M -1400,1260 C -900,1200 -400,1320 0,1300 C 240,1180 520,1240 760,1170 C 900,1130 1000,1160 1080,1150 C 1500,1120 2000,1240 2480,1200 L 2480,1920 L -1400,1920 Z" fill="#9cc47e" />
		<path d="M -1400,1480 C -800,1420 -300,1470 300,1420 C 700,1440 1100,1380 1480,1370 C 1900,1360 2200,1420 2480,1400 L 2480,2700 L -1400,2700 Z" fill="#7fb062" />
		{[[620, 1200], [700, 1190], [940, 1150]].map(([x, y], i) => <g key={i}><rect x={x} y={y - 50} width={60} height={50} fill="#d9c6a6" stroke="#6a5640" strokeWidth={1.5} /><path d={`M ${x - 6},${y - 50} L ${x + 30},${y - 80} L ${x + 66},${y - 50} Z`} fill="#b0603a" /></g>)}
		{/* last patches of snow (melting) */}
		<g opacity={1 - melt}><path d="M -1400,1480 C -700,1450 -300,1500 0,1500 C 200,1460 500,1480 760,1460 C 900,1450 1000,1470 1080,1460 C 1600,1440 2000,1490 2480,1470 L 2480,1920 L -1400,1920 Z" fill="#eef3fa" /></g>
		{/* flowers */}
		{Array.from({length: 120}, (_, i) => <circle key={i} cx={-1400 + rnd(i, 1) * 3880} cy={1480 + rnd(i, 2) * 420} r={5 + 4 * rnd(i, 3)} fill={['#f5d24a', '#f2f2f2', '#e88aa0'][i % 3]} opacity={melt} />)}
		{/* trunk and branch */}
		<path d="M 60,1920 C 90,1500 110,1200 120,700 C 124,400 140,200 160,0 L 330,0 C 300,300 290,600 300,900 C 310,1300 330,1600 380,1920 L 390,2700 L 50,2700 Z" fill="url(#spBark)" stroke="#2e1a0c" strokeWidth={3} />
		<path d={`M 260,${branchY + 60} C 420,${branchY + 20} 640,${branchY - 10} 940,${branchY - 40} L 950,${branchY - 10} C 640,${branchY + 30} 440,${branchY + 70} 280,${branchY + 130} Z`} fill="url(#spBark)" stroke="#2e1a0c" strokeWidth={3} />
		{Array.from({length: 10}, (_, i) => <path key={i} d={`M ${150 + rnd(i, 1) * 120},${200 + i * 170} c 10,40 -6,80 4,120`} stroke="#3a2412" strokeWidth={3} opacity={0.5} fill="none" />)}
		{/* leaves */}
		{Array.from({length: 70}, (_, i) => {
			const lx = rnd(i, 4) * 1100 - 20, ly = rnd(i, 5) * 600 - 80 + (lx > 500 ? 0 : 100);
			const sw = 4 * Math.sin(t * 1.2 + i);
			return <ellipse key={i} cx={lx + sw} cy={ly} rx={60 + 50 * rnd(i, 6)} ry={40 + 30 * rnd(i, 7)} fill={['#6aa84f', '#8bc46a', '#4f8a3a'][i % 3]} opacity={0.85 * melt + 0.1} />;
		})}
		{Array.from({length: 18}, (_, i) => <ellipse key={i} cx={700 + 260 * rnd(i, 8)} cy={branchY - 60 - 40 * rnd(i, 9)} rx={26} ry={16} fill="#7dbb5c" opacity={0.9 * melt} transform={`rotate(${rnd(i, 10) * 60 - 30} ${700 + 260 * rnd(i, 8)} ${branchY - 60})`} />)}
	</g>
);

/* night sky through a child's window, one bright star (for the childhood wish) */
export const WishWindow: React.FC<{t: number}> = ({t}) => (
	<g>
		<rect x={-1400} width={3880} height={1920} fill="#e9d9c2" />
		<rect x={160} y={260} width={760} height={900} rx={16} fill="#1c2448" stroke="#6a4424" strokeWidth={26} />
		<path d="M 540,260 V 1160 M 160,710 H 920" stroke="#6a4424" strokeWidth={16} />
		{Array.from({length: 40}, (_, i) => <circle key={i} cx={180 + rnd(i, 1) * 720} cy={280 + rnd(i, 2) * 860} r={1.5 + 2 * rnd(i, 3)} fill="#fff8e0" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * (0.8 + rnd(i, 4)) + i))} />)}
		<g transform="translate(720,430)"><circle r={60} fill="#fff1b8" opacity={0.25 + 0.1 * wave(t, 0.7)} filter="url(#sB30)" /><path d="M 0,-26 L 7,-7 L 26,0 L 7,7 L 0,26 L -7,7 L -26,0 L -7,-7 Z" fill="#fff6d0" /></g>
		<path d="M 170,270 C 230,500 220,900 270,1150 L 170,1150 Z M 910,270 C 850,500 860,900 810,1150 L 910,1150 Z" fill="#d9a3a8" opacity={0.9} />
		<rect x={120} y={1160} width={840} height={40} rx={8} fill="#8a5a34" stroke={L} strokeWidth={2} />
		<rect x={-1400} y={1200} width={3880} height={720} fill="#d7c3a6" />
	</g>
);
