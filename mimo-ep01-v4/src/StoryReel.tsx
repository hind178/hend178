import React, {useState} from 'react';
import {AbsoluteFill, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, rnd, wave} from './kit';
import {AdultHind, Mother, Bust, Grandpa, Friend} from './hindC/rig';
import {Hind34, handPoint} from './hindC/Hind34';
import {Mimo} from './Mimo';
import {RoomWide, House} from './Room';
import {SetDefs} from './Sets';
import {Mood, LivingRoom4} from './Sets4';
import {SpringTree} from './SetsEp3';

/* "يمكن القصة الجاية تكون قصتك" — story invitation reel. Same Hind & Mimo engine; timed to the supplied voice-over (53.55 s) + end card. */
type A3 = [number, number, number];
const TimeCtx = React.createContext({k: 1, o: 0});
const useT = () => {const c = React.useContext(TimeCtx); return (useCurrentFrame() / FPS) * c.k + c.o;};
const S_ = (s: number) => Math.round(s * FPS);
const blinkAt = (t: number, k = 0) => ((t + 0.4 + k) % 3.3 < 0.12 ? 0.1 : 1);
const camOn = (fx: number, fy: number, z: number) => `translate(540,960) scale(${z}) translate(${-fx},${-fy})`;
const rot = (p: number[], c: number[], deg: number) => {const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];};
const hand = (side: 'L' | 'R', up: number, fore: number) => side === 'L' ? rot(rot([320, 1060], [320, 760], fore), [338, 505], up) : rot(rot([680, 1060], [680, 760], fore), [662, 505], up);
const toScreen = (p: number[], x: number, y: number, s: number) => [x + (p[0] - 500) * s, y + (p[1] - 1860) * s];
const H34 = (x: number, y: number, s: number) => (p: number[]) => [x + (p[0] - 560) * s, y + (p[1] - 700) * s];
const F_REST: A3 = [-6, 12, 0], N_REST: A3 = [6, -10, 0], N_CHEST: A3 = [-8, -125, 0];
const INK = '#5a3a22';
export type Look = 'base' | 'ink' | 'paper' | 'dream';
const LookCtx = React.createContext<Look>('base');

const Stage: React.FC<{children: React.ReactNode; cam?: string}> = ({children, cam}) => (
	<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
		<Defs /><SetDefs />
		<defs>
			<radialGradient id="rWarm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb860" stopOpacity={0} /></radialGradient>
			<linearGradient id="rPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e1" /><stop offset="1" stopColor="#efe0c2" /></linearGradient>
			<linearGradient id="rDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a34" /><stop offset="1" stopColor="#5e3a1e" /></linearGradient>
			<filter id="rSketch"><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncR type="linear" slope="1.5" intercept="0.05" /><feFuncG type="linear" slope="1.5" intercept="0.03" /><feFuncB type="linear" slope="1.5" intercept="0" /></feComponentTransfer></filter>
		</defs>
		<g transform={cam}>{children}</g>
	</svg>
);
const Fade: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 8}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: Math.min(1, f / d)}}>{children}</AbsoluteFill>;
};
/* a memory: starts with a warm light-leak flash and a gentle settle, framed like an old photo */
const Memory: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useT();
	const flash = 1 - ez(t, 0, 0.45, 0, 1);
	return (<AbsoluteFill style={{opacity: Math.min(1, t * 30 / 7)}}>
		<AbsoluteFill style={{transform: `scale(${lerp(1.07, 1, ez(t, 0, 1.2, 0, 1))})`}}>{children}</AbsoluteFill>
		<AbsoluteFill style={{boxShadow: 'inset 0 0 0 26px rgba(251,243,225,0.92), inset 0 0 120px 40px rgba(90,50,20,0.35)'}} />
		<AbsoluteFill style={{background: 'radial-gradient(circle at 80% 15%, rgba(255,214,150,0.9), rgba(255,170,90,0.35) 40%, transparent 70%)', opacity: flash, mixBlendMode: 'screen'}} />
	</AbsoluteFill>);
};
/* progressive ink stroke */
const Ink: React.FC<{d: string; k: number; w?: number; c?: string; len?: number}> = ({d, k, w = 5, c = INK, len = 1400}) => (
	<path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - Math.max(0, Math.min(1, k)))} />
);
/* outline of an unknown person (head + shoulders), as points */
const outline = (cx: number, cy: number, s: number) => {
	const pts: number[][] = [];
	for (let i = 0; i <= 40; i++) {const a = Math.PI / 2 + (i / 40) * Math.PI * 2; pts.push([cx + Math.cos(a) * 92 * s, cy - 150 * s + Math.sin(a) * 108 * s]);}
	const sh = [[0, -40], [-40, -30], [-150, 30], [-200, 140], [-215, 260], [215, 260], [200, 140], [150, 30], [40, -30], [0, -40]];
	sh.forEach(([x, y]) => pts.push([cx + x * s, cy + y * s]));
	return pts;
};
const ptsD = (p: number[][]) => p.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');

