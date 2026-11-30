import React from 'react';
import {Seg, blink, wave} from './kit';

// Adult Hind — cream hijab, burgundy cable-knit cardigan, blue trousers, white sneakers. Faces right (3/4 view).
const C = {
	skin: '#f3c9a8', skinLine: '#b9785e', hij: '#f2e8d4', hijShade: '#dccbab', hijLine: '#a58f6c',
	card: '#7d2533', cardShade: '#5c1923', cardHi: '#963847', cardLine: '#3d0f17', inner: '#efe1c4',
	tr: '#4a6590', trShade: '#364c70', trLine: '#22314d', cuff: '#5a77a3', shoe: '#f8f6f1', sole: '#d6cfc2', shoeLine: '#9e968a',
	bag: '#9b5f2f', bagLine: '#5e3416', eye: '#3a2117', lip: '#b4574f',
};

export type HindPose = {
	p: number; // walk phase (radians)
	walk: number; // 0..1 walk amount
	look: number; // 0..1 head tilts up toward something above
	wave: number; // 0..1 near arm raised waving
	smile: number; // 0..1
	t: number;
};

const Hand: React.FC<{open?: number}> = ({open = 0}) => (
	<g>
		<path d="M -13,-2 C -17,16 -15,34 -5,43 C 3,50 14,45 16,32 C 18,18 15,4 12,-2 Z" fill={C.skin} stroke={C.skinLine} strokeWidth={2.5} />
		<path d={`M 11,6 C ${22 + open * 6},${10 - open * 4} ${24 + open * 6},${22 - open * 4} 15,27`} fill={C.skin} stroke={C.skinLine} strokeWidth={2.5} />
		<path d="M -6,34 L -4,42 M 2,36 L 3,45 M 9,34 L 10,42" stroke={C.skinLine} strokeWidth={1.5} opacity={0.6} />
	</g>
);

const Shoe: React.FC = () => (
	<g transform="translate(4,8)">
		<path d="M -30,-6 C -33,18 -22,28 0,28 L 62,28 C 76,28 78,12 66,3 C 52,-8 22,-12 -4,-12 Z" fill={C.shoe} stroke={C.shoeLine} strokeWidth={2.5} />
		<path d="M -31,20 L 74,20" stroke={C.sole} strokeWidth={8} strokeLinecap="round" />
		<path d="M 12,-6 L 22,4 M 22,-6 L 30,4 M 32,-4 L 38,5" stroke={C.shoeLine} strokeWidth={2} />
	</g>
);

const Leg: React.FC<{thigh: number; knee: number; far?: boolean}> = ({thigh, knee, far}) => {
	const f = far ? C.trShade : C.tr;
	return (
		<Seg a={thigh} L={240} w1={80} w2={66} fill={f} stroke={C.trLine}
			detail={<path d="M 14,30 C 18,110 16,180 12,230" stroke={C.trLine} strokeWidth={2} opacity={0.35} fill="none" />}>
			<Seg a={knee} L={220} w1={66} w2={72} fill={f} stroke={C.trLine}
				detail={<path d="M -8,40 C -6,120 -10,170 -12,200" stroke={C.trLine} strokeWidth={2} opacity={0.3} fill="none" />}>
				<g transform={`rotate(${-(thigh + knee)})`}>
					<Shoe />
					<rect x={-38} y={-34} width={76} height={26} rx={10} fill={far ? C.trShade : C.cuff} stroke={C.trLine} strokeWidth={2.5} />
				</g>
			</Seg>
		</Seg>
	);
};

const Arm: React.FC<{up: number; fore: number; far?: boolean; open?: number}> = ({up, fore, far, open}) => {
	const f = far ? C.cardShade : C.card;
	return (
		<Seg a={up} L={168} w1={58} w2={50} fill={f} stroke={C.cardLine}
			detail={<path d="M -6,20 C -10,70 -8,120 -4,150 M 8,24 C 6,70 8,120 10,150" stroke={C.cardShade} strokeWidth={3} opacity={0.5} fill="none" />}>
			<Seg a={fore} L={146} w1={50} w2={44} fill={f} stroke={C.cardLine}>
				<rect x={-24} y={-22} width={48} height={22} rx={8} fill={C.cardShade} stroke={C.cardLine} strokeWidth={2} />
				<path d="M -14,-20 V -2 M -6,-20 V -2 M 2,-20 V -2 M 10,-20 V -2 M 18,-20 V -2" stroke={C.cardLine} strokeWidth={1.5} opacity={0.5} />
				<Hand open={open} />
			</Seg>
		</Seg>
	);
};

const cable = (x: number) => {
	let d = `M ${x},-300`;
	for (let y = -300; y < 70; y += 26) d += ` C ${x + 9},${y + 6} ${x + 9},${y + 20} ${x},${y + 26}`;
	let e = `M ${x},-300`;
	for (let y = -300; y < 70; y += 26) e += ` C ${x - 9},${y + 6} ${x - 9},${y + 20} ${x},${y + 26}`;
	return d + ' ' + e;
};

