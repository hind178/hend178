import React from 'react';
import {blink, rnd, wave} from './kit';

// Mimo — small reddish-brown squirrel, cream belly, tiny paws, fluffy tail.
// Painted like Hind: gradient fills, soft blurred shading, fine warm lines. Local coords face right, origin on the ground.
const C = {fur: '#b85d2c', furHi: '#da8a4c', furSh: '#8a4520', line: '#6a3216', belly: '#f6e6cc', bellySh: '#e3c9a2', nose: '#3e2219', ear: '#e9ab95', eye: '#1a0f09'};

export type MimoPose = {
	t: number; tilt?: number; hold?: number; nibble?: number; food?: 'pistachio' | 'walnut' | 'bread' | null;
	headTurn?: number; tailFlick?: number; ear?: number; turnNut?: number;
	age?: number; // 0 = two-month baby, 1 = adult
	run?: number; runPh?: number; // bounding gait
	sleep?: number; // 0..1 curled asleep: eyes shut, head down, slow deep breathing
	knock?: number; // 0..1 front paw raised, tapping
};

const mix = (a: string, b: string, k: number) => {
	const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
const MimoDefs: React.FC<{age: number}> = ({age}) => (
	<defs>
		<radialGradient id="mFur" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor={mix('#ecc096', C.furHi, age)} /><stop offset="0.55" stopColor={mix('#cf9364', C.fur, age)} /><stop offset="1" stopColor={mix('#a0683e', C.furSh, age)} /></radialGradient>
		<radialGradient id="mTail" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#e39a5c" /><stop offset="0.6" stopColor={C.fur} /><stop offset="1" stopColor={C.furSh} /></radialGradient>
		<radialGradient id="mBelly" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor={C.bellySh} /></radialGradient>
		<radialGradient id="mEye" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#4a2a18" /><stop offset="0.6" stopColor="#1f120a" /><stop offset="1" stopColor="#0d0704" /></radialGradient>
		<filter id="mB2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2" /></filter>
		<filter id="mB5" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
		<filter id="mSoft" x="-10%" y="-10%" width="120%" height="120%">
			<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="5" result="n" />
			<feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
		</filter>
	</defs>
);

const bez = (p0: number[], p1: number[], p2: number[], p3: number[], s: number) => {
	const u = 1 - s;
	return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * s * p1[k] + 3 * u * s * s * p2[k] + s * s * s * p3[k]);
};