/* ===== A · 0–4.76 a city at sunset, windows, each a life — then an old photograph ===== */
const LifeWindow: React.FC<{x: number; y: number; t: number; kind: number}> = ({x, y, t, kind}) => (
	<g transform={`translate(${x},${y})`}>
		<rect x={0} y={0} width={150} height={190} fill="#ffcf86" stroke="#3a2414" strokeWidth={6} />
		<rect x={0} y={0} width={150} height={190} fill="url(#rWarm)" opacity={0.6 + 0.1 * wave(t, 0.5, kind)} />
		<g fill="#5a3218" opacity={0.85}>
			{kind === 0 && <g transform={`translate(70,190) rotate(${2 * wave(t, 0.4)})`}><circle cx={0} cy={-120} r={22} /><path d="M -34,0 C -36,-70 -20,-96 0,-96 C 20,-96 36,-70 34,0 Z" /><rect x={14} y={-86} width={34} height={44} rx={3} transform="rotate(-20 14 -86)" fill="#7a4a26" /></g>}
			{kind === 1 && <g transform={`translate(75,190) rotate(${4 * wave(t, 0.7)} 0 -60)`}><circle cx={-8} cy={-124} r={21} /><path d="M -40,0 C -42,-72 -26,-100 -8,-100 C 16,-100 32,-72 30,0 Z" /><ellipse cx={18} cy={-70} rx={26} ry={16} /><circle cx={36} cy={-80} r={11} /></g>}
			{kind === 2 && <g transform="translate(80,190)"><circle cx={0} cy={-104 + 2 * wave(t, 0.3)} r={20} /><path d="M -34,0 C -36,-60 -20,-84 0,-84 C 20,-84 36,-60 34,0 Z" /><rect x={-60} y={-48} width={120} height={10} fill="#3a2414" /><path d={`M 30,-66 q 8,${-14 - 4 * wave(t, 0.6)} 0,-28`} stroke="#f6e2c0" strokeWidth={3} fill="none" opacity={0.6} /></g>}
			{kind === 3 && <g transform="translate(75,190)"><circle cx={-26} cy={-110} r={18} /><circle cx={26} cy={-104 + 3 * Math.abs(wave(t, 1.2))} r={16} /><path d="M -56,0 C -56,-60 -44,-88 -26,-88 C -8,-88 4,-60 4,0 Z M 4,0 C 6,-54 14,-80 26,-80 C 40,-80 48,-54 48,0 Z" /></g>}
		</g>
		<path d="M 75,0 V 190 M 0,95 H 150" stroke="#3a2414" strokeWidth={5} />
	</g>
);
const OldPhoto: React.FC<{t: number}> = ({t}) => (
	<g transform={`translate(540,960) rotate(${-4 + 0.6 * wave(t, 0.2)})`}>
		<rect x={-330} y={-420} width={660} height={800} fill="#f3e6c8" stroke="#a88a5c" strokeWidth={3} />
		<clipPath id="phClip"><rect x={-290} y={-380} width={580} height={620} /></clipPath>
		<g clipPath="url(#phClip)" style={{filter: 'sepia(0.85) contrast(0.92) brightness(1.02)'}}>
			<rect x={-290} y={-380} width={580} height={620} fill="#d9c49a" />
			<path d="M -290,60 C -100,30 100,40 290,70 L 290,240 L -290,240 Z" fill="#a9905e" />
			<circle cx={180} cy={-300} r={60} fill="#fff4d6" opacity={0.6} />
			<Bust who="hind" x={-110} y={150} scale={0.5} t={t} smile={0.9} gx={3} gy={-2} tilt={6} />
			<Bust who="sister" x={120} y={160} scale={0.48} t={t} smile={1} gx={-3} gy={-2} tilt={-6} />
		</g>
		<rect x={-290} y={-380} width={580} height={620} fill="none" stroke="#7a5a34" strokeWidth={2} opacity={0.5} />
		{Array.from({length: 30}, (_, i) => <circle key={i} cx={-300 + rnd(i, 1) * 600} cy={-400 + rnd(i, 2) * 780} r={1 + 2 * rnd(i, 3)} fill="#8a6a40" opacity={0.25} />)}
	</g>
);
const A: React.FC = () => {
	const t = useT();
	const photo = ez(t, 3.2, 4.0, 0, 1);
	const pan = ez(t, 0, 3.6, 0, 1);
	return (<AbsoluteFill>
		<Mood mood="warm"><Stage cam={camOn(lerp(330, 760, pan), lerp(1050, 900, pan), lerp(1.25, 1.9 + 1.4 * ez(t, 2.6, 3.6, 0, 1), pan))}>
			<defs><linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3a6a" /><stop offset="0.45" stopColor="#e0866a" /><stop offset="0.8" stopColor="#ffc888" /></linearGradient></defs>
			<rect x={-300} y={-200} width={1700} height={2300} fill="url(#aSky)" />
			<circle cx={560} cy={1180} r={160} fill="#ffe2a0" opacity={0.95} /><circle cx={560} cy={1180} r={360} fill="#ffd090" opacity={0.25} filter="url(#sB30)" />
			{[[-200, 1000, 260, '#6a4a5a'], [80, 820, 220, '#5a3e50'], [330, 980, 240, '#6e4c5c'], [600, 760, 260, '#56384a'], [880, 920, 300, '#634556']].map(([x, y, w, c], i) => (
				<g key={i}><rect x={x as number} y={y as number} width={w as number} height={1500} fill={c as string} />
					{Array.from({length: 8}, (_, j) => Array.from({length: 3}, (_, k) => (rnd(i * 31 + j, k) > 0.55 ? <rect key={`${j}-${k}`} x={(x as number) + 26 + k * ((w as number) - 60) / 3} y={(y as number) + 50 + j * 90} width={34} height={46} fill="#ffcf86" opacity={0.55 + 0.4 * rnd(i, j + k)} /> : null)))}
				</g>))}
			<LifeWindow x={110} y={1040} t={t} kind={0} />
			<LifeWindow x={370} y={900} t={t} kind={1} />
			<LifeWindow x={640} y={860} t={t} kind={2} />
			<LifeWindow x={900} y={980} t={t} kind={3} />
			<rect x={-300} y={1700} width={1700} height={400} fill="#3a2430" />
		</Stage></Mood>
		<AbsoluteFill style={{opacity: photo}}><Mood mood="nostalgia"><Stage cam={camOn(540, 960, lerp(1.25, 1.05, ez(t, 3.2, 4.76, 0, 1)))}>
			<rect x={-200} y={-200} width={1500} height={2400} fill="url(#rDesk)" />
			<OldPhoto t={t} />
		</Stage></Mood></AbsoluteFill>
	</AbsoluteFill>);
};

/* ===== B · 4.76–12.36 memories ===== */
const B1: React.FC = () => { // two sisters laughing as children
	const t = useT();
	const laugh = 0.3 + 0.3 * Math.abs(Math.sin(t * 5));
	return (<Memory><Mood mood="nostalgia"><Stage cam={camOn(540, 1400, 1.45)}>
		<g style={{filter: 'blur(2px)'}}><SpringTree t={t} branchY={1000} /></g>
		<Bust who="sister" x={370} y={1780} scale={1.05} t={t} smile={1} mouthO={laugh} gx={4} gy={-2} tilt={8 * Math.sin(t * 2.4)} />
		<Bust who="hind" x={720} y={1790} scale={1.08} t={t} smile={1} mouthO={0.25 + 0.3 * Math.abs(Math.sin(t * 5 + 1))} gx={-4} gy={-2} tilt={-6 - 5 * Math.sin(t * 2.4 + 1)} />
	</Stage></Mood></Memory>);
};
const B2: React.FC = () => { // a child hugging her mother
	const t = useT();
	const hug = ez(t, 0, 0.8, 0, 1);
	const armL: [number, number] = [lerp(2, -12, hug), lerp(0, -48, hug)];
	const armR: [number, number] = [lerp(-2, 12, hug), lerp(0, 48, hug)];
	const sway = 1.5 * Math.sin(t * 1.6);
	return (<Memory><Mood mood="warm"><Stage cam={camOn(560, 900, 1.9)}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<g transform={`rotate(${sway} 560 1500)`}>
			<Mother x={560} y={2250} scale={1.0} pose={{t, smile: 1, browUp: 2, gx: -2, gy: 8, headTilt: -7, armL, armR}} />
			<Bust who="hind" x={lerp(500, 530, hug)} y={1190} scale={0.72} t={t} smile={1} gx={3} gy={-5} tilt={-12} />
		</g>
	</Stage></Mood></Memory>);
};
const B3: React.FC = () => { // an elderly man looking through old photographs
	const t = useT();
	const lift = ez(t, 0, 0.9, 0, 1);
	return (<Memory><Mood mood="nostalgia"><Stage cam={camOn(560, 860, 1.5)}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} evening={0.6} /></g>
		<circle cx={900} cy={600} r={260} fill="url(#rWarm)" opacity={0.6} />
		<Grandpa x={560} y={1980} scale={0.95} pose={{t, smile: 0.4 + 0.25 * ez(t, 0.8, 1.4, 0, 1), gx: 1, gy: 9, browUp: 3, headTilt: 4}} />
		<rect x={-100} y={1180} width={1300} height={900} fill="url(#rDesk)" />
		<path d="M -100,1180 H 1200" stroke="#3a1e0e" strokeWidth={5} />
		{[[250, 1250, -12], [380, 1290, 8], [780, 1260, -4], [900, 1300, 14]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><rect x={-70} y={-50} width={140} height={110} fill="#f3e6c8" stroke="#a88a5c" strokeWidth={2} /><rect x={-60} y={-40} width={120} height={80} fill={['#c9a98a', '#b9a07a', '#d0b48e', '#a98e6c'][i]} /></g>)}
		<g transform={`translate(560,${lerp(1230, 1090, lift)}) rotate(${-6 + 1.5 * wave(t, 0.4)})`}>
			<rect x={-100} y={-120} width={200} height={240} fill="#f3e6c8" stroke="#a88a5c" strokeWidth={2} />
			<rect x={-84} y={-104} width={168} height={176} fill="#c9b08a" />
			<circle cx={-26} cy={-40} r={24} fill="#8a6a48" /><circle cx={30} cy={-34} r={22} fill="#8a6a48" /><path d="M -70,72 C -60,10 -40,-6 -26,-6 C 6,-6 16,8 30,0 C 54,0 70,24 76,72 Z" fill="#7a5a3a" />
			<ellipse cx={-104} cy={60} rx={26} ry={34} fill="#e9b99c" stroke="#b9836a" strokeWidth={2} />
			<ellipse cx={104} cy={60} rx={26} ry={34} fill="#e9b99c" stroke="#b9836a" strokeWidth={2} />
		</g>
	</Stage></Mood></Memory>);
};
const B4: React.FC = () => { // two friends sharing an unforgettable moment at sunset
	const t = useT();
	const laugh = 0.3 + 0.35 * Math.abs(Math.sin(t * 4.6));
	return (<Memory><Mood mood="happy"><Stage cam={camOn(540, 1050, 1.15)}>
		<g style={{filter: 'saturate(1.1) hue-rotate(-18deg)'}}><SpringTree t={t} branchY={1000} /></g>
		<rect x={-100} y={-100} width={1300} height={2200} fill="#ffa860" opacity={0.18} />
		<AdultHind x={420} y={1860} scale={0.66} pose={{t, smile: 1, mouthO: laugh, turn: 0.35, gx: 6, gy: -1, headTilt: 5 + 3 * Math.sin(t * 3)}} />
		<Friend x={660} y={1860} scale={0.64} pose={{t, smile: 1, mouthO: 0.25 + 0.3 * Math.abs(Math.sin(t * 4.6 + 1.2)), turn: -0.35, gx: -6, gy: -1, headTilt: -5 - 3 * Math.sin(t * 3 + 1)}} />
		{Array.from({length: 14}, (_, i) => <circle key={i} cx={200 + rnd(i, 1) * 700} cy={((rnd(i, 2) * 900 - t * 40) % 900 + 900) % 900 + 400} r={3 + 3 * rnd(i, 3)} fill="#fff0b0" opacity={0.5 + 0.4 * wave(t, 1 + rnd(i, 4), i)} />)}
	</Stage></Mood></Memory>);
};
const RainWindow: React.FC<{t: number}> = ({t}) => (
	<g>
		<rect x={-100} y={-100} width={1300} height={2200} fill="#c9b8a0" />
		<rect x={100} y={200} width={880} height={1100} rx={10} fill="#46566e" stroke="#5a3a22" strokeWidth={22} />
		{Array.from({length: 24}, (_, i) => <circle key={i} cx={120 + rnd(i, 1) * 840} cy={300 + rnd(i, 2) * 900} r={14 + 22 * rnd(i, 3)} fill={['#ffcf86', '#ffe2b0', '#f7a86a'][i % 3]} opacity={0.35} filter="url(#sB12)" />)}
		<g stroke="#cfe0f0" strokeWidth={2} opacity={0.5}>{Array.from({length: 60}, (_, i) => {const x = 110 + rnd(i, 5) * 860, y = 210 + ((rnd(i, 6) * 1080 + t * 900) % 1080); return <path key={i} d={`M ${x},${y} l -6,40`} />;})}</g>
		{Array.from({length: 22}, (_, i) => {const x = 130 + rnd(i, 7) * 820, y = 230 + ((rnd(i, 8) * 1050 + t * (30 + 60 * rnd(i, 9))) % 1050); return <g key={i}><ellipse cx={x} cy={y} rx={6} ry={8} fill="#e6f2fb" opacity={0.7} /><path d={`M ${x},${y - 8} l 0,-${30 + 40 * rnd(i, 10)}`} stroke="#e6f2fb" strokeWidth={2.5} opacity={0.35} /></g>;})}
		<path d="M 540,200 V 1300 M 100,750 H 980" stroke="#5a3a22" strokeWidth={16} />
		<rect x={70} y={1300} width={940} height={50} fill="#8a5a34" stroke="#4a2812" strokeWidth={2} />
		<rect x={-100} y={1350} width={1300} height={800} fill="#b8a488" />
	</g>
);
const B5: React.FC = () => { // a young woman beside a rainy window
	const t = useT();
	return (<Memory><Mood mood="night"><Stage cam={camOn(lerp(560, 620, ez(t, 0, 1.5, 0, 1)), 860, lerp(1.1, 1.2, ez(t, 0, 1.5, 0, 1)))}>
		<RainWindow t={t} />
		<Hind34 x={640} y={1360} s={1.4} flip P={{t, gx: 7, gy: -1, smile: 0.25, browIn: 3, browUp: 2, headTilt: -4, blink: blinkAt(t), near: N_CHEST, nearHand: 'relaxed', far: F_REST, breathe: 1.2}} />
	</Stage></Mood></Memory>);
};

