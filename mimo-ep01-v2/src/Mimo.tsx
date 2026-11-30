import React from 'react';
import {blink, rnd, wave} from './kit';

// Mimo — small reddish-brown squirrel, cream belly, tiny paws, big fluffy tail. Local coords face right, origin at the ground under him.
const C = {fur: '#b65a2b', furHi: '#d47b3f', furSh: '#86401c', line: '#5b2a12', belly: '#f4e3c8', bellySh: '#e0c7a2', nose: '#4a2a20', ear: '#e3a48c', eye: '#1b110b'};

export type MimoPose = {
	t: number;
	tilt?: number; // body lean forward (deg) — scampering
	hold?: number; // 0 = front paws down, 1 = paws up holding food at the mouth
	nibble?: number; // 0..1 chewing intensity
	food?: 'pistachio' | 'walnut' | null;
	headTurn?: number; // degrees, + looks up
	tailFlick?: number; // extra tail energy 0..1
	ear?: number; // ear twitch 0..1
	turnNut?: number; // rotate the nut in the paws (deg)
};

const bez = (p0: number[], p1: number[], p2: number[], p3: number[], s: number) => {
	const u = 1 - s;
	return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * s * p1[k] + 3 * u * s * s * p2[k] + s * s * s * p3[k]);
};

const Tail: React.FC<{t: number; flick: number}> = ({t, flick}) => {
	const sw = wave(t, 0.45) * (1 + flick) + 0.6 * flick * wave(t, 2.2);
	const A = [[-46, -34], [-118 + sw * 4, -30], [-140 + sw * 10, -150], [-98 + sw * 16, -196]];
	const B = [[-98 + sw * 16, -196], [-66 + sw * 18, -236], [-16 + sw * 22, -252], [-8 + sw * 26, -208]];
	const pt = (s: number) => (s < 0.55 ? bez(A[0], A[1], A[2], A[3], s / 0.55) : bez(B[0], B[1], B[2], B[3], (s - 0.55) / 0.45));
	const rad = (s: number) => 18 + 36 * Math.sin(Math.PI * Math.min(1, 0.15 + s * 0.95)) ** 0.8;
	const N = 46;
	const pts = Array.from({length: N}, (_, i) => {const s = i / (N - 1); return {s, p: pt(s), r: rad(s)};});
	return (
		<g>
			{pts.map(({p, r}, i) => <circle key={`b${i}`} cx={p[0]} cy={p[1]} r={r + 3} fill={C.line} />)}
			{pts.map(({p, r}, i) => <circle key={`f${i}`} cx={p[0]} cy={p[1]} r={r} fill={C.fur} />)}
			{pts.map(({p, r}, i) => <circle key={`h${i}`} cx={p[0] + r * 0.18} cy={p[1] - r * 0.22} r={r * 0.62} fill={C.furHi} opacity={0.75} />)}
			{Array.from({length: 120}, (_, i) => {
				const s = rnd(i, 1);
				const p = pt(s), q = pt(Math.min(1, s + 0.01));
				const tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty) || 1;
				const side = rnd(i, 2) < 0.5 ? -1 : 1, r = rad(s);
				const nx = (-ty / l) * side, ny = (tx / l) * side;
				const r0 = r * (0.55 + 0.3 * rnd(i, 3)), r1 = r * (0.98 + 0.1 * rnd(i, 4));
				return <path key={`s${i}`} d={`M ${p[0] + nx * r0},${p[1] + ny * r0} Q ${p[0] + nx * r1 + tx / l * 6},${p[1] + ny * r1 + ty / l * 6} ${p[0] + nx * r1 + tx / l * 9},${p[1] + ny * r1 + ty / l * 9}`}
					stroke={rnd(i, 5) < 0.5 ? C.furSh : C.furHi} strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.55} />;
			})}
		</g>
	);
};

