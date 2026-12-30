/* «شمس وآدم — سرّ الصورة»: one independent head per character.
 * Every character has its OWN head outline, feature positions and feature paths (front AND three-quarter view, drawn
 * separately, never mirrored). Only tiny utilities (outline colour, clip ids) are shared. Units: head ≈ 230–250 tall, centre (0,0).
 * View '3q' = face turned toward screen-left (far side compressed, ear visible on screen-right). */
import React from 'react';

export const OL = '#3a2a22';
export type View = 'f' | '3q';
const useClip = () => React.useId().replace(/:/g, '_');
const st = (w = 3) => ({stroke: OL, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

/* ============================== شمس ============================== */
export type ShEx = 'n' | 'happy' | 'nervous' | 'sad';
export const SH = {skin: '#f7d6bd', blush: '#f2a597', hair: '#7b4326', hairD: '#5c3019', hairL: '#9a5a36', iris: '#6b3b1b'};
export const ShamsHead: React.FC<{v?: View; ex?: ShEx; age?: 8 | 14 | 17; look?: number; blink?: boolean; talk?: number}> = ({v = 'f', ex = 'n', age = 17, look = 0, blink = false, talk = 0}) => {
	const id = useClip();
	const k = age === 8 ? 0 : age === 14 ? 0.7 : 1;
	const h = 108 + 7 * k;                       // short oval: half-height
	const ery = 25 - 3.5 * k, erx = 22 - 3 * k, ey = 16 - 5 * k;
	const q = v === '3q';
	const cx = q ? -22 : 0;                       // feature centre line
	const eyes: [number, number][] = q ? [[-60, 0.66], [14, 1]] : [[-40, 1], [40, 1]];
	const lid = ex === 'sad' ? 0.36 : ex === 'happy' ? 0.12 : 0;
	const wide = ex === 'nervous' ? 1.1 : 1;
	const ny = ey + 40, my = ny + 25;
	const head = q
		? `M10,${-h} C70,${-h} 106,${-h + 46} 103,-2 C100,52 70,${h - 12} 2,${h} C-46,${h - 6} -80,74 -92,32 C-104,-6 -100,${-h + 48} -62,${-h + 12} C-42,${-h + 2} -18,${-h} 10,${-h}Z`
		: `M0,${-h} C64,${-h} 104,${-h + 44} 104,-4 C104,52 74,${h - 10} 0,${h} C-74,${h - 10} -104,52 -104,-4 C-104,${-h + 44} -64,${-h} 0,${-h}Z`;
	const hairBack = age === 8
		? `M-104,-6 C-112,-96 -60,-136 0,-134 C62,-136 112,-96 104,-6 L96,30 L-96,30Z`
		: (() => {const L = age === 14 ? 150 : 215; return `M-108,-10 C-116,-100 -62,-138 0,-136 C64,-138 116,-100 108,-10 C122,${L * 0.25} 104,${L * 0.45} 120,${L * 0.65} C132,${L * 0.82} 112,${L} 96,${L - 4} C86,${L + 6} 66,${L} 62,${L - 14} C44,${L - 2} 24,${L - 18} 0,${L - 10} C-24,${L - 18} -44,${L - 2} -62,${L - 14} C-66,${L} -86,${L + 6} -96,${L - 4} C-112,${L} -132,${L * 0.82} -120,${L * 0.65} C-104,${L * 0.45} -122,${L * 0.25} -108,-10Z`;})();
	const bangs = `M-106,-8 C-112,-92 -62,-132 0,-131 C62,-132 112,-92 106,-8 C98,-48 74,-68 46,-72 C30,-50 4,-42 -14,-62 C-34,-44 -70,-36 -106,-8Z`;
	const brow = (x: number, sx: number, side: number) => {
		const by = ey - ery - 13 - (ex === 'happy' ? 4 : 0) - (ex === 'nervous' ? 6 : 0);
		const inner = ex === 'sad' || ex === 'nervous' ? -7 : 0;          // inner end raised
		const ix = x - side * 18 * sx, ox = x + side * 20 * sx;
		return <path d={`M${ix},${by + inner} Q${x},${by - 9} ${ox},${by + 2}`} fill="none" {...st(4)} />;
	};
	const eye = ([x, sx]: [number, number], i: number) => {
		const rx = erx * sx, ry = ery * wide, side = (q ? (i === 0 ? -1 : 1) : x < 0 ? -1 : 1);
		const ix = x + look * 6 * sx;
		if (blink) return <g key={i}><path d={`M${x - rx},${ey + 2} Q${x},${ey + ry * 0.5} ${x + rx},${ey + 2}`} fill="none" {...st(4.5)} />{brow(x, sx, side)}</g>;
		return (<g key={i}>
			<clipPath id={`${id}e${i}`}><ellipse cx={x} cy={ey} rx={rx} ry={ry} /></clipPath>
			<ellipse cx={x} cy={ey} rx={rx} ry={ry} fill="#fffdfb" />
			<g clipPath={`url(#${id}e${i})`}>
				<ellipse cx={ix} cy={ey + 3} rx={ry * 0.66 * sx} ry={ry * 0.68} fill={SH.iris} />
				<ellipse cx={ix} cy={ey + 3} rx={ry * 0.34 * sx} ry={ry * 0.36} fill="#2a1408" />
				<circle cx={ix - 5 * sx} cy={ey - 4} r={5} fill="#fff" /><circle cx={ix + 5 * sx} cy={ey + 9} r={2.4} fill="#fff" />
				{lid > 0 && <rect x={x - rx - 2} y={ey - ry - 2} width={rx * 2 + 4} height={ry * 2 * lid + 2} fill={SH.skin} />}
			</g>
			<path d={`M${x - rx},${ey - ry * (1 - 2 * lid) + (lid ? 0 : ry * 0.25)} Q${x},${ey - ry * (1 - 2 * lid) * 1.25 - (lid ? 0 : 3)} ${x + rx},${ey - ry * (1 - 2 * lid) + (lid ? 0 : ry * 0.25)}`} fill="none" {...st(5)} />
			<path d={`M${x + side * rx * 0.92},${ey - ry * 0.55} l${side * 9 * sx},-7`} {...st(3.5)} />
			<ellipse cx={x} cy={ey + ry + 9} rx={rx * 0.7} ry={3} fill={SH.blush} opacity={0} />
			{brow(x, sx, side)}
		</g>);
	};
	const mouth = ex === 'happy' ? <g><path d={`M${cx - 17},${my - 2} Q${cx},${my + 20} ${cx + 17},${my - 2} Q${cx},${my + 2} ${cx - 17},${my - 2}Z`} fill="#a8434a" {...st(3)} /><path d={`M${cx - 8},${my + 8} Q${cx},${my + 4} ${cx + 8},${my + 8} Q${cx},${my + 13} ${cx - 8},${my + 8}Z`} fill="#e8848a" /></g>
		: ex === 'nervous' ? <path d={`M${cx - 11},${my + 3} q4,-4 7,0 q4,4 8,0 q3,-3 6,0`} fill="none" {...st(3)} />
		: ex === 'sad' ? <path d={`M${cx - 11},${my + 5} Q${cx},${my - 3} ${cx + 11},${my + 5}`} fill="none" {...st(3.2)} />
		: <path d={`M${cx - 12},${my} Q${cx},${my + 7} ${cx + 12},${my}`} fill="none" {...st(3.2)} />;
	const nose = q ? <path d={`M${cx - 6},${ny - 26} Q${cx - 13},${ny - 6} ${cx - 16},${ny + 1} Q${cx - 10},${ny + 6} ${cx - 3},${ny + 3}`} fill="none" {...st(3)} />
		: <path d={`M${cx - 5},${ny} Q${cx},${ny + 6} ${cx + 5},${ny}`} fill="none" {...st(3)} />;
	const braids = age === 8 && [-1, 1].map((s) => (q && s < 0 ? null : <g key={s}>
		{[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={s * (q ? 88 : 96) + s * j * 2} cy={50 + j * 30} rx={15 - j} ry={18} fill={SH.hair} {...st(2.5)} />)}
		<circle cx={s * (q ? 98 : 106)} cy={198} r={8} fill="#f0b23e" {...st(2)} />
		<path d={`M${s * (q ? 98 : 106) - 7},206 l3,14 l4,-12 l4,12 l3,-14`} fill={SH.hairD} />
	</g>));
	return (<g>
		<path d={hairBack} fill={SH.hairD} transform={q ? 'translate(5,0)' : undefined} {...st(3)} />
		{age === 8 && braids}
		{q ? <ellipse cx={84} cy={ey + 10} rx={12} ry={18} fill={SH.skin} {...st(3)} />
			: [-1, 1].map((s) => <ellipse key={s} cx={s * 101} cy={ey + 12} rx={11} ry={17} fill={SH.skin} {...st(3)} />)}
		<path d={head} fill={SH.skin} {...st(3.4)} />
		<ellipse cx={q ? -66 : -58} cy={ey + ery + 14} rx={q ? 12 : 16} ry={9} fill={SH.blush} opacity={0.55} />
		<ellipse cx={q ? 22 : 58} cy={ey + ery + 14} rx={16} ry={9} fill={SH.blush} opacity={0.55} />
		{eyes.map(eye)}
		{nose}{talk > 0.12 ? <ellipse cx={cx} cy={my + 3} rx={8 + 4 * talk} ry={3 + 9 * talk} fill="#7d3433" {...st(2.8)} /> : mouth}
		<path d={bangs} fill={SH.hair} transform={q ? 'translate(-6,0) scale(0.98,1)' : undefined} {...st(3)} />
		<path d={q ? 'M-50,-110 C-40,-92 -30,-78 -14,-66 M30,-118 C38,-100 44,-86 50,-74' : 'M-60,-112 C-46,-94 -34,-78 -16,-66 M24,-120 C34,-102 40,-86 48,-74 M70,-104 C78,-88 86,-70 92,-48'} fill="none" stroke={SH.hairL} strokeWidth={3} strokeLinecap="round" />
		{age === 8 && <circle cx={q ? 70 : 78} cy={-92} r={9} fill="#f0b23e" {...st(2)} />}
	</g>);
};

/* ============================== آدم ============================== */
export type AdEx = 'n' | 'smile' | 'laugh' | 'think';
export const AD = {skin: '#d8a47b', hair: '#1c1a1d', hairL: '#3a3740', iris: '#3a2213', stub: '#3b3d48'};
export const AdamHead: React.FC<{v?: View; ex?: AdEx; age?: 11 | 15 | 20; look?: number; blink?: boolean; talk?: number}> = ({v = 'f', ex = 'n', age = 20, look = 0, blink = false, talk = 0}) => {
	const id = useClip();
	const k = age === 11 ? 0 : age === 15 ? 0.6 : 1;
	const h = 116 + 9 * k;                       // long, narrow face
	const q = v === '3q';
	const cx = q ? -20 : 0;
	const ey = 2 - 2 * k, es = 1.12 - 0.12 * k;  // child: slightly bigger eyes
	const eyes: [number, number][] = q ? [[-52, 0.68], [10, 1]] : [[-32, 1], [32, 1]];
	const squint = ex === 'laugh' ? 0.45 : ex === 'smile' ? 0.15 : 0;
	const head = q
		? `M6,${-h} C60,${-h} 88,${-h + 42} 85,-16 C83,48 58,${h - 28} 20,${h - 2} Q-4,${h + 4} -22,${h - 10} C-48,${h - 32} -68,40 -76,6 C-84,-30 -76,${-h + 40} -50,${-h + 10} C-34,${-h + 2} -16,${-h} 6,${-h}Z`
		: `M0,${-h} C56,${-h} 86,${-h + 40} 86,-18 C86,46 62,${h - 30} 26,${h - 4} Q0,${h + 4} -26,${h - 4} C-62,${h - 30} -86,46 -86,-18 C-86,${-h + 40} -56,${-h} 0,${-h}Z`;
	const eye = ([x, sx]: [number, number], i: number) => {
		const side = q ? (i === 0 ? -1 : 1) : x < 0 ? -1 : 1;
		const w = 19 * es * sx, up = 11 * es, dn = 8 * es;
		const d = `M${x - side * w},${ey + 1} Q${x},${ey - up} ${x + side * w},${ey - 3} Q${x},${ey + dn} ${x - side * w},${ey + 1}Z`;
		const ix = x + look * 5 * sx;
		if (blink) return <path key={i} d={`M${x - side * w},${ey} Q${x},${ey + 6} ${x + side * w},${ey - 2}`} fill="none" {...st(4.2)} />;
		return (<g key={i}>
			<clipPath id={`${id}a${i}`}><path d={d} /></clipPath>
			<path d={d} fill="#fffdfa" />
			<g clipPath={`url(#${id}a${i})`}>
				<circle cx={ix} cy={ey - 1} r={8.5 * es} fill={AD.iris} /><circle cx={ix} cy={ey - 1} r={4.2 * es} fill="#120a05" />
				<circle cx={ix - 3} cy={ey - 4} r={2.6} fill="#fff" />
				{squint > 0 && <rect x={x - 24} y={ey + dn - (up + dn) * squint} width={48} height={30} fill={AD.skin} />}
			</g>
			<path d={`M${x - side * w},${ey + 1} Q${x},${ey - up} ${x + side * w},${ey - 3}`} fill="none" {...st(4.2)} />
			{squint > 0.3 && <path d={`M${x - side * w * 0.8},${ey + 4} Q${x},${ey - 2} ${x + side * w * 0.8},${ey + 2}`} fill="none" {...st(3)} />}
		</g>);
	};
	const brow = ([x, sx]: [number, number], i: number) => {
		const side = q ? (i === 0 ? -1 : 1) : x < 0 ? -1 : 1;
		const raise = ex === 'think' && side > 0 ? -9 : ex === 'laugh' ? -3 : 0;
		const by = ey - 21 + raise, ix = x - side * 21 * sx, ox = x + side * 24 * sx;
		return <path key={i} d={`M${ix},${by + 2} L${ox},${by - 2} L${ox},${by + 5} L${ix},${by + 10}Z`} fill={AD.hair} stroke={AD.hair} strokeWidth={2} strokeLinejoin="round" />;
	};
	const my = ey + 74;
	const mouth = ex === 'laugh' ? <path d={`M${cx - 20},${my - 3} Q${cx + 2},${my + 22} ${cx + 21},${my - 7} Q${cx},${my - 1} ${cx - 20},${my - 3}Z`} fill="#8e3a3c" {...st(3)} />
		: ex === 'think' ? <path d={`M${cx - 14},${my + 1} L${cx + 12},${my - 1}`} fill="none" {...st(3.2)} />
		: ex === 'smile' ? <path d={`M${cx - 18},${my} Q${cx},${my + 10} ${cx + 21},${my - 6}`} fill="none" {...st(3.4)} />
		: <path d={`M${cx - 15},${my + 1} Q${cx},${my + 6} ${cx + 17},${my - 3}`} fill="none" {...st(3.2)} />;
	const nose = q ? <path d={`M${cx - 4},${ey + 2} L${cx - 22},${ey + 48} Q${cx - 18},${ey + 54} ${cx - 6},${ey + 50}`} fill="none" {...st(3)} />
		: <g><path d={`M${cx - 3},${ey + 6} L${cx - 6},${ey + 46}`} fill="none" stroke={OL} strokeWidth={2.4} opacity={0.6} /><path d={`M${cx - 9},${ey + 48} Q${cx},${ey + 55} ${cx + 9},${ey + 48}`} fill="none" {...st(3)} /></g>;
	const hairTop = `M-90,-18 C-98,-82 -70,${-h - 16} -22,${-h - 22} C-10,${-h - 36} 16,${-h - 32} 28,${-h - 20} C44,${-h - 34} 70,${-h - 20} 74,${-h} C96,${-h + 10} 96,-70 90,-22 C84,-60 66,-80 44,-86 C34,-70 14,-72 2,-88 C-12,-74 -36,-74 -48,-86 C-70,-72 -84,-56 -90,-18Z`;
	return (<g>
		{q ? <ellipse cx={74} cy={ey + 12} rx={11} ry={20} fill={AD.skin} {...st(3)} />
			: [-1, 1].map((s) => <ellipse key={s} cx={s * 84} cy={ey + 10} rx={11} ry={20} fill={AD.skin} {...st(3)} />)}
		<path d={head} fill={AD.skin} {...st(3.4)} />
		{age === 20 && <><clipPath id={`${id}h`}><path d={head} /></clipPath><path clipPath={`url(#${id}h)`} d={q ? `M-70,30 C-60,${h - 30} -30,${h - 6} -4,${h + 1} C30,${h - 4} 62,${h - 34} 80,20 C66,60 40,90 4,92 C-34,92 -56,64 -70,30Z` : `M-82,24 C-70,${h - 26} -40,${h - 2} 0,${h + 2} C40,${h - 2} 70,${h - 26} 82,24 C70,68 40,94 0,96 C-40,94 -70,68 -82,24Z`} fill={AD.stub} opacity={0.16} /></>}
		{eyes.map(brow)}{eyes.map(eye)}
		{nose}{talk > 0.12 ? <ellipse cx={cx} cy={my + 3} rx={8 + 4 * talk} ry={3 + 9 * talk} fill="#7d3433" {...st(2.8)} /> : mouth}
		<path d={hairTop} fill={AD.hair} transform={q ? 'translate(-4,0)' : undefined} {...st(3)} />
		<path d={'M-56,-104 q8,-12 18,-6 M-8,-118 q10,-12 22,-4 M34,-112 q10,-10 20,-2'} fill="none" stroke={AD.hairL} strokeWidth={3.5} strokeLinecap="round" transform={q ? 'translate(-4,0)' : undefined} />
	</g>);
};

/* ============================== أخو شمس ============================== */
export type BrEx = 'n' | 'surprised' | 'warm' | 'serious';
export const BR = {skin: '#eec2a0', hair: '#3a2317', hairL: '#5a3a28', iris: '#5b3519', cheek: '#e59e86'};
export const BroHead: React.FC<{v?: View; ex?: BrEx; look?: number; blink?: boolean; talk?: number}> = ({v = 'f', ex = 'n', look = 0, blink = false, talk = 0}) => {
	const id = useClip();
	const q = v === '3q';
	const cx = q ? -24 : 0, ey = 8;
	const eyes: [number, number][] = q ? [[-64, 0.68], [12, 1]] : [[-41, 1], [41, 1]];
	const open = ex === 'surprised' ? 1.25 : ex === 'warm' ? 0.85 : 1;
	const head = q
		? `M8,-112 C72,-112 110,-74 108,-10 L104,50 C100,86 78,106 42,112 L-30,112 C-60,108 -82,88 -92,54 C-102,20 -104,-30 -92,-70 C-78,-100 -40,-112 8,-112Z`
		: `M0,-112 C70,-112 110,-75 110,-10 L106,50 C102,86 80,108 45,112 L-45,112 C-80,108 -102,86 -106,50 L-110,-10 C-110,-75 -70,-112 0,-112Z`;
	const eye = ([x, sx]: [number, number], i: number) => {
		const rx = 13 * sx, ry = 10 * open;
		const ix = x + look * 4 * sx;
		if (blink) return <path key={i} d={`M${x - rx - 1},${ey} Q${x},${ey + 5} ${x + rx + 1},${ey}`} fill="none" {...st(4)} />;
		return (<g key={i}>
			<clipPath id={`${id}b${i}`}><ellipse cx={x} cy={ey} rx={rx} ry={ry} /></clipPath>
			<ellipse cx={x} cy={ey} rx={rx} ry={ry} fill="#fffdfa" />
			<g clipPath={`url(#${id}b${i})`}><circle cx={ix} cy={ey + 1} r={7.2} fill={BR.iris} /><circle cx={ix} cy={ey + 1} r={3.6} fill="#160c06" /><circle cx={ix - 2.5} cy={ey - 2} r={2.2} fill="#fff" /></g>
			<path d={`M${x - rx - 1},${ey - 1} Q${x},${ey - ry - 5} ${x + rx + 1},${ey - 1}`} fill="none" {...st(4)} />
		</g>);
	};
	const brow = ([x, sx]: [number, number], i: number) => {
		const side = q ? (i === 0 ? -1 : 1) : x < 0 ? -1 : 1;
		const by = ey - 24 - (ex === 'surprised' ? 9 : 0) + (ex === 'serious' ? 3 : 0);
		const arch = ex === 'serious' ? 3 : 9;
		const ix = x - side * 22 * sx, ox = x + side * 26 * sx;
		return <path key={i} d={`M${ix},${by + 3} Q${x},${by - arch} ${ox},${by + 2} Q${x},${by - arch + 9} ${ix},${by + 11}Z`} fill={BR.hair} stroke={BR.hair} strokeWidth={2} strokeLinejoin="round" />;
	};
	const my = 78;
	const mouth = ex === 'surprised' ? <ellipse cx={cx} cy={my + 2} rx={8} ry={9} fill="#7d3433" {...st(3)} />
		: ex === 'warm' ? <path d={`M${cx - 21},${my - 3} Q${cx},${my + 13} ${cx + 21},${my - 3}`} fill="none" {...st(3.4)} />
		: ex === 'serious' ? <path d={`M${cx - 16},${my} L${cx + 16},${my}`} fill="none" {...st(3.4)} />
		: <path d={`M${cx - 17},${my - 1} Q${cx},${my + 4} ${cx + 17},${my - 1}`} fill="none" {...st(3.2)} />;
	const nose = q ? <path d={`M${cx - 6},${ey + 8} Q${cx - 20},${ey + 36} ${cx - 24},${ey + 46} Q${cx - 18},${ey + 54} ${cx - 6},${ey + 52} Q${cx + 2},${ey + 56} ${cx + 8},${ey + 50}`} fill="none" {...st(3)} />
		: <path d={`M${cx - 15},${ey + 42} Q${cx - 20},${ey + 52} ${cx - 9},${ey + 54} Q${cx},${ey + 58} ${cx + 9},${ey + 54} Q${cx + 20},${ey + 52} ${cx + 15},${ey + 42}`} fill="none" {...st(3)} />;
	const hair = `M-112,-22 C-116,-92 -70,-124 -8,-122 C60,-124 116,-94 112,-24 C108,-56 94,-76 66,-84 C30,-90 -6,-90 -34,-88 C-66,-82 -100,-60 -112,-22Z`;
	return (<g>
		{q ? <ellipse cx={96} cy={ey + 10} rx={12} ry={19} fill={BR.skin} {...st(3)} />
			: [-1, 1].map((s) => <ellipse key={s} cx={s * 108} cy={ey + 8} rx={12} ry={19} fill={BR.skin} {...st(3)} />)}
		<path d={head} fill={BR.skin} {...st(3.4)} />
		<path d={q ? 'M-74,44 q8,10 18,10 M50,46 q8,8 18,4' : 'M-70,44 q8,10 18,10 M52,54 q10,0 18,-10'} fill="none" stroke={BR.cheek} strokeWidth={3} strokeLinecap="round" />
		{eyes.map(brow)}{eyes.map(eye)}
		{nose}{talk > 0.12 ? <ellipse cx={cx} cy={my + 3} rx={8 + 4 * talk} ry={3 + 9 * talk} fill="#7d3433" {...st(2.8)} /> : mouth}
		<path d={hair} fill={BR.hair} transform={q ? 'translate(-2,0)' : undefined} {...st(3)} />
		<path d={'M-34,-88 C-30,-100 -26,-110 -18,-118 M-6,-90 C30,-96 60,-92 84,-78'} fill="none" stroke={BR.hairL} strokeWidth={3} strokeLinecap="round" transform={q ? 'translate(-2,0)' : undefined} />
	</g>);
};

/* ============================== خطيب شمس ============================== */
export type FiEx = 'n' | 'smile' | 'laugh' | 'attentive';
export const FI = {skin: '#e9c09d', hair: '#3b2518', beard: '#3b2518', hairL: '#5c3c29', iris: '#4a2d1b'};
export const FianceHead: React.FC<{v?: View; ex?: FiEx; look?: number; blink?: boolean; talk?: number}> = ({v = 'f', ex = 'n', look = 0, blink = false, talk = 0}) => {
	const id = useClip();
	const q = v === '3q';
	const cx = q ? -22 : 0, ey = 6;
	const eyes: [number, number][] = q ? [[-66, 0.66], [16, 1]] : [[-45, 1], [45, 1]];
	const lid = ex === 'laugh' ? 0.55 : ex === 'attentive' ? 0.14 : 0.3;
	const head = q
		? `M8,-122 C66,-122 102,-104 100,-60 L100,40 C100,90 66,120 4,122 C-50,120 -80,96 -90,60 C-98,30 -98,-30 -92,-66 C-84,-104 -48,-122 8,-122Z`
		: `M-100,-60 C-100,-105 -60,-122 0,-122 C60,-122 100,-105 100,-60 L100,40 C100,90 65,120 0,122 C-65,120 -100,90 -100,40Z`;
	const eye = ([x, sx]: [number, number], i: number) => {
		const rx = 15 * sx, ry = 11;
		const ix = x + look * 5 * sx;
		if (blink) return <path key={i} d={`M${x - rx - 1},${ey + 1} Q${x},${ey + 6} ${x + rx + 1},${ey + 1}`} fill="none" {...st(4)} />;
		return (<g key={i}>
			<clipPath id={`${id}c${i}`}><ellipse cx={x} cy={ey} rx={rx} ry={ry} /></clipPath>
			<ellipse cx={x} cy={ey} rx={rx} ry={ry} fill="#fffdfa" />
			<g clipPath={`url(#${id}c${i})`}><circle cx={ix} cy={ey + 2} r={8} fill={FI.iris} /><circle cx={ix} cy={ey + 2} r={4} fill="#130b06" /><circle cx={ix - 3} cy={ey - 1} r={2.3} fill="#fff" />
				<rect x={x - rx - 2} y={ey - ry - 2} width={rx * 2 + 4} height={ry * 2 * lid + 2} fill={FI.skin} /></g>
			<path d={`M${x - rx - 1},${ey - ry + ry * 2 * lid} Q${x},${ey - ry + ry * 2 * lid - 5} ${x + rx + 1},${ey - ry + ry * 2 * lid}`} fill="none" {...st(4)} />
			<path d={`M${x - rx * 0.8},${ey + ry + 4} Q${x},${ey + ry + 7} ${x + rx * 0.8},${ey + ry + 4}`} fill="none" stroke={OL} strokeWidth={1.6} opacity={0.35} />
		</g>);
	};
	const brow = ([x, sx]: [number, number], i: number) => {
		const side = q ? (i === 0 ? -1 : 1) : x < 0 ? -1 : 1;
		const by = ey - 24 - (ex === 'attentive' ? 6 : 0) - (ex === 'laugh' ? 2 : 0);
		const ix = x - side * 18 * sx, ox = x + side * 22 * sx;    // inner ends far apart
		return <path key={i} d={`M${ix},${by + 4} Q${x},${by - 5} ${ox},${by + 3}`} fill="none" stroke={FI.hair} strokeWidth={6.5} strokeLinecap="round" />;
	};
	const my = 86;
	const mouth = ex === 'laugh' ? <path d={`M${cx - 24},${my - 3} Q${cx},${my + 20} ${cx + 24},${my - 3} Q${cx},${my + 1} ${cx - 24},${my - 3}Z`} fill="#8e3d3a" {...st(3)} />
		: ex === 'smile' ? <g><path d={`M${cx - 24},${my - 3} Q${cx},${my + 10} ${cx + 24},${my - 3}`} fill="none" {...st(3.4)} /><path d={`M${cx - 12},${my + 9} Q${cx},${my + 14} ${cx + 12},${my + 9}`} fill="none" stroke="#a0584f" strokeWidth={3} strokeLinecap="round" /></g>
		: <g><path d={`M${cx - 23},${my} Q${cx},${my - 3} ${cx + 23},${my}`} fill="none" {...st(3.2)} /><path d={`M${cx - 14},${my + 5} Q${cx},${my + 12} ${cx + 14},${my + 5}`} fill="none" stroke="#a0584f" strokeWidth={3} strokeLinecap="round" /></g>;
	const nose = q ? <path d={`M${cx - 2},${ey + 6} L${cx - 14},${ey + 36} Q${cx - 26},${ey + 46} ${cx - 16},${ey + 52} Q${cx - 6},${ey + 55} ${cx + 4},${ey + 48}`} fill="none" {...st(3)} />
		: <path d={`M${cx - 6},${ey + 38} Q${cx - 14},${ey + 50} ${cx},${ey + 52} Q${cx + 14},${ey + 50} ${cx + 6},${ey + 38}`} fill="none" {...st(3)} />;
	const beard = q
		? `M-90,20 C-86,70 -60,${116} 4,${122} C66,118 98,86 100,18 L92,22 C90,66 72,94 44,104 C24,110 -16,112 -36,102 C-62,90 -82,62 -84,20Z`
		: `M-100,18 C-98,80 -62,118 0,124 C62,118 98,80 100,18 L94,22 C90,70 66,98 40,106 C20,112 -20,112 -40,106 C-66,98 -90,70 -94,22Z`;
	const stache = `M${cx - 26},${my - 4} Q${cx - 14},${my - 16} ${cx},${my - 11} Q${cx + 14},${my - 16} ${cx + 26},${my - 4} Q${cx},${my - 8} ${cx - 26},${my - 4}Z`;
	const hair = `M-102,-30 C-104,-98 -56,-132 6,-132 C68,-132 108,-100 102,-30 C98,-66 84,-86 52,-96 C20,-104 -14,-100 -30,-96 C-62,-90 -94,-70 -102,-30Z`;
	return (<g>
		{q ? <ellipse cx={90} cy={ey + 10} rx={12} ry={19} fill={FI.skin} {...st(3)} />
			: [-1, 1].map((s) => <ellipse key={s} cx={s * 100} cy={ey + 8} rx={12} ry={19} fill={FI.skin} {...st(3)} />)}
		<path d={head} fill={FI.skin} {...st(3.4)} />
		<clipPath id={`${id}h`}><path d={head} /></clipPath>
		<g clipPath={`url(#${id}h)`} opacity={0.62}><path d={beard} fill={FI.beard} /><path d={`M${cx - 14},${my + 14} Q${cx},${my + 26} ${cx + 14},${my + 14}`} fill={FI.beard} /></g>
		{eyes.map(brow)}{eyes.map(eye)}
		{nose}
		<path d={stache} fill={FI.beard} opacity={0.8} />
		{talk > 0.12 ? <ellipse cx={cx} cy={my + 3} rx={9 + 5 * talk} ry={3 + 9 * talk} fill="#7d3433" {...st(2.8)} /> : mouth}
		<path d={hair} fill={FI.hair} transform={q ? 'translate(-2,0)' : undefined} {...st(3)} />
		<path d={'M-30,-96 C-10,-118 40,-126 80,-100 M-30,-96 l-4,8'} fill="none" stroke={FI.hairL} strokeWidth={3.2} strokeLinecap="round" transform={q ? 'translate(-2,0)' : undefined} />
	</g>);
};
