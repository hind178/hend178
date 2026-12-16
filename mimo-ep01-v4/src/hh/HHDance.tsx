import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';

export const HH_FRAMES = 751;
const K = '#3b2116', SW = 7;
const BEAT = 0.641;
const SKIN = '#f4cfa4', BLUSH = '#f0a08a';

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sstep = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

type Arm = [number, number];
type Pose = {l: Arm; r: Arm; rot: number; tilt: number; dy: number; mouth: number; happy: number; look: number};

const CHEEK: Arm = [118, -120], HIP: Arm = [38, -48], CHEST: Arm = [-8, -140], APART: Arm = [22, -100], REST: Arm = [8, 4];

const SEGS = [0, 1.5, 5.0, 7.0, 9.0, 11.0, 16.0, 20.0, 23.4, 99];

function segPose(i: number, t: number, mirror: boolean): Pose {
	const ph = t / BEAT;
	const s = Math.sin(Math.PI * ph);            // sway, 2-beat period
	const dip = (Math.cos(2 * Math.PI * ph) + 1) / 2;
	const base: Pose = {l: REST, r: REST, rot: 0, tilt: 0, dy: 10 * dip, mouth: 1, happy: 0, look: 0};
	let p: Pose;
	switch (i) {
		case 0: p = {...base, l: HIP, r: HIP, dy: 0, mouth: 0.6}; break;
		case 1: p = {...base, l: CHEEK, r: [150, 168 + 22 * Math.sin(2 * Math.PI * ph)], rot: 4 * s, tilt: -7 + 3 * s}; break;
		case 2: p = {...base, l: [72 + 18 * s, 100 + 15 * s], r: [72 - 18 * s, 100 - 15 * s], rot: 8 * s, tilt: 5 * s}; break;
		case 3: p = {...base, l: CHEST, r: CHEST, rot: 3 * s, tilt: 7 * s, happy: dip > 0.7 ? 1 : 0}; break;
		case 4: p = {...base, l: [160 + 10 * s, 170 + 12 * s], r: [160 - 10 * s, 170 - 12 * s], rot: 5 * s, tilt: 4 * s, mouth: 1.3}; break;
		case 5: { const c = Math.pow(dip, 2); p = {...base, l: [mix(APART[0], CHEST[0], c), mix(APART[1], CHEST[1], c)], r: [mix(APART[0], CHEST[0], c), mix(APART[1], CHEST[1], c)], tilt: 8 * Math.sin(Math.PI * ph), rot: 2 * s, happy: c > 0.85 ? 1 : 0}; break; }
		case 6: p = {...base, l: CHEEK, r: HIP, rot: 5 * s, tilt: -9 + 3 * s, mouth: 1.4, look: 1}; break;
		case 7: { const d2 = (Math.cos(4 * Math.PI * ph) + 1) / 2, c = Math.pow(d2, 2); p = {...base, l: [mix(APART[0], CHEST[0], c), mix(APART[1], CHEST[1], c)], r: [mix(APART[0], CHEST[0], c), mix(APART[1], CHEST[1], c)], tilt: 6 * s, rot: 3 * s, mouth: 1.3, happy: c > 0.8 ? 1 : 0}; break; }
		default: p = {...base, l: CHEEK, r: CHEEK, tilt: 4 * s, rot: 2 * s, happy: 1, mouth: 1.4};
	}
	if (mirror) p = {...p, l: p.r, r: p.l, rot: -p.rot, tilt: -p.tilt};
	return p;
}

function poseAt(t: number, mirror: boolean): Pose {
	let i = 0; while (t >= SEGS[i + 1]) i++;
	const cur = segPose(i, t, mirror);
	const k = sstep((t - SEGS[i]) / 0.3);
	if (i === 0 || k >= 1) return cur;
	const prev = segPose(i - 1, t, mirror);
	const m = (a: Arm, b: Arm): Arm => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
	return {l: m(prev.l, cur.l), r: m(prev.r, cur.r), rot: mix(prev.rot, cur.rot, k), tilt: mix(prev.tilt, cur.tilt, k), dy: mix(prev.dy, cur.dy, k), mouth: k > 0.5 ? cur.mouth : prev.mouth, happy: k > 0.5 ? cur.happy : prev.happy, look: mix(prev.look, cur.look, k)};
}

