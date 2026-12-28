// «حنين ودعاء» — shared pieces: episode shell, house door, props and close-up inserts.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Shots, Shot, Vig, Paper, FadeBlack, LandFrame, k, L} from '../zahraa/Common';
import {Cam} from '../hzp/Scene';

export {k, L, Cam};
export type {Shot};
export const cl = (x: number) => Math.max(0, Math.min(1, x));
/** 0→1→0 bump of length d starting at a */
export const bump = (t: number, a: number, d = 0.18) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
export const knocks = (t: number, at: number[]) => Math.max(0, ...at.map((a) => bump(t, a, 0.16)));
export const lp2 = (a: [number, number], b: [number, number], x: number): [number, number] => [L(a[0], b[0], x), L(a[1], b[1], x)];

/* episode shell: black fade in/out, vignette, paper texture. Audio is muxed afterwards (narration + SFX bed). */
export const HDEp: React.FC<{list: Shot[]; frames: number; vig?: number; land?: boolean; noFade?: boolean; noFadeIn?: boolean}> = ({list, frames, vig = 0.42, land, noFade, noFadeIn}) => {
	const t = useCurrentFrame() / 30, end = frames / 30;
	const o = noFade ? 0 : Math.max(noFadeIn ? 0 : 1 - k(t, 0, 0.4), k(t, end - 1.4, end - 0.15));
	return (<LandFrame land={land}><AbsoluteFill style={{background: '#000'}}>
		<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: land ? 'visible' : undefined}}>
			<SetDefs />
			<Shots t={t} list={list} />
			<Vig a={vig} />
		</svg>
		<Paper a={0.3} />
		<FadeBlack o={o} />
	</AbsoluteFill></LandFrame>);
};

