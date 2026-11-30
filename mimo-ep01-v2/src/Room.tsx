import React from 'react';
import {rnd} from './kit';

const W = {wood: '#a9693a', woodHi: '#c08250', woodSh: '#7e4a24', line: '#4f2b12'};

// Mimo's wooden house: x = centre, y = base (sits on the wardrobe top)
export const House: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front = true}) => (
	<g transform={`translate(${x},${y}) scale(${s})`} filter="url(#wc)">
		{front && <>
			<rect x={-105} y={-152} width={210} height={152} rx={6} fill="#c89262" stroke={W.line} strokeWidth={3} />
			{[-70, -35, 0, 35, 70].map((px) => <path key={px} d={`M ${px},-150 V -2`} stroke={W.woodSh} strokeWidth={2} opacity={0.55} />)}
			<circle cx={0} cy={-84} r={32} fill="#3a2416" stroke={W.line} strokeWidth={3} />
			<path d="M -30,-90 A 32 32 0 0 1 30,-90" stroke="#5e3b22" strokeWidth={5} fill="none" opacity={0.6} />
			<path d="M -22,-36 L 30,-40" stroke={W.woodSh} strokeWidth={7} strokeLinecap="round" />
			<path d="M -118,-146 L 0,-252 L 118,-146 L 104,-138 L 0,-232 L -104,-138 Z" fill="#8f5530" stroke={W.line} strokeWidth={3} strokeLinejoin="round" />
			<path d="M -104,-138 L 0,-232 L 104,-138 Z" fill="#b97b48" stroke={W.line} strokeWidth={2} />
			{[-60, -20, 20, 60].map((px) => <path key={px} d={`M ${px},${-138 - (104 - Math.abs(px)) * 0.9 + 4} V -140`} stroke={W.woodSh} strokeWidth={2} opacity={0.5} />)}
			<path d="M -90,-150 C -70,-170 -40,-160 -30,-176 M 60,-178 C 76,-170 92,-160 100,-148" stroke="#6e8a3a" strokeWidth={9} strokeLinecap="round" fill="none" />
			<circle cx={-68} cy={-160} r={6} fill="#88a34a" /><circle cx={84} cy={-160} r={5} fill="#88a34a" />
		</>}
	</g>
);

// tall wardrobe: left, top (y of top edge), width, bottom
export const Wardrobe: React.FC<{x0: number; top: number; w: number; bottom: number}> = ({x0, top, w, bottom}) => {
	const x1 = x0 + w, mid = x0 + w / 2;
	return (
		<g filter="url(#wc)">
			<rect x={x0 - 18} y={top} width={w + 36} height={38} rx={6} fill={W.woodSh} stroke={W.line} strokeWidth={3} />
			<rect x={x0 - 8} y={top + 30} width={w + 16} height={16} fill={W.woodHi} stroke={W.line} strokeWidth={2} />
			<rect x={x0} y={top + 44} width={w} height={bottom - top - 44} fill={W.wood} stroke={W.line} strokeWidth={3} />
			{Array.from({length: 18}, (_, i) => {
				const gx = x0 + 10 + rnd(i, 9) * (w - 20);
				return <path key={i} d={`M ${gx},${top + 60} C ${gx + 8},${top + 300} ${gx - 6},${bottom - 300} ${gx + 4},${bottom - 20}`} stroke={W.woodSh} strokeWidth={1.6} opacity={0.35} fill="none" />;
			})}
			{[x0 + 22, mid + 10].map((dx) => (
				<g key={dx}>
					<rect x={dx} y={top + 80} width={w / 2 - 32} height={bottom - top - 220} rx={8} fill="none" stroke={W.line} strokeWidth={3} />
					<rect x={dx + 18} y={top + 100} width={w / 2 - 68} height={(bottom - top - 260) / 2} rx={6} fill={W.woodHi} opacity={0.5} stroke={W.woodSh} strokeWidth={2} />
					<rect x={dx + 18} y={top + 120 + (bottom - top - 260) / 2} width={w / 2 - 68} height={(bottom - top - 260) / 2 - 20} rx={6} fill={W.woodHi} opacity={0.5} stroke={W.woodSh} strokeWidth={2} />
				</g>
			))}
			<path d={`M ${mid},${top + 44} V ${bottom}`} stroke={W.line} strokeWidth={3} />
			<circle cx={mid - 16} cy={(top + bottom) / 2} r={9} fill="#d8b46a" stroke={W.line} strokeWidth={2} />
			<circle cx={mid + 16} cy={(top + bottom) / 2} r={9} fill="#d8b46a" stroke={W.line} strokeWidth={2} />
			<rect x={x0 - 6} y={bottom - 40} width={w + 12} height={40} fill={W.woodSh} stroke={W.line} strokeWidth={3} />
			<rect x={x0 + 10} y={bottom} width={26} height={22} fill={W.line} /><rect x={x1 - 36} y={bottom} width={26} height={22} fill={W.line} />
		</g>
	);
};

