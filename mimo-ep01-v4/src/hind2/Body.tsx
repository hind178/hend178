import React from 'react';
import {HeadFront, HeadProfile, HeadThreeQ, P} from './Head';

// Adult Hind — body. Figure units: feet at y=0, top of hijab ≈ -1060 (about 7 heads tall).
export const B = {
	card: '#7a2231', cardMid: '#8e2f40', cardHi: '#a7485a', cardShade: '#53141f', cardLine: '#360a12',
	blouse: '#f2e6cf', blouseShade: '#d9c7a6', blouseLine: '#9c8462',
	tr: '#4f6f9b', trHi: '#6b8bb6', trShade: '#344d73', trLine: '#22324e',
	shoe: '#fbfaf6', shoeShade: '#dcd6cb', shoeLine: '#8e877b',
};

const BodyDefs: React.FC<{id: string}> = ({id}) => (
	<defs>
		<linearGradient id={`${id}card`} x1="0" x2="1"><stop offset="0" stopColor={B.cardShade} /><stop offset="0.35" stopColor={B.card} /><stop offset="0.7" stopColor={B.cardMid} /><stop offset="1" stopColor={B.cardShade} /></linearGradient>
		<linearGradient id={`${id}tr`} x1="0" x2="1"><stop offset="0" stopColor={B.trShade} /><stop offset="0.45" stopColor={B.tr} /><stop offset="0.7" stopColor={B.trHi} /><stop offset="1" stopColor={B.trShade} /></linearGradient>
		<linearGradient id={`${id}skinH`} x1="0" x2="1"><stop offset="0" stopColor={P.skinShade} /><stop offset="0.5" stopColor={P.skin} /><stop offset="1" stopColor={P.skinMid} /></linearGradient>
		<linearGradient id={`${id}hijB`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf5ea" /><stop offset="1" stopColor={P.hijMid} /></linearGradient>
		<pattern id={`${id}knit`} width="14" height="10" patternUnits="userSpaceOnUse">
			<path d="M 0,5 Q 3.5,0 7,5 Q 10.5,10 14,5" stroke={B.cardShade} strokeWidth="1.1" fill="none" opacity="0.55" />
		</pattern>
	</defs>
);

const cable = (x: number, y0: number, y1: number) => {
	let a = `M ${x},${y0}`, b = `M ${x},${y0}`;
	for (let y = y0; y < y1; y += 22) {a += ` C ${x + 8},${y + 5} ${x + 8},${y + 17} ${x},${y + 22}`; b += ` C ${x - 8},${y + 5} ${x - 8},${y + 17} ${x},${y + 22}`;}
	return `${a} ${b}`;
};

// relaxed natural hand, hanging; thumb toward the body's front (+x local)
export const Hand: React.FC<{id: string; flip?: boolean}> = ({id, flip}) => (
	<g transform={flip ? 'scale(-1,1)' : undefined}>
		<path d="M -16,0 C -20,22 -19,42 -13,58 C -10,68 -4,74 3,72 C 9,70 12,62 14,52 C 16,40 17,24 16,0 Z" fill={`url(#${id}skinH)`} stroke={P.skinLine} strokeWidth={1.5} />
		<path d="M 13,8 C 22,16 24,28 18,38 C 15,42 11,40 12,34" fill={P.skin} stroke={P.skinLine} strokeWidth={1.5} />
		<path d="M -9,40 C -8,52 -6,62 -4,70 M -1,42 C 0,54 1,63 3,71 M 7,40 C 8,50 9,58 9,64" stroke={P.skinLine} strokeWidth={1.1} fill="none" opacity={0.55} />
	</g>
);

const ShoeFront: React.FC<{x: number; s?: number}> = ({x, s = 1}) => (
	<g transform={`translate(${x},0) scale(${s},1)`}>
		<path d="M -34,-40 C -42,-14 -40,2 -24,7 L 24,7 C 40,2 42,-14 34,-40 C 20,-47 -20,-47 -34,-40 Z" fill={B.shoe} stroke={B.shoeLine} strokeWidth={1.6} />
		<path d="M -38,-2 C -20,6 20,6 38,-2 L 37,6 C 20,12 -20,12 -37,6 Z" fill={B.shoeShade} />
		<path d="M -14,-36 L 12,-26 M 12,-36 L -12,-26 M -14,-24 L 12,-16 M 12,-24 L -12,-16" stroke={B.shoeLine} strokeWidth={1.2} />
	</g>
);

/* ---------- FRONT / THREE-QUARTER ---------- */
// q = 0 front, 1 three-quarter (turned to the viewer's right)
export const BodyFront: React.FC<{id: string; q?: number}> = ({id, q = 0}) => {
	const sx = 1 - 0.16 * q, off = 14 * q;
	const leg = (side: number) => {
		const k = side; // -1 left (viewer), +1 right
		return (
			<g>
				<path d={`M ${k * 104},-560 C ${k * 108},-420 ${k * 98},-220 ${k * 92},-36 L ${k * 30},-36 C ${k * 26},-200 ${k * 16},-420 ${k * 6},-540 Z`} fill={`url(#${id}tr)`} stroke={B.trLine} strokeWidth={1.6} />
				<path d={`M ${k * 58},-480 C ${k * 60},-300 ${k * 60},-160 ${k * 60},-44`} stroke={B.trShade} strokeWidth={1.4} fill="none" opacity={0.5} />
				<path d={`M ${k * 40},-300 C ${k * 52},-292 ${k * 66},-292 ${k * 80},-302 M ${k * 34},-90 C ${k * 50},-80 ${k * 72},-82 ${k * 90},-92`} stroke={B.trShade} strokeWidth={1.4} fill="none" opacity={0.6} />
			</g>
		);
	};
	const arm = (side: number, far = false) => {
		const k = side;
		return (
			<g opacity={far ? 0.92 : 1}>
				<path d={`M ${k * 104},-878 C ${k * 134},-856 ${k * 142},-770 ${k * 140},-690 C ${k * 140},-620 ${k * 134},-560 ${k * 130},-512 L ${k * 100},-508 C ${k * 100},-560 ${k * 102},-626 ${k * 104},-694 C ${k * 106},-756 ${k * 104},-806 ${k * 100},-834 Z`}
					fill={far ? B.cardShade : `url(#${id}card)`} stroke={B.cardLine} strokeWidth={1.6} />
				<path d={`M ${k * 126},-760 C ${k * 130},-722 ${k * 128},-694 ${k * 122},-674 M ${k * 118},-640 C ${k * 124},-610 ${k * 122},-580 ${k * 116},-560`} stroke={B.cardShade} strokeWidth={1.6} fill="none" opacity={0.7} />
				<path d={`M ${k * 132},-534 L ${k * 100},-532 L ${k * 100},-508 L ${k * 130},-512 Z`} fill={B.cardShade} stroke={B.cardLine} strokeWidth={1.2} />
				{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${k * (104 + i * 6)},-531 L ${k * (104 + i * 6)},-510`} stroke={B.cardLine} strokeWidth={0.9} opacity={0.6} />)}
				<g transform={`translate(${k * 115},-510) scale(1.3)`}><Hand id={id} flip={k < 0} /></g>
			</g>
		);
	};
	const half = (k: number) => (
		<path d={`M ${k * 8},-790 C ${k * 56},-800 ${k * 90},-878 ${k * 110},-876 C ${k * 122},-858 ${k * 120},-820 ${k * 110},-790 C ${k * 100},-730 ${k * 92},-690 ${k * 92},-650 C ${k * 94},-590 ${k * 104},-536 ${k * 110},-488 C ${k * 86},-479 ${k * 58},-477 ${k * 32},-484 C ${k * 34},-560 ${k * 36},-680 ${k * 38},-780 Z`}
			fill={`url(#${id}card)`} stroke={B.cardLine} strokeWidth={1.6} />
	);
	return (
		<g>
			<BodyDefs id={id} />
			<ellipse cx={0} cy={8} rx={130} ry={14} fill="#5a3a22" opacity={0.16} />
			{/* legs + shoes */}
			<g transform={`translate(${-8 * q},0) scale(${1 - 0.08 * q},1)`}>{leg(-1)}</g>
			<g transform={`translate(${10 * q},0)`}>{leg(1)}</g>
			<ShoeFront x={-60 - 6 * q} s={1 - 0.15 * q} />
			<g transform={`translate(${60 + 18 * q},0)`}>{q > 0 ? <g transform="scale(1.15,1)"><ShoeFront x={6} /></g> : <ShoeFront x={0} />}</g>
			<g transform={`translate(${off},0) scale(${sx},1)`}>
				{q > 0 && arm(-1, true)}
				{/* blouse in the cardigan opening */}
				<path d="M -42,-790 L 42,-790 L 38,-470 C 20,-464 -20,-464 -38,-470 Z" fill={B.blouse} stroke={B.blouseLine} strokeWidth={1.2} />
				<path d="M 0,-760 L 0,-470" stroke={B.blouseShade} strokeWidth={2} />
				{[-720, -660, -600, -540].map((y) => <circle key={y} cx={0} cy={y} r={3.2} fill="#efe3c9" stroke={B.blouseLine} strokeWidth={0.9} />)}
				<path d="M -26,-640 C -22,-600 -24,-560 -28,-520 M 24,-700 C 20,-660 22,-620 26,-580" stroke={B.blouseShade} strokeWidth={1.4} fill="none" />
				{/* cardigan halves */}
				{half(-1)}{half(1)}
				<clipPath id={`${id}cc`}><path d="M -112,-880 L 112,-880 L 112,-484 L -112,-484 Z" /></clipPath>
				<g clipPath={`url(#${id}cc)`}>
					<path d={cable(-72, -770, -500) + ' ' + cable(-54, -770, -500) + ' ' + cable(54, -770, -500) + ' ' + cable(72, -770, -500)} stroke={B.cardShade} strokeWidth={1.6} fill="none" opacity={0.7} />
					<rect x={-120} y={-880} width={88} height={400} fill={`url(#${id}knit)`} opacity={0.35} />
					<rect x={32} y={-880} width={88} height={400} fill={`url(#${id}knit)`} opacity={0.35} />
				</g>
				{[-1, 1].map((k) => (
					<g key={k}>
						<path d={`M ${k * 38},-780 C ${k * 36},-680 ${k * 34},-560 ${k * 32},-484`} stroke={B.cardShade} strokeWidth={9} fill="none" />
						<path d={`M ${k * 32},-506 C ${k * 58},-500 ${k * 84},-500 ${k * 109},-508 L ${k * 110},-488 C ${k * 90},-479 ${k * 60},-477 ${k * 32},-484 Z`} fill={B.cardShade} stroke={B.cardLine} strokeWidth={1.2} />
						{Array.from({length: 10}, (_, i) => <path key={i} d={`M ${k * (38 + i * 7.5)},-503 L ${k * (38 + i * 7.5)},-484`} stroke={B.cardLine} strokeWidth={0.8} opacity={0.6} />)}
					</g>
				))}
				{[-720, -650, -580].map((y) => <circle key={y} cx={-40} cy={y} r={4.2} fill="#caa06a" stroke={B.cardLine} strokeWidth={1} />)}
				{arm(1)}
				{q === 0 && arm(-1)}
				{/* hijab draped over the shoulders, longer end on the right */}
				<path d="M -38,-918 C -72,-908 -104,-890 -112,-862 C -118,-834 -104,-810 -82,-796 C -56,-780 -26,-772 0,-771 C 26,-772 56,-780 82,-796 C 104,-810 118,-834 112,-862 C 104,-890 72,-908 38,-918 Z" fill={`url(#${id}hijB)`} stroke={P.hijLine} strokeWidth={1.6} />
				<path d="M -98,-852 C -60,-820 40,-816 98,-854 M -80,-820 C -40,-796 30,-794 78,-818 M -60,-890 C -20,-870 30,-870 64,-890" stroke={P.hijShade} strokeWidth={2} fill="none" opacity={0.8} />
				<path d="M 42,-786 C 52,-736 58,-688 60,-640 L 94,-646 C 94,-700 88,-752 78,-794 Z" fill={`url(#${id}hijB)`} stroke={P.hijLine} strokeWidth={1.6} />
				<path d="M 60,-770 C 68,-730 72,-690 74,-650" stroke={P.hijShade} strokeWidth={2} fill="none" />
				{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${64 + i * 5},${-641 - i * 0.6} l 0.4,12`} stroke={P.hijLine} strokeWidth={1.2} />)}
			</g>
			{/* head */}
			<g transform={`translate(${off * 1.4},-985) scale(0.37)`}>
				{q > 0 ? <HeadThreeQ id={`${id}h`} ls={2.6} e={{smile: 0.45}} /> : <HeadFront id={`${id}h`} ls={2.6} e={{smile: 0.45}} />}
			</g>
		</g>
	);
};

/* ---------- PROFILE (facing the viewer's right) ---------- */
export const BodyProfile: React.FC<{id: string}> = ({id}) => (
	<g>
		<BodyDefs id={id} />
		<ellipse cx={0} cy={8} rx={110} ry={13} fill="#5a3a22" opacity={0.16} />
		{/* far leg, then near leg */}
		<path d="M -58,-550 C -54,-420 -48,-220 -46,-36 L 16,-36 C 22,-240 34,-400 44,-520 Z" fill={B.trShade} stroke={B.trLine} strokeWidth={1.6} transform="translate(-10,0)" />
		<path d="M -64,-560 C -60,-420 -52,-220 -46,-36 L 26,-36 C 30,-230 40,-400 50,-520 Z" fill={`url(#${id}tr)`} stroke={B.trLine} strokeWidth={1.6} />
		<path d="M 10,-470 C 8,-300 6,-160 4,-44 M -30,-300 C -14,-292 6,-292 24,-300 M -40,-90 C -20,-80 4,-82 22,-92" stroke={B.trShade} strokeWidth={1.4} fill="none" opacity={0.55} />
		<path d="M -56,-38 C -60,-10 -56,4 -44,7 L 52,7 C 70,7 74,-8 62,-18 C 48,-30 30,-36 8,-40 Z" fill={B.shoe} stroke={B.shoeLine} strokeWidth={1.6} />
		<path d="M -58,-2 L 72,-2 L 70,7 L -56,7 Z" fill={B.shoeShade} />
		<path d="M 0,-36 L 10,-26 M 10,-38 L 20,-28 M 20,-36 L 28,-28" stroke={B.shoeLine} strokeWidth={1.2} />
		{/* cardigan */}
		<path d="M -10,-905 C -60,-890 -78,-860 -80,-800 C -82,-740 -72,-690 -68,-640 C -66,-590 -74,-530 -78,-486 C -30,-478 20,-478 66,-488 C 64,-560 56,-620 52,-660 C 60,-720 68,-770 62,-810 C 58,-850 42,-880 20,-900 Z" fill={`url(#${id}card)`} stroke={B.cardLine} strokeWidth={1.6} />
		<rect x={-80} y={-900} width={150} height={420} fill={`url(#${id}knit)`} opacity={0.3} clipPath={`url(#${id}pcl)`} />
		<clipPath id={`${id}pcl`}><path d="M -10,-905 C -60,-890 -78,-860 -80,-800 C -82,-740 -72,-690 -68,-640 C -66,-590 -74,-530 -78,-486 C -30,-478 20,-478 66,-488 C 64,-560 56,-620 52,-660 C 60,-720 68,-770 62,-810 C 58,-850 42,-880 20,-900 Z" /></clipPath>
		<path d="M 56,-800 C 54,-740 50,-680 54,-640 C 58,-580 62,-530 64,-488 L 70,-488 C 68,-560 62,-620 60,-660 C 66,-720 70,-770 64,-810 Z" fill={B.blouse} />
		<path d="M -78,-506 C -30,-498 20,-498 66,-508 L 66,-488 C 20,-478 -30,-478 -78,-486 Z" fill={B.cardShade} stroke={B.cardLine} strokeWidth={1.2} />
		{/* arm */}
		<path d="M -40,-880 C -8,-886 10,-860 12,-820 C 14,-760 8,-700 6,-660 C 4,-600 6,-550 8,-512 L -30,-510 C -32,-560 -36,-620 -38,-680 C -42,-760 -50,-840 -40,-880 Z" fill={`url(#${id}card)`} stroke={B.cardLine} strokeWidth={1.6} />
		<path d="M -14,-760 C -10,-720 -12,-690 -16,-670 M -18,-630 C -12,-600 -14,-570 -18,-550" stroke={B.cardShade} strokeWidth={1.6} fill="none" opacity={0.7} />
		<path d="M -32,-536 L 8,-536 L 8,-510 L -30,-510 Z" fill={B.cardShade} stroke={B.cardLine} strokeWidth={1.2} />
		<g transform="translate(-10,-510)"><Hand id={id} /></g>
		{/* hijab drape */}
		<path d="M 40,-918 C 66,-900 72,-860 60,-820 C 50,-796 20,-786 -20,-790 C -56,-796 -80,-818 -84,-846 C -86,-880 -70,-908 -30,-920 Z" fill={`url(#${id}hijB)`} stroke={P.hijLine} strokeWidth={1.6} />
		<path d="M -60,-880 C -50,-830 -20,-800 20,-794 M 30,-900 C 34,-860 36,-830 34,-800" stroke={P.hijShade} strokeWidth={2} fill="none" />
		<g transform="translate(-14,-985) scale(0.37)"><HeadProfile id={`${id}h`} ls={2.6} /></g>
	</g>
);