/* ===== C · 12.36–24.58 the notebook ===== */
const Notebook: React.FC<{t: number; open: number; children?: React.ReactNode}> = ({t, open, children}) => {
	const sx = Math.cos(open * Math.PI); // cover: 1 closed (on right page) → -1 fully open (on the left)
	return (<g>
		<rect x={-300} y={-300} width={1700} height={2600} fill="url(#rDesk)" />
		{Array.from({length: 14}, (_, i) => <path key={i} d={`M -300,${i * 170} C 300,${i * 170 + 30} 800,${i * 170 - 20} 1400,${i * 170 + 10}`} stroke="#4a2c14" strokeWidth={3} opacity={0.25} fill="none" />)}
		<ellipse cx={540} cy={1500} rx={560} ry={60} fill="#2a160a" opacity={0.35} filter="url(#sB12)" />
		<rect x={60} y={480} width={960} height={1000} rx={14} fill="#6e3a22" />
		<rect x={80} y={500} width={460} height={960} fill="url(#rPaper)" stroke="#c9b08a" strokeWidth={1.5} />
		<rect x={540} y={500} width={460} height={960} fill="url(#rPaper)" stroke="#c9b08a" strokeWidth={1.5} />
		<path d="M 540,500 V 1460" stroke="#b89a6e" strokeWidth={3} /><rect x={520} y={500} width={40} height={960} fill="#000" opacity={0.06} />
		{Array.from({length: 20}, (_, i) => <path key={i} d={`M 110,${580 + i * 44} H 510 M 570,${580 + i * 44} H 970`} stroke="#c9d6e4" strokeWidth={1.4} opacity={0.6} />)}
		{children}
		{sx > -0.999 && <g transform={`translate(540,0) scale(${sx},1) translate(-540,0)`}>
			<rect x={540} y={486} width={470} height={988} rx={14} fill={sx > 0 ? '#7a3e24' : '#e8d8b8'} stroke="#3a1e0e" strokeWidth={3} />
			{sx > 0 && <g><rect x={600} y={560} width={350} height={850} rx={10} fill="none" stroke="#c99a5c" strokeWidth={4} opacity={0.7} /><circle cx={775} cy={985} r={60} fill="none" stroke="#c99a5c" strokeWidth={4} opacity={0.7} /></g>}
		</g>}
		<circle cx={540} cy={980} r={600} fill="url(#rWarm)" opacity={0.12 + 0.03 * wave(t, 0.4)} />
	</g>);
};
const WRITE_L = Array.from({length: 7}, (_, i) => `M 480,${620 + i * 88} c -30,-10 -50,12 -80,2 c -30,-10 -50,10 -80,0 c -30,-12 -50,12 -80,2 c -30,-10 -50,10 -80,0 c -20,-6 -30,6 -50,0`);
const C1: React.FC = () => { // stories that make us laugh… and cry
	const t = useT();
	const open = ez(t, 0, 1.0, 0, 1);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(lerp(540, 640, ez(t, 0.8, 3.5, 0, 1)), lerp(1000, 960, open), lerp(1.1, 1.35, ez(t, 0, 3.5, 0, 1)))}>
		<Notebook t={t} open={open}>
			{WRITE_L.map((d, i) => <Ink key={i} d={d} k={ez(t, 0.9 + i * 0.32, 1.25 + i * 0.32, 0, 1)} w={3.5} len={460} />)}
			{/* a laughing face */}
			<Ink d="M 770,780 m -110,0 a 110,110 0 1 0 220,0 a 110,110 0 1 0 -220,0" k={ez(t, 1.0, 1.5, 0, 1)} len={700} />
			<Ink d="M 715,760 q 18,-22 36,0 M 790,760 q 18,-22 36,0" k={ez(t, 1.4, 1.7, 0, 1)} len={120} />
			<Ink d="M 710,810 q 60,70 120,0 z" k={ez(t, 1.6, 2.0, 0, 1)} len={300} />
			<g opacity={ez(t, 1.9, 2.2, 0, 1)} fill="#f2b8a8"><circle cx={700} cy={800} r={14} /><circle cx={840} cy={800} r={14} /></g>
			{/* a crying face */}
			<Ink d="M 770,1160 m -110,0 a 110,110 0 1 0 220,0 a 110,110 0 1 0 -220,0" k={ez(t, 2.0, 2.5, 0, 1)} len={700} />
			<Ink d="M 712,1120 l 34,12 M 828,1120 l -34,12 M 722,1150 q 14,10 28,0 M 792,1150 q 14,10 28,0 M 730,1225 q 40,-34 80,0" k={ez(t, 2.4, 2.9, 0, 1)} len={420} />
			<g opacity={ez(t, 2.9, 3.1, 0, 1)}><ellipse cx={734} cy={1168 + 30 * ((t * 0.7) % 1)} rx={8} ry={12} fill="#8fc0e0" opacity={0.9} /></g>
		</Notebook>
	</Stage></Mood></Fade>);
};
const C2: React.FC = () => { // stories that taught us lessons — the drawing comes alive
	const t = useT();
	const sketch = ez(t, 0, 1.0, 0, 1), alive = ez(t, 1.2, 2.0, 0, 1);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(770, 1000, 1.7)}>
		<Notebook t={t} open={1}>
			{WRITE_L.map((d, i) => <Ink key={i} d={d} k={1} w={3.5} len={460} />)}
			<Ink d="M 620,1240 C 700,1200 860,1200 940,1240 M 640,1260 C 720,1240 840,1240 920,1262" k={sketch} w={4} len={700} />
			<g opacity={Math.min(1, sketch * 1.4)}>
				<g style={{filter: `grayscale(${1 - alive}) contrast(${lerp(1.8, 1, alive)}) brightness(${lerp(1.25, 1, alive)})`}} opacity={lerp(0.7, 1, alive)}>
					<Mimo x={lerp(770, 800, ez(t, 1.8, 2.4, 0, 1))} y={1236 - Math.sin(ez(t, 1.8, 2.4, 0, 1) * Math.PI) * 40} scale={0.7} pose={{t, age: 1, hold: alive > 0.5 ? 1 : 0.3, nibble: alive > 0.9 ? 1 : 0, food: alive > 0.9 ? 'walnut' : null, headTurn: -8 * alive, ear: alive, tailFlick: alive}} />
				</g>
			</g>
			<g opacity={alive}>{Array.from({length: 10}, (_, i) => <circle key={i} cx={680 + rnd(i, 1) * 200} cy={1000 + rnd(i, 2) * 220 - t * 30} r={3 + 3 * rnd(i, 3)} fill="#ffe2a8" opacity={0.7} />)}</g>
		</Notebook>
	</Stage></Mood></Fade>);
};
const C3: React.FC = () => { // your story, ordinary to you, can touch another heart and change how they see life
	const t = useT();
	const draw = ez(t, 0, 1.2, 0, 1);
	const heart = ez(t, 1.4, 3.4, 0, 1);
	const smile = ez(t, 3.2, 4.0, 0, 1);
	const bloom = ez(t, 4.3, 6.0, 0, 1);
	const hx = lerp(310, 770, heart), hy = lerp(900, 880, heart) - Math.sin(heart * Math.PI) * 220;
	return (<Fade><Mood mood={bloom > 0.5 ? 'happy' : 'warm'}><Stage cam={camOn(lerp(640, 540, ez(t, 0, 6, 0, 1)), 980, lerp(1.35, 1.1, ez(t, 0, 6, 0, 1)))}>
		<Notebook t={t} open={1}>
			{WRITE_L.map((d, i) => <Ink key={i} d={d} k={draw * 1.4 - i * 0.06} w={3.5} len={460} />)}
			<g style={{filter: `grayscale(${1 - bloom * 0.9})`}}>
				<g opacity={Math.min(1, draw * 1.3)} style={{filter: bloom < 0.05 ? 'url(#rSketch)' : 'none'}}>
					<Bust who="sister" x={770} y={1180} scale={0.62} t={t} smile={lerp(0.05, 1, smile)} browIn={lerp(5, 0, smile)} gx={-4} gy={lerp(4, -3, smile)} tilt={lerp(-2, 6, smile)} />
				</g>
			</g>
			{/* watercolor bloom across both pages */}
			{bloom > 0 && <g opacity={0.5}>{[[300, 800, '#f2c38a'], [760, 860, '#e89a96'], [420, 1200, '#9cc47e'], [820, 1260, '#9fc8e8']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={420 * ez(bloom, i * 0.12, 0.7 + i * 0.1, 0, 1)} fill={c as string} opacity={0.45} filter="url(#sB30)" style={{mixBlendMode: 'multiply'}} />)}</g>}
			{/* a little heart of light travels from the written story to the girl */}
			{heart > 0 && heart < 1 && <g transform={`translate(${hx},${hy}) scale(${1 + 0.15 * wave(t, 2)})`}><circle r={60} fill="url(#rWarm)" /><path d="M 0,18 C -30,-6 -30,-30 -12,-32 C -4,-33 0,-26 0,-22 C 0,-26 4,-33 12,-32 C 30,-30 30,-6 0,18 Z" fill="#e8605a" stroke="#fff" strokeWidth={2} /></g>}
			{heart >= 1 && <circle cx={770} cy={960} r={180 + 30 * wave(t, 1)} fill="url(#rWarm)" opacity={0.5 * (1 - bloom * 0.5)} />}
		</Notebook>
	</Stage></Mood></Fade>);
};