const Wallpaper: React.FC<{h: number}> = ({h}) => (
	<>
		<defs>
			<pattern id="sprig" width={90} height={110} patternUnits="userSpaceOnUse">
				<path d="M 45,30 C 45,45 44,60 46,75 M 45,45 C 36,40 32,44 30,48 M 46,58 C 55,52 60,56 62,60" stroke="#c9a77c" strokeWidth={2.5} fill="none" strokeLinecap="round" />
				<circle cx={45} cy={26} r={4} fill="#d99a8a" />
				<path d="M 0,100 C 0,108 2,110 2,110" stroke="#c9a77c" strokeWidth={2} />
			</pattern>
			<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1e1c3" /><stop offset="1" stopColor="#e6cfa6" /></linearGradient>
			<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9834f" /><stop offset="1" stopColor="#a06a3a" /></linearGradient>
		</defs>
		<rect width={1080} height={h} fill="url(#wall)" />
		<rect width={1080} height={h} fill="url(#sprig)" opacity={0.45} />
	</>
);

export const RoomWide: React.FC = () => (
	<g>
		<Wallpaper h={1440} />
		{/* window + light */}
		<g filter="url(#wc)">
			<rect x={70} y={250} width={320} height={470} rx={12} fill="#9fc6e4" stroke="#6b4a2f" strokeWidth={16} />
			<path d="M 230,250 V 720 M 70,480 H 390" stroke="#6b4a2f" strokeWidth={12} />
			<ellipse cx={170} cy={360} rx={60} ry={22} fill="#fff" opacity={0.8} />
			<ellipse cx={300} cy={560} rx={50} ry={18} fill="#fff" opacity={0.7} />
			<path d="M 40,230 C 70,400 50,600 76,760 L 20,760 L 20,230 Z" fill="#d78f86" stroke="#9c5a52" strokeWidth={3} />
			<path d="M 420,230 C 390,400 410,600 384,760 L 440,760 L 440,230 Z" fill="#d78f86" stroke="#9c5a52" strokeWidth={3} />
			<rect x={10} y={214} width={440} height={22} rx={10} fill="#7a5132" />
		</g>
		<path d="M 90,720 L 390,720 L 760,1620 L 160,1620 Z" fill="#fff4d6" opacity={0.16} />
		{/* small framed picture */}
		<g filter="url(#wc)"><rect x={470} y={330} width={110} height={140} rx={6} fill="#efe4cf" stroke="#6b4a2f" strokeWidth={10} />
			<path d="M 482,450 L 512,390 L 536,430 L 552,410 L 570,450 Z" fill="#8fae7a" /><circle cx={556} cy={372} r={12} fill="#f1b96a" /></g>
		{/* floor */}
		<rect y={1420} width={1080} height={500} fill="url(#floor)" />
		{[1462, 1514, 1580, 1660, 1760, 1880].map((y) => <path key={y} d={`M 0,${y} H 1080`} stroke="#7e4f28" strokeWidth={3} opacity={0.4} />)}
		<rect y={1404} width={1080} height={22} fill="#8c5a33" />
		{/* brother's bed (left) */}
		<g filter="url(#wc)">
			<rect x={-40} y={1180} width={330} height={60} rx={14} fill="#f2ece0" stroke="#8b7a64" strokeWidth={3} />
			<path d="M -40,1230 L 300,1230 L 320,1470 L -40,1470 Z" fill="#5f87a0" stroke="#2f4f63" strokeWidth={3} />
			{[40, 120, 200, 280].map((px) => <path key={px} d={`M ${px},1232 L ${px + 8},1470`} stroke="#2f4f63" strokeWidth={3} opacity={0.4} />)}
			{[1300, 1380].map((py) => <path key={py} d={`M -40,${py} L 316,${py}`} stroke="#2f4f63" strokeWidth={3} opacity={0.4} />)}
			<rect x={-40} y={1100} width={40} height={400} fill="#7e4a24" />
		</g>
		<Wardrobe x0={620} top={560} w={380} bottom={1440} />
		{/* rug */}
		<ellipse cx={560} cy={1770} rx={480} ry={110} fill="#c98a7c" stroke="#9a5c50" strokeWidth={6} opacity={0.9} />
		<ellipse cx={560} cy={1770} rx={420} ry={84} fill="none" stroke="#efd7b8" strokeWidth={6} strokeDasharray="18 12" />
		{/* brother's football */}
		<g transform="translate(1010,1500)" filter="url(#wc)"><circle r={34} fill="#fbfaf6" stroke="#3a3a3a" strokeWidth={3} />
			<path d="M -8,-10 L 8,-10 L 13,5 L 0,14 L -13,5 Z" fill="#333" /></g>
	</g>
);

export const CloseBg: React.FC = () => (
	<g>
		<Wallpaper h={1920} />
		<g filter="url(#blur18)">
			<rect x={-40} y={120} width={360} height={520} fill="#bcd8ee" />
			<path d="M -60,100 C -20,400 -40,600 -10,700 L -80,700 Z" fill="#d78f86" />
			<circle cx={720} cy={300} r={80} fill="#fff3d8" opacity={0.7} />
			<circle cx={180} cy={900} r={60} fill="#fff3d8" opacity={0.5} />
		</g>
		<rect width={1080} height={1920} fill="#f6e8cc" opacity={0.25} />
	</g>
);
