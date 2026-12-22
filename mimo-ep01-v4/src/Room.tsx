import React from 'react';
import {rnd} from './kit';
import {BrotherRoomExtras} from './Sets4';

// Painted in the same technique as Hind: soft gradients, blurred form shading, fine warm-brown lines.
const W = {wood: '#a8693c', woodHi: '#c88a57', woodSh: '#7a4724', woodDeep: '#4e2a12', line: '#4a2812'};

const RoomDefs: React.FC = () => (
	<defs>
		<linearGradient id="rWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3e6cf" /><stop offset="1" stopColor="#e7d3b2" /></linearGradient>
		<radialGradient id="rWallLight" cx="0.25" cy="0.3" r="0.7"><stop offset="0" stopColor="#fff8e8" stopOpacity="0.85" /><stop offset="1" stopColor="#fff8e8" stopOpacity="0" /></radialGradient>
		<linearGradient id="rFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a56f42" /><stop offset="1" stopColor="#c18a58" /></linearGradient>
		<linearGradient id="rWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={W.woodSh} /><stop offset="0.25" stopColor={W.wood} /><stop offset="0.6" stopColor={W.woodHi} /><stop offset="1" stopColor={W.woodSh} /></linearGradient>
		<linearGradient id="rPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={W.woodHi} /><stop offset="1" stopColor={W.wood} /></linearGradient>
		<linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbde3" /><stop offset="1" stopColor="#d6e9f5" /></linearGradient>
		<linearGradient id="rCurtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c97c74" /><stop offset="0.5" stopColor="#e2a39a" /><stop offset="1" stopColor="#b86a63" /></linearGradient>
		<linearGradient id="rBlanket" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f94ad" /><stop offset="1" stopColor="#4c7189" /></linearGradient>
		<radialGradient id="rRug" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#d59c8c" /><stop offset="1" stopColor="#b97a6b" /></radialGradient>
		<linearGradient id="rHouse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9814f" /><stop offset="0.5" stopColor="#d6a271" /><stop offset="1" stopColor="#a87345" /></linearGradient>
		<pattern id="rSprig" width={90} height={110} patternUnits="userSpaceOnUse">
			<path d="M 45,30 C 45,45 44,60 46,75 M 45,45 C 36,40 32,44 30,48 M 46,58 C 55,52 60,56 62,60" stroke="#cfb08a" strokeWidth={1.6} fill="none" strokeLinecap="round" />
			<circle cx={45} cy={26} r={3} fill="#deaa98" />
		</pattern>
		<filter id="rB4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
		<filter id="rB12" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12" /></filter>
		<filter id="rB30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
	</defs>
);

// Mimo's wooden house: x = centre, y = base on the wardrobe top
export const House: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<ellipse cx={0} cy={2} rx={112} ry={8} fill="#3a2010" opacity={0.35} filter="url(#rB4)" />
		<rect x={-104} y={-150} width={208} height={150} rx={4} fill="url(#rHouse)" stroke={W.line} strokeWidth={1.6} />
		{[-69, -34, 1, 36, 71].map((px) => <path key={px} d={`M ${px},-148 V -2`} stroke={W.woodSh} strokeWidth={1.2} opacity={0.45} />)}
		{Array.from({length: 10}, (_, i) => <path key={i} d={`M ${-98 + i * 21},${-140 + rnd(i, 3) * 40} c 4,20 -2,40 2,60`} stroke={W.woodSh} strokeWidth={0.8} opacity={0.3} fill="none" />)}
		<path d="M -104,-150 L 104,-150 L 104,-120 C 40,-130 -40,-130 -104,-120 Z" fill="#3a2010" opacity={0.25} filter="url(#rB4)" />
		<circle cx={0} cy={-82} r={31} fill="#2e1b0e" stroke={W.line} strokeWidth={1.6} />
		<circle cx={6} cy={-76} r={22} fill="#1d1008" filter="url(#rB4)" />
		<path d="M -28,-92 A 31 31 0 0 1 28,-92" stroke="#d6a271" strokeWidth={2} fill="none" opacity={0.6} />
		<path d="M -24,-34 L 32,-38" stroke={W.woodSh} strokeWidth={6} strokeLinecap="round" />
		<path d="M -24,-36 L 32,-40" stroke={W.woodHi} strokeWidth={1.5} strokeLinecap="round" opacity={0.7} />
		<path d="M -120,-144 L 0,-250 L 120,-144 L 106,-136 L 0,-230 L -106,-136 Z" fill="#8a5130" stroke={W.line} strokeWidth={1.6} strokeLinejoin="round" />
		<path d="M -106,-136 L 0,-230 L 106,-136 Z" fill="url(#rHouse)" stroke={W.line} strokeWidth={1.2} />
		<path d="M -106,-136 L 0,-230 L 0,-136 Z" fill="#3a2010" opacity={0.12} />
		<path d="M -92,-148 C -72,-166 -46,-158 -34,-172 M 62,-176 C 78,-168 92,-158 100,-148" stroke="#6f8b3d" strokeWidth={8} strokeLinecap="round" fill="none" />
		<path d="M -92,-148 C -72,-166 -46,-158 -34,-172" stroke="#9cb662" strokeWidth={3} strokeLinecap="round" fill="none" />
		<circle cx={-66} cy={-160} r={5} fill="#88a34a" /><circle cx={82} cy={-160} r={4} fill="#88a34a" />
	</g>
);