// ---------- character parts ----------
const L1 = 150, L2 = 138;
const ArmG: React.FC<{a: Arm; side: 1 | -1; sleeve: string; cuff?: string}> = ({a, side, sleeve, cuff}) => (
	<g transform={`translate(${-side * 100},-612) scale(${side},1)`}>
		<g transform={`rotate(${a[0]})`}>
			<rect x={-31} y={-10} width={62} height={L1 + 22} rx={31} fill={sleeve} stroke={K} strokeWidth={SW} />
			<g transform={`translate(0,${L1}) rotate(${a[1] - a[0]})`}>
				<rect x={-29} y={-14} width={58} height={L2 + 14} rx={29} fill={sleeve} stroke={K} strokeWidth={SW} />
				{cuff && <rect x={-30} y={L2 - 22} width={60} height={20} rx={8} fill={cuff} stroke={K} strokeWidth={5} />}
				<circle cx={0} cy={L2 + 22} r={31} fill={SKIN} stroke={K} strokeWidth={SW} />
			</g>
		</g>
	</g>
);

const Face: React.FC<{p: Pose; blink: boolean; lash?: boolean}> = ({p, blink, lash}) => {
	const closed = p.happy > 0.5;
	const lk = p.look * 6;
	const eye = (x: number) => closed ? (
		<path d={`M${x - 30},-840 Q${x},-878 ${x + 30},-840`} fill="none" stroke={K} strokeWidth={9} strokeLinecap="round" />
	) : blink ? (
		<path d={`M${x - 30},-845 Q${x},-835 ${x + 30},-845`} fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
	) : (
		<g>
			<ellipse cx={x} cy={-845} rx={31} ry={35} fill="#fff" stroke={K} strokeWidth={6} />
			<ellipse cx={x + lk} cy={-840} rx={22} ry={26} fill="#4a2618" />
			<circle cx={x + lk + 8} cy={-850} r={8} fill="#fff" />
			<circle cx={x + lk - 7} cy={-830} r={4} fill="#fff" />
			{lash && <path d={`M${x + (x > 0 ? 28 : -28)},-866 l${x > 0 ? 14 : -14},-12`} stroke={K} strokeWidth={6} strokeLinecap="round" />}
		</g>
	);
	const mo = p.mouth;
	return (
		<g>
			<ellipse cx={-112} cy={-790} rx={44} ry={25} fill={BLUSH} opacity={0.85} />
			<ellipse cx={112} cy={-790} rx={44} ry={25} fill={BLUSH} opacity={0.85} />
			{eye(-78)}{eye(78)}
			<path d="M-112,-905 Q-80,-925 -48,-908" fill="none" stroke="#7a4128" strokeWidth={10} strokeLinecap="round" />
			<path d="M112,-905 Q80,-925 48,-908" fill="none" stroke="#7a4128" strokeWidth={10} strokeLinecap="round" />
			<path d="M-8,-822 Q8,-812 4,-798" fill="none" stroke="#a0553a" strokeWidth={6} strokeLinecap="round" />
			{mo > 0.8 ? (
				<g>
					<path d={`M-46,-772 Q0,-764 46,-772 Q38,${-772 + 44 * mo} 0,${-770 + 48 * mo} Q-38,${-772 + 44 * mo} -46,-772 Z`} fill="#a8352a" stroke={K} strokeWidth={6} strokeLinejoin="round" />
					<ellipse cx={0} cy={-772 + 36 * mo} rx={20} ry={9 * mo} fill="#e8837a" />
				</g>
			) : (
				<path d="M-34,-770 Q0,-742 34,-770" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
			)}
		</g>
	);
};