/* ===== D · 24.58–39.28 Hind at her desk; a message becomes a story ===== */
const Desk: React.FC<{t: number; buzz?: number; phoneOnDesk?: boolean; glow?: number}> = ({t, buzz = 0, phoneOnDesk = true, glow = 0}) => (
	<g>
		<rect x={-200} y={1400} width={1500} height={700} fill="url(#rDesk)" />
		<path d="M -200,1400 H 1300" stroke="#3a1e0e" strokeWidth={6} />
		{/* monitor with the Mimo stories */}
		<rect x={650} y={760} width={420} height={300} rx={14} fill="#2a2420" />
		<rect x={666} y={776} width={388} height={240} fill="#f6e8cc" />
		<clipPath id="monClip"><rect x={666} y={776} width={388} height={240} /></clipPath>
		<g clipPath="url(#monClip)">
			<g transform="translate(666,776) scale(0.36)"><RoomWide /><House x={820} y={560} /><Mimo x={690} y={555} scale={0.82} pose={{t, age: 1, hold: 0.3, headTurn: 6 * Math.sin(t), ear: 1, tailFlick: 0.6}} /></g>
			{[0, 1, 2].map((i) => <g key={i} transform={`translate(${680 + i * 124},950)`}><rect width={112} height={56} rx={4} fill={['#d9a06a', '#9fb4cc', '#9cc47e'][i]} stroke="#fff" strokeWidth={3} /><g transform="translate(56,52) scale(0.16)"><Mimo x={0} y={0} pose={{t: t + i, age: 1, hold: 0.3}} /></g></g>)}
		</g>
		<rect x={840} y={1060} width={40} height={120} fill="#3a322c" /><rect x={780} y={1180} width={160} height={20} rx={8} fill="#3a322c" />
		<path d="M 820,1400 L 860,1220 L 1000,1220 L 1040,1400 Z" fill="none" />
		{/* sketches, pencils, a cup */}
		<g transform="translate(120,1430) rotate(-6)"><rect width={260} height={180} fill="#fbf3e1" stroke="#c9b08a" strokeWidth={2} /><Ink d="M 40,120 C 60,60 120,40 160,80 C 190,110 220,90 230,60" k={1} w={3} /></g>
		<g transform="translate(450,1460) rotate(18)"><rect width={180} height={14} rx={6} fill="#e8b84a" /><path d="M 180,0 L 206,7 L 180,14 Z" fill="#f2d6a8" /></g>
		<g transform="translate(980,1300)"><path d="M -40,0 L -34,90 C -30,104 30,104 34,90 L 40,0 Z" fill="#b5502c" stroke="#7a2e18" strokeWidth={2} /><path d={`M -10,-10 q 8,${-20 - 4 * wave(t, 0.7)} 0,-40`} stroke="#fff" strokeWidth={3} opacity={0.4} fill="none" /></g>
		{phoneOnDesk && <g transform={`translate(${620 + buzz * 4 * Math.sin(t * 90)},1480) rotate(-8)`}><rect x={-60} y={-24} width={120} height={200} rx={16} fill="#22262c" /><rect x={-50} y={-14} width={100} height={180} rx={10} fill={glow > 0 ? '#ffe9c4' : '#3a4048'} opacity={0.9} /><circle cx={0} cy={60} r={140} fill="url(#rWarm)" opacity={0.5 * glow} /></g>}
	</g>
);
const Room: React.FC<{t: number}> = ({t}) => (
	<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} evening={0.55} teaTable={false} sofa={false} /></g>
);
const D1: React.FC = () => { // in my previous videos I shared my stories and memories
	const t = useT();
	return (<Fade><Mood mood="warm"><Stage cam={camOn(lerp(640, 600, ez(t, 0, 4.7, 0, 1)), 1050, lerp(1.05, 1.18, ez(t, 0, 4.7, 0, 1)))}>
		<Room t={t} />
		<Hind34 x={380} y={1460} s={1.3} P={{t, gx: 7, gy: 3, smile: 0.55 + 0.25 * ez(t, 2, 3, 0, 1), happyEyes: 0.3 * ez(t, 2.4, 3, 0, 1), headTilt: 3 + 2 * Math.sin(t * 0.8), blink: blinkAt(t), near: [-4, -60, 0], nearHand: 'relaxed', far: F_REST}} />
		<Desk t={t} />
	</Stage></Mood></Fade>);
};
const D2: React.FC = () => { // but this time I want to hear yours — the phone lights up
	const t = useT();
	if (t < 1.2) return (<Fade><Mood mood="warm"><Stage cam={camOn(620, 1520, 2.4)}>
		<Room t={t} /><Desk t={t} buzz={t > 0.15 && t < 1.0 ? 1 : 0} glow={1} />
	</Stage></Mood></Fade>);
	const near: A3 = [-8, -112, 0];
	const L = H34(420, 1380, 1.4);
	const ph = L(handPoint('near', near, 50));
	return (<Mood mood="warm"><Stage cam={camOn(600, 860, 1.25)}>
		<Room t={t} />
		<Hind34 x={420} y={1380} s={1.4} P={{t, gx: 3, gy: 7, smile: lerp(0.3, 0.85, ez(t, 1.6, 2.4, 0, 1)), browUp: 4 * ez(t, 1.3, 1.6, 0, 1), headTilt: 4, blink: blinkAt(t), near, nearHand: 'relaxed', far: F_REST}} />
		<g transform={`translate(${ph[0] + 26},${ph[1] - 70}) rotate(-14)`}><rect x={-46} y={-80} width={92} height={160} rx={14} fill="#22262c" /><rect x={-39} y={-72} width={78} height={144} rx={9} fill="#ffe9c4" /></g>
		<circle cx={ph[0] + 26} cy={ph[1] - 120} r={260} fill="url(#rWarm)" opacity={0.35} />
	</Stage></Mood>);
};
const Bubble: React.FC<{y: number; k: number; text: string; me?: boolean; w: number}> = ({y, k, text, me, w}) => (
	<g opacity={k} transform={`translate(0,${(1 - k) * 30})`}>
		<rect x={me ? 280 : 800 - w} y={y} width={w} height={86} rx={36} fill={me ? '#f2e2c4' : '#d9a06a'} />
		<text x={me ? 280 + w / 2 : 800 - w / 2} y={y + 56} textAnchor="middle" direction="rtl" fontFamily="Tajawal" fontWeight={700} fontSize={36} fill={me ? '#5a3a22' : '#fff'}>{text}</text>
	</g>
);
const D3: React.FC = () => { // send me your real stories in a private message
	const t = useT();
	return (<Fade><Mood mood="warm"><Stage cam={camOn(540, 960, lerp(1.0, 1.06, ez(t, 0, 3, 0, 1)))}>
		<rect x={-100} y={-100} width={1300} height={2200} fill="#4a2c18" />
		<circle cx={540} cy={960} r={700} fill="url(#rWarm)" opacity={0.35} />
		<g transform={`translate(0,${6 * wave(t, 0.4)})`}>
			<rect x={230} y={300} width={620} height={1320} rx={70} fill="#1e2226" />
			<rect x={252} y={322} width={576} height={1276} rx={52} fill="#fbf3e1" />
			<rect x={252} y={322} width={576} height={150} rx={52} fill="#e8d6b4" />
			<circle cx={730} cy={398} r={40} fill="#d9a06a" /><path d="M 712,410 l 18,-14 18,14 v 18 h -36 z" fill="#fff" opacity={0.8} />
			<rect x={420} y={384} width={240} height={26} rx={13} fill="#c9b08a" opacity={0.7} />
			<Bubble y={560} k={ez(t, 0.1, 0.5, 0, 1)} text="مرحبا هند" w={260} />
			<Bubble y={680} k={ez(t, 0.9, 1.3, 0, 1)} text="عندي قصة صارت وياي" w={420} />
			<Bubble y={800} k={ez(t, 1.7, 2.1, 0, 1)} text="وحابة أشاركها وياج" w={400} />
			<g opacity={ez(t, 2.3, 2.6, 0, 1)}>{[0, 1, 2].map((i) => <circle key={i} cx={720 - i * 30} cy={960} r={9} fill="#d9a06a" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t * 8 - i))} />)}</g>
		</g>
	</Stage></Mood></Fade>);
};
const D4: React.FC = () => { // and I'll turn the ones I choose into animated videos
	const t = useT();
	const fly = ez(t, 0, 1.4, 0, 1);
	const form = ez(t, 1.3, 2.0, 0, 1);
	const color = ez(t, 2.0, 2.8, 0, 1);
	const world = ez(t, 2.4, 3.6, 0, 1);
	const tgt = outline(540, 1160, 1.3);
	return (<Fade><Mood mood="happy"><AbsoluteFill>
		<Stage cam={camOn(540, 960, 1)}>
			<rect x={-100} y={-100} width={1300} height={2200} fill="#4a2c18" />
			<circle cx={540} cy={960} r={700} fill="url(#rWarm)" opacity={0.35} />
			<clipPath id="worldClip"><circle cx={540} cy={1000} r={1400 * world} /></clipPath>
			<g clipPath="url(#worldClip)"><SpringTree t={t} branchY={1000} /></g>
			{/* letters → light → a character */}
			{Array.from({length: 120}, (_, i) => {
				const p = tgt[i % tgt.length];
				const sx = 360 + rnd(i, 1) * 380, sy = 600 + rnd(i, 2) * 260;
				const k = ez(fly, rnd(i, 3) * 0.3, 0.7 + rnd(i, 3) * 0.3, 0, 1);
				const x = lerp(sx, p[0] + (rnd(i, 4) - 0.5) * 18, k) + Math.sin(k * Math.PI) * 120 * (rnd(i, 5) - 0.5);
				const y = lerp(sy, p[1] + (rnd(i, 6) - 0.5) * 18, k) - Math.sin(k * Math.PI) * 80;
				return <circle key={i} cx={x} cy={y} r={3 + 3 * rnd(i, 7)} fill="#fff1c4" opacity={(1 - form * 0.9) * 0.95} />;
			})}
			{fly < 0.4 && <text x={540} y={760} textAnchor="middle" direction="rtl" fontFamily="Tajawal" fontWeight={700} fontSize={46} fill="#fff1c4" opacity={1 - fly * 2.5}>عندي قصة صارت وياي</text>}
			<path d={ptsD(tgt)} fill="none" stroke="#fff1c4" strokeWidth={5} opacity={form * (1 - color)} />
			<defs><linearGradient id="d4g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.62" stopColor="#fff" /><stop offset="0.9" stopColor="#000" /></linearGradient><mask id="d4m"><rect x={0} y={650} width={1080} height={800} fill="url(#d4g)" /></mask></defs>
			<g mask="url(#d4m)" opacity={form} style={{filter: `grayscale(${1 - color}) contrast(${lerp(1.6, 1, color)})`}}>
				<Bust who="sister" x={540} y={1180} scale={0.9} t={t} smile={lerp(0.3, 1, color)} mouthO={0.2 * color * Math.abs(Math.sin(t * 4))} gx={-2 + 4 * Math.sin(t * 0.8)} gy={-3} tilt={4 * Math.sin(t * 1.2)} />
			</g>
			{world > 0.5 && <Mimo x={820} y={1034} scale={0.5} flip pose={{t, age: 1, hold: 0.3, ear: 1, tailFlick: 0.8, headTurn: 8}} />}
		</Stage>
	</AbsoluteFill></Mood></Fade>);
};