const Head: React.FC<{t: number; look: number; smile: number}> = ({t, look, smile}) => {
	const b = blink(t, 1);
	const gx = 2 + look * 2, gy = -look * 4;
	return (
		<g>
			<path d="M 0,-108 C 62,-110 96,-60 92,-5 C 90,40 75,85 40,108 C 10,125 -60,120 -90,80 C -118,35 -112,-55 -70,-90 C -50,-104 -25,-110 0,-108 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={3} />
			<path d="M -70,-60 C -86,-10 -80,40 -60,82 M -48,-88 C -62,-40 -60,10 -46,64" stroke={C.hijShade} strokeWidth={6} fill="none" strokeLinecap="round" />
			<path d="M 18,-68 C 62,-68 78,-25 74,18 C 70,58 45,84 20,84 C -6,84 -30,58 -34,18 C -38,-28 -22,-68 18,-68 Z" fill={C.skin} stroke={C.skinLine} strokeWidth={2.5} />
			<ellipse cx={52} cy={28} rx={13} ry={7} fill="#ee9688" opacity={0.35} />
			<ellipse cx={4} cy={28} rx={9} ry={6} fill="#ee9688" opacity={0.3} />
			{/* eyes */}
			<g transform={`translate(0,-2) scale(1,${b}) translate(0,2)`}>
				<path d="M 30,-2 C 34,-13 54,-13 61,-2 C 54,7 36,7 30,-2 Z" fill="#fffaf4" />
				<circle cx={45 + gx} cy={-2 + gy} r={8.5} fill={C.eye} />
				<circle cx={48 + gx} cy={-5 + gy} r={2.6} fill="#fff" />
				<path d="M -10,-2 C -7,-11 8,-11 13,-2 C 8,5 -6,5 -10,-2 Z" fill="#fffaf4" />
				<circle cx={2 + gx * 0.8} cy={-2 + gy} r={7.2} fill={C.eye} />
				<circle cx={4.5 + gx * 0.8} cy={-4.5 + gy} r={2.2} fill="#fff" />
			</g>
			<path d={b < 0.5 ? 'M 30,-2 C 40,3 52,3 61,-2' : 'M 28,-3 C 34,-15 56,-16 62,-4 L 67,-9'} stroke={C.eye} strokeWidth={3.5} fill="none" strokeLinecap="round" />
			<path d={b < 0.5 ? 'M -10,-2 C -3,2 7,2 13,-2' : 'M -11,-3 C -6,-13 9,-13 14,-3'} stroke={C.eye} strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d={`M 30,${-24 - look * 3} C 40,${-31 - look * 3} 54,${-30 - look * 3} 62,${-23 - look * 2}`} stroke="#5a3524" strokeWidth={4} fill="none" strokeLinecap="round" />
			<path d={`M -10,${-23 - look * 3} C -4,${-28 - look * 3} 6,${-28 - look * 3} 12,${-24 - look * 2}`} stroke="#5a3524" strokeWidth={3.5} fill="none" strokeLinecap="round" />
			<path d="M 67,6 C 73,16 71,22 64,24" stroke="#c48a70" strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d={`M 34,44 Q 47,${50 + 8 * smile} 60,42 ${smile > 0.3 ? `Q 47,${46 + 2 * smile} 34,44 Z` : ''}`} fill={smile > 0.3 ? '#c9645b' : 'none'} stroke={C.lip} strokeWidth={3.2} strokeLinecap="round" />
			{/* hijab framing: forehead band and under-chin wrap */}
			<path d="M -42,-6 C -46,-84 84,-100 84,-6 L 74,-14 C 68,-68 -20,-72 -30,-2 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
			<path d="M -40,38 C -24,104 66,108 82,28 L 94,38 C 82,122 -32,130 -52,48 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
			<path d="M -20,-60 C 10,-78 50,-74 70,-50" stroke={C.hijShade} strokeWidth={4} fill="none" strokeLinecap="round" />
		</g>
	);
};