const HeadBase: React.FC = () => <rect x={-172} y={-1010} width={344} height={322} rx={152} ry={142} fill={SKIN} stroke={K} strokeWidth={SW} />;

// A: black suit, long black hair, brown bangs, dark top ornament, bunny charm
const GirlA: React.FC<{p: Pose; blink: boolean; t: number}> = ({p, blink, t}) => (
	<g>
		{/* hair back */}
		<path d="M-205,-950 Q-210,-1060 -100,-1080 L100,-1080 Q210,-1060 205,-950 L212,-575 Q150,-560 120,-585 L-120,-585 Q-150,-560 -212,-575 Z" fill="#231410" stroke={K} strokeWidth={SW} />
		<path d="M-185,-900 L-180,-600 M-160,-880 L-158,-610 M185,-900 L180,-600 M160,-880 L158,-610" stroke="#4a3027" strokeWidth={5} />
		{/* legs */}
		{[-1, 1].map(s => (
			<g key={s}>
				<rect x={s < 0 ? -88 : 12} y={-345} width={76} height={310} rx={14} fill="#2a1912" stroke={K} strokeWidth={SW} />
				<path d={`M${s * 50 - 52},-50 Q${s * 50 - 52},-78 ${s * 50},-78 Q${s * 50 + 50},-78 ${s * 50 + 52},-40 L${s * 50 + 52},-4 L${s * 50 - 52},-4 Z`} fill="#b8372a" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
				<rect x={s * 50 - 52} y={-26} width={104} height={24} rx={8} fill="#e9e2d6" stroke={K} strokeWidth={6} />
			</g>
		))}
		{/* jacket */}
		<path d="M-112,-640 Q0,-660 112,-640 L132,-300 Q0,-288 -132,-300 Z" fill="#2b1913" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
		<path d="M-42,-640 L42,-640 L32,-318 L-32,-318 Z" fill="#f6f1e6" stroke={K} strokeWidth={5} />
		<path d="M-42,-640 L-32,-318 M42,-640 L32,-318" stroke="#d6a63b" strokeWidth={8} />
		<path d="M-40,-642 L-6,-590 L0,-636 M40,-642 L6,-590 L0,-636" fill="#fff" stroke={K} strokeWidth={5} strokeLinejoin="round" />
		<rect x={-132} y={-430} width={264} height={34} fill="#1c100c" stroke={K} strokeWidth={5} />
		{/* bunny charm */}
		<g transform={`translate(-128,-410) rotate(${6 * Math.sin(t * 5) - p.rot})`}>
			<path d="M0,0 L0,40" stroke={K} strokeWidth={4} />
			<path d="M-14,55 Q-26,0 -12,-4 Q0,10 -4,52 Z M14,55 Q26,0 12,-4 Q0,10 4,52 Z" fill="#fff" stroke={K} strokeWidth={4} transform="translate(0,20)" />
			<ellipse cx={0} cy={160} rx={40} ry={48} fill="#f4f2ee" stroke={K} strokeWidth={5} />
			<circle cx={0} cy={92} r={34} fill="#fff" stroke={K} strokeWidth={5} />
			<circle cx={-11} cy={88} r={4} fill={K} /><circle cx={11} cy={88} r={4} fill={K} />
			<ellipse cx={-18} cy={100} rx={7} ry={4} fill="#f2a6a6" /><ellipse cx={18} cy={100} rx={7} ry={4} fill="#f2a6a6" />
		</g>
		{/* head */}
		<g transform={`rotate(${p.tilt},0,-690)`}>
			<rect x={-30} y={-700} width={60} height={70} fill={SKIN} stroke={K} strokeWidth={SW} />
			<HeadBase />
			<path d="M-174,-902 L-140,-928 L-110,-910 L-80,-934 L-50,-913 L-20,-937 L10,-914 L40,-936 L70,-912 L100,-934 L130,-911 L160,-930 L174,-902 L176,-990 Q0,-1062 -176,-990 Z" fill="#9b5a33" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
			<path d="M-120,-925 L-115,-985 M-60,-925 L-58,-995 M0,-928 L0,-1000 M60,-925 L58,-995 M120,-925 L115,-985" stroke="#7a4426" strokeWidth={5} />
			<path d="M-192,-968 Q-205,-1098 -60,-1118 Q0,-1150 70,-1118 Q205,-1098 192,-968 Q130,-998 70,-982 Q0,-1004 -60,-982 Q-130,-998 -192,-968 Z" fill="#3a2219" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
			<path d="M-110,-1075 Q-60,-1110 20,-1100 Q80,-1095 120,-1060 Q40,-1080 -110,-1075 Z" fill="#5a382b" />
			<path d="M-125,-1005 L-40,-1002 M-20,-1013 L55,-1010 M80,-1004 L140,-1000" stroke="#d6a63b" strokeWidth={9} strokeLinecap="round" />
			<circle cx={152} cy={-1000} r={11} fill="#d6a63b" stroke={K} strokeWidth={4} />
			<Face p={p} blink={blink} />
		</g>
		<ArmG a={p.l} side={1} sleeve="#2b1913" />
		<ArmG a={p.r} side={-1} sleeve="#2b1913" />
	</g>
);