const Paw: React.FC<{c: string}> = ({c}) => (
	<g>
		<ellipse cx={0} cy={4} rx={7} ry={8} fill={c} stroke={C.line} strokeWidth={1.6} />
		<path d="M -5,10 l -1,4 M -1,11 l 0,4 M 3,11 l 1,4" stroke={C.line} strokeWidth={1.4} strokeLinecap="round" />
	</g>
);

const FrontLeg: React.FC<{up: number; fore: number; far?: boolean}> = ({up, fore, far}) => {
	const c = far ? C.furSh : C.fur;
	return (
		<g transform={`rotate(${up})`}>
			<path d="M -10,0 L -7,30 A 7 7 0 0 0 7,30 L 10,0 A 10 10 0 0 0 -10,0 Z" fill={c} stroke={C.line} strokeWidth={1.8} />
			<g transform={`translate(0,30) rotate(${fore})`}>
				<path d="M -7,0 L -6,22 A 6 6 0 0 0 6,22 L 7,0 A 7 7 0 0 0 -7,0 Z" fill={c} stroke={C.line} strokeWidth={1.8} />
				<g transform="translate(0,22)"><Paw c={c} /></g>
			</g>
		</g>
	);
};

export const Nut: React.FC<{kind: 'pistachio' | 'walnut'}> = ({kind}) =>
	kind === 'pistachio' ? (
		<g>
			<ellipse cx={0} cy={0} rx={10} ry={14} fill="#dcc590" stroke="#8a6a3a" strokeWidth={1.8} />
			<path d="M -2,-12 C 4,-4 4,6 -2,12" stroke="#8a6a3a" strokeWidth={1.4} fill="none" />
			<ellipse cx={2} cy={-2} rx={4} ry={8} fill="#8fae4a" />
		</g>
	) : (
		<g>
			<circle cx={0} cy={0} r={15} fill="#a9763f" stroke="#5e3a1a" strokeWidth={2} />
			<path d="M 0,-15 C -3,-5 3,5 0,15 M -9,-9 C -5,-6 -7,0 -10,2 M 8,-10 C 4,-5 7,2 10,4 M -6,6 C -3,9 -6,12 -4,13" stroke="#6e4520" strokeWidth={1.6} fill="none" />
		</g>
	);

