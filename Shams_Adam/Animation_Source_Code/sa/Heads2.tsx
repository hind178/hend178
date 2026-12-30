/* Secondary cast heads (sister, Adam's brothers, cousin, parents). Each is a separate configuration with its own head
 * outline, eye type/spacing, brows, nose, mouth and hair — none reuses a main character's face. Same unit as Heads.tsx. */
import React from 'react';
import {OL, View} from './Heads';

const st = (w = 3) => ({stroke: OL, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
type Cfg = {
	w: number; h: number; jaw: number;           // half-width, half-height, jaw squareness 0..1
	chinW: number;                                 // chin half-width
	skin: string; hair: string; iris: string;
	eye: 'round' | 'almond' | 'narrow' | 'small'; ex: number; es: number; ey: number;   // eye type, half-spacing, size, height
	brow: number; browArch: number; browCol?: string;
	nose: 'button' | 'long' | 'wide' | 'line';
	mouthW: number; lips?: boolean;
	hair2: 'long' | 'short' | 'curly' | 'hijab' | 'grey' | 'ponytail';
	hijab?: string; stache?: boolean; beard?: boolean; glasses?: boolean; blush?: boolean; freckles?: boolean;
};
export const CFG = {
	// أخت شمس: family hint (chestnut-free, long black hair), longer face, narrower eyes
	sister: {w: 92, h: 124, jaw: 0.1, chinW: 26, skin: '#f3cfb3', hair: '#17151a', iris: '#5a3218', eye: 'narrow', ex: 38, es: 1, ey: 10, brow: 3.6, browArch: 7, nose: 'button', mouthW: 13, lips: true, hair2: 'long', blush: true},
	// أخو آدم الكبير: wider face & shorter hair than Adam
	adamBig: {w: 104, h: 122, jaw: 0.55, chinW: 40, skin: '#d29a70', hair: '#1c1a1d', iris: '#3a2213', eye: 'almond', ex: 40, es: 0.95, ey: 4, brow: 7, browArch: 2, nose: 'long', mouthW: 20, hair2: 'short', stache: true},
	// أخو آدم الصغير: childish, round-ish, big eyes, curly
	adamKid: {w: 98, h: 104, jaw: 0, chinW: 30, skin: '#dcab84', hair: '#2a2321', iris: '#4a2b16', eye: 'round', ex: 36, es: 1.12, ey: 14, brow: 4.5, browArch: 6, nose: 'button', mouthW: 13, hair2: 'curly', freckles: true},
	// بنت خال آدم: round face, straight black hair, clear brows
	cousin: {w: 106, h: 110, jaw: 0, chinW: 34, skin: '#eac2a0', hair: '#121114', iris: '#3d2514', eye: 'round', ex: 42, es: 0.92, ey: 10, brow: 5.5, browArch: 5, nose: 'line', mouthW: 15, lips: true, hair2: 'ponytail', blush: true},
	// أم شمس / أبو شمس
	momA: {w: 100, h: 118, jaw: 0.2, chinW: 34, skin: '#f0c9a8', hair: '#2b1d16', iris: '#5a3218', eye: 'almond', ex: 40, es: 0.92, ey: 8, brow: 3.4, browArch: 6, nose: 'button', mouthW: 16, lips: true, hair2: 'hijab', hijab: '#6c5a8e'},
	dadA: {w: 106, h: 120, jaw: 0.65, chinW: 44, skin: '#e7b892', hair: '#6d6866', iris: '#4b2c17', eye: 'small', ex: 42, es: 1, ey: 6, brow: 6, browArch: 3, browCol: '#4a4442', nose: 'wide', mouthW: 18, hair2: 'grey', stache: true},
	// أهل الخطيب
	momB: {w: 96, h: 120, jaw: 0.1, chinW: 30, skin: '#e2b590', hair: '#2b1d16', iris: '#3d2514', eye: 'round', ex: 37, es: 0.86, ey: 8, brow: 3.6, browArch: 7, nose: 'line', mouthW: 15, lips: true, hair2: 'hijab', hijab: '#2f6b5e', glasses: true},
	dadB: {w: 100, h: 126, jaw: 0.35, chinW: 36, skin: '#d9a681', hair: '#9a9592', iris: '#3a2213', eye: 'almond', ex: 38, es: 0.9, ey: 2, brow: 5, browArch: 4, browCol: '#8a8380', nose: 'long', mouthW: 17, hair2: 'grey', beard: true},
} as const satisfies Record<string, Cfg>;
export type Gen = keyof typeof CFG;

export const GenHead: React.FC<{who: Gen; v?: View; ex?: string; look?: number; blink?: boolean; talk?: number}> = ({who, v = 'f', ex = 'n', look = 0, blink, talk = 0}) => {
	const c = CFG[who] as Cfg;
	const id = React.useId().replace(/:/g, '_');
	const q = v === '3q';
	const {w, h} = c;
	const cx = q ? -20 : 0;
	const jw = c.chinW + (w - c.chinW) * c.jaw;
	const head = q
		? `M8,${-h} C${w * 0.66},${-h} ${w},${-h * 0.62} ${w * 0.96},-10 C${w * 0.94},${h * 0.5} ${jw * 0.8},${h * 0.86} ${c.chinW * 0.3},${h} C${-c.chinW},${h} ${-w * 0.74},${h * 0.5} ${-w * 0.86},0 C${-w * 0.92},${-h * 0.6} ${-w * 0.5},${-h} 8,${-h}Z`
		: `M0,${-h} C${w * 0.7},${-h} ${w},${-h * 0.6} ${w},-8 C${w},${h * 0.48} ${jw},${h * 0.82} ${c.chinW},${h * 0.97} Q0,${h + 4} ${-c.chinW},${h * 0.97} C${-jw},${h * 0.82} ${-w},${h * 0.48} ${-w},-8 C${-w},${-h * 0.6} ${-w * 0.7},${-h} 0,${-h}Z`;
	const eyes: [number, number][] = q ? [[cx - c.ex * 0.78, 0.68], [cx + c.ex * 0.92, 1]] : [[-c.ex, 1], [c.ex, 1]];
	const happy = ex === 'smile' || ex === 'happy' || ex === 'warm';
	const eye = ([x, sx]: [number, number], i: number) => {
		const s = c.es;
		const rx = (c.eye === 'round' ? 16 : c.eye === 'almond' ? 18 : c.eye === 'narrow' ? 19 : 12) * s * sx;
		const ry = (c.eye === 'round' ? 16 : c.eye === 'almond' ? 10 : c.eye === 'narrow' ? 7.5 : 9) * s;
		const y = c.ey, ix = x + look * 5 * sx;
		if (blink) return <path key={i} d={`M${x - rx},${y} Q${x},${y + 6} ${x + rx},${y}`} fill="none" {...st(4)} />;
		const d = c.eye === 'round' ? null : `M${x - rx},${y + 1} Q${x},${y - ry * 1.5} ${x + rx},${y - 1} Q${x},${y + ry * 1.1} ${x - rx},${y + 1}Z`;
		return (<g key={i}>
			<clipPath id={`${id}${i}`}>{d ? <path d={d} /> : <ellipse cx={x} cy={y} rx={rx} ry={ry} />}</clipPath>
			{d ? <path d={d} fill="#fffdfa" /> : <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fffdfa" />}
			<g clipPath={`url(#${id}${i})`}>
				<circle cx={ix} cy={y + 1} r={Math.max(ry, 8) * 0.72} fill={c.iris} /><circle cx={ix} cy={y + 1} r={Math.max(ry, 8) * 0.36} fill="#120a05" />
				<circle cx={ix - 3} cy={y - 2} r={2.4} fill="#fff" />
				{happy && <rect x={x - rx - 2} y={y + ry * 0.45} width={rx * 2 + 4} height={ry * 2} fill={c.skin} />}
			</g>
			{d ? <path d={`M${x - rx},${y + 1} Q${x},${y - ry * 1.5} ${x + rx},${y - 1}`} fill="none" {...st(4)} /> : <path d={`M${x - rx},${y - 2} Q${x},${y - ry - 6} ${x + rx},${y - 2}`} fill="none" {...st(4.2)} />}
		</g>);
	};
	const brow = ([x, sx]: [number, number], i: number) => {
		const side = (q ? (i === 0 ? -1 : 1) : x < 0 ? -1 : 1);
		const y = c.ey - (c.eye === 'round' ? 30 : 24) * c.es - (ex === 'surprised' ? 8 : 0);
		const inner = ex === 'sad' || ex === 'worried' ? -6 : 0;
		return <path key={`b${i}`} d={`M${x - side * 18 * sx},${y + inner} Q${x},${y - c.browArch} ${x + side * 20 * sx},${y + 2}`} fill="none" stroke={c.browCol ?? c.hair} strokeWidth={c.brow} strokeLinecap="round" />;
	};
	const ny = c.ey + 44, my = ny + 30;
	const nose = c.nose === 'button' ? <path d={`M${cx - 6},${ny} Q${cx},${ny + 7} ${cx + 6},${ny}`} fill="none" {...st(3)} />
		: c.nose === 'long' ? <path d={`M${cx + (q ? -4 : 0)},${ny - 32} L${cx - 4},${ny} Q${cx + 2},${ny + 6} ${cx + 9},${ny + 1}`} fill="none" {...st(3)} />
		: c.nose === 'wide' ? <path d={`M${cx - 13},${ny - 2} Q${cx - 16},${ny + 9} ${cx - 4},${ny + 8} Q${cx},${ny + 11} ${cx + 4},${ny + 8} Q${cx + 16},${ny + 9} ${cx + 13},${ny - 2}`} fill="none" {...st(3)} />
		: <path d={`M${cx - 2},${ny - 18} Q${cx - 7},${ny} ${cx + 3},${ny + 3}`} fill="none" {...st(3)} />;
	const mw = c.mouthW;
	const mouth = talk > 0.12 ? <ellipse cx={cx} cy={my + 3} rx={mw * 0.6 + 4 * talk} ry={3 + 9 * talk} fill="#7d3433" {...st(2.8)} />
		: happy ? <path d={`M${cx - mw},${my - 2} Q${cx},${my + 14} ${cx + mw},${my - 2}`} fill="none" {...st(3.4)} />
		: ex === 'sad' || ex === 'worried' ? <path d={`M${cx - mw * 0.7},${my + 5} Q${cx},${my - 3} ${cx + mw * 0.7},${my + 5}`} fill="none" {...st(3.2)} />
		: ex === 'surprised' ? <ellipse cx={cx} cy={my + 2} rx={7} ry={8} fill="#7d3433" {...st(3)} />
		: <path d={`M${cx - mw * 0.8},${my} Q${cx},${my + 6} ${cx + mw * 0.8},${my}`} fill="none" {...st(3.2)} />;
	/* hair */
	const back = c.hair2 === 'long' ? `M${-w - 10},-20 C${-w - 16},${-h * 1.4} ${w + 16},${-h * 1.4} ${w + 10},-20 L${w + 14},${h + 40} Q${w * 0.5},${h + 70} ${w * 0.3},${h + 20} L${-w * 0.3},${h + 20} Q${-w * 0.5},${h + 70} ${-w - 14},${h + 40}Z`
		: c.hair2 === 'ponytail' ? `M${-w - 6},-10 C${-w - 14},${-h * 1.38} ${w + 14},${-h * 1.38} ${w + 6},-10 L${w + 6},${h * 0.4} L${-w - 6},${h * 0.4}Z`
		: null;
	const front = c.hair2 === 'long' ? `M${-w - 6},-6 C${-w - 10},${-h * 1.4} ${w + 10},${-h * 1.4} ${w + 6},-6 C${w * 0.9},${-h * 0.6} ${w * 0.4},${-h * 0.72} 4,${-h * 0.7} L${-4},${-h * 0.62} C${-w * 0.4},${-h * 0.7} ${-w * 0.9},${-h * 0.6} ${-w - 6},-6Z`
		: c.hair2 === 'ponytail' ? `M${-w - 4},-6 C${-w - 10},${-h * 1.38} ${w + 10},${-h * 1.38} ${w + 4},-6 C${w * 0.8},${-h * 0.55} ${w * 0.2},${-h * 0.64} 0,${-h * 0.8} C${-w * 0.3},${-h * 0.6} ${-w * 0.85},${-h * 0.55} ${-w - 4},-6Z`
		: c.hair2 === 'short' ? `M${-w - 2},-16 C${-w - 4},${-h * 1.36} ${w + 4},${-h * 1.36} ${w + 2},-16 C${w * 0.9},${-h * 0.66} ${w * 0.4},${-h * 0.8} ${-w * 0.2},${-h * 0.76} C${-w * 0.6},${-h * 0.74} ${-w * 0.9},${-h * 0.6} ${-w - 2},-16Z`
		: c.hair2 === 'grey' ? `M${-w - 2},-24 C${-w},${-h * 0.8} ${-w * 0.6},${-h - 10} 0,${-h - 8} C${w * 0.6},${-h - 10} ${w},${-h * 0.8} ${w + 2},-24 C${w * 0.9},${-h * 0.6} ${w * 0.5},${-h * 0.82} 0,${-h * 0.82} C${-w * 0.5},${-h * 0.82} ${-w * 0.9},${-h * 0.6} ${-w - 2},-24Z`
		: c.hair2 === 'curly' ? `M${-w - 8},-10 ${Array.from({length: 9}, (_, i) => {const a = Math.PI + (i + 1) * Math.PI / 10; return `A30,30 0 0 1 ${Math.cos(a) * (w + 8)},${Math.sin(a) * (h * 0.95) - 10}`;}).join(' ')} C${w * 0.6},${-h * 0.62} ${-w * 0.6},${-h * 0.62} ${-w - 8},-10Z`
		: null;
	const hijab = c.hair2 === 'hijab';
	return (<g>
		{back && <path d={back} fill={c.hair} {...st(3)} />}
		{c.hair2 === 'ponytail' && <path d={`M${w * 0.5},${-h * 0.8} C${w + 60},${-h * 0.7} ${w + 70},${h * 0.2} ${w + 30},${h * 0.9} C${w + 10},${h * 0.4} ${w + 20},${-h * 0.2} ${w * 0.5},${-h * 0.6}Z`} fill={c.hair} {...st(3)} />}
		{hijab && <path d={`M${-w - 26},0 C${-w - 30},${-h * 1.45} ${w + 30},${-h * 1.45} ${w + 26},0 L${w + 34},${h + 60} Q0,${h + 110} ${-w - 34},${h + 60}Z`} fill={c.hijab} {...st(3.2)} />}
		{!hijab && (q ? <ellipse cx={w * 0.8} cy={c.ey + 12} rx={12} ry={18} fill={c.skin} {...st(3)} />
			: [-1, 1].map((s) => <ellipse key={s} cx={s * (w - 3)} cy={c.ey + 12} rx={11} ry={17} fill={c.skin} {...st(3)} />))}
		<path d={head} fill={c.skin} {...st(3.4)} />
		{c.beard && <><clipPath id={`${id}h`}><path d={head} /></clipPath><path clipPath={`url(#${id}h)`} d={`M${-w},${my - 40} C${-w * 0.8},${h} ${w * 0.8},${h} ${w},${my - 40} L${w},${h + 20} L${-w},${h + 20}Z`} fill={c.hair} opacity={0.75} /></>}
		{c.blush && [-1, 1].map((s) => <ellipse key={s} cx={(q ? cx : 0) + s * (c.ex + 16)} cy={c.ey + 34} rx={14} ry={8} fill="#f2a597" opacity={0.5} />)}
		{c.freckles && [-1, 1].map((s) => [0, 1, 2].map((j) => <circle key={`${s}${j}`} cx={cx + s * (c.ex + 4 + j * 8)} cy={c.ey + 32 + (j % 2) * 6} r={2.2} fill="#a8683f" opacity={0.6} />))}
		{eyes.map(eye)}{eyes.map(brow)}
		{c.glasses && eyes.map(([x, sx], i) => <ellipse key={`g${i}`} cx={x} cy={c.ey} rx={28 * sx} ry={22} fill="none" stroke="#3a3a3a" strokeWidth={3.4} />)}
		{nose}
		{c.stache && <path d={`M${cx - 26},${my - 8} Q${cx},${my - 22} ${cx + 26},${my - 8} Q${cx},${my - 12} ${cx - 26},${my - 8}Z`} fill={c.browCol ?? c.hair} {...st(2)} />}
		{mouth}
		{front && <path d={front} fill={c.hair} {...st(3)} />}
		{hijab && <path d={`M${-w - 8},-6 C${-w - 10},${-h * 1.38} ${w + 10},${-h * 1.38} ${w + 8},-6 C${w * 0.9},${-h * 0.75} ${-w * 0.9},${-h * 0.75} ${-w - 8},-6Z`} fill={c.hijab} {...st(3)} />}
	</g>);
};
