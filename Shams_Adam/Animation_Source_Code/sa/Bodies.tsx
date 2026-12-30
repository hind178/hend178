/* Full-body figures. The drawing engine (neck/torso/arms/legs) is shared; every character has its own proportions, build,
 * neck length, shoulder width and wardrobe, and its own independent head from Heads.tsx. Origin = between the feet. */
import React from 'react';
import {OL, ShamsHead, AdamHead, BroHead, FianceHead, SH, AD, BR, FI} from './Heads';

type Spec = {hs: number; nl: number; nw: number; sw: number; ww: number; hw: number; tl: number; ll: number; legW: number; aw: number;
	skin: string; shirt: string; shirtD: string; pants: string; shoe: string; sleeve: 'long' | 'short'; girl?: boolean; chin: number; dress?: string};
const st = (w = 3) => ({stroke: OL, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

const Figure: React.FC<{p: Spec; head: React.ReactNode; back?: React.ReactNode; front?: React.ReactNode}> = ({p, head, back, front}) => {
	const hipY = -p.ll, sY = hipY - p.tl, nTop = sY - p.nl;
	const headY = nTop - (p.chin - 16) * p.hs;
	const ua = p.tl * 0.52, fa = p.tl * 0.46;
	const arm = (s: number) => {
		const x0 = s * (p.sw / 2 - p.aw * 0.45), y0 = sY + p.aw * 0.5;
		const ex = s * (p.sw / 2 + 2), eyy = y0 + ua, wx = s * (p.sw / 2 + 4), wy = eyy + fa;
		const fore = p.sleeve === 'long' ? p.shirt : p.skin;
		return (<g key={s}>
			<path d={`M${x0},${y0} L${ex},${eyy} L${wx},${wy}`} fill="none" stroke={OL} strokeWidth={p.aw + 6} strokeLinecap="round" strokeLinejoin="round" />
			<path d={`M${ex},${eyy} L${wx},${wy}`} fill="none" stroke={fore} strokeWidth={p.aw} strokeLinecap="round" />
			<path d={`M${x0},${y0} L${ex},${eyy}`} fill="none" stroke={p.shirt} strokeWidth={p.aw} strokeLinecap="round" />
			{/* hand: palm + thumb, no loose fingers */}
			<ellipse cx={wx + s * 1} cy={wy + p.aw * 0.55} rx={p.aw * 0.5} ry={p.aw * 0.68} fill={p.skin} {...st(2.6)} />
			<path d={`M${wx - s * p.aw * 0.42},${wy + p.aw * 0.2} q${-s * 5},${p.aw * 0.35} ${-s * 1},${p.aw * 0.7}`} fill={p.skin} {...st(2.4)} />
		</g>);
	};
	const leg = (s: number) => {
		const xl = s * p.hw * 0.25;
		return (<g key={s}>
			<rect x={xl - p.legW / 2} y={hipY - 12} width={p.legW} height={p.ll - 4} rx={p.legW * 0.3} fill={p.pants} {...st(3)} />
			<path d={`M${xl - p.legW / 2 - 2},-10 Q${xl + s * 4},-34 ${xl + p.legW / 2 + s * 8 + 2},-10 L${xl + p.legW / 2 + s * 8 + 2},0 L${xl - p.legW / 2 - 2},0Z`} fill={p.shoe} {...st(3)} />
		</g>);
	};
	const torso = p.girl
		? `M${-p.sw / 2 + 16},${sY} Q${-p.sw / 2},${sY + 2} ${-p.sw / 2},${sY + 26} L${-p.ww / 2},${hipY - p.tl * 0.28} L${-p.hw / 2 - 6},${hipY + 6} Q0,${hipY + 14} ${p.hw / 2 + 6},${hipY + 6} L${p.ww / 2},${hipY - p.tl * 0.28} L${p.sw / 2},${sY + 26} Q${p.sw / 2},${sY + 2} ${p.sw / 2 - 16},${sY}Z`
		: `M${-p.sw / 2 + 18},${sY} Q${-p.sw / 2},${sY + 2} ${-p.sw / 2},${sY + 28} L${-p.ww / 2},${hipY + 4} L${p.ww / 2},${hipY + 4} L${p.sw / 2},${sY + 28} Q${p.sw / 2},${sY + 2} ${p.sw / 2 - 18},${sY}Z`;
	return (<g>
		{back}
		{[-1, 1].map(leg)}
		<rect x={-p.nw / 2} y={nTop - 4} width={p.nw} height={p.nl + 20} fill={p.skin} {...st(3)} />
		<path d={torso} fill={p.shirt} {...st(3.2)} />
		<path d={`M${-p.nw / 2 - 4},${sY + 1} Q0,${sY + p.nw * 0.55} ${p.nw / 2 + 4},${sY + 1}`} fill={p.skin} {...st(2.6)} />
		{[-1, 1].map(arm)}
		{front}
		<g transform={`translate(0,${headY}) scale(${p.hs})`}>{head}</g>
	</g>);
};

/* ---- per-character specs (distinct builds) ---- */
export const SPEC = {
	shams8: {hs: 0.84, nl: 12, nw: 34, sw: 104, ww: 92, hw: 96, tl: 158, ll: 188, legW: 36, aw: 24, skin: SH.skin, shirt: '#f6b796', shirtD: '#e39d7c', pants: '#5a86c4', shoe: '#e9e2da', sleeve: 'short', girl: true, chin: 108},
	shams14: {hs: 0.74, nl: 22, nw: 34, sw: 118, ww: 88, hw: 104, tl: 204, ll: 286, legW: 40, aw: 24, skin: SH.skin, shirt: '#2fb3ae', shirtD: '#23928e', pants: '#4f6f9f', shoe: '#f1ece6', sleeve: 'long', girl: true, chin: 113},
	shams17: {hs: 0.71, nl: 26, nw: 34, sw: 124, ww: 90, hw: 110, tl: 220, ll: 312, legW: 41, aw: 24, skin: SH.skin, shirt: '#b0365f', shirtD: '#8e2a4c', pants: '#efe3cc', shoe: '#8a5a44', sleeve: 'long', girl: true, chin: 115},
	adam11: {hs: 0.8, nl: 20, nw: 34, sw: 114, ww: 98, hw: 100, tl: 186, ll: 244, legW: 38, aw: 24, skin: AD.skin, shirt: '#8e2b2b', shirtD: '#6f1f1f', pants: '#26335a', shoe: '#2b2b30', sleeve: 'short', chin: 120},
	adam20: {hs: 0.66, nl: 38, nw: 38, sw: 150, ww: 112, hw: 116, tl: 252, ll: 362, legW: 44, aw: 27, skin: AD.skin, shirt: '#1f5f6e', shirtD: '#174a56', pants: '#7c8088', shoe: '#2b2b30', sleeve: 'long', chin: 129},
	bro16: {hs: 0.7, nl: 22, nw: 46, sw: 168, ww: 140, hw: 134, tl: 236, ll: 318, legW: 50, aw: 31, skin: BR.skin, shirt: '#6b7a3a', shirtD: '#56622d', pants: '#2f2c2c', shoe: '#4a3a30', sleeve: 'long', chin: 112},
	fiance: {hs: 0.68, nl: 28, nw: 48, sw: 182, ww: 142, hw: 136, tl: 256, ll: 346, legW: 52, aw: 32, skin: FI.skin, shirt: '#d9c49c', shirtD: '#bfa97f', pants: '#4b3326', shoe: '#2e221b', sleeve: 'long', chin: 122},
	shams11: {hs: 0.8, nl: 16, nw: 34, sw: 110, ww: 90, hw: 100, tl: 182, ll: 238, legW: 38, aw: 24, skin: SH.skin, shirt: '#a99ad6', shirtD: '#8b7cbc', pants: '#5a86c4', shoe: '#e9e2da', sleeve: 'long', girl: true, chin: 108},
	adam15: {hs: 0.72, nl: 30, nw: 36, sw: 134, ww: 104, hw: 108, tl: 224, ll: 312, legW: 41, aw: 25, skin: AD.skin, shirt: '#1f5f6e', shirtD: '#174a56', pants: '#7c8088', shoe: '#2b2b30', sleeve: 'long', chin: 124},
	bro10: {hs: 0.84, nl: 14, nw: 38, sw: 126, ww: 114, hw: 110, tl: 172, ll: 214, legW: 42, aw: 27, skin: BR.skin, shirt: '#6b7a3a', shirtD: '#56622d', pants: '#2f2c2c', shoe: '#4a3a30', sleeve: 'short', chin: 112},
	bro12: {hs: 0.78, nl: 18, nw: 42, sw: 148, ww: 128, hw: 122, tl: 202, ll: 264, legW: 46, aw: 29, skin: BR.skin, shirt: '#6b7a3a', shirtD: '#56622d', pants: '#2f2c2c', shoe: '#4a3a30', sleeve: 'long', chin: 112},
	adamKid: {hs: 0.86, nl: 12, nw: 32, sw: 108, ww: 96, hw: 96, tl: 160, ll: 196, legW: 36, aw: 23, skin: '#dcab84', shirt: '#e39a2e', shirtD: '#c27f1f', pants: '#3b4b6b', shoe: '#2b2b30', sleeve: 'short', chin: 104},
	adamBig: {hs: 0.66, nl: 32, nw: 46, sw: 176, ww: 150, hw: 140, tl: 258, ll: 350, legW: 52, aw: 32, skin: '#d29a70', shirt: '#2f3f66', shirtD: '#243152', pants: '#2b2b30', shoe: '#1e1e22', sleeve: 'long', chin: 122},
	sister: {hs: 0.7, nl: 30, nw: 34, sw: 128, ww: 92, hw: 116, tl: 230, ll: 330, legW: 42, aw: 24, skin: '#f3cfb3', shirt: '#d9822b', shirtD: '#b86a1f', pants: '#3b2a3a', shoe: '#5a3a30', sleeve: 'long', girl: true, chin: 124, dress: '#7a4a6a'},
	cousin: {hs: 0.72, nl: 24, nw: 34, sw: 124, ww: 96, hw: 114, tl: 214, ll: 310, legW: 42, aw: 24, skin: '#eac2a0', shirt: '#3f8fc4', shirtD: '#2f73a3', pants: '#e8e0d0', shoe: '#7a5a44', sleeve: 'long', girl: true, chin: 110},
	momA: {hs: 0.68, nl: 18, nw: 38, sw: 142, ww: 124, hw: 142, tl: 250, ll: 300, legW: 48, aw: 27, skin: '#f0c9a8', shirt: '#8a6fae', shirtD: '#6f5792', pants: '#3c3050', shoe: '#2b2430', sleeve: 'long', girl: true, chin: 118, dress: '#3c3050'},
	dadA: {hs: 0.66, nl: 24, nw: 50, sw: 184, ww: 172, hw: 152, tl: 262, ll: 330, legW: 54, aw: 33, skin: '#e7b892', shirt: '#e8e2d4', shirtD: '#cfc7b6', pants: '#5b5450', shoe: '#3a2e28', sleeve: 'long', chin: 120},
	momB: {hs: 0.68, nl: 18, nw: 36, sw: 136, ww: 118, hw: 136, tl: 248, ll: 300, legW: 46, aw: 26, skin: '#e2b590', shirt: '#b98b5e', shirtD: '#9c7249', pants: '#4a3a2e', shoe: '#2b2430', sleeve: 'long', girl: true, chin: 120, dress: '#4a3a2e'},
	dadB: {hs: 0.66, nl: 26, nw: 48, sw: 178, ww: 160, hw: 146, tl: 260, ll: 336, legW: 52, aw: 32, skin: '#d9a681', shirt: '#7d8a96', shirtD: '#66727d', pants: '#3e3b3a', shoe: '#2a2220', sleeve: 'long', chin: 126},
} as const satisfies Record<string, Spec>;

export const Shams: React.FC<{age?: 8 | 14 | 17; ex?: 'n' | 'happy' | 'nervous' | 'sad'; v?: 'f' | '3q'}> = ({age = 17, ex = 'n', v = 'f'}) => {
	const p = SPEC[`shams${age}` as const];
	const bag = age === 8;
	const sY = -p.ll - p.tl;
	return <Figure p={p} head={<ShamsHead age={age} ex={ex} v={v} />}
		back={bag ? <rect x={-p.sw / 2 - 6} y={sY + 14} width={p.sw + 12} height={p.tl * 0.78} rx={22} fill="#f2c230" {...st(3)} /> : undefined}
		front={bag ? <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 30},${sY + 2} L${s * 34},${sY + p.tl * 0.62}`} stroke="#d9a21a" strokeWidth={11} strokeLinecap="round" />)}</g>
			: age === 17 ? <path d={`M-14,${sY + 18} L0,${sY + 38} L14,${sY + 18}`} fill="none" stroke={p.shirtD} strokeWidth={3} /> : undefined} />;
};
export const Adam: React.FC<{age?: 11 | 20; ex?: 'n' | 'smile' | 'laugh' | 'think'; v?: 'f' | '3q'}> = ({age = 20, ex = 'n', v = 'f'}) => {
	const p = SPEC[`adam${age}` as const];
	const sY = -p.ll - p.tl;
	return <Figure p={p} head={<AdamHead age={age} ex={ex} v={v} />}
		front={age === 20 ? <g><path d={`M-20,${sY + 2} L0,${sY + 30} L20,${sY + 2}`} fill="none" stroke={p.shirtD} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={0} cy={sY + 46 + i * 50} r={4} fill={p.shirtD} />)}</g> : undefined} />;
};
export const Brother: React.FC<{ex?: 'n' | 'surprised' | 'warm' | 'serious'; v?: 'f' | '3q'}> = ({ex = 'n', v = 'f'}) => {
	const p = SPEC.bro16, sY = -p.ll - p.tl;
	return <Figure p={p} head={<BroHead ex={ex} v={v} />} front={<path d={`M-30,${sY + 4} Q0,${sY + 26} 30,${sY + 4}`} fill="none" stroke={p.shirtD} strokeWidth={5} />} />;
};
export const Fiance: React.FC<{ex?: 'n' | 'smile' | 'laugh' | 'attentive'; v?: 'f' | '3q'}> = ({ex = 'n', v = 'f'}) => {
	const p = SPEC.fiance, sY = -p.ll - p.tl;
	return <Figure p={p} head={<FianceHead ex={ex} v={v} />}
		front={<g><path d={`M-26,${sY + 2} L-6,${sY + 40} L0,${sY + 26} L6,${sY + 40} L26,${sY + 2}`} fill={p.shirtD} stroke={OL} strokeWidth={2.5} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={0} cy={sY + 58 + i * 50} r={4} fill={p.shirtD} />)}</g>} />;
};