export const Mimo: React.FC<{x: number; y: number; scale?: number; flip?: boolean; pose: MimoPose}> = ({x, y, scale = 1, flip, pose}) => {
	const {t, tilt = 0, hold = 1, nibble = 0, food = null, headTurn = 0, tailFlick = 0, ear = 0, turnNut = 0} = pose;
	const chew = nibble * Math.max(0, wave(t, 3.2)) * (wave(t, 0.4) > -0.3 ? 1 : 0); // bursts of nibbling with pauses
	const b = blink(t, 2);
	const breathe = 1 + 0.012 * wave(t, 0.9);
	// legs: down on the ground (hold 0) -> up at the mouth (hold 1)
	const up = -12 * (1 - hold) + (-122 - 7 * chew) * hold;
	const fore = 10 * (1 - hold) + (-38 + 4 * chew) * hold;
	const earRot = ear * 10 * Math.max(0, wave(t, 6));
	return (
		<g transform={`translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`} filter="url(#fur)">
			<ellipse cx={-10} cy={2} rx={70} ry={9} fill="#3a2416" opacity={0.2} />
			<g transform={`rotate(${tilt}) scale(1,${breathe})`} style={{transformOrigin: '0px 0px'}}>
				<Tail t={t} flick={tailFlick} />
				{/* haunch + hind foot */}
				<ellipse cx={-8} cy={-48} rx={56} ry={47} fill={C.fur} stroke={C.line} strokeWidth={2} />
				<path d="M -30,-80 C -14,-92 10,-86 18,-66" stroke={C.furHi} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
				<path d="M -12,-8 C 18,-12 50,-10 64,-3 C 69,4 52,7 30,6 L -12,5 Z" fill={C.fur} stroke={C.line} strokeWidth={2} />
				<path d="M 50,-2 l 6,5 M 42,-3 l 5,6 M 34,-4 l 4,7" stroke={C.line} strokeWidth={1.4} strokeLinecap="round" />
				{/* torso */}
				<path d="M -40,-62 C -50,-122 -20,-166 20,-162 C 55,-157 64,-110 58,-62 C 52,-22 22,-6 -10,-9 C -40,-13 -40,-42 -40,-62 Z" fill={C.fur} stroke={C.line} strokeWidth={2} />
				<path d="M 30,-152 C 56,-142 62,-100 54,-56 C 48,-26 30,-14 14,-16 C 22,-60 24,-110 30,-152 Z" fill={C.belly} />
				<path d="M 26,-120 C 30,-90 30,-60 24,-30" stroke={C.bellySh} strokeWidth={4} fill="none" strokeLinecap="round" />
				{/* far front leg */}
				<g transform="translate(34,-118)"><FrontLeg up={up + 6} fore={fore} far /></g>
				{/* head */}
				<g transform={`translate(30,-150) rotate(${-headTurn + 2 * chew}) translate(-30,150)`}>
					<path d="M 4,-206 C 2,-232 10,-248 16,-254 C 24,-242 28,-226 24,-208 Z" fill={C.furSh} stroke={C.line} strokeWidth={1.8} />
					<path d="M -2,-182 C -4,-215 30,-228 52,-214 C 66,-205 78,-192 86,-180 C 92,-172 88,-162 78,-160 C 64,-150 40,-146 22,-152 C 4,-158 -2,-168 -2,-182 Z" fill={C.fur} stroke={C.line} strokeWidth={2} />
					<path d={`M 40,-168 C 55,${-158 + chew * 3} 75,${-158 + chew * 2} 84,-167 C 80,-152 60,-146 40,-152 Z`} fill={C.belly} />
					<path d="M 10,-200 C 22,-214 40,-216 52,-208" stroke={C.furHi} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
					{/* near ear with tuft */}
					<g transform={`translate(26,-210) rotate(${-earRot}) translate(-26,210)`}>
						<path d="M 14,-208 C 12,-236 20,-252 28,-260 C 37,-247 41,-228 37,-210 Z" fill={C.fur} stroke={C.line} strokeWidth={1.8} />
						<path d="M 20,-212 C 20,-230 24,-242 28,-248 C 32,-238 33,-224 32,-212 Z" fill={C.ear} />
						<path d="M 28,-260 l -3,-12 M 28,-260 l 2,-13 M 28,-260 l 6,-10" stroke={C.furSh} strokeWidth={2} strokeLinecap="round" />
					</g>
					{/* eye */}
					<g transform={`translate(0,-188) scale(1,${b}) translate(0,188)`}>
						<ellipse cx={56} cy={-188} rx={10} ry={11} fill="#f0d2b4" />
						<ellipse cx={57} cy={-188} rx={8} ry={9} fill={C.eye} />
						<circle cx={60} cy={-192} r={3} fill="#fff" />
						<circle cx={54} cy={-184} r={1.2} fill="#fff" opacity={0.7} />
					</g>
					{b < 0.4 && <path d="M 47,-188 C 52,-184 60,-184 65,-188" stroke={C.eye} strokeWidth={2} fill="none" />}
					<ellipse cx={88} cy={-173 + 0.6 * wave(t, 4)} rx={5.5} ry={4.2} fill={C.nose} />
					<path d={`M 86,-166 C 84,${-161 + chew * 2} 80,${-160 + chew * 2} 77,-162`} stroke={C.line} strokeWidth={1.6} fill="none" />
					<path d="M 82,-170 L 116,-180 M 82,-168 L 118,-168 M 82,-166 L 114,-156" stroke="#5b2a12" strokeWidth={0.9} opacity={0.6} />
				</g>
				{/* food in the paws */}
				{food && hold > 0.6 && (
					<g transform={`translate(${78},${-150 + chew * 2}) rotate(${turnNut})`}><Nut kind={food} /></g>
				)}
				<g transform="translate(42,-114)"><FrontLeg up={up} fore={fore} /></g>
			</g>
		</g>
	);
};