/* ---------- Duaa's front door (sits exactly over the painted door of the «out_home» plate) ---------- */
const ARCH = 'M350,1460 L350,900 A190,140 0 0 1 730,900 L730,1460 Z';
export const DoorBack: React.FC<{open: number; id: string}> = ({open, id}) => (<g>
	<defs><clipPath id={id + 'arch'}><path d={ARCH} /></clipPath>
		<linearGradient id={id + 'in'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a4a32" /><stop offset="1" stopColor="#3a271a" /></linearGradient></defs>
	{open > 0 && <path d={ARCH} fill={`url(#${id}in)`} />}
	{open > 0 && <g clipPath={`url(#${id}arch)`}><rect x={350} y={1300} width={380} height={160} fill="#8a6446" opacity={0.6} /><circle cx={540} cy={1000} r={200} fill="#ffd9a0" opacity={0.18} filter="url(#soft)" /></g>}
</g>);
export const DoorLeaves: React.FC<{open: number; id: string}> = ({open, id}) => {
	const wL = 190 * (1 - open * 0.78);
	const leaf = (x0: number, dir: number, key: string) => (<g key={key}>
		<path d={`M${x0},700 L${x0 + dir * wL},${700 + open * 30} L${x0 + dir * wL},${1460 - open * 14} L${x0},1460 Z`} fill={open > 0 ? '#6a3720' : '#6e3a22'} />
		{[880, 1000, 1120, 1240, 1360].map((y) => <line key={y} x1={x0 + dir * 10} y1={y} x2={x0 + dir * (wL - 10)} y2={y + open * 10} stroke="#4a2616" strokeWidth={4} opacity={0.6} />)}
		<circle cx={x0 + dir * (wL - 30)} cy={1120 + open * 6} r={10} fill="#d9b25a" />
	</g>);
	return (<g clipPath={`url(#${id}arch)`}>{leaf(350, 1, 'l')}{leaf(730, -1, 'r')}
		{open === 0 && <line x1={540} y1={760} x2={540} y2={1460} stroke="#4a2616" strokeWidth={8} />}</g>);
};

/* ---------- props ---------- */
export const Bundle: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (<g transform={`scale(${s})`}>
	<ellipse cx={0} cy={0} rx={120} ry={66} fill="#f1e6d6" />
	<path d="M-118,6 Q-40,60 110,20 Q60,70 -60,62 Z" fill="#e2d2bc" />
	<circle cx={-62} cy={-14} r={44} fill="#f6d9c0" />
	<path d="M-104,-30 Q-62,-82 -20,-36 Q-30,-70 -62,-64 Q-96,-62 -104,-30 Z" fill="#efe2cf" />
	<path d={`M-78,-14 q6,${3 + Math.sin(t) * 0.5} 12,0 M-56,-14 q6,3 12,0`} stroke="#6a4a3a" strokeWidth={3} fill="none" strokeLinecap="round" />
	<ellipse cx={-62} cy={6} rx={6} ry={3} fill="#d98a80" />
	<ellipse cx={-84} cy={-2} rx={9} ry={5} fill="#f0a0a0" opacity={0.4} /><ellipse cx={-40} cy={-2} rx={9} ry={5} fill="#f0a0a0" opacity={0.4} />
</g>);
export const Suitcase: React.FC<{c?: string; open?: number}> = ({c = '#5e6f86', open = 0}) => (<g>
	<rect x={-150} y={-220} width={300} height={220} rx={22} fill={c} />
	<rect x={-150} y={-220} width={300} height={30} rx={14} fill="#000" opacity={0.12} />
	{[-80, 0, 80].map((x) => <line key={x} x1={x} y1={-210} x2={x} y2={-10} stroke="#000" strokeWidth={4} opacity={0.12} />)}
	{open > 0 ? <g><path d={`M-150,-220 L150,-220 L${150 - open * 10},${-220 - open * 200} L${-150 + open * 10},${-220 - open * 200} Z`} fill={c} /><rect x={-130} y={-214} width={260} height={40} rx={8} fill="#e8d8c0" /><rect x={-110} y={-232} width={120} height={30} rx={6} fill="#c98a86" /><rect x={20} y={-236} width={90} height={34} rx={6} fill="#8fae9a" /></g>
		: <path d="M-50,-220 Q-50,-270 0,-270 Q50,-270 50,-220" stroke="#3e4a5a" strokeWidth={14} fill="none" />}
	<circle cx={-110} cy={4} r={14} fill="#3a3a3a" /><circle cx={110} cy={4} r={14} fill="#3a3a3a" />
</g>);
export const SmallCase: React.FC = () => (<g transform="scale(0.55)"><rect x={-110} y={-280} width={220} height={280} rx={20} fill="#7a5a48" /><rect x={-14} y={-380} width={28} height={110} fill="#4a4a4a" /><rect x={-60} y={-390} width={120} height={22} rx={10} fill="#4a4a4a" /></g>);
export const Cup: React.FC = () => (<g><path d="M-22,-46 L22,-46 L18,0 L-18,0 Z" fill="#f5efe4" /><ellipse cx={0} cy={-46} rx={22} ry={6} fill="#b97a4a" /><path d="M22,-36 q16,4 0,22" stroke="#f5efe4" strokeWidth={6} fill="none" /></g>);
export const BookHeld: React.FC<{c?: string}> = ({c = '#8a6aa8'}) => (<g transform="rotate(-10)"><rect x={-52} y={-70} width={104} height={140} rx={6} fill={c} /><rect x={-46} y={-64} width={8} height={128} fill="#fff" opacity={0.25} /></g>);
export const Frame: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s})`}>
	<rect x={-70} y={-90} width={140} height={180} rx={6} fill="#a8784c" /><rect x={-56} y={-76} width={112} height={152} fill="#efe2c8" />
	<path d="M-36,-24 Q-38,-64 0,-64 Q38,-64 36,-24 L38,14 Q30,22 22,14 L-22,14 Q-30,22 -38,14 Z" fill="#c3974a" />
	<circle cx={0} cy={-22} r={30} fill="#f6dcc4" /><path d="M-33,-20 Q-34,-64 4,-62 Q34,-58 33,-22 Q20,-44 -2,-46 Q-20,-44 -33,-20 Z" fill="#e2b75e" />
	<path d="M-40,76 Q-40,20 0,14 Q40,20 40,76 Z" fill="#26315a" /><path d="M-14,16 L0,30 L14,16" fill="#fff" />
	<path d="M-12,-18 q4,3 8,0 M4,-18 q4,3 8,0" stroke="#5a3b2e" strokeWidth={3} fill="none" /><path d="M-6,-2 q6,5 12,0" stroke="#8e4038" strokeWidth={3} fill="none" />
</g>);
export const Chair: React.FC<{x: number; y?: number; s?: number; c?: string}> = ({x, y = 1450, s = 1, c = '#8a5a3a'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-100} y={-560} width={200} height={300} rx={20} fill={c} /><rect x={-86} y={-540} width={172} height={260} rx={14} fill="#000" opacity={0.1} />
	<rect x={-110} y={-270} width={220} height={40} rx={10} fill={c} />
	<rect x={-96} y={-232} width={16} height={232} fill={c} /><rect x={80} y={-232} width={16} height={232} fill={c} />
</g>);
export const StudyDesk: React.FC<{x: number; y?: number; w?: number; items?: React.ReactNode; c?: string}> = ({x, y = 1450, w = 520, items, c = '#a87e52'}) => (<g>
	<rect x={x - w / 2 + 20} y={y - 300} width={20} height={300} fill="#6e4e34" /><rect x={x + w / 2 - 40} y={y - 300} width={20} height={300} fill="#6e4e34" />
	<rect x={x - w / 2 + 10} y={y - 300} width={w - 20} height={170} rx={6} fill={c} opacity={0.9} />
	<rect x={x - w / 2} y={y - 330} width={w} height={34} rx={8} fill="#c69a68" /><rect x={x - w / 2} y={y - 330} width={w} height={8} rx={4} fill="#d8b082" />
	{items && <g transform={`translate(${x},${y - 330})`}>{items}</g>}
</g>);
export const Lamp: React.FC<{on?: number}> = ({on = 1}) => (<g>
	<rect x={-50} y={-10} width={100} height={12} rx={5} fill="#4a3a30" /><path d="M0,-10 L-30,-150 L20,-170" stroke="#4a3a30" strokeWidth={10} fill="none" />
	<path d="M-10,-200 L60,-200 L80,-140 L-30,-140 Z" fill="#d9a85a" /><circle cx={25} cy={-110} r={200} fill="#ffd080" opacity={0.25 * on} filter="url(#soft)" />
</g>);
export const ClosedBook: React.FC<{c?: string}> = ({c = '#6f9a62'}) => (<g><rect x={-90} y={-26} width={180} height={26} rx={4} fill={c} /><rect x={-84} y={-22} width={168} height={6} fill="#fff" opacity={0.5} /><rect x={-90} y={-26} width={14} height={26} fill="#000" opacity={0.15} /></g>);

/* ---------- inserts ---------- */
/** wall clock filling the frame; minutes race to show the school day passing */
export const ClockClose: React.FC<{t: number; lt: number; speed?: number}> = ({lt, speed = 1}) => {
	const m = (lt * 360 * 1.3 * speed) % 360, h = 210 + lt * 32 * speed;
	return (<g>
		<rect x={-1100} y={-200} width={3300} height={2400} fill="#ebe6cf" />
		<rect x={-1100} y={1400} width={3300} height={600} fill="#b8c6a6" />
		<g transform={`translate(540,${L(930, 900, k(lt, 0, 1.3))}) scale(${L(1.0, 1.06, k(lt, 0, 1.3))})`}>
			<circle r={380} fill="#8a6040" /><circle r={346} fill="#f7f3ea" />
			{Array.from({length: 12}).map((_, i) => <rect key={i} x={-7} y={-320} width={14} height={i % 3 ? 30 : 52} rx={5} fill="#4a3a30" transform={`rotate(${i * 30})`} />)}
			<rect x={-10} y={-180} width={20} height={190} rx={8} fill="#3a2a22" transform={`rotate(${h})`} />
			<rect x={-6} y={-280} width={12} height={290} rx={6} fill="#3a2a22" transform={`rotate(${m})`} />
			<circle r={20} fill="#b0483a" />
			<ellipse cx={-120} cy={-170} rx={140} ry={60} fill="#fff" opacity={0.3} transform="rotate(-30)" />
		</g>
	</g>);
};
/** open notebook from above; lines of handwriting appear, then the page turns */
export const NotebookClose: React.FC<{t: number; lt: number; d: number}> = ({lt, d}) => {
	const turn = k(lt, d * 0.62, d * 0.92);
	const lines = Array.from({length: 9});
	return (<g>
		<rect x={-1100} y={-200} width={3300} height={2400} fill="#a87e52" />
		<rect x={-1100} y={-200} width={3300} height={2400} fill="#000" opacity={0.08} />
		<g transform={`translate(540,980) rotate(-4) scale(${L(1.04, 1.1, k(lt, 0, d))})`}>
			<rect x={-470} y={-600} width={940} height={1200} rx={18} fill="#26315a" />
			<rect x={-450} y={-580} width={440} height={1160} fill="#fbf7ee" /><rect x={10} y={-580} width={440} height={1160} fill="#fbf7ee" />
			{[-1, 1].map((sd) => lines.map((_, i) => <line key={sd + '' + i} x1={sd < 0 ? -430 : 30} y1={-480 + i * 110} x2={sd < 0 ? -30 : 430} y2={-480 + i * 110} stroke="#bcd0e0" strokeWidth={3} />))}
			{lines.map((_, i) => {const f = cl(lt * 4.2 - i); return f > 0 && i < 8 ? <path key={'w' + i} d={`M${-420},${-494 + i * 110} ${Array.from({length: 10}).map((__, j) => `q${16},${-14 - (j % 3) * 4} ${32},0`).join(' ')}`} stroke="#3a4a7a" strokeWidth={4} fill="none" strokeDasharray={400} strokeDashoffset={400 * (1 - f)} /> : null;})}
			<line x1={0} y1={-590} x2={0} y2={590} stroke="#d8d0c0" strokeWidth={6} />
			{turn > 0 && turn < 1 && <path d={`M0,-580 L${450 * Math.cos(turn * Math.PI)},${-580 - Math.sin(turn * Math.PI) * 40} L${450 * Math.cos(turn * Math.PI)},${580 + Math.sin(turn * Math.PI) * 40} L0,580 Z`} fill="#f3eee2" stroke="#d8d0c0" strokeWidth={3} />}
		</g>
	</g>);
};
/** Haneen's hand writing the letter, lamp-lit, seen from above */
export const LetterClose: React.FC<{t: number; lt: number; write?: number; fold?: number}> = ({t, lt, write = 1, fold = 0}) => {
	const pen: [number, number] = [L(-300, 300, (lt * 0.42 * write) % 1), -260 + Math.floor(lt * 0.42 * write) * 90 + Math.sin(lt * 14) * 6 * write];
	return (<g>
		<rect x={-1100} y={-200} width={3300} height={2400} fill="#5a3e2c" />
		<circle cx={240} cy={500} r={900} fill="#ffcf80" opacity={0.18} filter="url(#soft)" />
		<g transform={`translate(560,1000) rotate(-6) scale(${L(1, 1.06, k(lt, 0, 6))})`}>
			<g transform={`scale(1,${1 - fold * 0.5})`}>
				<rect x={-380} y={-500} width={760} height={1000} rx={6} fill="#fbf6ea" />
				{Array.from({length: 9}).map((_, i) => {const done = cl(lt * 0.42 * write - i); return <path key={i} d={`M-300,${-260 + i * 90} ${Array.from({length: 12}).map((__, j) => `q${12},${-10 - (j % 4) * 3} ${25},${(j % 2) * 2}`).join(' ')}`} stroke="#3a3048" strokeWidth={4} fill="none" strokeDasharray={420} strokeDashoffset={420 * (1 - (i < 3 ? 1 : done))} opacity={0.85} />;})}
			</g>
			{fold === 0 && <g transform={`translate(${pen[0] + 40},${pen[1] + 10})`}>
				<rect x={-8} y={-190} width={16} height={190} rx={6} fill="#3a3a4a" transform="rotate(30)" />
				<path d="M60,-120 q50,-20 120,10 q40,30 50,120 l-100,60 q-60,-40 -80,-110 Z" fill="#f3d2b6" />
				<path d="M150,-120 q60,30 90,140 l40,200 l-150,40 l-60,-220 Z" fill="#8a6aa8" />
				<path d="M40,-60 q-6,-30 20,-40 q30,-6 40,20" fill="#e8c2a4" />
			</g>}
		</g>
	</g>);
};