export const Wardrobe: React.FC<{x0: number; top: number; w: number; bottom: number}> = ({x0, top, w, bottom}) => {
	const x1 = x0 + w, mid = x0 + w / 2, H = bottom - top;
	const panel = (dx: number, py: number, ph: number) => (
		<g key={`${dx}-${py}`}>
			<rect x={dx} y={py} width={w / 2 - 68} height={ph} rx={5} fill="url(#rPanel)" stroke={W.woodSh} strokeWidth={1.4} />
			<path d={`M ${dx},${py + ph} L ${dx},${py} L ${dx + w / 2 - 68},${py}`} stroke="#e2ad7a" strokeWidth={2} fill="none" opacity={0.7} />
			<path d={`M ${dx + w / 2 - 68},${py} L ${dx + w / 2 - 68},${py + ph} L ${dx},${py + ph}`} stroke={W.woodDeep} strokeWidth={2} fill="none" opacity={0.5} />
		</g>
	);
	return (
		<g>
			<ellipse cx={mid} cy={bottom + 24} rx={w * 0.62} ry={22} fill="#2a160a" opacity={0.35} filter="url(#rB12)" />
			<rect x={x0 + 12} y={top + 30} width={w} height={H} fill="#3a2010" opacity={0.25} filter="url(#rB12)" />
			<rect x={x0} y={top + 44} width={w} height={H - 44} fill="url(#rWood)" stroke={W.line} strokeWidth={1.8} />
			{Array.from({length: 22}, (_, i) => {
				const gx = x0 + 8 + rnd(i, 9) * (w - 16);
				return <path key={i} d={`M ${gx},${top + 56} C ${gx + 7},${top + H * 0.35} ${gx - 6},${top + H * 0.65} ${gx + 3},${bottom - 46}`} stroke={W.woodDeep} strokeWidth={0.9} opacity={0.22} fill="none" />;
			})}
			{[x0 + 22, mid + 12].map((dx) => (
				<g key={dx}>
					<rect x={dx} y={top + 78} width={w / 2 - 34} height={H - 170} rx={6} fill="none" stroke={W.woodDeep} strokeWidth={1.6} opacity={0.7} />
					{panel(dx + 17, top + 98, (H - 230) / 2)}
					{panel(dx + 17, top + 118 + (H - 230) / 2, (H - 230) / 2 - 20)}
				</g>
			))}
			<path d={`M ${mid},${top + 44} V ${bottom - 40}`} stroke={W.woodDeep} strokeWidth={2} />
			{[mid - 16, mid + 16].map((cx) => (
				<g key={cx}><circle cx={cx} cy={(top + bottom) / 2} r={8} fill="#c9a25a" stroke="#6e4a1e" strokeWidth={1.2} /><circle cx={cx - 2} cy={(top + bottom) / 2 - 2} r={2.6} fill="#f3dda0" /></g>
			))}
			{/* cornice on top (Mimo's house sits on it) */}
			<rect x={x0 - 18} y={top} width={w + 36} height={34} rx={4} fill="url(#rWood)" stroke={W.line} strokeWidth={1.8} />
			<path d={`M ${x0 - 16},${top + 3} H ${x1 + 16}`} stroke="#e2ad7a" strokeWidth={2} opacity={0.7} />
			<rect x={x0 - 8} y={top + 32} width={w + 16} height={14} fill={W.woodHi} stroke={W.line} strokeWidth={1.2} />
			<rect x={x0 - 8} y={top + 44} width={w + 16} height={10} fill="#2a160a" opacity={0.25} filter="url(#rB4)" />
			<rect x={x0 - 6} y={bottom - 40} width={w + 12} height={40} fill={W.woodSh} stroke={W.line} strokeWidth={1.6} />
			<rect x={x0 + 10} y={bottom} width={26} height={20} rx={3} fill={W.woodDeep} /><rect x={x1 - 36} y={bottom} width={26} height={20} rx={3} fill={W.woodDeep} />
		</g>
	);
};

