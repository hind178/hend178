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

const LegPass: React.FC<{thigh: number; knee: number; far?: boolean; ink?: boolean}> = ({thigh, knee, far, ink}) => {
	const f = far ? C.trShade : C.tr;
	return (
		<Seg ink={ink} a={thigh} L={200} w1={96} w2={86} fill={f} stroke={C.trLine}
			detail={<path d="M 16,30 C 20,90 18,150 14,190" stroke={C.trLine} strokeWidth={2} opacity={0.35} fill="none" />}>
			<Seg ink={ink} a={knee} L={186} w1={86} w2={96} fill={f} stroke={C.trLine}
				detail={<path d="M -10,30 C -8,90 -12,140 -14,170" stroke={C.trLine} strokeWidth={2} opacity={0.3} fill="none" />}>
				{!ink && <g transform={`rotate(${-(thigh + knee)})`}>
					<Shoe />
					<rect x={-49} y={-34} width={98} height={28} rx={12} fill={far ? C.trShade : C.cuff} stroke={C.trLine} strokeWidth={2.5} />
				</g>}
			</Seg>
		</Seg>
	);
};
const Leg: React.FC<{thigh: number; knee: number; far?: boolean}> = (pr) => <g><LegPass {...pr} ink /><LegPass {...pr} /></g>;

const ArmPass: React.FC<{up: number; fore: number; far?: boolean; open?: number; ink?: boolean}> = ({up, fore, far, open, ink}) => {
	const f = far ? C.cardShade : C.card;
	return (
		<Seg ink={ink} a={up} L={134} w1={64} w2={56} fill={f} stroke={C.cardLine}
			detail={<path d="M -8,20 C -11,60 -9,95 -5,118 M 9,24 C 7,60 9,95 11,118" stroke={C.cardShade} strokeWidth={3} opacity={0.5} fill="none" />}>
			<Seg ink={ink} a={fore} L={116} w1={56} w2={48} fill={f} stroke={C.cardLine}>
				{!ink && <>
				<rect x={-26} y={-22} width={52} height={22} rx={8} fill={C.cardShade} stroke={C.cardLine} strokeWidth={2} />
				<path d="M -14,-20 V -2 M -6,-20 V -2 M 2,-20 V -2 M 10,-20 V -2 M 18,-20 V -2" stroke={C.cardLine} strokeWidth={1.5} opacity={0.5} />
				<Hand open={open} /></>}
			</Seg>
		</Seg>
	);
};
const Arm: React.FC<{up: number; fore: number; far?: boolean; open?: number}> = (pr) => <g><ArmPass {...pr} ink /><ArmPass {...pr} /></g>;