// B: green pinafore, black bob, hair clip
const Skirt = 'M-118,-455 L118,-455 Q150,-350 178,-238 Q0,-226 -178,-238 Q-150,-350 -118,-455 Z';
const GirlB: React.FC<{p: Pose; blink: boolean}> = ({p, blink}) => (
	<g>
		<defs><clipPath id="skirtclip"><path d={Skirt} /></clipPath></defs>
		{/* legs */}
		{[-1, 1].map(s => (
			<g key={s}>
				<rect x={s < 0 ? -66 : 14} y={-250} width={52} height={215} fill="#ece7de" stroke={K} strokeWidth={SW} />
				<path d={`M${s * 40 - 48},-46 Q${s * 40 - 48},-70 ${s * 40},-70 Q${s * 40 + 48},-70 ${s * 40 + 50},-36 L${s * 40 + 50},-4 L${s * 40 - 48},-4 Z`} fill="#2e1d16" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
				<path d={`M${s * 40 - 30},-55 L${s * 40 + 25},-57`} stroke="#5a443a" strokeWidth={6} strokeLinecap="round" />
			</g>
		))}
		{/* lace hem */}
		<path d={`M-178,-240 ${Array.from({length: 12}, (_, i) => `q14.8,28 29.6,0`).join(' ')} L178,-240 Z`} fill="#f6f1e2" stroke={K} strokeWidth={5} />
		{/* skirt */}
		<path d={Skirt} fill="#4a7c3e" stroke={K} strokeWidth={SW} />
		<g clipPath="url(#skirtclip)">
			{Array.from({length: 4}, (_, r) => Array.from({length: 6}, (_, c) => {
				const x = -170 + c * 66 + (r % 2) * 33, y = -440 + r * 58, col = ['#e8c23a', '#d8554a', '#5b8fd6', '#e88aa8'][(r + c) % 4];
				return <g key={`${r}${c}`} transform={`translate(${x},${y}) rotate(${(r + c) % 2 ? 8 : -6})`}>
					<rect x={-20} y={-18} width={40} height={36} rx={10} fill="none" stroke="#f4ecd8" strokeWidth={6} />
					<circle cx={0} cy={0} r={7} fill={col} />
				</g>;
			}))}
		</g>
		{/* bodice */}
		<path d="M-108,-645 Q0,-660 108,-645 L118,-450 L-118,-450 Z" fill="#f6f1e2" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
		<path d="M-108,-640 L-55,-640 L-55,-452 L-118,-452 Z M108,-640 L55,-640 L55,-452 L118,-452 Z" fill="#4a7c3e" stroke={K} strokeWidth={6} strokeLinejoin="round" />
		<path d="M-40,-600 L40,-600 M-40,-560 L40,-560 M-40,-520 L40,-520 M-40,-480 L40,-480" stroke="#e2d6bb" strokeWidth={4} strokeDasharray="12 8" />
		<path d="M-45,-470 l12,18 l10,-18 l10,18 l10,-18 l10,18 l10,-18 l10,18 l10,-18" fill="none" stroke={K} strokeWidth={4} />
		<circle cx={30} cy={-615} r={13} fill="#fff" stroke={K} strokeWidth={4} /><circle cx={30} cy={-615} r={6} fill="#a8d0a0" />
		<path d="M-30,-588 q14,-14 30,-4 q-16,12 -30,4 Z" fill="#4a7c3e" stroke={K} strokeWidth={3} />
		<path d="M-52,-648 Q-30,-620 0,-638 Q30,-620 52,-648 Q20,-662 0,-650 Q-20,-662 -52,-648 Z" fill="#fff" stroke={K} strokeWidth={5} />
		{/* head */}
		<g transform={`rotate(${p.tilt},0,-690)`}>
			<path d="M-200,-950 Q-205,-1085 0,-1095 Q205,-1085 200,-950 L198,-790 Q150,-760 140,-800 L-140,-800 Q-150,-760 -198,-790 Z" fill="#26170f" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={-30} y={-700} width={60} height={70} fill={SKIN} stroke={K} strokeWidth={SW} />
			<HeadBase />
			<path d="M-185,-880 Q-190,-1062 0,-1075 Q190,-1062 185,-880 Q170,-930 120,-950 Q30,-975 -40,-950 Q-100,-1000 -150,-950 Q-175,-925 -185,-880 Z" fill="#26170f" stroke={K} strokeWidth={SW} strokeLinejoin="round" />
			<path d="M-120,-1040 Q-40,-1075 60,-1062" fill="none" stroke="#4e3529" strokeWidth={14} strokeLinecap="round" />
			<g transform="translate(-40,-1048) rotate(-14)">
				<rect x={-52} y={-14} width={104} height={28} rx={14} fill="#fbf6ee" stroke={K} strokeWidth={5} />
				<circle cx={0} cy={0} r={9} fill="#f1a7b0" stroke={K} strokeWidth={3} />
			</g>
			<Face p={p} blink={blink} lash />
		</g>
		<ArmG a={p.l} side={1} sleeve="#f6f1e2" cuff="#fbf8f0" />
		<ArmG a={p.r} side={-1} sleeve="#f6f1e2" cuff="#fbf8f0" />
	</g>
);

