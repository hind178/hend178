// «أسيل وسُهى» — close-up props: phones with screens, invitation, calendar, story-claim frame, montage split.
import React from 'react';
import {rnd} from '../kit';
import {BigHand, Sleeve} from '../zahraa/Common';
import {k, L} from '../zahraa/Common';
import {BookC} from './ASets';

export const ASEEL_H = {skin: '#f6d9c2', skinS: '#e8bb9c', sleeve: '#cf8b86', sleeveS: '#b97570'};
export const ASEEL2_H = {skin: '#f4d6be', skinS: '#e6b998', sleeve: '#b98580', sleeveS: '#a3716c'};
export const SUHA_H = {skin: '#f0cdb0', skinS: '#ddb08e', sleeve: '#b8a2cf', sleeveS: '#a38cbb'};

const COV = ['#4f6f98', '#c98a86', '#e8c48a', '#7d9a7a', '#5e4a6a', '#a8584c', '#86a6b8', '#d9a35a', '#9a6a48'];
const Heart: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => <path transform={`translate(${x},${y}) scale(${s})`} d="M0,10 C-30,-14 -14,-34 0,-18 C14,-34 30,-14 0,10 Z" fill="#e0607a" opacity={o} />;
const Stars: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 5}) => <g>{Array.from({length: 5}).map((_, i) => <path key={i} transform={`translate(${x + i * 30},${y}) scale(0.5)`} d="M0,-20 L6,-6 L21,-6 L9,3 L13,18 L0,9 L-13,18 L-9,3 L-21,-6 L-6,-6 Z" fill={i < n ? '#e8b03a' : '#d8d2c8'} />)}</g>;

/** screen contents, drawn in a 400×760 box with origin at its top-left */
export type Screen = {kind: 'feed'; who: 'aseel' | 'suha'; scroll?: number; like?: number}
	| {kind: 'invite'; open: number}
	| {kind: 'msgs'; n: number; last?: string; who?: 'many' | 'one'}
	| {kind: 'group'; n: number}
	| {kind: 'off'}
	| {kind: 'cam'; snap?: number};