const cable = (x: number) => {
	let d = `M ${x},-270`, e = `M ${x},-270`;
	for (let y = -270; y < 70; y += 26) {
		d += ` C ${x + 9},${y + 6} ${x + 9},${y + 20} ${x},${y + 26}`;
		e += ` C ${x - 9},${y + 6} ${x - 9},${y + 20} ${x},${y + 26}`;
	}
	return d + ' ' + e;
};
const Head: React.FC<{t: number; look: number; smile: number}> = ({t, look, smile}) => {
	const b = blink(t, 1);
	const gx = 2 + look * 2, gy = -look * 4;
	return (
		<g>
			<path d="M 0,-108 C 62,-110 96,-60 92,-5 C 90,40 75,85 40,108 C 10,125 -60,120 -90,80 C -118,35 -112,-55 -70,-90 C -50,-104 -25,-110 0,-108 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={3} />
			<path d="M -70,-60 C -86,-10 -80,40 -60,82 M -48,-88 C -62,-40 -60,10 -46,64" stroke={C.hijShade} strokeWidth={6} fill="none" strokeLinecap="round" />
			<path d="M 18,-68 C 64,-68 82,-24 78,20 C 74,62 46,88 18,88 C -8,88 -32,60 -36,18 C -40,-28 -24,-68 18,-68 Z" fill={C.skin} stroke={C.skinLine} strokeWidth={2.5} />
			<ellipse cx={56} cy={32} rx={14} ry={8} fill="#ee9688" opacity={0.35} />
			<ellipse cx={2} cy={32} rx={10} ry={7} fill="#ee9688" opacity={0.3} />
			{/* eyes */}
			<g transform={`translate(0,-2) scale(1,${b}) translate(0,2)`}>
				<path d="M 27,0 C 31,-17 57,-17 64,0 C 57,11 34,11 27,0 Z" fill="#fffaf4" />
				<circle cx={45 + gx} cy={0 + gy} r={11} fill={C.eye} /><circle cx={45 + gx} cy={0 + gy} r={5} fill="#120905" />
				<circle cx={49 + gx} cy={-4 + gy} r={3.4} fill="#fff" />
				<path d="M -13,0 C -10,-14 10,-14 15,0 C 10,9 -8,9 -13,0 Z" fill="#fffaf4" />
				<circle cx={2 + gx * 0.8} cy={0 + gy} r={9.5} fill={C.eye} />
				<circle cx={5 + gx * 0.8} cy={-3.5 + gy} r={2.8} fill="#fff" />
			</g>
			<path d={b < 0.5 ? 'M 27,0 C 38,6 54,6 64,0' : 'M 25,-1 C 31,-19 58,-20 65,-3 L 71,-8'} stroke={C.eye} strokeWidth={3.5} fill="none" strokeLinecap="round" />
			<path d={b < 0.5 ? 'M -13,0 C -4,5 8,5 15,0' : 'M -14,-1 C -9,-16 10,-16 16,-1'} stroke={C.eye} strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d={`M 28,${-28 - look * 3} C 38,${-35 - look * 3} 54,${-34 - look * 3} 63,${-27 - look * 2}`} stroke="#5a3524" strokeWidth={4} fill="none" strokeLinecap="round" />
			<path d={`M -12,${-27 - look * 3} C -5,${-32 - look * 3} 7,${-32 - look * 3} 14,${-28 - look * 2}`} stroke="#5a3524" strokeWidth={3.5} fill="none" strokeLinecap="round" />
			<path d="M 70,12 C 76,22 74,28 67,30" stroke="#c48a70" strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d={`M 36,52 Q 49,${58 + 8 * smile} 62,50 ${smile > 0.3 ? `Q 49,${54 + 2 * smile} 36,52 Z` : ''}`} fill={smile > 0.3 ? '#c9645b' : 'none'} stroke={C.lip} strokeWidth={3.2} strokeLinecap="round" />
			{/* hijab framing: forehead band and under-chin wrap */}
			<path d="M -42,-6 C -46,-84 84,-100 84,-6 L 74,-14 C 68,-68 -20,-72 -30,-2 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
			<path d="M -42,44 C -26,110 68,114 84,32 L 96,42 C 84,128 -34,136 -54,54 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
			<path d="M -20,-60 C 10,-78 50,-74 70,-50" stroke={C.hijShade} strokeWidth={4} fill="none" strokeLinecap="round" />
		</g>
	);
};

const CARD = 'M -70,-232 C -84,-180 -92,-80 -106,70 C -60,84 60,88 112,76 C 100,-70 94,-180 82,-232 C 70,-262 40,-272 6,-272 C -30,-272 -58,-262 -70,-232 Z';