// ---------- background ----------
const House: React.FC<{x: number; w: number; h: number; c: string; i: number}> = ({x, w, h, c, i}) => {
	const y = 1160 - h;
	return (
		<g>
			<rect x={x} y={y} width={w} height={h} fill={c} stroke={K} strokeWidth={5} />
			<path d={`M${x - 14},${y + 4} L${x + w / 2},${y - w * 0.42} L${x + w + 14},${y + 4} Z`} fill="#6b3b2e" stroke={K} strokeWidth={5} strokeLinejoin="round" />
			<path d={`M${x - 14},${y + 4} L${x + w / 2},${y - w * 0.42} L${x + w + 14},${y + 4} Q${x + w * 0.75},${y - 8} ${x + w / 2},${y + 6} Q${x + w * 0.25},${y - 10} ${x - 14},${y + 4} Z`} fill="#f4f6fb" opacity={0.95} transform={`translate(0,-10)`} />
			{Array.from({length: Math.floor(h / 95)}, (_, r) => Array.from({length: Math.floor(w / 70)}, (_, cc) => (
				<rect key={`${r}${cc}`} x={x + 18 + cc * 70} y={y + 30 + r * 95} width={36} height={50} rx={6} fill={rnd(i * 31 + r * 7 + cc) > 0.25 ? '#ffd27a' : '#6a4a3a'} stroke={K} strokeWidth={4} />
			)))}
		</g>
	);
};