export const ScreenUI: React.FC<{s: Screen; t: number}> = ({s, t}) => {
	if (s.kind === 'off') return <rect width={400} height={760} fill="#15161a" />;
	if (s.kind === 'feed') {
		const pink = s.who === 'aseel', acc = pink ? '#cf8b86' : '#b8a2cf';
		const sc = s.scroll ?? 0;
		return (<g>
			<rect width={400} height={760} fill="#fbf8f3" />
			<rect width={400} height={110} fill="#fff" /><circle cx={60} cy={60} r={34} fill={acc} /><circle cx={60} cy={60} r={26} fill="#fff" opacity={0.3} />
			<g transform="translate(46,48)"><BookC c="#fff" w={22} h={26} /></g>
			{[0, 1, 2].map((i) => <g key={i}><rect x={120 + i * 92} y={42} width={60} height={14} rx={7} fill="#3a3a40" opacity={0.75} /><rect x={126 + i * 92} y={64} width={48} height={10} rx={5} fill="#9a9aa0" /></g>)}
			<g transform={`translate(0,${-sc})`}>
				{Array.from({length: 12}).map((_, i) => {const x = 8 + (i % 3) * 130, y = 124 + Math.floor(i / 3) * 172; return (<g key={i}>
					<rect x={x} y={y} width={124} height={166} fill={pink ? '#f3e6d4' : '#ece6f2'} />
					<g transform={`translate(${x + 62},${y + 72})`}><BookC c={COV[(i * 4 + (pink ? 0 : 0)) % COV.length]} w={66} h={92} r={(i % 3 - 1) * 6} /></g>
					<Stars x={x + 14} y={y + 146} n={4 + (i % 2)} />
				</g>);})}
			</g>
			{(s.like ?? 0) > 0 && <Heart x={200} y={400 - (s.like ?? 0) * 80} s={2 + (s.like ?? 0)} o={Math.sin((s.like ?? 0) * Math.PI)} />}
		</g>);
	}
	if (s.kind === 'cam') return (<g><rect width={400} height={760} fill="#2a2420" /><rect x={20} y={110} width={360} height={480} fill="#e9d8bc" /><g transform="translate(200,350)"><BookC c="#4f6f98" w={180} h={250} r={-4} /></g><circle cx={200} cy={680} r={44} fill="#fff" opacity={0.9} /><rect width={400} height={760} fill="#fff" opacity={s.snap ?? 0} /></g>);
	if (s.kind === 'invite') {
		const o = s.open;
		return (<g>
			<rect width={400} height={760} fill="#f6efe2" />
			<g transform={`translate(200,${400 - o * 40})`}>
				<rect x={-150} y={-90} width={300} height={200} rx={10} fill="#c98a86" />
				<g transform={`translate(0,${-o * 150})`} opacity={k(o, 0.15, 0.5)}>
					<rect x={-130} y={-170} width={260} height={250} rx={12} fill="#fffaf0" stroke="#e8c48a" strokeWidth={6} />
					<g transform="translate(0,-90)"><path d="M-60,0 Q-30,-22 0,0 Q30,-22 60,0 L60,60 Q30,38 0,60 Q-30,38 -60,60 Z" fill="#4f6f98" /><line x1={0} y1={0} x2={0} y2={60} stroke="#fff" strokeWidth={4} /></g>
					{[0, 1, 2].map((i) => <rect key={i} x={-90 + i * 10} y={-10 + i * 24} width={180 - i * 20} height={12} rx={6} fill="#b08664" opacity={0.6} />)}
					{Array.from({length: 7}).map((_, i) => <circle key={i} cx={-90 + i * 30} cy={70} r={5} fill="#e8c48a" />)}
				</g>
				<path d="M-150,-90 L0,30 L150,-90 L150,110 L-150,110 Z" fill="#d89a96" />
				<path d={`M-150,-90 L0,${30 - o * 180} L150,-90 Z`} fill="#b97570" opacity={1 - o * 0.6} />
			</g>
			{o > 0.6 && Array.from({length: 14}).map((_, i) => <circle key={i} cx={200 + Math.cos(i) * (80 + (o - 0.6) * 500)} cy={300 + Math.sin(i * 1.3) * (60 + (o - 0.6) * 400)} r={6} fill={['#e8c48a', '#c98a86', '#86a6b8'][i % 3]} opacity={1.4 - o} />)}
		</g>);
	}
	if (s.kind === 'msgs') {
		const cols = ['#86a6b8', '#a8584c', '#7d9a7a', '#5e4a6a', '#d9a35a', '#9aa2b0', '#b8a2cf', '#4f6f98', '#c46a5a', '#6a6662', '#b0a67e'];
		const n = Math.floor(s.n);
		return (<g>
			<rect width={400} height={760} fill="#20232b" />
			<rect x={140} y={18} width={120} height={22} rx={11} fill="#000" />
			<text x={200} y={110} fill="#fff" fontSize={64} fontFamily="Tajawal" textAnchor="middle" opacity={0.9}>{'٩:٤١'}</text>
			{Array.from({length: Math.min(n, 9)}).map((_, j) => {const i = Math.max(0, n - 9) + j; const y = 160 + j * 64; const fr = Math.min(1, s.n - i); return (<g key={i} opacity={fr} transform={`translate(${(1 - fr) * 40},0)`}>
				<rect x={16} y={y} width={368} height={56} rx={16} fill="#fff" opacity={0.16} />
				<circle cx={46} cy={y + 28} r={18} fill={s.who === 'one' ? '#b8a2cf' : cols[i % cols.length]} />
				<rect x={74} y={y + 14} width={120 + rnd(i, 3) * 140} height={10} rx={5} fill="#fff" opacity={0.75} /><rect x={74} y={y + 32} width={80 + rnd(i, 4) * 180} height={9} rx={4} fill="#fff" opacity={0.4} />
			</g>);})}
			{s.last && <g>
				<rect x={20} y={600} width={360} height={130} rx={26} fill="#f4f0fa" />
				<circle cx={58} cy={640} r={22} fill="#b8a2cf" />
				<foreignObject x={86} y={612} width={286} height={110}><div dir="rtl" style={{fontFamily: 'Tajawal', fontWeight: 700, fontSize: 25, lineHeight: 1.35, color: '#2a2430', textAlign: 'right'}}>{s.last}</div></foreignObject>
			</g>}
		</g>);
	}
	// group: chat bubbles whose words are blurred — what was said is not shown
	return (<g>
		<rect width={400} height={760} fill="#ece8e0" /><rect width={400} height={90} fill="#8a9488" />
		{[0, 1, 2].map((i) => <circle key={i} cx={40 + i * 26} cy={46} r={18} fill={['#5e6f7c', '#ece6da', '#b8a2cf'][i]} stroke="#8a9488" strokeWidth={4} />)}
		{Array.from({length: Math.min(8, Math.floor(s.n))}).map((_, i) => {const right = i % 3 === 1, y = 110 + i * 78; return (<g key={i} opacity={Math.min(1, s.n - i)}>
			<rect x={right ? 150 : 16} y={y} width={234} height={64} rx={18} fill={right ? '#d8ecd0' : '#fff'} />
			<rect x={(right ? 150 : 16) + 18} y={y + 16} width={150 + rnd(i, 2) * 50} height={11} rx={5} fill="#5a5a60" opacity={0.5} filter="url(#soft6)" />
			<rect x={(right ? 150 : 16) + 18} y={y + 36} width={90 + rnd(i, 3) * 90} height={10} rx={5} fill="#5a5a60" opacity={0.4} filter="url(#soft6)" />
		</g>);})}
	</g>);
};

