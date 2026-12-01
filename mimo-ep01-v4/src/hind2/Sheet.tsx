import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BodyFront, BodyProfile, B} from './Body';
import {Expr, HeadFront, P} from './Head';

const label: React.CSSProperties = {fontFamily: 'Alexandria, Georgia, serif', fill: '#5a3a28'};
const L: React.FC<{x: number; y: number; t: string; s?: number}> = ({x, y, t, s = 30}) => <text x={x} y={y} textAnchor="middle" fontSize={s} style={label}>{t}</text>;

const EXPR: [string, Expr][] = [
	['Happy', {squint: 0.85, open: 0.9, mouth: 'grin', blush: 1, browUp: 4}],
	['Surprised', {open: 1.25, browUp: 14, mouth: 'o', gy: -1}],
	['Worried', {browIn: 10, mouth: 'worried', gx: -5, open: 1.02}],
	['Sad', {browIn: 12, open: 0.72, gy: 5, mouth: 'sad', tear: true, blush: 0.5}],
];

export const HindSheet: React.FC = () => (
	<AbsoluteFill style={{background: '#f6eee0'}}>
		<svg viewBox="0 0 3000 2000" width={3000} height={2000}>
			<rect width={3000} height={2000} fill="#f6eee0" />
			<text x={80} y={120} fontSize={64} style={{...label, fontWeight: 600}}>Hind (adult) — character design</text>
			<text x={80} y={175} fontSize={30} style={{...label, opacity: 0.75}}>MIMO · Episode 01 · cream hijab, burgundy cardigan, cream blouse, straight blue trousers, white sneakers</text>
			<path d="M 1460,240 V 1900" stroke="#d9c7aa" strokeWidth={3} />
			{/* turnaround */}
			<g transform="translate(300,1760) scale(1.12)"><BodyFront id="f" /></g>
			<g transform="translate(760,1760) scale(1.12)"><BodyFront id="q" q={1} /></g>
			<g transform="translate(1180,1760) scale(1.12)"><BodyProfile id="p" /></g>
			<L x={300} y={1850} t="1 · Front" /><L x={760} y={1850} t="2 · Three-quarter" /><L x={1180} y={1850} t="3 · Side profile" />
			{/* face close-up */}
			<g transform="translate(1850,800) scale(1.7)"><HeadFront id="c" ls={1.25} e={{smile: 0.45}} /></g>
			<L x={1850} y={1240} t="4 · Face close-up" />
			{/* expressions */}
			{EXPR.map(([name, e], i) => {
				const x = 2430 + (i % 2) * 380, y = 560 + Math.floor(i / 2) * 640;
				return (
					<g key={name}>
						<g transform={`translate(${x},${y}) scale(0.82)`}><HeadFront id={`e${i}`} ls={2.2} e={e} /></g>
						<L x={x} y={y + 230} t={`5 · ${name}`} s={28} />
					</g>
				);
			})}
			{/* palette */}
			{[P.hij, P.skin, P.iris, B.card, B.blouse, B.tr, B.shoe].map((c, i) => (
				<g key={c}><circle cx={1640 + i * 66} cy={1420} r={26} fill={c} stroke="#9c8462" strokeWidth={2} /></g>
			))}
			<text x={1614} y={1490} fontSize={22} style={{...label, opacity: 0.75}}>hijab · skin · eyes · cardigan · blouse · trousers · sneakers</text>
		</svg>
	</AbsoluteFill>
);