const Lamp: React.FC<{x: number; t: number}> = ({x, t}) => (
	<g>
		<circle cx={x} cy={600} r={150} fill="url(#lampglow)" opacity={0.85 + 0.1 * Math.sin(t * 3 + x)} />
		<rect x={x - 10} y={640} width={20} height={620} fill="#2b2420" stroke={K} strokeWidth={4} />
		<path d={`M${x - 40},640 L${x + 40},640 L${x + 30},560 L${x - 30},560 Z`} fill="#ffd77e" stroke={K} strokeWidth={5} />
		<path d={`M${x - 48},562 L${x},520 L${x + 48},562 Z`} fill="#2b2420" stroke={K} strokeWidth={5} />
		<path d={`M${x - 46},560 Q${x},530 ${x + 46},560`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
	</g>
);

const Tree: React.FC<{t: number}> = ({t}) => {
	const tiers = [[540, 470, 150], [540, 590, 230], [540, 730, 310], [540, 880, 390], [540, 1040, 460]];
	return (
		<g>
			<circle cx={540} cy={440} r={120} fill="url(#starglow)" opacity={0.7 + 0.25 * Math.sin(t * 2.4)} />
			<rect x={505} y={1080} width={70} height={90} fill="#6b3d26" stroke={K} strokeWidth={5} />
			{tiers.map(([cx, y, w], i) => (
				<path key={i} d={`M${cx},${y - 120} L${cx + w / 2},${y + 60} Q${cx + w / 4},${y + 78} ${cx},${y + 66} Q${cx - w / 4},${y + 78} ${cx - w / 2},${y + 60} Z`} fill={i % 2 ? '#2f6e3c' : '#2a6236'} stroke={K} strokeWidth={6} strokeLinejoin="round" />
			))}
			{tiers.slice(1).map(([cx, y, w], i) => (
				<path key={i} d={`M${cx - w * 0.42},${y + 20} Q${cx},${y + 70} ${cx + w * 0.42},${y + 10}`} fill="none" stroke="#c8343a" strokeWidth={10} strokeLinecap="round" />
			))}
			{Array.from({length: 46}, (_, i) => {
				const tier = tiers[1 + (i % 4)], u = rnd(i * 3.3) - 0.5, v = rnd(i * 5.1);
				const y = tier[1] - 60 + v * 110, half = (tier[2] / 2) * ((y - (tier[1] - 120)) / 180);
				const x = tier[0] + u * 2 * half * 0.85;
				const on = Math.sin(t * 4 + i * 1.7) > -0.3;
				return i % 3 === 0
					? <circle key={i} cx={x} cy={y} r={13} fill={['#d63c3c', '#e8b93a', '#3f7fd0'][i % 3 === 0 ? (i / 3) % 3 : 0]} stroke={K} strokeWidth={4} />
					: <circle key={i} cx={x} cy={y} r={7} fill={on ? '#fff1a8' : '#c9a04a'} />;
			})}
			<path d="M540,340 l16,34 37,4 -28,25 9,36 -34,-19 -34,19 9,-36 -28,-25 37,-4 Z" fill="#ffd54a" stroke={K} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${3 * Math.sin(t)},540,395)`} />
		</g>
	);
};

const Background: React.FC<{t: number}> = ({t}) => (
	<g>
		<defs>
			<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#142154" /><stop offset="0.6" stopColor="#33407e" /><stop offset="1" stopColor="#8a5a7a" /></linearGradient>
			<radialGradient id="lampglow"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
			<radialGradient id="starglow"><stop offset="0" stopColor="#fff2b0" stopOpacity="1" /><stop offset="1" stopColor="#fff2b0" stopOpacity="0" /></radialGradient>
			<radialGradient id="warm" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#ffb85a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient>
			<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5434" /><stop offset="1" stopColor="#4a2a1c" /></linearGradient>
		</defs>
		<rect width={1080} height={1200} fill="url(#sky)" />
		{Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 99) * 600} r={2 + rnd(i + 7) * 3} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />)}
		<path d="M880,170 a55,55 0 1,0 40,95 a45,45 0 1,1 -40,-95 Z" fill="#fff4c8" />
		<House x={-40} w={250} h={420} c="#d9b48a" i={1} />
		<House x={200} w={170} h={330} c="#c99a74" i={2} />
		<House x={720} w={170} h={340} c="#d4a87c" i={3} />
		<g>
			<rect x={880} y={600} width={150} height={560} fill="#c9946c" stroke={K} strokeWidth={5} />
			<path d="M865,604 L955,500 L1045,604 Z" fill="#6b3b2e" stroke={K} strokeWidth={5} />
			<circle cx={955} cy={680} r={42} fill="#fbf1d8" stroke={K} strokeWidth={6} />
			<path d="M955,680 L955,652 M955,680 L975,690" stroke={K} strokeWidth={5} strokeLinecap="round" />
			{[0, 1, 2].map(r => <rect key={r} x={925} y={770 + r * 120} width={60} height={70} rx={8} fill="#ffd27a" stroke={K} strokeWidth={4} />)}
		</g>
		<rect x={0} y={1060} width={1080} height={110} fill="#a8402e" stroke={K} strokeWidth={4} />
		{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 90},1060 q45,40 90,0`} fill={i % 2 ? '#f2efe8' : '#c8343a'} stroke={K} strokeWidth={4} />)}
		<Tree t={t} />
		<rect y={1160} width={1080} height={760} fill="url(#floor)" />
		{Array.from({length: 9}, (_, r) => Array.from({length: 10}, (_, c) => {
			const y = 1170 + r * r * 9 + r * 40, h = 30 + r * 10, w = 90 + r * 20, x = c * w - (r % 2) * w / 2 + (540 - 5 * w);
			return <rect key={`${r}${c}`} x={x + 4} y={y} width={w - 8} height={h} rx={h / 3} fill={rnd(r * 13 + c) > 0.5 ? '#9a6040' : '#7e4c32'} stroke="#3b2116" strokeWidth={3} opacity={0.9} />;
		}))}
		<ellipse cx={540} cy={1290} rx={380} ry={110} fill="#ffcc6a" opacity={0.28} />
		<ellipse cx={70} cy={1300} rx={90} ry={160} fill="#ffcc6a" opacity={0.25} />
		<ellipse cx={1010} cy={1300} rx={90} ry={160} fill="#ffcc6a" opacity={0.25} />
		<path d="M0,1180 Q120,1170 200,1210 Q90,1250 0,1240 Z M1080,1180 Q960,1172 880,1210 Q990,1252 1080,1240 Z" fill="#eef2f8" opacity={0.9} />
		<Lamp x={70} t={t} />
		<Lamp x={1010} t={t} />
		<rect width={1080} height={1920} fill="url(#warm)" />
	</g>
);