/** a phone held up in one big hand, filling much of the frame; (x,y) = phone centre, s = scale */
export const PhoneHand: React.FC<{t: number; s: Screen; x?: number; y?: number; sc?: number; rot?: number; h?: typeof ASEEL_H; thumb?: number; glow?: number; noHand?: boolean}> = ({t, s, x = 540, y = 900, sc = 1, rot = 0, h = ASEEL_H, thumb = 0, glow = 1, noHand}) => (<g transform={`translate(${x},${y}) rotate(${rot + Math.sin(t * 0.9) * 0.6}) scale(${sc})`}>
	{!noHand && <Sleeve h={h} x1={260} y1={760} x2={150} y2={430} />}
	{!noHand && <g transform="translate(150,420) rotate(160)"><BigHand h={h} curl={0.55} s={1.2} /></g>}
	<rect x={-215} y={-410} width={430} height={820} rx={46} fill="#1b1c20" />
	<g transform="translate(-200,-380)"><clipPath id="scr"><rect width={400} height={760} rx={30} /></clipPath><g clipPath="url(#scr)" opacity={glow}><ScreenUI s={s} t={t} /></g></g>
	{!noHand && <g transform={`translate(${-200 + thumb * 60},${250 - thumb * 30}) rotate(-120)`}><path d="M-22,0 Q-26,60 0,96 Q26,60 22,0 Z" fill={h.skin} /></g>}
</g>);

/** phone lying on a surface, seen from above at an angle */
export const PhoneDesk: React.FC<{t: number; s: Screen; glow?: number; buzz?: number; down?: boolean; wood?: string}> = ({t, s, glow = 1, buzz = 0, down, wood = '#8a6a50'}) => (<g>
	<rect x={-1500} y={-1000} width={4080} height={4000} fill={wood} />
	{Array.from({length: 12}).map((_, i) => <path key={i} d={`M-900,${i * 200 + 40} Q540,${i * 200 + (i % 2 ? 70 : 10)} 2000,${i * 200 + 30}`} stroke="#000" strokeOpacity={0.07} strokeWidth={14} fill="none" />)}
	<g transform="translate(220,1450) rotate(-14)"><BookC c="#c98a86" w={300} h={420} /></g>
	<g transform={`translate(${560 + Math.sin(t * 60) * 5 * buzz},960) rotate(${6 + Math.sin(t * 50) * 1.2 * buzz}) scale(0.95)`}>
		<rect x={-206} y={-396} width={430} height={820} rx={46} fill="#000" opacity={0.25} transform="translate(18,24)" />
		<rect x={-215} y={-410} width={430} height={820} rx={46} fill={down ? '#3a3a40' : '#1b1c20'} />
		{!down && <g transform="translate(-200,-380)"><clipPath id="scr2"><rect width={400} height={760} rx={30} /></clipPath><g clipPath="url(#scr2)" opacity={glow}><ScreenUI s={s} t={t} /></g></g>}
		{down && <circle cx={-120} cy={-300} r={30} fill="#222" />}
	</g>
	{!down && <circle cx={560} cy={960} r={520} fill={s.kind === 'msgs' ? '#9fb8ff' : '#fff2d0'} opacity={0.12 * glow} filter="url(#soft)" />}
</g>);