/* ===== E · 39.28–51.30 the blank glowing book, a pencil, an unknown storyteller ===== */
const Pencil: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x},${y}) rotate(-35)`}>
		<path d="M 0,0 L 24,-14 L 24,14 Z" fill="#f2d6a8" stroke="#8a6a40" strokeWidth={1.5} /><path d="M 0,0 L 8,-4.6 L 8,4.6 Z" fill="#3a2a1e" />
		<rect x={24} y={-14} width={300} height={28} fill="#e8b84a" stroke="#9a7020" strokeWidth={1.5} />
		<rect x={324} y={-14} width={26} height={28} fill="#c0c0c0" /><rect x={350} y={-14} width={30} height={28} rx={8} fill="#e88a8a" />
	</g>
);
const E: React.FC = () => {
	const t = useT();
	const pts = outline(540, 1020, 1.25);
	const dk = ez(t, 0.4, 4.2, 0, 1);
	const n = Math.max(1, Math.floor(dk * (pts.length - 1)));
	const tip = pts[n];
	const fill = ez(t, 4.6, 6.2, 0, 1);
	const scene = ez(t, 5.6, 8.6, 0, 1);
	const push = ez(t, 9.2, 12.0, 0, 1);
	const br = 1 + 0.012 * Math.sin(t * 2.2) * fill;
	return (<Fade><Mood mood="warm"><Stage cam={camOn(540, lerp(1000, 900, push), lerp(1.0, 1.75, push))}>
		<rect x={-300} y={-300} width={1700} height={2600} fill="#3a2414" />
		<circle cx={540} cy={980} r={900} fill="url(#rWarm)" opacity={0.25 + 0.08 * wave(t, 0.3)} />
		<rect x={40} y={420} width={1000} height={1180} rx={16} fill="#5a2e1a" />
		<rect x={60} y={440} width={480} height={1140} fill="url(#rPaper)" /><rect x={540} y={440} width={480} height={1140} fill="url(#rPaper)" />
		<path d="M 540,440 V 1580" stroke="#b89a6e" strokeWidth={3} />
		<rect x={60} y={440} width={960} height={1140} fill="#fff6dc" opacity={0.35 + 0.1 * wave(t, 0.5)} />
		<circle cx={540} cy={1000} r={520} fill="url(#rWarm)" opacity={0.45} />
		{/* a little world sketched around the unknown figure */}
		<g opacity={scene}>
			<Ink d="M 120,1440 C 300,1400 760,1410 960,1440" k={scene * 1.5} w={4} len={900} />
			<Ink d="M 160,1440 V 1250 L 250,1170 L 340,1250 V 1440 M 220,1440 V 1350 H 280 V 1440" k={scene * 1.5 - 0.2} w={4} len={900} />
			<Ink d="M 880,1440 V 1250 M 880,1300 C 800,1260 790,1160 860,1130 C 870,1060 960,1060 970,1130 C 1040,1170 1010,1270 940,1280" k={scene * 1.5 - 0.35} w={4} len={900} />
			<g opacity={ez(scene, 0.6, 1, 0, 1) * 0.5}><circle cx={250} cy={1300} r={120} fill="#f2c38a" filter="url(#sB30)" /><circle cx={900} cy={1190} r={130} fill="#9cc47e" filter="url(#sB30)" /><circle cx={540} cy={640} r={120} fill="#ffe2a0" filter="url(#sB30)" /></g>
		</g>
		{/* the outline drawn by the pencil; identity unknown */}
		<path d={ptsD(pts.slice(0, n + 1))} fill="none" stroke="#4a2c18" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
		<g transform={`translate(540,1020) scale(${br}) translate(-540,-1020)`} opacity={fill}>
			<defs><radialGradient id="eSil" cx="0.5" cy="0.3" r="0.7"><stop offset="0" stopColor="#ffe9b8" /><stop offset="0.6" stopColor="#e8a868" /><stop offset="1" stopColor="#b8703e" /></radialGradient></defs>
			<path d={ptsD(pts) + ' Z'} fill="url(#eSil)" stroke="#4a2c18" strokeWidth={6} />
			<circle cx={540} cy={1020 - 150 * 1.25} r={60} fill="#fff6dc" opacity={0.45 + 0.15 * wave(t, 0.7)} filter="url(#sB12)" />
		</g>
		{dk < 1 && <Pencil x={tip[0]} y={tip[1]} />}
		{dk >= 1 && <g opacity={1 - ez(t, 4.2, 4.8, 0, 1)}><Pencil x={lerp(tip[0], 900, ez(t, 4.2, 4.8, 0, 1))} y={lerp(tip[1], 600, ez(t, 4.2, 4.8, 0, 1))} /></g>}
		{Array.from({length: 18}, (_, i) => <circle key={i} cx={300 + rnd(i, 1) * 480} cy={((rnd(i, 2) * 900 - t * 50) % 900 + 900) % 900 + 520} r={2 + 3 * rnd(i, 3)} fill="#fff1c4" opacity={0.5 * fill} />)}
	</Stage></Mood></Fade>);
};

/* ===== F · 51.30–57.00 end card ===== */
const Envelope: React.FC<{t: number}> = ({t}) => {
	const bob = 10 * Math.sin(t * 2.2);
	const hk = (t * 0.6) % 1;
	return (<g transform={`translate(540,${640 + bob})`}>
		<circle r={170} fill="url(#rWarm)" opacity={0.45} />
		<rect x={-120} y={-80} width={240} height={160} rx={16} fill="#fbf3e1" stroke="#c99a5c" strokeWidth={4} />
		<path d="M -120,-72 L 0,20 L 120,-72" fill="none" stroke="#c99a5c" strokeWidth={4} strokeLinejoin="round" />
		<g transform={`translate(${14 * Math.sin(hk * 6)},${-40 - 160 * hk}) scale(${0.8 + 0.4 * hk})`} opacity={1 - hk}>
			<path d="M 0,18 C -30,-6 -30,-30 -12,-32 C -4,-33 0,-26 0,-22 C 0,-26 4,-33 12,-32 C 30,-30 30,-6 0,18 Z" fill="#e8605a" />
		</g>
		<path d="M 0,40 C -26,20 -26,0 -10,-2 C -3,-3 0,4 0,7 C 0,4 3,-3 10,-2 C 26,0 26,20 0,40 Z" fill="#e8605a" transform="translate(0,6)" />
	</g>);
};
const CARD: Record<Look, {bg: string; glow: string; title: string; tf: string; tsize: number; tshadow: string; l2: string; f2: string; l3: string; line: string; env: string}> = {
	base: {bg: 'radial-gradient(ellipse at 50% 40%, #6a3e22 0%, #3a2214 55%, #1e120a 100%)', glow: '#ffcf86', title: '#ffe2a8', tf: 'Aref Ruqaa', tsize: 92, tshadow: '0 4px 30px rgba(255,180,90,0.45)', l2: '#fbf3e1', f2: 'Tajawal', l3: '#f2c38a', line: '#c99a5c', env: 'none'},
	ink: {bg: 'radial-gradient(ellipse at 50% 45%, #fbf3e1 0%, #efe0c2 60%, #d9c49a 100%)', glow: '#c9a46a', title: '#3a2414', tf: 'Amiri', tsize: 96, tshadow: 'none', l2: '#5a3a22', f2: 'Tajawal', l3: '#8a5a34', line: '#8a5a34', env: 'sepia(0.6)'},
	paper: {bg: 'linear-gradient(180deg, #d9744a 0%, #c45a36 55%, #9a3e24 100%)', glow: '#ffd9a8', title: '#fff6e6', tf: 'Alexandria', tsize: 84, tshadow: '0 6px 0 rgba(90,30,10,0.45)', l2: '#fff6e6', f2: 'Alexandria', l3: '#ffe0b8', line: '#fff6e6', env: 'none'},
	dream: {bg: 'radial-gradient(ellipse at 50% 35%, #3a4a8a 0%, #1e2450 50%, #0c0f26 100%)', glow: '#bcd0ff', title: '#e8eeff', tf: 'Aref Ruqaa', tsize: 92, tshadow: '0 0 30px rgba(160,190,255,0.85), 0 0 60px rgba(120,140,255,0.5)', l2: '#e8eeff', f2: 'Tajawal', l3: '#b8c8ff', line: '#9fb4ff', env: 'hue-rotate(185deg) saturate(0.7) brightness(1.1)'},
};
const F: React.FC = () => {
	const look = React.useContext(LookCtx); const C = CARD[look];
	const t = useT();
	const l1 = ez(t, 0.2, 1.2, 0, 1), l2 = ez(t, 2.2, 3.0, 0, 1), l3 = ez(t, 3.0, 3.8, 0, 1);
	const out = ez(t, 5.2, 5.7, 0, 1);
	return (<AbsoluteFill>
		<Fade d={10}><AbsoluteFill style={{background: C.bg}}>
			<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
				<Defs /><SetDefs />
				<defs><radialGradient id="rWarm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb860" stopOpacity={0} /></radialGradient></defs>
				{Array.from({length: 26}, (_, i) => <circle key={i} cx={rnd(i, 1) * 1080} cy={((rnd(i, 2) * 1920 - t * (20 + 30 * rnd(i, 4))) % 1920 + 1920) % 1920} r={(look === 'dream' ? 3 : 8) + (look === 'dream' ? 6 : 26) * rnd(i, 3)} fill={C.glow} opacity={(look === 'dream' ? 0.3 : 0.08) + 0.08 * wave(t, 0.3 + rnd(i, 5), i)} filter="url(#sB12)" />)}
				<g style={{filter: C.env}}><Envelope t={t} /></g>
			</svg>
			<div dir="rtl" style={{position: 'absolute', top: 900, width: 1080, textAlign: 'center', fontFamily: C.tf, fontWeight: 700, fontSize: C.tsize, lineHeight: 1.45, color: C.title, textShadow: C.tshadow, opacity: l1, transform: `translateY(${(1 - l1) * 30}px)`, padding: '0 60px', boxSizing: 'border-box'}}>يمكن القصة الجاية<br />تكون قصتك</div>
			<div dir="rtl" style={{position: 'absolute', top: 1290, width: 1080, textAlign: 'center', fontFamily: C.f2, fontWeight: 700, fontSize: 50, color: C.l2, opacity: l2, transform: `translateY(${(1 - l2) * 24}px)`}}>أرسل قصتك الحقيقية برسالة خاصة</div>
			<div style={{position: 'absolute', top: 1378, width: 1080, height: 4, display: 'flex', justifyContent: 'center', opacity: l2}}><div style={{width: 420 * l2, height: 3, background: `linear-gradient(90deg, transparent, ${C.line}, transparent)`}} /></div>
			<div dir="rtl" style={{position: 'absolute', top: 1420, width: 1080, textAlign: 'center', fontFamily: C.f2, fontWeight: look === 'paper' ? 500 : 400, fontSize: 46, color: C.l3, opacity: l3, transform: `translateY(${(1 - l3) * 24}px)`}}>قصصكم… نحوّلها إلى أنيميشن.</div>
		</AbsoluteFill></Fade>
		<AbsoluteFill style={{background: '#000', opacity: out}} />
	</AbsoluteFill>);
};

/* fonts (local woff2 files, Arabic subsets) */
const FONTS = [
	['Aref Ruqaa', 'fonts/aref-ruqaa-arabic-700-normal.woff2', '700'],
	['Tajawal', 'fonts/tajawal-arabic-700-normal.woff2', '700'],
	['Tajawal', 'fonts/tajawal-arabic-400-normal.woff2', '400'],
	['Amiri', 'fonts/amiri-arabic-700-normal.woff2', '700'],
	['Alexandria', 'fonts/alexandria-arabic-wght-normal.woff2', '100 900'],
];
const useFonts = () => {
	const [handle] = useState(() => delayRender('fonts'));
	React.useEffect(() => {
		Promise.all(FONTS.map(([fam, src, w]) => {const f = new FontFace(fam, `url(${staticFile(src)})`, {weight: w}); return f.load().then((ff) => {document.fonts.add(ff);});}))
			.then(() => continueRender(handle)).catch(() => continueRender(handle));
	}, [handle]);
};

const SCENES: [React.FC, number, number][] = [
	[A, 0, 4.76],
	[B1, 4.76, 6.30], [B2, 6.30, 7.80], [B3, 7.80, 9.40], [B4, 9.40, 10.90], [B5, 10.90, 12.36],
	[C1, 12.36, 15.86], [C2, 15.86, 18.50], [C3, 18.50, 24.58],
	[D1, 24.58, 29.28], [D2, 29.28, 32.34], [D3, 32.34, 35.34], [D4, 35.34, 39.28],
	[E, 39.28, 51.30], [F, 51.30, 57.0],
];
export const REEL_FRAMES = 1710; // 57 s × 30

/* whole-film looks: each one restyles every drawing through an SVG filter, plus its own overlays */
const LookFilters: React.FC = () => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<defs>
			{/* ink & watercolour: ink outlines (edge detection) over a soft, paler colour wash, on rough paper */}
			<filter id="lkInk" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
				<feColorMatrix in="SourceGraphic" type="saturate" values="0.62" result="desat" />
				<feGaussianBlur in="desat" stdDeviation="2.2" result="wash0" />
				<feComponentTransfer in="wash0" result="wash"><feFuncR type="linear" slope="0.78" intercept="0.24" /><feFuncG type="linear" slope="0.78" intercept="0.22" /><feFuncB type="linear" slope="0.75" intercept="0.18" /></feComponentTransfer>
				<feColorMatrix in="SourceGraphic" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0" result="gray" />
				<feConvolveMatrix in="gray" order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" result="edge" />
				<feComponentTransfer in="edge" result="lines"><feFuncR type="linear" slope="-5" intercept="1" /><feFuncG type="linear" slope="-5.2" intercept="1" /><feFuncB type="linear" slope="-5.6" intercept="1" /></feComponentTransfer>
				<feBlend in="wash" in2="lines" mode="multiply" result="drawn" />
				<feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves="3" seed="4" result="noise" />
				<feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.9  0 0 0 0 0.78  0 0 0 0.55 0.45" result="paper" />
				<feBlend in="drawn" in2="paper" mode="multiply" />
			</filter>
			{/* paper cut: flattened shapes, few bold colour levels, a crisp cut edge */}
			<filter id="lkPaper" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
				<feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="soft" />
				<feColorMatrix in="soft" type="saturate" values="1.35" result="sat" />
				<feComponentTransfer in="sat" result="post"><feFuncR type="discrete" tableValues="0.12 0.35 0.58 0.78 0.94 1" /><feFuncG type="discrete" tableValues="0.1 0.3 0.5 0.7 0.88 0.98" /><feFuncB type="discrete" tableValues="0.1 0.26 0.44 0.62 0.82 0.95" /></feComponentTransfer>
				<feColorMatrix in="post" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0" result="pg" />
				<feConvolveMatrix in="pg" order="3" kernelMatrix="-1 -1 0 -1 3 0 0 0 0" preserveAlpha="true" result="cut" />
				<feComponentTransfer in="cut" result="shade"><feFuncR type="linear" slope="-1.6" intercept="1" /><feFuncG type="linear" slope="-1.7" intercept="1" /><feFuncB type="linear" slope="-1.8" intercept="1" /></feComponentTransfer>
				<feBlend in="post" in2="shade" mode="multiply" result="cutout" />
				<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="fib" />
				<feColorMatrix in="fib" type="matrix" values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.92  0 0 0 0.25 0.75" result="fiber" />
				<feBlend in="cutout" in2="fiber" mode="multiply" />
			</filter>
			{/* moonlit dream: blue-violet night grade with a soft bloom on the lights */}
			<filter id="lkDream" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
				<feColorMatrix in="SourceGraphic" type="matrix" values="0.46 0.12 0.03 0 0  0.06 0.5 0.1 0 0  0.1 0.18 0.72 0 0.05  0 0 0 1 0" result="night" />
				<feComponentTransfer in="SourceGraphic" result="hi"><feFuncR type="linear" slope="4" intercept="-3.3" /><feFuncG type="linear" slope="4" intercept="-3.3" /><feFuncB type="linear" slope="4" intercept="-3.1" /></feComponentTransfer>
				<feGaussianBlur in="hi" stdDeviation="14" result="bloom0" />
				<feColorMatrix in="bloom0" type="matrix" values="0.45 0 0 0 0  0 0.5 0 0 0  0 0 0.65 0 0  0 0 0 1 0" result="bloom" />
				<feBlend in="night" in2="bloom" mode="screen" />
			</filter>
		</defs>
	</svg>
);
const FILTER: Record<Look, string> = {base: 'none', ink: 'url(#lkInk)', paper: 'url(#lkPaper)', dream: 'url(#lkDream)'};
const DreamSky: React.FC = () => {
	const t = useT();
	return (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', mixBlendMode: 'screen'}}>
		<defs><radialGradient id="dmG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#dfe8ff" stopOpacity={0.9} /><stop offset="1" stopColor="#9fb4ff" stopOpacity={0} /></radialGradient></defs>
		{Array.from({length: 46}, (_, i) => {const x = rnd(i, 11) * 1080, y = ((rnd(i, 12) * 1920 - t * (14 + 30 * rnd(i, 13))) % 1920 + 1920) % 1920; return <circle key={i} cx={x + 20 * Math.sin(t * 0.5 + i)} cy={y} r={3 + 9 * rnd(i, 14)} fill="url(#dmG)" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * (0.6 + rnd(i, 15)) + i))} />;})}
	</svg>);
};
const LookOverlay: React.FC<{look: Look}> = ({look}) => {
	if (look === 'ink') return <AbsoluteFill style={{boxShadow: 'inset 0 0 180px 40px rgba(120,80,30,0.35)'}} />;
	if (look === 'paper') return <AbsoluteFill style={{boxShadow: 'inset 0 0 0 18px #f4ead6, inset 0 0 60px 30px rgba(60,20,0,0.25)'}} />;
	if (look === 'dream') return <AbsoluteFill><DreamSky /><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(8,10,30,0.55) 100%)'}} /></AbsoluteFill>;
	return null;
};

export const StoryReel: React.FC<{look?: Look}> = ({look = 'base'}) => {
	useFonts();
	const last = SCENES.length - 1;
	return (<LookCtx.Provider value={look}><AbsoluteFill style={{background: '#1a120c'}}>
		<LookFilters />
		<AbsoluteFill style={{filter: FILTER[look]}}>
			{SCENES.slice(0, last).map(([Comp, a, b], i) => (
				<Sequence key={i} from={S_(a)} durationInFrames={Math.min(REEL_FRAMES, S_(b)) - S_(a) + 6}>
					<Comp />
				</Sequence>
			))}
		</AbsoluteFill>
		<Sequence from={0} durationInFrames={S_(SCENES[last][1]) + 6}><LookOverlay look={look} /></Sequence>
		<Sequence from={S_(SCENES[last][1])} durationInFrames={REEL_FRAMES - S_(SCENES[last][1])}>{React.createElement(SCENES[last][0])}</Sequence>
		<Img src={staticFile('grain.png')} style={{position: 'absolute', width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: look === 'paper' ? 0.2 : 0.12}} />
	</AbsoluteFill></LookCtx.Provider>);
};

/* ================= SHORT CUT (≈26 s): the invitation first, captions throughout ================= */
const TS: React.FC<{k?: number; o?: number; children: React.ReactNode}> = ({k = 1, o = 0, children}) => <TimeCtx.Provider value={{k, o}}>{children}</TimeCtx.Provider>;
const Hook: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / FPS;
	return (<AbsoluteFill>
		{t < 1.75 ? <TS k={1.6} o={0.55}><D3 /></TS> : <Sequence from={S_(1.7)}><TS><D4 /></TS></Sequence>}
	</AbsoluteFill>);
};
const CAPS: [number, number, string][] = [
	[0.15, 1.92, 'أرسلوا لي قصصكم الحقيقية'], [1.92, 2.94, 'برسالة على الخاص'], [2.94, 4.82, 'وأنا راح أختار منها قصص'], [4.82, 7.05, 'وأحوّلها إلى فيديوهات أنيميشن'],
	[7.35, 9.55, 'ويمكن قصة إنت تشوفها عادية'], [9.55, 11.41, 'تلمس قلب إنسان ثاني'], [11.41, 13.15, 'وتغيّر نظرته للحياة'],
	[13.45, 15.92, 'وإذا ما تحبون تذكرون أساميكم… عادي'], [15.92, 17.87, 'نگدر نحچي القصة بدون أسماء'],
	[18.17, 20.7, 'لأن يمكن الحكاية الجاية اللي راح أحچيها…'],
];
const Captions: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const c = CAPS.find(([a, b]) => t >= a && t < b);
	if (!c) return null;
	const k = Math.min(1, (t - c[0]) * 8);
	return (<div dir="rtl" style={{position: 'absolute', top: 1500, width: 1080, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
		<div style={{maxWidth: 940, padding: '18px 38px', borderRadius: 28, background: 'rgba(30,18,10,0.62)', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 58, lineHeight: 1.35, color: '#fff6e6', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.25)'}}>{c[2]}</div>
	</div>);
};
const Headline: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const out = 1 - Math.min(1, Math.max(0, (t - 6.7) / 0.35));
	const pop = 1 + 0.03 * Math.sin(t * 4);
	return (<div dir="rtl" style={{position: 'absolute', top: 150, width: 1080, display: 'flex', justifyContent: 'center', opacity: out}}>
		<div style={{transform: `scale(${pop})`, padding: '22px 46px', borderRadius: 40, background: 'linear-gradient(135deg, #f2a65a, #d9744a)', boxShadow: '0 10px 40px rgba(120,50,10,0.45)', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 64, color: '#fff', textAlign: 'center', lineHeight: 1.3}}>
			أرسل قصتك… وأحوّلها أنيميشن
		</div>
	</div>);
};
export const SHORT_FRAMES = 786; // 26.2 s
export const StoryReelShort: React.FC = () => {
	useFonts();
	return (<LookCtx.Provider value="base"><AbsoluteFill style={{background: '#1a120c'}}>
		<Sequence from={0} durationInFrames={S_(7.05) + 6}><Hook /></Sequence>
		<Sequence from={S_(7.05)} durationInFrames={S_(13.15) - S_(7.05) + 6}><TS k={6.08 / 6.1}><C3 /></TS></Sequence>
		<Sequence from={S_(13.15)} durationInFrames={S_(20.7) - S_(13.15) + 6}><TS k={1.55}><E /></TS></Sequence>
		<Sequence from={S_(20.7)} durationInFrames={SHORT_FRAMES - S_(20.7)}><TS o={0.6}><F /></TS></Sequence>
		<Img src={staticFile('grain.png')} style={{position: 'absolute', width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.12}} />
		<Sequence from={0} durationInFrames={S_(7.05)}><Headline /></Sequence>
		<Captions />
	</AbsoluteFill></LookCtx.Provider>);
};