const Poinsettia: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<path d="M-70,0 L70,0 L55,110 L-55,110 Z" fill="#7a4a2a" stroke={K} strokeWidth={6} />
		{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={0} cy={-45} rx={26} ry={62} fill={i % 2 ? '#c8262e' : '#e03a3a'} stroke={K} strokeWidth={5} transform={`rotate(${i * 51} 0 -5)`} />)}
		<circle cx={0} cy={-5} r={16} fill="#f2c84a" stroke={K} strokeWidth={4} />
	</g>
);

const Snow: React.FC<{t: number}> = ({t}) => (
	<g>
		{Array.from({length: 70}, (_, i) => {
			const sp = 60 + rnd(i) * 90, x0 = rnd(i + 11) * 1080, y = ((rnd(i + 23) * 2000 + t * sp) % 2000) - 40;
			const x = x0 + 25 * Math.sin(t * 0.9 + i);
			return <circle key={i} cx={x} cy={y} r={3 + rnd(i + 5) * 6} fill="#fff" opacity={0.85} />;
		})}
	</g>
);

const Intro: React.FC<{t: number}> = ({t}) => {
	if (t > 1.7) return null;
	const p = sstep((t - 0.15) / 1.15);
	const path = 'M-200,250 L1250,520 L-150,900 L1250,1200 L-150,1550 L1250,1900';
	const pts = [[-200, 250], [1250, 520], [-150, 900], [1250, 1200], [-150, 1550], [1250, 1900]];
	const segN = pts.length - 1, f = p * segN, si = Math.min(segN - 1, Math.floor(f)), k = f - si;
	const hx = mix(pts[si][0], pts[si + 1][0], k), hy = mix(pts[si][1], pts[si + 1][1], k);
	const fade = 1 - sstep((t - 1.3) / 0.35);
	return (
		<g opacity={fade}>
			<defs>
				<mask id="wipe"><rect width={1080} height={1920} fill="#fff" /><path d={path} pathLength={1} strokeDasharray={`${p} 2`} fill="none" stroke="#000" strokeWidth={420} strokeLinecap="round" strokeLinejoin="round" /></mask>
			</defs>
			<g mask="url(#wipe)">
				<rect width={1080} height={1920} fill="#eef1f6" />
				{Array.from({length: 120}, (_, i) => <circle key={i} cx={rnd(i + 3) * 1080} cy={rnd(i + 51) * 1920} r={20 + rnd(i + 9) * 60} fill={rnd(i) > 0.5 ? '#ffffff' : '#d9dfe8'} opacity={0.8} />)}
			</g>
			{p > 0 && p < 1 && (
				<g transform={`translate(${hx},${hy}) rotate(-30)`}>
					<rect x={-60} y={60} width={120} height={600} rx={40} fill="#2f2a3a" stroke={K} strokeWidth={8} />
					<rect x={-80} y={-60} width={160} height={150} rx={60} fill={SKIN} stroke={K} strokeWidth={8} />
					{[-60, -20, 20, 60].map(fx => <rect key={fx} x={fx - 18} y={-150} width={36} height={120} rx={18} fill={SKIN} stroke={K} strokeWidth={7} />)}
					<rect x={-120} y={-10} width={60} height={34} rx={17} fill={SKIN} stroke={K} strokeWidth={7} transform="rotate(-30 -90 7)" />
				</g>
			)}
		</g>
	);
};