const Tail: React.FC<{t: number; flick: number; age: number}> = ({t, flick, age}) => {
	const sw = wave(t, 0.45) * (1 + flick) + 0.6 * flick * wave(t, 2.2);
	const L = 0.62 + 0.38 * age, R = 0.42 + 0.58 * age;
	const A = [[-46, -34], [-118 + sw * 4, -30], [-140 + sw * 10, -150], [-98 + sw * 16, -196]];
	const B = [[-98 + sw * 16, -196], [-66 + sw * 18, -236], [-16 + sw * 22, -252], [-8 + sw * 26, -208]];
	const pt0 = (s: number) => (s < 0.55 ? bez(A[0], A[1], A[2], A[3], s / 0.55) : bez(B[0], B[1], B[2], B[3], (s - 0.55) / 0.45));
	const pt = (s: number) => {const q = pt0(s); return [-46 + (q[0] + 46) * L, -34 + (q[1] + 34) * L];};
	const rad = (s: number) => (18 + 36 * Math.sin(Math.PI * Math.min(1, 0.15 + s * 0.95)) ** 0.8) * R;
	const N = 46;
	const pts = Array.from({length: N}, (_, i) => {const s = i / (N - 1); return {p: pt(s), r: rad(s)};});
	return (
		<g>
			<g filter="url(#mSoft)">
				{pts.map(({p, r}, i) => <circle key={`o${i}`} cx={p[0]} cy={p[1]} r={r + 1.2} fill={C.line} opacity={0.55} />)}
				{pts.map(({p, r}, i) => <circle key={`f${i}`} cx={p[0]} cy={p[1]} r={r} fill={C.fur} />)}
			</g>
			<g filter="url(#mB5)">
				{pts.map(({p, r}, i) => <circle key={`h${i}`} cx={p[0] + r * 0.15} cy={p[1] - r * 0.2} r={r * 0.6} fill="#e39a5c" opacity={0.55} />)}
				{pts.map(({p, r}, i) => <circle key={`d${i}`} cx={p[0] - r * 0.35} cy={p[1] + r * 0.3} r={r * 0.45} fill={C.furSh} opacity={0.35} />)}
			</g>
			{Array.from({length: 170}, (_, i) => {
				const s = rnd(i, 1);
				const p = pt(s), q = pt(Math.min(1, s + 0.01));
				const tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty) || 1;
				const side = rnd(i, 2) < 0.5 ? -1 : 1, r = rad(s);
				const nx = (-ty / l) * side, ny = (tx / l) * side;
				const r0 = r * (0.3 + 0.5 * rnd(i, 3)), r1 = r * (0.92 + 0.12 * rnd(i, 4));
				return <path key={`s${i}`} d={`M ${p[0] + nx * r0},${p[1] + ny * r0} Q ${p[0] + nx * r1 + tx / l * 5},${p[1] + ny * r1 + ty / l * 5} ${p[0] + nx * r1 + tx / l * 10},${p[1] + ny * r1 + ty / l * 10}`}
					stroke={rnd(i, 5) < 0.45 ? C.furSh : '#efa96a'} strokeWidth={1.1} fill="none" strokeLinecap="round" opacity={0.5} />;
			})}
		</g>
	);
};

const FrontLeg: React.FC<{up: number; fore: number; far?: boolean}> = ({up, fore, far}) => {
	const c = far ? C.furSh : 'url(#mFur)';
	return (
		<g transform={`rotate(${up})`}>
			<path d="M -10,0 L -7,30 A 7 7 0 0 0 7,30 L 10,0 A 10 10 0 0 0 -10,0 Z" fill={c} stroke={C.line} strokeWidth={1} />
			<g transform={`translate(0,30) rotate(${fore})`}>
				<path d="M -7,0 L -6,22 A 6 6 0 0 0 6,22 L 7,0 A 7 7 0 0 0 -7,0 Z" fill={c} stroke={C.line} strokeWidth={1} />
				<g transform="translate(0,22)">
					<ellipse cx={0} cy={4} rx={7} ry={8} fill={far ? C.furSh : '#c9773f'} stroke={C.line} strokeWidth={1} />
					<path d="M -5,10 l -1,4 M -1,11 l 0,4 M 3,11 l 1,4" stroke={C.line} strokeWidth={0.9} strokeLinecap="round" />
				</g>
			</g>
		</g>
	);
};

export const Nut: React.FC<{kind: 'pistachio' | 'walnut' | 'bread'}> = ({kind}) =>
	kind === 'bread' ? (
		<g><path d="M -14,-10 C -4,-16 10,-14 15,-6 C 18,4 10,14 -2,14 C -14,14 -18,2 -14,-10 Z" fill="#e8c48a" stroke="#9a6a30" strokeWidth={1.2} /><path d="M -10,-8 C -2,-12 8,-10 12,-4" stroke="#c08a48" strokeWidth={3} fill="none" /></g>
	) : kind === 'pistachio' ? (
		<g>
			<ellipse cx={0} cy={0} rx={10} ry={14} fill="#e0cb98" stroke="#8a6a3a" strokeWidth={1} />
			<path d="M -2,-12 C 4,-4 4,6 -2,12" stroke="#8a6a3a" strokeWidth={0.9} fill="none" />
			<ellipse cx={2} cy={-2} rx={4} ry={8} fill="#93b04e" />
			<ellipse cx={-4} cy={-6} rx={2.5} ry={4} fill="#fff" opacity={0.4} />
		</g>
	) : (
		<g>
			<circle cx={0} cy={0} r={15} fill="#ab7a44" stroke="#5e3a1a" strokeWidth={1.2} />
			<path d="M 0,-15 C -3,-5 3,5 0,15 M -9,-9 C -5,-6 -7,0 -10,2 M 8,-10 C 4,-5 7,2 10,4 M -6,6 C -3,9 -6,12 -4,13" stroke="#6e4520" strokeWidth={1} fill="none" />
			<circle cx={-5} cy={-6} r={4} fill="#e0b27a" opacity={0.5} />
		</g>
	);