export const RoomWide: React.FC = () => (
	<g>
		<RoomDefs />
		<rect x={-1400} width={3880} height={1440} fill="url(#rWall)" />
		<rect x={-1400} width={3880} height={1440} fill="url(#rSprig)" opacity={0.55} />
		<rect x={-1400} width={3880} height={1440} fill="url(#rWallLight)" />
		{/* window */}
		<rect x={70} y={250} width={320} height={470} rx={10} fill="url(#rSky)" />
		<ellipse cx={170} cy={360} rx={70} ry={20} fill="#fff" opacity={0.75} filter="url(#rB4)" />
		<ellipse cx={300} cy={560} rx={55} ry={16} fill="#fff" opacity={0.65} filter="url(#rB4)" />
		<rect x={70} y={250} width={320} height={470} rx={10} fill="none" stroke="#7a5536" strokeWidth={14} />
		<path d="M 230,250 V 720 M 70,480 H 390" stroke="#7a5536" strokeWidth={10} />
		<path d="M 64,724 H 396" stroke="#5b3b22" strokeWidth={14} strokeLinecap="round" />
		{[[20, 76, 1], [440, 384, -1]].map(([a, b, k]) => (
			<g key={a}>
				<path d={`M ${a},226 C ${a + 30 * k},400 ${a + 6 * k},600 ${b},780 L ${a},780 Z`} fill="url(#rCurtain)" stroke="#94534d" strokeWidth={1.4} />
				{[0.3, 0.6].map((q) => <path key={q} d={`M ${a + (b - a) * q},230 C ${a + (b - a) * q + 10 * k},420 ${a + (b - a) * q},600 ${a + (b - a) * (q + 0.1)},778`} stroke="#a85f58" strokeWidth={2} fill="none" opacity={0.6} />)}
			</g>
		))}
		<rect x={6} y={212} width={448} height={18} rx={9} fill="#6b4529" />
		<path d="M 90,720 L 390,720 L 780,1640 L 150,1640 Z" fill="#fff4d6" opacity={0.16} filter="url(#rB12)" />
		{/* framed picture */}
		<rect x={478} y={338} width={110} height={140} fill="#3a2010" opacity={0.25} filter="url(#rB4)" />
		<rect x={470} y={330} width={110} height={140} rx={4} fill="#f1e6d1" stroke="#6b4a2f" strokeWidth={9} />
		<path d="M 482,452 L 512,392 L 536,432 L 552,412 L 570,452 Z" fill="#93b27e" /><circle cx={556} cy={374} r={11} fill="#f1b96a" />
		{/* floor */}
		<rect x={-1400} y={1420} width={3880} height={1300} fill="url(#rFloor)" />
		{[1458, 1508, 1572, 1652, 1750, 1868].map((y, i) => <path key={y} d={`M -1400,${y} H 2480`} stroke="#7e4f2a" strokeWidth={1.6} opacity={0.35 + i * 0.03} />)}
		{[[1420, 1458], [1458, 1508], [1508, 1572], [1572, 1652], [1652, 1750], [1750, 1868]].map(([a, b], i) => (
			[0, 1, 2].map((j) => { const x = ((i * 337 + j * 401) % 1000) + 40; return <path key={`${i}${j}`} d={`M ${x},${a} V ${b}`} stroke="#7e4f2a" strokeWidth={1.4} opacity={0.3} />; })
		))}
		<rect x={-1400} y={1404} width={3880} height={20} fill="#8c5a33" />
		<rect x={-1400} y={1422} width={3880} height={14} fill="#2a160a" opacity={0.2} filter="url(#rB4)" />
		{/* brother's bed */}
		<ellipse cx={140} cy={1478} rx={240} ry={18} fill="#2a160a" opacity={0.3} filter="url(#rB12)" />
		<rect x={-40} y={1100} width={44} height={390} fill="#7e4a24" />
		<path d="M -40,1182 C 60,1168 200,1168 292,1182 L 296,1240 L -40,1240 Z" fill="#f4eee2" stroke="#9e8c74" strokeWidth={1.4} />
		<path d="M -40,1228 L 300,1228 C 316,1300 320,1400 318,1468 L -40,1468 Z" fill="url(#rBlanket)" stroke="#2f4f63" strokeWidth={1.4} />
		{[40, 120, 200, 280].map((px) => <path key={px} d={`M ${px},1232 C ${px + 4},1320 ${px + 6},1400 ${px + 8},1466`} stroke="#3c5f75" strokeWidth={2} opacity={0.45} fill="none" />)}
		{[1300, 1384].map((py) => <path key={py} d={`M -40,${py} C 100,${py + 6} 220,${py + 4} 316,${py - 2}`} stroke="#3c5f75" strokeWidth={2} opacity={0.4} fill="none" />)}
		<path d="M 300,1240 C 316,1320 318,1400 316,1466" stroke="#2f4f63" strokeWidth={14} opacity={0.35} filter="url(#rB4)" fill="none" />
		<BrotherRoomExtras t={0} />
		<Wardrobe x0={620} top={560} w={380} bottom={1440} />
		{/* rug */}
		<ellipse cx={560} cy={1786} rx={480} ry={108} fill="#2a160a" opacity={0.2} filter="url(#rB12)" />
		<ellipse cx={560} cy={1770} rx={480} ry={108} fill="url(#rRug)" />
		<ellipse cx={560} cy={1770} rx={430} ry={88} fill="none" stroke="#f0d9bb" strokeWidth={5} strokeDasharray="16 10" opacity={0.85} />
		<ellipse cx={560} cy={1770} rx={480} ry={108} fill="none" stroke="#9e5f52" strokeWidth={2} />
		{/* football */}
		<ellipse cx={1012} cy={1536} rx={36} ry={7} fill="#2a160a" opacity={0.35} filter="url(#rB4)" />
		<g transform="translate(1010,1500)">
			<circle r={34} fill="#fbfaf6" stroke="#6b6b6b" strokeWidth={1.4} />
			<path d="M -8,-10 L 8,-10 L 13,5 L 0,14 L -13,5 Z" fill="#3a3a3a" />
			<circle r={34} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={10} filter="url(#rB4)" />
		</g>
	</g>
);

export const CloseBg: React.FC = () => (
	<g>
		<RoomDefs />
		<rect x={-1400} width={3880} height={1920} fill="url(#rWall)" />
		<rect x={-1400} width={3880} height={1920} fill="url(#rSprig)" opacity={0.4} filter="url(#rB4)" />
		<rect x={-60} y={100} width={420} height={640} fill="#bcd8ee" filter="url(#rB30)" />
		<path d="M -80,80 C -30,400 -50,620 -10,760 L -100,760 Z" fill="#d78f86" filter="url(#rB30)" />
		<circle cx={760} cy={320} r={110} fill="#fff3d8" opacity={0.7} filter="url(#rB30)" />
		<circle cx={260} cy={980} r={70} fill="#fff3d8" opacity={0.5} filter="url(#rB30)" />
		<rect x={-1400} width={3880} height={1920} fill="url(#rWallLight)" />
	</g>
);
