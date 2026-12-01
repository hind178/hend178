import React from 'react';

// Adult Hind — head/face. Local units: eye line y=0, face width ~200, chin y≈155.
export const P = {
	skin: '#f5d3bc', skinMid: '#efc2a6', skinShade: '#dfa688', skinLine: '#a8674e',
	hij: '#f3ead9', hijMid: '#e6d9c2', hijShade: '#cdbb9d', hijLine: '#9c8462',
	hair: '#4a2c20', iris: '#6b3f24', irisDark: '#3a1f12', lash: '#33190f', brow: '#6a4330',
	lip: '#cf7f76', lipDark: '#a3544f', blush: '#ef9c8e',
};

export type Expr = {
	open?: number; // upper-lid openness (1 normal)
	squint?: number; // 0..1 lower lid lifted (smiling eyes)
	gx?: number; gy?: number; // gaze
	browUp?: number; // whole brow raise
	browIn?: number; // inner ends raised (worry/sadness)
	mouth?: 'smile' | 'grin' | 'o' | 'worried' | 'sad';
	smile?: number; // 0..1 for 'smile'
	blush?: number;
	tear?: boolean;
};

const HeadDefs: React.FC<{id: string}> = ({id}) => (
	<defs>
		<radialGradient id={`${id}skin`} cx="0.52" cy="0.42" r="0.62">
			<stop offset="0" stopColor={P.skin} /><stop offset="0.7" stopColor={P.skinMid} /><stop offset="1" stopColor={P.skinShade} />
		</radialGradient>
		<radialGradient id={`${id}iris`} cx="0.5" cy="0.38" r="0.6">
			<stop offset="0" stopColor="#a56a3c" /><stop offset="0.55" stopColor={P.iris} /><stop offset="1" stopColor={P.irisDark} />
		</radialGradient>
		<radialGradient id={`${id}blush`}><stop offset="0" stopColor={P.blush} stopOpacity="0.55" /><stop offset="1" stopColor={P.blush} stopOpacity="0" /></radialGradient>
		<linearGradient id={`${id}hij`} x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#fbf5ea" /><stop offset="0.55" stopColor={P.hij} /><stop offset="1" stopColor={P.hijMid} />
		</linearGradient>
		<filter id={`${id}sb`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
	</defs>
);

// one almond eye, drawn for the viewer's right side; mirror for the other
const Eye: React.FC<{id: string; e: Expr; ls: number; cx?: number; w?: number}> = ({id, e, ls, cx = 44, w = 1}) => {
	const o = e.open ?? 1, q = e.squint ?? 0, gx = e.gx ?? 0, gy = e.gy ?? 0;
	const X = (x: number) => cx + (x - 44) * w;
	const lowY1 = 10 - 8 * q, lowY2 = 12 - 9 * q;
	const shape = `M ${X(18)},3 C ${X(27)},${-15 * o} ${X(53)},${-21 * o} ${X(71)},-5 C ${X(60)},${lowY1} ${X(33)},${lowY2} ${X(18)},3 Z`;
	return (
		<g>
			<clipPath id={`${id}c`}><path d={shape} /></clipPath>
			<path d={shape} fill="#fdf8f2" />
			<g clipPath={`url(#${id}c)`}>
				<circle cx={X(45) + gx * w} cy={-3 + gy} r={14.5 * Math.min(1, w + 0.1)} fill={`url(#${id.split('_')[0]}iris)`} />
				<circle cx={X(45) + gx * w} cy={-3 + gy} r={6.2} fill="#24120a" />
				<circle cx={X(50) + gx * w} cy={-8 + gy} r={3.6} fill="#fff" />
				<circle cx={X(40) + gx * w} cy={3 + gy} r={1.6} fill="#fff" opacity={0.8} />
				<path d={`M ${X(16)},${-14 * o - 2} C ${X(30)},${-20 * o} ${X(56)},${-22 * o} ${X(74)},-6`} stroke="#000" strokeOpacity={0.18} strokeWidth={10} fill="none" />
			</g>
			{/* upper lid line, crease, lashes */}
			<path d={`M ${X(15)},4 C ${X(25)},${-17 * o} ${X(53)},${-24 * o} ${X(73)},-6 L ${X(79)},-11`} stroke={P.lash} strokeWidth={2.8 * ls} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			<path d={`M ${X(26)},${-17 * o - 7} C ${X(40)},${-27 * o - 6} ${X(58)},${-26 * o - 5} ${X(70)},${-14 * o - 4}`} stroke={P.skinLine} strokeWidth={1.4 * ls} fill="none" opacity={0.45} strokeLinecap="round" />
			{[[66, -15, 71, -20], [71, -9, 77, -12]].map(([a, b, c, d], i) => (
				<path key={i} d={`M ${X(a)},${b * o} L ${X(c)},${d * o}`} stroke={P.lash} strokeWidth={1.3 * ls} strokeLinecap="round" />
			))}
			<path d={`M ${X(30)},${lowY2 - 1} C ${X(44)},${lowY2 + 2} ${X(58)},${lowY1 - 1} ${X(68)},0`} stroke={P.skinLine} strokeWidth={1.3 * ls} fill="none" opacity={0.5} strokeLinecap="round" />
		</g>
	);
};

const Brow: React.FC<{e: Expr; cx?: number; w?: number}> = ({e, cx = 44, w = 1}) => {
	const r = e.browUp ?? 0, k = e.browIn ?? 0;
	const X = (x: number) => cx + (x - 44) * w;
	const y1 = -38 - r - k, ym = -50 - r - k * 0.3, y3 = -40 - r + k * 0.5;
	return <path d={`M ${X(14)},${y1} C ${X(28)},${ym - 2} ${X(56)},${ym - 4} ${X(80)},${y3} C ${X(58)},${ym + 4} ${X(32)},${ym + 5} ${X(14)},${y1 + 4.5} Z`} fill={P.brow} opacity={0.92} />;
};

const Mouth: React.FC<{e: Expr; ls: number; cx?: number; w?: number}> = ({e, ls, cx = 0, w = 1}) => {
	const X = (x: number) => cx + x * w;
	const m = e.mouth ?? 'smile', s = e.smile ?? 0.4;
	if (m === 'grin') return (
		<g>
			<path d={`M ${X(-32)},92 C ${X(-14)},98 ${X(14)},98 ${X(32)},92 C ${X(24)},122 ${X(-24)},122 ${X(-32)},92 Z`} fill="#a9504a" stroke={P.lipDark} strokeWidth={1.6 * ls} />
			<path d={`M ${X(-25)},95 C ${X(-10)},99 ${X(10)},99 ${X(25)},95 L ${X(22)},101 C ${X(8)},104 ${X(-8)},104 ${X(-22)},101 Z`} fill="#fbf4ee" />
			<path d={`M ${X(-14)},114 C ${X(-6)},108 ${X(6)},108 ${X(14)},114`} fill="#d8746c" />
		</g>
	);
	if (m === 'o') return (
		<g>
			<ellipse cx={X(0)} cy={101} rx={11 * w} ry={14} fill="#9e4a45" stroke={P.lipDark} strokeWidth={1.6 * ls} />
			<path d={`M ${X(-8)},110 C ${X(-3)},106 ${X(3)},106 ${X(8)},110`} fill="#d8746c" />
		</g>
	);
	const line = m === 'worried' ? `M ${X(-24)},100 C ${X(-14)},95 ${X(-4)},100 ${X(0)},99 C ${X(6)},97 ${X(14)},99 ${X(24)},97`
		: m === 'sad' ? `M ${X(-25)},105 C ${X(-12)},96 ${X(12)},96 ${X(25)},105`
		: `M ${X(-28)},94 C ${X(-14)},${96 + 7 * s} ${X(14)},${96 + 7 * s} ${X(28)},94`;
	return (
		<g>
			<path d={`M ${X(-22)},${m === 'sad' ? 103 : 99} C ${X(-10)},${115 + 2 * s} ${X(10)},${115 + 2 * s} ${X(22)},${m === 'sad' ? 103 : 99} C ${X(8)},103 ${X(-8)},103 ${X(-22)},99 Z`} fill={P.lip} opacity={0.88} />
			<path d={`M ${X(-6)},106 C ${X(-2)},109 ${X(4)},109 ${X(8)},106`} stroke="#f3b3aa" strokeWidth={2 * ls} fill="none" strokeLinecap="round" />
			<path d={`M ${X(-23)},95 C ${X(-11)},87 ${X(-3)},89 ${X(0)},92 C ${X(3)},89 ${X(11)},87 ${X(23)},95 C ${X(10)},97 ${X(-10)},97 ${X(-23)},95 Z`} fill="#c06a63" opacity={0.85} />
			<path d={line} stroke={P.lipDark} strokeWidth={2.4 * ls} fill="none" strokeLinecap="round" />
		</g>
	);
};

const Folds: React.FC<{d: string; ls: number}> = ({d, ls}) => <path d={d} stroke={P.hijShade} strokeWidth={3 * ls} fill="none" strokeLinecap="round" opacity={0.75} />;

/* ---------- FRONT ---------- */
export const HeadFront: React.FC<{id: string; e?: Expr; ls?: number}> = ({id, e = {}, ls = 1}) => {
	const opening = 'M -102,70 C -110,-20 -82,-102 0,-106 C 82,-102 110,-20 102,70';
	return (
		<g>
			<HeadDefs id={id} />
			<path d="M -148,-10 C -150,-126 -90,-194 0,-194 C 90,-194 150,-126 148,-10 C 148,70 136,140 106,188 C 82,210 42,222 0,224 C -42,222 -82,210 -106,188 C -136,140 -148,70 -148,-10 Z" fill={`url(#${id}hij)`} stroke={P.hijLine} strokeWidth={2 * ls} />
			<Folds ls={ls} d="M -122,-110 C -138,-40 -136,50 -118,130 M 122,-110 C 138,-40 136,50 118,130 M -40,-186 C -84,-168 -112,-136 -126,-96 M 40,-186 C 84,-168 112,-136 126,-96" />
			<clipPath id={`${id}fc`}><path d="M -100,-40 C -100,-78 -60,-98 0,-98 C 60,-98 100,-78 100,-40 C 104,40 84,108 48,138 C 28,153 12,158 0,158 C -12,158 -28,153 -48,138 C -84,108 -104,40 -100,-40 Z" /></clipPath>
			<clipPath id={`${id}oc`}><path d={opening + ' L 102,220 L -102,220 Z'} /></clipPath>
			<path clipPath={`url(#${id}oc)`} d="M -100,-40 C -100,-78 -60,-98 0,-98 C 60,-98 100,-78 100,-40 C 104,40 84,108 48,138 C 28,153 12,158 0,158 C -12,158 -28,153 -48,138 C -84,108 -104,40 -100,-40 Z" fill={`url(#${id}skin)`} stroke={P.skinLine} strokeWidth={1.6 * ls} />
			<path clipPath={`url(#${id}oc)`} d="M -78,-86 C -44,-100 44,-100 78,-86 C 52,-80 24,-76 0,-72 C -24,-76 -52,-80 -78,-86 Z" fill={P.hair} />
			<path d="M 0,-96 C -3,-88 -5,-80 -3,-73" stroke="#2c1810" strokeWidth={1.5 * ls} fill="none" />
			<g clipPath={`url(#${id}fc)`}><path d={opening} stroke={P.skinShade} strokeWidth={22} fill="none" opacity={0.5} filter={`url(#${id}sb)`} /></g>
			<ellipse cx={-60} cy={52} rx={30} ry={16} fill={`url(#${id}blush)`} opacity={e.blush ?? 0.8} />
			<ellipse cx={60} cy={52} rx={30} ry={16} fill={`url(#${id}blush)`} opacity={e.blush ?? 0.8} />
			<Brow e={e} /><g transform="scale(-1,1)"><Brow e={e} /></g>
			<Eye id={`${id}_r`} e={e} ls={ls} />
			<g transform="scale(-1,1)"><Eye id={`${id}_l`} e={{...e, gx: -(e.gx ?? 0)}} ls={ls} /></g>
			<path d="M 9,24 C 11,36 12,46 12,54" stroke={P.skinShade} strokeWidth={3 * ls} fill="none" opacity={0.3} strokeLinecap="round" />
			<path d="M 8,54 C 15,60 12,67 4,67 C 0,68 -4,66 -7,64" stroke={P.skinLine} strokeWidth={1.8 * ls} fill="none" strokeLinecap="round" opacity={0.8} />
			<Mouth e={e} ls={ls} />
			{e.tear && <path d="M 66,22 C 72,36 74,46 68,52 C 62,56 56,50 60,40 C 62,34 64,28 66,22 Z" fill="#cfe6f3" stroke="#8fb6cc" strokeWidth={1.2 * ls} />}
			{/* hijab edge framing the face + under-chin wrap */}
			<path d={opening} stroke={`url(#${id}hij)`} strokeWidth={17} fill="none" strokeLinecap="round" />
			<path d={opening} stroke={P.hijShade} strokeWidth={1.4 * ls} fill="none" transform="translate(0,4) scale(0.95,0.96)" opacity={0.55} />
			<path d="M -104,58 C -94,150 -42,176 0,178 C 42,176 94,150 104,58 L 116,72 C 108,172 52,206 0,208 C -52,206 -108,172 -116,72 Z" fill={`url(#${id}hij)`} stroke={P.hijLine} strokeWidth={1.6 * ls} />
			<Folds ls={ls} d="M -70,176 C -40,192 40,192 70,176 M -96,130 C -80,166 -50,186 -20,194" />
		</g>
	);
};

/* ---------- THREE-QUARTER (turned to the viewer's right) ---------- */
export const HeadThreeQ: React.FC<{id: string; e?: Expr; ls?: number}> = ({id, e = {}, ls = 1}) => {
	const opening = 'M -64,80 C -76,-10 -56,-98 18,-106 C 88,-104 118,-40 112,62';
	return (
		<g>
			<HeadDefs id={id} />
			<path d="M -10,-206 C 90,-206 142,-140 144,-40 C 146,60 132,140 102,200 L -150,206 C -186,150 -198,70 -196,-10 C -194,-130 -110,-206 -10,-206 Z" fill={`url(#${id}hij)`} stroke={P.hijLine} strokeWidth={2 * ls} />
			<Folds ls={ls} d="M -120,-150 C -164,-70 -164,40 -134,150 M -80,-180 C -124,-90 -128,40 -100,170 M 70,-190 C 110,-160 132,-110 138,-60" />
			<clipPath id={`${id}fc`}><path d="M -70,-50 C -70,-86 -20,-100 22,-100 C 76,-98 108,-76 108,-40 C 110,10 108,40 100,74 C 90,118 64,150 34,158 C 18,160 0,154 -20,136 C -58,96 -72,30 -70,-50 Z" /></clipPath>
			<clipPath id={`${id}oc`}><path d={opening + ' L 112,220 L -64,220 Z'} /></clipPath>
			<path clipPath={`url(#${id}oc)`} d="M -70,-50 C -70,-86 -20,-100 22,-100 C 76,-98 108,-76 108,-40 C 110,10 108,40 100,74 C 90,118 64,150 34,158 C 18,160 0,154 -20,136 C -58,96 -72,30 -70,-50 Z" fill={`url(#${id}skin)`} stroke={P.skinLine} strokeWidth={1.6 * ls} />
			<path clipPath={`url(#${id}oc)`} d="M -50,-86 C -10,-100 70,-98 98,-84 C 70,-78 40,-74 18,-72 C -6,-74 -30,-80 -50,-86 Z" fill={P.hair} />
			<g clipPath={`url(#${id}fc)`}><path d={opening} stroke={P.skinShade} strokeWidth={22} fill="none" opacity={0.5} filter={`url(#${id}sb)`} /></g>
			<ellipse cx={-22} cy={52} rx={20} ry={14} fill={`url(#${id}blush)`} opacity={e.blush ?? 0.8} />
			<ellipse cx={78} cy={54} rx={28} ry={16} fill={`url(#${id}blush)`} opacity={e.blush ?? 0.8} />
			<Brow e={e} cx={68} w={0.92} />
			<g transform="translate(16,0) scale(-1,1)"><Brow e={e} cx={22} w={0.66} /></g>
			<Eye id={`${id}_r`} e={e} ls={ls} cx={68} w={0.92} />
			<g transform="translate(16,0) scale(-1,1)"><Eye id={`${id}_l`} e={{...e, gx: -(e.gx ?? 0)}} ls={ls} cx={24} w={0.66} /></g>
			<path d="M 26,20 C 26,36 28,48 32,58" stroke={P.skinShade} strokeWidth={4 * ls} fill="none" opacity={0.3} strokeLinecap="round" />
			<path d="M 34,40 C 42,52 48,58 44,64 C 40,69 32,67 26,64" stroke={P.skinLine} strokeWidth={1.8 * ls} fill="none" strokeLinecap="round" opacity={0.85} />
			<g transform="translate(34,0)"><Mouth e={e} ls={ls} w={0.82} /></g>
			<path d={opening} stroke={`url(#${id}hij)`} strokeWidth={17} fill="none" strokeLinecap="round" />
			<path d="M -66,70 C -54,150 0,176 40,176 C 80,172 106,130 112,58 L 124,70 C 118,162 80,202 40,204 C -10,206 -72,172 -80,80 Z" fill={`url(#${id}hij)`} stroke={P.hijLine} strokeWidth={1.6 * ls} />
			<Folds ls={ls} d="M -40,186 C 0,200 60,196 96,170" />
		</g>
	);
};

/* ---------- PROFILE (facing the viewer's right) ---------- */
export const HeadProfile: React.FC<{id: string; ls?: number}> = ({id, ls = 1}) => (
	<g>
		<HeadDefs id={id} />
		<path d="M 70,-120 C 58,-190 0,-210 -64,-206 C -152,-198 -206,-120 -206,-10 C -206,92 -170,164 -108,206 L 64,206 C 96,196 110,180 104,166 L 72,150 Z" fill={`url(#${id}hij)`} stroke={P.hijLine} strokeWidth={2 * ls} />
		<Folds ls={ls} d="M -150,-140 C -194,-60 -192,60 -156,170 M -100,-182 C -148,-90 -150,40 -118,186 M -40,-200 C -80,-120 -84,0 -60,150" />
		<path d="M 40,-110 L 70,-104 C 74,-62 78,-32 80,-16 C 82,-2 85,10 91,28 C 99,44 109,54 109,60 C 109,67 101,69 95,69 C 94,77 97,82 95,87 C 97,91 95,95 91,97 C 95,101 95,107 89,111 C 85,117 83,125 87,135 C 89,147 81,155 66,157 C 40,159 18,152 4,140 Z" fill={`url(#${id}skin)`} stroke={P.skinLine} strokeWidth={1.6 * ls} />
		<path d="M 40,-106 C 54,-108 66,-106 72,-100 C 66,-90 58,-84 48,-80 Z" fill={P.hair} />
		<ellipse cx={58} cy={56} rx={22} ry={14} fill={`url(#${id}blush)`} />
		<path d="M 44,-38 C 56,-46 70,-44 78,-34 C 68,-38 56,-38 44,-34 Z" fill={P.brow} />
		<clipPath id={`${id}pc`}><path d="M 50,-4 C 58,-14 70,-12 76,-3 C 70,4 58,6 52,2 Z" /></clipPath>
		<path d="M 50,-4 C 58,-14 70,-12 76,-3 C 70,4 58,6 52,2 Z" fill="#fdf8f2" />
		<g clipPath={`url(#${id}pc)`}><ellipse cx={68} cy={-4} rx={6} ry={9} fill={`url(#${id}iris)`} /><circle cx={70} cy={-7} r={2} fill="#fff" /></g>
		<path d="M 48,-3 C 56,-16 70,-15 78,-4 L 82,-8" stroke={P.lash} strokeWidth={3 * ls} fill="none" strokeLinecap="round" />
		<path d="M 76,-9 L 82,-15 M 72,-12 L 76,-19" stroke={P.lash} strokeWidth={1.6 * ls} strokeLinecap="round" />
		<path d="M 54,-16 C 62,-22 72,-20 77,-13" stroke={P.skinLine} strokeWidth={1.2 * ls} fill="none" opacity={0.45} />
		<path d="M 95,87 C 92,89 90,91 88,92" stroke={P.lipDark} strokeWidth={2 * ls} strokeLinecap="round" />
		<path d="M 95,69 C 94,77 97,82 95,87 C 97,91 95,95 91,97 C 95,101 95,107 89,111" stroke={P.lip} strokeWidth={4 * ls} fill="none" opacity={0.6} />
		<path d="M 64,-104 C 30,-92 8,-30 12,40 C 16,102 36,142 72,162" stroke={`url(#${id}hij)`} strokeWidth={30} fill="none" strokeLinecap="round" />
		<path d="M 76,-112 C 40,-100 18,-32 22,40 C 26,98 44,136 78,154" stroke={P.hijLine} strokeWidth={1.4 * ls} fill="none" opacity={0.5} />
		<path d="M 4,150 C 30,170 70,176 104,166 L 110,182 C 70,200 20,196 -10,170 Z" fill={`url(#${id}hij)`} stroke={P.hijLine} strokeWidth={1.6 * ls} />
	</g>
);