/** desk calendar flipping its pages (years/weeks passing) */
export const Calendar: React.FC<{t: number; flips: number; m?: 'warm' | 'cool'}> = ({t, flips, m = 'warm'}) => {
	const n = Math.floor(flips), f = flips - n;
	const page = (i: number) => (<g><rect x={-260} y={-300} width={520} height={600} rx={16} fill="#fbf7ef" /><rect x={-260} y={-300} width={520} height={130} rx={16} fill={['#c98a86', '#86a6b8', '#7d9a7a', '#d9a35a', '#5e4a6a', '#a8584c'][i % 6]} />
		{Array.from({length: 28}).map((_, j) => <rect key={j} x={-220 + (j % 7) * 64} y={-130 + Math.floor(j / 7) * 100} width={48} height={60} rx={8} fill={j === (i * 5) % 28 ? '#c98a86' : '#e9e2d4'} />)}</g>);
	return (<g>
		<rect x={-1500} y={-1000} width={4080} height={4000} fill={m === 'warm' ? '#d9c2a0' : '#aab4be'} />
		<g transform="translate(540,960)">
			{page(n + 1)}
			<g transform={`translate(0,-300) scale(1,${Math.cos(f * Math.PI)}) translate(0,300)`} opacity={f < 0.5 ? 1 : 0.6}>{page(n)}</g>
			{Array.from({length: 8}).map((_, i) => <rect key={i} x={-220 + i * 60} y={-318} width={14} height={40} rx={6} fill="#6a6662" />)}
		</g>
	</g>);
};

/** a claim told by someone: a hazy, sepia, wobbling oval — reads as a story, not as fact */
export const Claim: React.FC<{t: number; a: number; children: React.ReactNode}> = ({t, a, children}) => (<g opacity={a}>
	<defs><clipPath id="clm"><ellipse cx={540} cy={820} rx={400 + Math.sin(t * 2) * 6} ry={460} /></clipPath>
		<radialGradient id="clmE" cx="50%" cy="50%" r="50%"><stop offset="0.75" stopColor="#e9dcc4" stopOpacity="0" /><stop offset="1" stopColor="#e9dcc4" stopOpacity="1" /></radialGradient></defs>
	<g clipPath="url(#clm)"><rect x={0} y={300} width={1080} height={1100} fill="#d8c7a8" />{children}<rect x={0} y={300} width={1080} height={1100} fill="#a08060" opacity={0.35} style={{mixBlendMode: 'color'}} /></g>
	<ellipse cx={540} cy={820} rx={404} ry={464} fill="url(#clmE)" />
	<ellipse cx={540} cy={820} rx={404} ry={464} fill="none" stroke="#fff4e0" strokeWidth={6} strokeDasharray="4 18" opacity={0.7} />
</g>);

/** shaking "distress" strokes around a point (non-graphic emotional outburst) */
export const Distress: React.FC<{t: number; x: number; y: number; a: number; r?: number}> = ({t, x, y, a, r = 200}) => (<g opacity={a}>
	{Array.from({length: 9}).map((_, i) => {const an = -2.6 + i * 0.32 + Math.sin(t * 9 + i) * 0.05, r1 = r + Math.sin(t * 14 + i) * 12; return <line key={i} x1={x + Math.cos(an) * r1} y1={y + Math.sin(an) * r1} x2={x + Math.cos(an) * (r1 + 60)} y2={y + Math.sin(an) * (r1 + 60)} stroke="#5a2a2a" strokeWidth={8} strokeLinecap="round" opacity={0.55} />;})}
</g>);

/** whisper curls travelling from one head to another */
export const Whisper: React.FC<{t: number; x1: number; y1: number; x2: number; y2: number; a?: number}> = ({t, x1, y1, x2, y2, a = 1}) => (<g opacity={a}>
	{[0, 1, 2].map((i) => {const f = ((t * 0.7 + i / 3) % 1); const x = L(x1, x2, f), y = L(y1, y2, f) - Math.sin(f * Math.PI) * 60; return <path key={i} d={`M${x - 24},${y} q12,-18 24,0 t24,0`} stroke="#3a3040" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(f * Math.PI) * 0.7} />;})}
</g>);

export const lerp = L;