export const HHDance: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const pa = poseAt(t, false), pb = poseAt(Math.max(0, t - 0.04), true);
	const blinkA = (t % 3.1) > 3.0, blinkB = ((t + 1.3) % 3.4) > 3.3;
	const zoom = interpolate(t, [0, 25], [1, 1.05]);
	const Ch = (x: number, s: number, p: Pose, node: React.ReactNode) => (
		<g transform={`translate(${x},${1735 + p.dy}) rotate(${p.rot}) scale(${s},${s * (1 - p.dy / 900)})`}>{node}</g>
	);
	return (
		<AbsoluteFill style={{backgroundColor: '#142154'}}>
			<Audio src={staticFile('hh/song.wav')} />
			<svg viewBox="0 0 1080 1920" width={1080} height={1920}>
				<g transform={`translate(540,1300) scale(${zoom}) translate(-540,-1300)`}>
					<Background t={t} />
					<ellipse cx={300} cy={1740} rx={190} ry={34} fill="#2a160e" opacity={0.45} />
					<ellipse cx={790} cy={1740} rx={200} ry={34} fill="#2a160e" opacity={0.45} />
					{Ch(790, 1.0, pb, <GirlB p={pb} blink={blinkB} />)}
					{Ch(300, 0.93, pa, <GirlA p={pa} blink={blinkA} t={t} />)}
					<Poinsettia x={60} y={1800} s={1} />
					<Poinsettia x={1030} y={1810} s={0.9} />
				</g>
				<Snow t={t} />
				<text x={540} y={250} textAnchor="middle" fontFamily="DejaVu Serif" fontWeight="bold" fontSize={74} fill="#fff" stroke="#9e1c22" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" opacity={sstep((t - 1.4) / 0.5)}>Have a good day</text>
				<Intro t={t} />
			</svg>
		</AbsoluteFill>
	);
};