export const Hind: React.FC<{x: number; y: number; scale?: number; pose: HindPose}> = ({x, y, scale = 1, pose}) => {
	const {p, walk, look, wave: wv, smile, t} = pose;
	const s = Math.sin(p);
	const nearThigh = -24 * s * walk, farThigh = 24 * s * walk;
	const nearKnee = 4 + 38 * Math.max(0, Math.cos(p)) * walk, farKnee = 4 + 38 * Math.max(0, -Math.cos(p)) * walk;
	const bob = 7 * (1 - Math.cos(2 * p)) * 0.5 * walk;
	const breathe = 1 + 0.006 * wave(t, 0.3);
	const nearUp = (14 * s * walk + 4) * (1 - wv) + (-150 + 4 * wave(t, 0.5)) * wv;
	const nearFore = (-14 - 10 * Math.max(0, -s) * walk) * (1 - wv) + (-22 + 16 * wave(t, 1.7)) * wv;
	const farUp = -14 * s * walk + 3;
	const lean = 2.5 * walk - 3 * look;
	return (
		<g transform={`translate(${x},${y}) scale(${scale})`} filter="url(#wc)">
			<ellipse cx={10} cy={6} rx={120} ry={16} fill="#5a3a22" opacity={0.18} />
			<g transform={`translate(0,${-490 + bob})`}>
				{/* far side */}
				<g transform="translate(-16,0)"><Leg thigh={farThigh} knee={farKnee} far /></g>
				<g transform={`rotate(${lean})`}>
					<g transform="translate(-50,-296)"><Arm up={farUp} fore={-12} far /></g>
				</g>
				<g transform="translate(16,0)"><Leg thigh={nearThigh} knee={nearKnee} /></g>
				{/* torso */}
				<g transform={`rotate(${lean}) scale(1,${breathe})`}>
					<defs>
						<clipPath id="cardClip"><path d="M -74,-298 C -92,-200 -96,-60 -100,74 L 106,82 C 100,-40 96,-200 82,-298 C 46,-340 -36,-340 -74,-298 Z" /></clipPath>
						<linearGradient id="cardGrad" x1="0" x2="1"><stop offset="0" stopColor={C.cardShade} /><stop offset="0.45" stopColor={C.card} /><stop offset="1" stopColor={C.cardHi} /></linearGradient>
					</defs>
					<path d="M -74,-298 C -92,-200 -96,-60 -100,74 L 106,82 C 100,-40 96,-200 82,-298 C 46,-340 -36,-340 -74,-298 Z" fill="url(#cardGrad)" stroke={C.cardLine} strokeWidth={3} />
					<g clipPath="url(#cardClip)">
						<path d={cable(-42) + ' ' + cable(-12) + ' ' + cable(16)} stroke={C.cardShade} strokeWidth={3} fill="none" opacity={0.75} />
						<path d="M 30,-300 C 34,-180 40,-40 44,90 L 72,90 C 68,-60 64,-200 56,-300 Z" fill={C.inner} stroke={C.hijLine} strokeWidth={2} />
						<path d="M 36,-260 L 62,-262 M 37,-220 L 63,-222 M 38,-180 L 64,-182 M 39,-140 L 65,-142 M 40,-100 L 66,-102 M 41,-60 L 67,-62" stroke={C.hijShade} strokeWidth={2} />
						<path d="M -90,56 L 100,62" stroke={C.cardShade} strokeWidth={26} />
						{Array.from({length: 24}, (_, i) => <path key={i} d={`M ${-86 + i * 8},44 L ${-86 + i * 8},76`} stroke={C.cardLine} strokeWidth={1.5} opacity={0.45} />)}
					</g>
					<path d="M 58,-300 C 66,-180 68,-60 72,78" stroke={C.cardLine} strokeWidth={3} fill="none" />
					{[-240, -170, -100, -30].map((yy) => <circle key={yy} cx={66 + (yy + 300) * 0.02} cy={yy} r={6} fill="#c9985a" stroke={C.bagLine} strokeWidth={1.5} />)}
					{/* bag strap + bag at the back hip */}
					<path d="M 46,-300 C 20,-200 -20,-80 -62,-10" stroke="#7b4a22" strokeWidth={11} fill="none" strokeLinecap="round" />
					<g transform={`translate(-78,0) rotate(${3 * s * walk})`}>
						<rect x={-44} y={-26} width={86} height={78} rx={14} fill={C.bag} stroke={C.bagLine} strokeWidth={3} />
						<path d="M -44,-6 C -20,12 20,12 42,-6 L 42,-22 L -44,-22 Z" fill="#8a5126" stroke={C.bagLine} strokeWidth={2.5} />
						<rect x={-6} y={4} width={12} height={14} rx={3} fill="#d2a55c" />
					</g>
					{/* hijab drape over the chest, with fringe */}
					<g transform={`translate(8,-318) rotate(${1.5 * s * walk})`}>
						<path d="M -62,-6 C -58,40 -44,100 -34,140 L 22,136 C 26,96 34,46 58,-4 C 26,-22 -32,-22 -62,-6 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
						<path d="M -34,20 C -30,70 -24,110 -18,132 M 0,10 C 4,60 6,100 6,132" stroke={C.hijShade} strokeWidth={4} fill="none" />
						{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-32 + i * 6.6},${140 - i * 0.5} l ${0.5},14`} stroke={C.hijLine} strokeWidth={2} />)}
					</g>
					{/* head */}
					<g transform={`translate(14,-352) rotate(${-14 * look + 1.2 * wave(t, 0.2)}) translate(0,-92)`}>
						<Head t={t} look={look} smile={smile} />
					</g>
					<g transform="translate(52,-294)"><Arm up={nearUp} fore={nearFore} open={wv} /></g>
				</g>
			</g>
		</g>
	);
};