export const Hind: React.FC<{x: number; y: number; scale?: number; pose: HindPose}> = ({x, y, scale = 1, pose}) => {
	const {p, walk, look, wave: wv, smile, t} = pose;
	const s = Math.sin(p);
	const nearThigh = -22 * s * walk, farThigh = 22 * s * walk;
	const nearKnee = 4 + 34 * Math.max(0, Math.cos(p)) * walk, farKnee = 4 + 34 * Math.max(0, -Math.cos(p)) * walk;
	const bob = 6 * (1 - Math.cos(2 * p)) * 0.5 * walk;
	const breathe = 1 + 0.006 * wave(t, 0.3);
	const nearUp = (13 * s * walk + 5) * (1 - wv) + (-150 + 4 * wave(t, 0.5)) * wv;
	const nearFore = (-12 - 10 * Math.max(0, -s) * walk) * (1 - wv) + (-24 + 16 * wave(t, 1.7)) * wv;
	const farUp = -13 * s * walk + 4;
	const lean = 2 * walk - 3 * look;
	return (
		<g transform={`translate(${x},${y}) scale(${scale})`} filter="url(#wc)">
			<ellipse cx={10} cy={6} rx={125} ry={16} fill="#5a3a22" opacity={0.18} />
			<g transform={`translate(0,${-418 + bob})`}>
				<g transform="translate(-24,0)"><Leg thigh={farThigh} knee={farKnee} far /></g>
				<g transform={`rotate(${lean})`}>
					<g transform="translate(-58,-226)"><Arm up={farUp} fore={-12} far /></g>
				</g>
				<g transform="translate(22,0)"><Leg thigh={nearThigh} knee={nearKnee} /></g>
				<g transform={`rotate(${lean}) scale(1,${breathe})`}>
					<defs>
						<clipPath id="cardClip"><path d={CARD} /></clipPath>
						<linearGradient id="cardGrad" x1="0" x2="1"><stop offset="0" stopColor={C.cardShade} /><stop offset="0.45" stopColor={C.card} /><stop offset="1" stopColor={C.cardHi} /></linearGradient>
					</defs>
					<path d={CARD} fill="url(#cardGrad)" stroke={C.cardLine} strokeWidth={3} />
					<g clipPath="url(#cardClip)">
						<path d={cable(-50) + ' ' + cable(-16) + ' ' + cable(14)} stroke={C.cardShade} strokeWidth={3} fill="none" opacity={0.7} />
						<path d="M 34,-250 C 38,-160 42,-40 46,90 L 76,90 C 72,-50 68,-160 62,-250 Z" fill={C.inner} stroke={C.hijLine} strokeWidth={2} />
						<path d="M 40,-200 L 66,-202 M 41,-160 L 67,-162 M 42,-120 L 68,-122 M 43,-80 L 69,-82 M 44,-40 L 70,-42" stroke={C.hijShade} strokeWidth={2} />
						<path d="M -110,58 C -50,70 60,74 116,62" stroke={C.cardShade} strokeWidth={26} fill="none" />
						{Array.from({length: 28}, (_, i) => <path key={i} d={`M ${-104 + i * 8},${46 + i * 0.2} L ${-104 + i * 8},${80}`} stroke={C.cardLine} strokeWidth={1.5} opacity={0.45} />)}
					</g>
					<path d="M 64,-240 C 70,-150 72,-50 76,80" stroke={C.cardLine} strokeWidth={3} fill="none" />
					{[-170, -110, -50, 10].map((yy) => <circle key={yy} cx={70 + (yy + 250) * 0.018} cy={yy} r={6.5} fill="#c9985a" stroke={C.bagLine} strokeWidth={1.5} />)}
					<path d="M 50,-240 C 24,-160 -24,-60 -70,0" stroke="#7b4a22" strokeWidth={11} fill="none" strokeLinecap="round" />
					<g transform={`translate(-88,12) rotate(${3 * s * walk})`}>
						<rect x={-44} y={-26} width={86} height={78} rx={14} fill={C.bag} stroke={C.bagLine} strokeWidth={3} />
						<path d="M -44,-6 C -20,12 20,12 42,-6 L 42,-22 L -44,-22 Z" fill="#8a5126" stroke={C.bagLine} strokeWidth={2.5} />
						<rect x={-6} y={4} width={12} height={14} rx={3} fill="#d2a55c" />
					</g>
					{/* hijab wrapped softly over the shoulders, one short end hanging in front */}
					<g transform={`translate(6,-262) rotate(${1.2 * s * walk})`}>
						<path d="M -88,-6 C -86,40 -50,74 2,78 C 54,80 92,48 98,0 C 60,-26 -52,-28 -88,-6 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
						<path d="M -60,16 C -40,46 0,58 40,50 M -30,6 C -6,26 30,30 60,20" stroke={C.hijShade} strokeWidth={4} fill="none" strokeLinecap="round" />
						<path d="M 30,50 C 34,90 36,120 38,142 L 72,136 C 68,110 66,80 64,44 Z" fill={C.hij} stroke={C.hijLine} strokeWidth={2.5} />
						{Array.from({length: 6}, (_, i) => <path key={i} d={`M ${40 + i * 6},${141 - i} l 0.5,13`} stroke={C.hijLine} strokeWidth={2} />)}
					</g>
					<g transform={`translate(12,-286) rotate(${-14 * look + 1.2 * wave(t, 0.2)}) translate(0,-112) scale(1.34)`}>
						<Head t={t} look={look} smile={smile} />
					</g>
					<g transform="translate(60,-224)"><Arm up={nearUp} fore={nearFore} open={wv} /></g>
				</g>
			</g>
		</g>
	);
};