export const Mimo: React.FC<{x: number; y: number; scale?: number; flip?: boolean; pose: MimoPose}> = ({x, y, scale = 1, flip, pose}) => {
	const {t, tilt = 0, hold = 1, nibble = 0, food = null, headTurn = 0, tailFlick = 0, ear = 0, turnNut = 0, age = 1, run = 0, runPh = 0, sleep = 0, knock = 0} = pose;
	const rs = Math.sin(runPh), hs = 1 + 0.32 * (1 - age), es = 1 + 0.28 * (1 - age);
	const chew = nibble * Math.max(0, wave(t, 3.2)) * (wave(t, 0.4) > -0.3 ? 1 : 0);
	const b = sleep > 0.5 ? 0.05 : blink(t, 2);
	const breathe = 1 + (0.012 * (1 - sleep) + 0.03 * sleep) * wave(t, 0.9 - 0.55 * sleep);
	const pawIdle = (1 - Math.min(1, nibble * 2)) * (3 * Math.sin(t * 2 * Math.PI * 0.55) + 2 * Math.sin(t * 2 * Math.PI * 1.3 + 0.7));
	const tap = knock * (-70 + 16 * Math.max(0, Math.sin(t * 2 * Math.PI * 2.6)));
	const up = tap + -12 * (1 - hold) + (-122 - 7 * chew) * hold + run * 38 * rs + pawIdle;
	const fore = 10 * (1 - hold) + (-38 + 4 * chew) * hold;
	const earRot = ear * 10 * Math.max(0, wave(t, 6)) + 9 * Math.pow(Math.max(0, Math.sin(t * 2 * Math.PI * 0.37 + 1.3)), 14);
	return (
		<g transform={`translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`}>
			<MimoDefs age={age} />
			<ellipse cx={-10} cy={2} rx={72} ry={8} fill="#2a160a" opacity={0.3} filter="url(#mB5)" />
			<g transform={`rotate(${tilt}) scale(${1 + 0.1 * run * rs},${breathe * (1 - 0.08 * run * rs)})`}>
				<Tail t={t} flick={tailFlick + run} age={age} />
				<g filter="url(#mSoft)">
					<ellipse cx={-8} cy={-48} rx={56} ry={47} fill="url(#mFur)" stroke={C.line} strokeWidth={1.1} />
					<path d="M -12,-8 C 18,-12 50,-10 64,-3 C 69,4 52,7 30,6 L -12,5 Z" fill="url(#mFur)" stroke={C.line} strokeWidth={1.1} />
					<path d="M -40,-62 C -50,-122 -20,-166 20,-162 C 55,-157 64,-110 58,-62 C 52,-22 22,-6 -10,-9 C -40,-13 -40,-42 -40,-62 Z" fill="url(#mFur)" stroke={C.line} strokeWidth={1.1} />
					<path d="M 30,-152 C 56,-142 62,-100 54,-56 C 48,-26 30,-14 14,-16 C 22,-60 24,-110 30,-152 Z" fill="url(#mBelly)" />
				</g>
				<path d="M -40,-80 C -30,-60 -10,-40 10,-30" stroke={C.furSh} strokeWidth={10} fill="none" opacity={0.4} filter="url(#mB5)" />
				<path d="M -28,-84 C -12,-96 10,-90 18,-70" stroke="#efa96a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} filter="url(#mB2)" />
				<path d="M 50,-2 l 6,4 M 42,-3 l 5,5 M 34,-4 l 4,6" stroke={C.line} strokeWidth={0.9} strokeLinecap="round" />
				<g transform="translate(34,-118)"><FrontLeg up={up + 6} fore={fore} far /></g>
				{/* head */}
				<g transform={`translate(30,-150) rotate(${-headTurn + 2 * chew - 22 * sleep}) scale(${hs}) translate(-30,150)`}>
					<path d="M 4,-206 C 2,-232 10,-248 16,-254 C 24,-242 28,-226 24,-208 Z" fill={C.furSh} stroke={C.line} strokeWidth={1} />
					<g filter="url(#mSoft)">
						<path d="M -2,-182 C -4,-215 30,-228 52,-214 C 66,-205 78,-192 86,-180 C 92,-172 88,-162 78,-160 C 64,-150 40,-146 22,-152 C 4,-158 -2,-168 -2,-182 Z" fill="url(#mFur)" stroke={C.line} strokeWidth={1.1} />
						<path d={`M 40,-168 C 55,${-158 + chew * 3} 75,${-158 + chew * 2} 84,-167 C 80,-152 60,-146 40,-152 Z`} fill="url(#mBelly)" />
					</g>
					<path d="M 10,-202 C 22,-214 40,-216 52,-208" stroke="#efa96a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} filter="url(#mB2)" />
					<ellipse cx={60} cy={-186} rx={18} ry={14} fill={C.furSh} opacity={0.3} filter="url(#mB5)" />
					<g transform={`translate(26,-210) rotate(${-earRot}) translate(-26,210)`}>
						<path d="M 14,-208 C 12,-236 20,-252 28,-260 C 37,-247 41,-228 37,-210 Z" fill="url(#mFur)" stroke={C.line} strokeWidth={1} />
						<path d="M 20,-212 C 20,-230 24,-242 28,-248 C 32,-238 33,-224 32,-212 Z" fill={C.ear} opacity={0.85} />
						{age > 0.6 && <path d="M 28,-260 l -3,-11 M 28,-260 l 2,-12 M 28,-260 l 5,-9" stroke={C.furSh} strokeWidth={1.3} strokeLinecap="round" />}
					</g>
					{/* eye: soft rim, glossy, natural size */}
					<g transform={`translate(57,-188) scale(${es},${es * b}) translate(-57,188)`}>
						<ellipse cx={57} cy={-188} rx={9} ry={9.5} fill="#f3dcc2" opacity={0.9} />
						<ellipse cx={57.5} cy={-188} rx={7} ry={7.6} fill="url(#mEye)" />
						<ellipse cx={60} cy={-191.5} rx={2.4} ry={2} fill="#fff" opacity={0.95} />
						<circle cx={55} cy={-185} r={0.9} fill="#fff" opacity={0.6} />
					</g>
					{b < 0.4 && <path d="M 49,-188 C 53,-185 61,-185 65,-188" stroke={C.eye} strokeWidth={1.3} fill="none" />}
					<ellipse cx={88} cy={-173 + 0.6 * wave(t, 4)} rx={5} ry={3.8} fill={C.nose} />
					<ellipse cx={86.5} cy={-174.5 + 0.6 * wave(t, 4)} rx={1.6} ry={1} fill="#fff" opacity={0.5} />
					<path d={`M 86,-166 C 84,${-161 + chew * 2} 80,${-160 + chew * 2} 77,-162`} stroke={C.line} strokeWidth={1} fill="none" />
					<path transform={`rotate(${3 * Math.sin(t * 2 * Math.PI * 1.7)} 82 -168)`} d="M 82,-170 L 114,-178 M 82,-168 L 116,-168 M 82,-166 L 112,-157" stroke="#5b2a12" strokeWidth={0.6} opacity={0.5} />
				</g>
				{food && hold > 0.6 && <g transform={`translate(78,${-150 + chew * 2}) rotate(${turnNut})`}><Nut kind={food} /></g>}
				<g transform="translate(42,-114)"><FrontLeg up={up} fore={fore} /></g>
			</g>
		</g>
	);
};
