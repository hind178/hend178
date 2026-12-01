import React from 'react';
import {AbsoluteFill, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, rnd, wave} from './kit';
import {AdultHind, Mother, Father, Bust} from './hindC/rig';
import {Mimo} from './Mimo';
import {RoomWide, House} from './Room';
import {SetDefs, CoatRack, Jacket, JacketPocketFront, JACKET_POCKET, DiningTable, Leaves, Bubble, Basket, MilkBowl, Sofa, OldTV} from './Sets';
import {Mood, LivingRoom4, DiningRoom, Hallway4} from './Sets4';
import {HindBack, ChildBack} from './Backs';
import {ShotVisit, ShotNibble} from './Preview';

const useT = () => useCurrentFrame() / FPS;
const S = (s: number) => Math.round(s * FPS);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const TV1 = staticFile('tv/romeo1.jpg'), TV2 = staticFile('tv/romeo2.jpg');
if (typeof window !== 'undefined') {
	const h = delayRender('tv pictures');
	Promise.all([TV1, TV2].map((src) => new Promise((r) => {const i = new Image(); i.onload = i.onerror = () => r(null); i.src = src;}))).then(() => continueRender(h));
}

/* camera: zoom/pan on the stage; fg is drawn unscaled on top (over-the-shoulder foregrounds) */
const Stage: React.FC<{children: React.ReactNode; s?: number; fx?: number; fy?: number; fg?: React.ReactNode; blur?: number}> = ({children, s = 1, fx = 540, fy = 960, fg, blur = 0}) => (
	<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
		<Defs /><SetDefs />
		<g transform={`translate(${fx},${fy}) scale(${s}) translate(${-fx},${-fy})`} style={blur ? {filter: `blur(${blur}px)`} : undefined}>{children}</g>
		{fg}
	</svg>
);
const Fade: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 9}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: Math.min(1, f / d)}}>{children}</AbsoluteFill>;
};

/* rig helpers */
const rot = (p: number[], c: number[], deg: number) => {
	const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1];
	return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};
const hand = (side: 'L' | 'R', up: number, fore: number) => side === 'L'
	? rot(rot([320, 1060], [320, 760], fore), [338, 505], up)
	: rot(rot([680, 1060], [680, 760], fore), [662, 505], up);
const toScreen = (p: number[], x: number, y: number, s: number) => [x + (p[0] - 500) * s, y + (p[1] - 1860) * s];
const blend = (a: [number, number], b: [number, number], k: number): [number, number] => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const HOLD_L: [number, number] = [10, -60], HOLD_R: [number, number] = [-10, 60];
const REST_L: [number, number] = [1.5, 0], REST_R: [number, number] = [-1.5, 0];
/* where a character looks: eyes + body turn toward a target point */
const look = (x: number, y: number, s: number, tx: number, ty: number) => {
	const hx = x, hy = y - 1560 * s, dx = tx - hx, dy = ty - hy;
	return {gx: clamp(dx * 0.014, -7, 7), gy: clamp(dy * 0.012, -5, 8), turn: clamp(dx / 1000, -0.6, 0.6)};
};
const Sparkles: React.FC<{t: number; n?: number}> = ({t, n = 22}) => (
	<g>{Array.from({length: n}, (_, i) => {
		const x = rnd(i, 1) * 1080, y = ((rnd(i, 2) * 1920 - t * (20 + 30 * rnd(i, 3))) % 1920 + 1920) % 1920;
		return <circle key={i} cx={x} cy={y} r={3 + 5 * rnd(i, 4)} fill="#fff2c8" opacity={0.35 + 0.4 * Math.abs(wave(t, 0.5 + rnd(i, 5), i))} />;
	})}</g>
);
const TVLight: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => {
	const f = 0.55 + 0.18 * wave(t, 0.7) + 0.12 * wave(t, 2.3, 1);
	return <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill="#a9cfff" opacity={0.28 * f} filter="url(#sB30)" style={{mixBlendMode: 'screen'}} />;
};

/* ======================= SHOTS ======================= */
// A 0–5.40 nostalgia: a child's wish
const A: React.FC = () => {
	const t = useT();
	return (<Mood mood="nostalgia"><Stage s={ez(t, 0, 5.6, 1, 1.07)} fy={900}>
		<g style={{filter: 'blur(14px)'}}><LivingRoom4 t={t} evening={0.7} tvImg={TV2} /></g>
		<rect width={1080} height={1920} fill="#2a1a10" opacity={0.25} />
		<Bust who="hind" x={560} y={1228} scale={1.95} t={t} gx={-5} gy={-2} smile={0.55 + 0.2 * ez(t, 2, 3, 0, 1)} browUp={2} tilt={-2} />
		<TVLight t={t} x={180} y={900} r={420} />
		<Sparkles t={t} n={16} />
	</Stage></Mood>);
};
// B 5.40–10.26 over her shoulder: young Hind watching "Romeo's Blue Skies"
const B: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="nostalgia"><Stage s={ez(t, 0, 4.9, 1.9, 2.1)} fx={245} fy={1230}
		fg={<g><ChildBack x={720} y={1420} s={1.55} t={t} /><TVLight t={t} x={720} y={1300} r={320} /></g>}>
		<LivingRoom4 t={t} evening={0.75} tvImg={TV2} teaTable={false} />
	</Stage></Mood></Fade>);
};
// C 10.26–13.22 the TV: Romeo and his little white friend
const C_: React.FC = () => {
	const t = useT();
	const k = ez(t, 0, 3, 0, 1);
	return (<Fade><Mood mood="nostalgia"><Stage>
		<rect width={1080} height={1920} fill="#21160f" />
		<rect x={60} y={380} width={960} height={1060} rx={90} fill="#4e3420" stroke="#2a180c" strokeWidth={6} />
		<clipPath id="scr4"><rect x={130} y={450} width={820} height={920} rx={70} /></clipPath>
		<g clipPath="url(#scr4)">
			<g transform={`translate(${lerp(540, 640, k)},${lerp(910, 980, k)}) scale(${lerp(1, 1.3, k)}) translate(-540,-910)`}>
				<image href={TV1} x={130} y={450} width={820} height={920} preserveAspectRatio="xMidYMid slice" />
			</g>
			<rect x={130} y={450} width={820} height={920} fill="#fff" opacity={0.05 + 0.04 * wave(t, 2.3)} />
		</g>
		<rect x={130} y={450} width={820} height={920} rx={70} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={30} filter="url(#sB12)" />
	</Stage></Mood></Fade>);
};
// D 13.22–20.82 lit by the TV, she makes her wish
const D: React.FC = () => {
	const t = useT();
	const b = ez(t, 1.8, 2.6, 0, 1);
	return (<Fade><Mood mood="nostalgia"><Stage s={ez(t, 0, 7.6, 1, 1.05)} fy={900}>
		<g style={{filter: 'blur(14px)'}}><LivingRoom4 t={t} evening={0.8} tvImg={TV2} /></g>
		<rect width={1080} height={1920} fill="#2a1a10" opacity={0.3} />
		<Bust who="hind" x={430} y={1470} scale={1.3} t={t} gx={lerp(-5, 6, b)} gy={lerp(0, -6, b)} smile={0.5 + 0.5 * ez(t, 4.5, 5.2, 0, 1)} browUp={3 * b} tilt={lerp(-2, 3, b)} />
		<TVLight t={t} x={60} y={1050} r={380} />
		<Bubble x={790} y={500} r={220} op={b} from={[600, 860]}>
			<rect x={560} y={270} width={460} height={460} fill="#fdf2dc" />
			<Mimo x={790} y={650} scale={0.85} flip pose={{t, age: 0.2, hold: 0.3, tailFlick: 0.3, ear: 1}} />
		</Bubble>
	</Stage></Mood></Fade>);
};
// E 20.82–26.14 the years pass
const E: React.FC = () => {
	const t = useT();
	const k = ez(t, 1.8, 3.4, 0, 1);
	return (<Fade><Mood mood={k < 0.5 ? 'nostalgia' : 'warm'}><Stage s={ez(t, 0, 5.4, 1.04, 1)}>
		<g style={{filter: 'blur(16px)'}}><LivingRoom4 t={t} evening={0.3} teaTable={false} /></g>
		<g opacity={1 - k}><Bust who="hind" x={540} y={1480} scale={1.25} t={t} smile={0.4} gy={-2} /></g>
		<g opacity={k}><AdultHind x={540} y={760 + 1560 * 1.22} scale={1.22} pose={{t, smile: 0.45}} /></g>
		<Leaves t={t} n={34} />
	</Stage></Mood></Fade>);
};
// F 26.14–28.46 at the window at dusk: she never forgot
const F: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="nostalgia"><Stage s={ez(t, 0, 2.4, 1.55, 1.62)} fx={300} fy={760}>
		<LivingRoom4 t={t} evening={0.9} teaTable={false} />
		<AdultHind x={480} y={1720} scale={0.6} pose={{t, smile: 0.4, turn: -0.55, gx: -7, gy: -3, headTilt: -2}} />
		<ellipse cx={260} cy={520} rx={160} ry={220} fill="#ffb878" opacity={0.25} filter="url(#sB30)" />
		<Bubble x={230} y={430} r={80} op={0.75 * ez(t, 0.5, 1.2, 0, 1)} from={[380, 620]}>
			<rect x={140} y={340} width={180} height={180} fill="#fdf2dc" />
			<g opacity={0.8}><Mimo x={230} y={480} scale={0.4} flip pose={{t, hold: 0.3}} /></g>
		</Bubble>
	</Stage></Mood></Fade>);
};
// G1 28.46–31.80 over Hind's shoulder: mother comes home cupping a tiny squirrel
const G1: React.FC = () => {
	const t = useT();
	const k = ez(t, 0.5, 3.0, 0, 1);
	const x = lerp(930, 640, k), y = lerp(1440, 1720, k), sc = lerp(0.46, 0.64, k);
	const walk = t > 0.5 && t < 3.0 ? 1 : 0;
	const h = toScreen([500, 930], x, y, sc);
	return (<Fade><Mood mood="happy"><Stage s={1.05} fx={600} fy={1200}
		fg={<HindBack x={940} y={1460} s={1.0} tilt={-4} t={t} />}>
		<LivingRoom4 t={t} door={ez(t, 0, 0.8, 0, 1)} teaTable={false} />
		<Mother x={x} y={y} scale={sc} pose={{t, p: t * Math.PI * 2 * 0.9, walk, smile: 0.8, armL: HOLD_L, armR: HOLD_R, ...(t < 2.4 ? {gx: -1, gy: 7} : look(x, y, sc, 930, 1100))}} />
		<Mimo x={h[0] + 4 * sc} y={h[1] + 10 * sc} scale={0.5 * sc} flip pose={{t, age: 0, hold: 0.25, headTurn: 6 * wave(t, 0.3), ear: 1}} />
	</Stage></Mood></Fade>);
};
// G2 31.80–35.02 insert: the two-month-old baby in her hands
const G2: React.FC = () => {
	const t = useT();
	const x = 600, y = 1800, sc = 0.66;
	const h = toScreen([500, 930], x, y, sc);
	return (<Fade><Mood mood="happy"><Stage s={ez(t, 0, 3.2, 4.4, 4.8)} fx={h[0]} fy={h[1] - 30}>
		<g style={{filter: 'blur(6px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Mother x={x} y={y} scale={sc} pose={{t, smile: 0.9, armL: HOLD_L, armR: HOLD_R, gx: -1, gy: 8}} />
		<Mimo x={h[0] + 4 * sc} y={h[1] + 10 * sc} scale={0.5 * sc} flip pose={{t, age: 0, hold: 0.3, headTurn: t < 1.6 ? 4 * wave(t, 0.6) : -14 * ez(t, 1.6, 2.1, 0, 1), ear: 1, tailFlick: 0.2}} />
	</Stage></Mood></Fade>);
};
// H 35.02–40.00 Hind can't believe her eyes
const H: React.FC = () => {
	const t = useT();
	const joy = ez(t, 2.3, 2.9, 0, 1);
	return (<Fade><Mood mood="happy"><Stage s={ez(t, 0, 5, 1, 1.05)} fy={900}>
		<g style={{filter: 'blur(10px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<AdultHind x={600} y={1000 + 1560 * 1.05} scale={1.05} pose={{t, smile: joy, mouthO: 1 - joy, browUp: 8 - 6 * joy, turn: -0.35, gx: -6, gy: 3, armL: blend(REST_L, HOLD_L, joy), armR: blend(REST_R, HOLD_R, joy)}} />
		<Sparkles t={t} n={Math.round(18 * joy + 2)} />
	</Stage></Mood></Fade>);
};
// I 40.00–42.74 she and her siblings crowd around the basket
const I: React.FC = () => {
	const t = useT();
	const hop = (ph: number) => -Math.abs(Math.sin(t * 5 + ph)) * 16;
	return (<Fade><Mood mood="happy"><Stage s={ez(t, 0, 2.8, 1, 1.04)} fy={1300}>
		<g style={{filter: 'blur(8px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<AdultHind x={540} y={760 + 1560 * 0.95} scale={0.95} pose={{t, smile: 1, gx: 0, gy: 8, headTilt: 2}} />
		<g transform={`translate(0,${hop(0)})`}><Bust who="brother" x={210} y={1150} scale={0.6} t={t} smile={1} gx={6} gy={6} tilt={6} /></g>
		<g transform={`translate(0,${hop(1.3)})`}><Bust who="sister" x={870} y={1150} scale={0.6} t={t} smile={1} gx={-6} gy={6} tilt={-6} /></g>
		<DiningTable y={1420} />
		<Basket x={540} y={1520} s={0.9} />
		<Mimo x={540} y={1505} scale={0.42} flip pose={{t, age: 0, hold: 0.25, headTurn: 10 * wave(t, 0.5), ear: 1}} />
		<Basket x={540} y={1520} s={0.9} front />
		<Sparkles t={t} />
	</Stage></Mood></Fade>);
};
// J 42.74–49.48 his name, chosen years ago: Mimo
const J: React.FC = () => {
	const t = useT();
	const title = ez(t, 5.6, 6.2, 0, 1);
	return (<Fade><Mood mood="happy"><Stage s={ez(t, 0, 6.7, 1, 1.07)} fy={1250}>
		<g style={{filter: 'blur(18px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<circle cx={540} cy={1250} r={520} fill="#fff6dc" opacity={0.5} filter="url(#sB30)" />
		<Basket x={540} y={1560} s={2.4} />
		<Mimo x={560} y={1555} scale={1.7} flip pose={{t, age: 0, hold: 0.3, headTurn: 12 * wave(t, 0.25) - 4, ear: (t > 2 && t < 2.6) || t > 4.6 ? 1 : 0, tailFlick: 0.2}} />
		<Basket x={540} y={1560} s={2.4} front />
		<g opacity={title} transform={`translate(540,${390 - 20 * title})`}>
			<text textAnchor="middle" fontFamily="Alexandria" fontWeight={600} fontSize={170} fill="#7a4526" style={{paintOrder: 'stroke'}} stroke="#fff6e4" strokeWidth={14}>ميمو</text>
			<text y={110} textAnchor="middle" fontFamily="Alexandria" fontSize={74} fill="#9a6040" stroke="#fff6e4" strokeWidth={10} style={{paintOrder: 'stroke'}}>Mimo</text>
		</g>
	</Stage></Mood></Fade>);
};
// K1 49.48–52.60 over her shoulder: the baby laps milk
const K1: React.FC = () => {
	const t = useT();
	const lap = Math.max(0, wave(t, 0.9)) * 12;
	return (<Fade><Mood mood="warm"><Stage s={ez(t, 0, 3.1, 3.1, 3.3)} fx={590} fy={1690}
		fg={<HindBack x={230} y={1480} s={1.15} tilt={10} t={t} />}>
		<LivingRoom4 t={t} teaTable={false} />
		<MilkBowl x={640} y={1690} s={0.55} />
		<Mimo x={540} y={1712} scale={0.34} pose={{t, age: 0.1, tilt: 18 + lap, hold: 0.15, headTurn: -12 - lap, ear: t > 2 ? 1 : 0, tailFlick: 0.2}} />
	</Stage></Mood></Fade>);
};
// K2 52.60–55.24 her tender smile
const K2: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="warm"><Stage s={ez(t, 0, 2.7, 1, 1.04)} fy={700}>
		<g style={{filter: 'blur(12px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<AdultHind x={520} y={820 + 1560 * 1.4} scale={1.4} pose={{t, smile: 0.85, turn: 0.2, gx: 4, gy: 7, headTilt: 3}} />
	</Stage></Mood></Fade>);
};
// L1 55.24–56.30 growing up: a young Mimo dashes across the rug
const L1: React.FC = () => {
	const t = useT();
	const x = lerp(120, 980, t / 1.06), hop = Math.abs(Math.sin(t * 13)) * 30;
	return (<Fade d={4}><Mood mood="happy"><Stage s={1.8} fx={540} fy={1650}>
		<LivingRoom4 t={t} />
		<Mimo x={x} y={1720 - hop} scale={0.5} pose={{t, age: 0.55, tilt: 24, hold: 0, run: 1, runPh: t * 13 * 2, tailFlick: 1}} />
	</Stage></Mood></Fade>);
};
// L2 56.30–57.30 … and climbs the curtain
const L2: React.FC = () => {
	const t = useT();
	const y = lerp(980, 600, t / 1.0) - Math.abs(Math.sin(t * 11)) * 14;
	return (<Fade d={4}><Mood mood="happy"><Stage s={2.1} fx={420} fy={760}>
		<LivingRoom4 t={t} />
		<g transform={`translate(432,${y}) rotate(-84)`}><Mimo x={0} y={0} scale={0.45} pose={{t, age: 0.8, hold: 0.1, run: 0.6, runPh: t * 22, tailFlick: 1}} /></g>
	</Stage></Mood></Fade>);
};
// L3 57.30–58.38 grown up, on the sofa back: the joy of the house
const L3: React.FC = () => {
	const t = useT();
	return (<Fade d={4}><Mood mood="happy"><Stage s={1.45} fx={430} fy={1250}>
		<LivingRoom4 t={t} sofa={false} teaTable={false} />
		<Sofa x={200} y={1140} />
		<Mimo x={420} y={1160} scale={0.6} pose={{t, age: 1, hold: 0.3, tailFlick: 0.8, ear: 1, headTurn: -10}} />
		<Bust who="brother" x={300} y={1500} scale={0.55} t={t} smile={1} gx={3} gy={-6} tilt={5} />
		<Bust who="sister" x={570} y={1500} scale={0.55} t={t} smile={1} gx={-4} gy={-6} tilt={-5} />
		<Sparkles t={t} n={14} />
	</Stage></Mood></Fade>);
};
// M 58.38–63.12 dinner: everyone watches what Mimo will do
const M: React.FC = () => {
	const t = useT();
	const dislike = ez(t, 3.6, 3.95, 0, 1), laugh = ez(t, 3.9, 4.3, 0, 1);
	const mx = 560, my = 1660;
	const F_ = {x: 250, y: 760 + 1560 * 0.82, s: 0.82}, M_ = {x: 830, y: 790 + 1560 * 0.8, s: 0.8};
	return (<Fade><Mood mood="warm"><Stage s={ez(t, 0, 4.7, 1, 1.05)} fy={1450}>
		<DiningRoom t={t} />
		<Father x={F_.x} y={F_.y} scale={F_.s} pose={{t, smile: 0.7 + 0.3 * laugh, ...look(F_.x, F_.y, F_.s, mx, my - 100)}} />
		<Mother x={M_.x} y={M_.y} scale={M_.s} pose={{t, smile: 0.7 + 0.3 * laugh, ...look(M_.x, M_.y, M_.s, mx, my - 100)}} />
		<Bust who="brother" x={120} y={1330} scale={0.5} t={t} smile={0.8 + 0.2 * laugh} gx={6} gy={6} tilt={6} />
		<Bust who="sister" x={960} y={1330} scale={0.5} t={t} smile={0.8 + 0.2 * laugh} gx={-6} gy={6} tilt={-6} />
		<DiningTable y={1480} />
		<Mimo x={mx} y={my} scale={0.92} flip={dislike > 0.5} pose={{t, age: 1, hold: 1 - dislike, nibble: (1 - dislike) * (t > 0.8 ? 1 : 0), food: dislike < 0.5 ? 'bread' : null, headTurn: dislike * 18, ear: dislike, tailFlick: 0.7 * dislike}} />
	</Stage></Mood></Fade>);
};
// P 73.78–77.06 worry: his house is empty
const P_: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage s={ez(t, 0, 3.3, 1.05, 1.45)} fx={ez(t, 0, 3.3, 560, 800)} fy={ez(t, 0, 3.3, 1000, 470)}>
		<RoomWide />
		<House x={820} y={560} />
		<AdultHind x={330} y={1835} scale={0.77} pose={{t, browIn: 7, smile: 0, turn: 0.3, gx: 6, gy: -6, headTilt: -3}} />
	</Stage></Mood></Fade>);
};
// Q1 77.06–79.40 the family searches: behind the curtain, behind the sofa
const Q1: React.FC = () => {
	const t = useT();
	const peek = (a: number) => ez(t, a, a + 0.5, 0, 1) * (1 - ez(t, a + 1.5, a + 1.9, 0, 1));
	return (<Fade><Mood mood="worry"><Stage s={1.05} fy={1150}>
		<LivingRoom4 t={t} sofa={false} curtainPull={ez(t, 0.3, 1.2, 0, 1)} />
		<g transform={`translate(0,${-160 * peek(0.3)})`}><Bust who="brother" x={340} y={1330} scale={0.5} t={t} browIn={6} smile={0} gx={-6 * Math.cos(t * 2)} gy={2} /></g>
		<g transform={`translate(0,${-160 * peek(0.8)})`}><Bust who="sister" x={560} y={1330} scale={0.5} t={t} browIn={6} smile={0} gx={6 * Math.cos(t * 2)} gy={2} /></g>
		<Sofa x={200} y={1140} />
		<Mother x={340} y={1760} scale={0.66} pose={{t, browIn: 7, smile: 0, turn: -0.55, gx: -7, gy: -1, armL: blend(REST_L, [40, -60], ez(t, 0.2, 0.8, 0, 1))}} />
	</Stage></Mood></Fade>);
};
// Q2 77.06+2.34 – 81.76 Hind searches the hallway — the jacket hangs, waiting
const DAD = {x: 380, y: 1800, s: 0.75};
const HOOK = toScreen(hand('R', -150, -10), DAD.x, DAD.y, DAD.s);
const JS = 0.9;
const Q2: React.FC = () => {
	const t = useT();
	const k = ez(t, 0, 1.6, 0, 1);
	const twitch = t > 1.9 && t < 2.3 ? Math.sin((t - 1.9) * 40) * 1.6 : 0;
	return (<Fade><Mood mood="worry"><Stage s={1.08} fy={1100}>
		<Hallway4 t={t} />
		<CoatRack x={HOOK[0] + 60} top={HOOK[1] - 6} bottom={1760} />
		<g transform={`translate(${HOOK[0]},${HOOK[1]}) rotate(${twitch}) scale(${JS})`}><Jacket /></g>
		<AdultHind x={lerp(300, 330, k)} y={lerp(1760, 1830, k)} scale={lerp(0.68, 0.74, k)} pose={{t, p: t * Math.PI * 2 * 0.9, walk: t < 1.6 ? 1 : 0, browIn: 7, smile: 0, turn: Math.sin(t * 1.6) * 0.45, gx: 6 * Math.sin(t * 1.6), gy: 1}} />
	</Stage></Mood></Fade>);
};

/* ---- the jacket: suspense ---- */
// R1 81.76–85.30 her father takes his jacket from the rack
const R1: React.FC = () => {
	const t = useT();
	const reach = ez(t, 0.5, 1.4, 0, 1), carry = ez(t, 1.9, 3.0, 0, 1);
	const armR = blend(blend(REST_R, [-150, -10], reach), [-40, 120], carry);
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const onRack = t < 1.7;
	const jx = onRack ? HOOK[0] : hR[0], jy = onRack ? HOOK[1] : hR[1];
	const swing = onRack ? 0 : 4 * Math.sin((t - 1.7) * 5) * Math.exp(-(t - 1.7) * 1.5);
	return (<Fade><Mood mood="night"><Stage s={ez(t, 0, 3.5, 1, 1.08)} fy={1000}>
		<Hallway4 t={t} />
		<CoatRack x={HOOK[0] + 60} top={HOOK[1] - 6} bottom={1760} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0.1, armR, turn: 0.3 * (1 - carry), look: 0.8 * reach * (1 - carry), gx: 4 * reach, gy: -4 * reach * (1 - carry) + 6 * carry}} />
		<g transform={`translate(${jx},${jy}) rotate(${swing}) scale(${JS})`}><Jacket /></g>
	</Stage></Mood></Fade>);
};
// R2 85.30–88.34 the pocket is heavy… and warm
const R2: React.FC = () => {
	const t = useT();
	const armR: [number, number] = [-40, 120];
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const sag = t > 0.3 ? 14 * (1 - Math.exp(-(t - 0.3) * 3) * Math.cos((t - 0.3) * 9)) : 0;
	const pk = [hR[0] + JACKET_POCKET.x * JS, hR[1] + JACKET_POCKET.y * JS];
	return (<Fade><Mood mood="suspense" fx={540} fy={1050} k={ez(t, 0, 3, 1.3, 1)}><Stage s={ez(t, 0, 3, 1.7, 1.9)} fx={pk[0]} fy={pk[1] - 120}>
		<Hallway4 t={t} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0, armR, browIn: 6 * ez(t, 0.8, 1.4, 0, 1), turn: 0.12, gx: -2, gy: 7}} />
		<g transform={`translate(${hR[0]},${hR[1] + sag}) scale(${JS})`}><Jacket glow={ez(t, 1.2, 2.6, 0, 1)} bulge={ez(t, 0.4, 1, 0, 1)} t={t} /></g>
	</Stage></Mood></Fade>);
};
// R3a 88.34–89.40 his eyes
const R3a: React.FC = () => {
	const t = useT();
	const hd = toScreen([500, 300], DAD.x, DAD.y, DAD.s);
	return (<Mood mood="suspense" fx={540} fy={900} k={1.2}><Stage s={ez(t, 0, 1.06, 4.4, 4.7)} fx={hd[0]} fy={hd[1]}>
		<Hallway4 t={t} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0, armR: [-40, 120], browUp: 7 * ez(t, 0, 0.25, 0, 1), mouthO: 0.5 * ez(t, 0.1, 0.35, 0, 1), gx: -2, gy: 6}} />
	</Stage></Mood>);
};
// R3b 89.40–91.78 he hesitates… then reaches inside
const R3b: React.FC = () => {
	const t = useT();
	const armR: [number, number] = [-40, 120];
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const reach = t < 0.8 ? ez(t, 0, 0.8, 0, 0.6) : t < 1.3 ? ez(t, 0.8, 1.3, 0.6, 0.42) : ez(t, 1.3, 2.3, 0.42, 1);
	const armL = blend(REST_L, [-4, -22], reach);
	const twitch = t > 0.75 && t < 1.15 ? 1 : 0;
	const pk = [hR[0] + JACKET_POCKET.x * JS, hR[1] + 14 + JACKET_POCKET.y * JS];
	return (<Mood mood="suspense" fx={540} fy={1000} k={1}><Stage s={2.5} fx={pk[0]} fy={pk[1] - 40}>
		<Hallway4 t={t} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0, armR, armL, browIn: 5, gx: -3, gy: 7}} />
		<g transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><Jacket glow={0.9} bulge={1 + 0.5 * twitch * Math.sin(t * 40)} t={t} /></g>
		<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR, armL}} />
		<g opacity={ez(t, 1.6, 1.9, 0, 1)} transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><JacketPocketFront bulge={1 + 0.5 * twitch * Math.sin(t * 40)} /></g>
	</Stage></Mood>);
};
// R4 91.78–97.57 what he found was the last thing he expected — cut to black before the reveal
const R4: React.FC = () => {
	const t = useT();
	const armR: [number, number] = [-40, 120];
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const pk = [hR[0] + JACKET_POCKET.x * JS, hR[1] + 14 + JACKET_POCKET.y * JS];
	const wiggle = Math.sin(t * 7) * Math.max(0, Math.sin(t * 1.3)) * 0.6;
	const black = t > 4.9 ? 1 : 0;
	return (<AbsoluteFill>
		<Mood mood="suspense" fx={540} fy={960} k={ez(t, 0, 4.9, 1, 0.7)}><Stage s={ez(t, 0, 4.9, 3.0, 4.6)} fx={pk[0]} fy={pk[1]}>
			<Hallway4 t={t} />
			<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0, armR, armL: [-4, -22], browIn: 5, gx: -3, gy: 7}} />
			<g transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><Jacket glow={ez(t, 0, 4.5, 1, 1.8)} bulge={1 + wiggle * 0.5} t={t} /></g>
			<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR, armL: [-4, -22]}} />
			<g transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><JacketPocketFront bulge={1 + wiggle * 0.5} /></g>
		</Stage></Mood>
		<AbsoluteFill style={{background: '#000', opacity: black}} />
	</AbsoluteFill>);
};

/* N/O reuse the approved visit & nibbling shots, now graded */
const N: React.FC = () => <Mood mood="happy"><ShotVisit /></Mood>;
const O: React.FC = () => <Mood mood="warm"><ShotNibble /></Mood>;

const SCENES: [React.FC, number, number][] = [
	[A, 0, 5.40], [B, 5.40, 10.26], [C_, 10.26, 13.22], [D, 13.22, 20.82], [E, 20.82, 26.14], [F, 26.14, 28.46],
	[G1, 28.46, 31.80], [G2, 31.80, 35.02], [H, 35.02, 40.0], [I, 40.0, 42.74], [J, 42.74, 49.48],
	[K1, 49.48, 52.60], [K2, 52.60, 55.24], [L1, 55.24, 56.30], [L2, 56.30, 57.30], [L3, 57.30, 58.38],
	[M, 58.38, 63.12], [N, 63.12, 67.62], [O, 67.62, 73.78], [P_, 73.78, 77.06], [Q1, 77.06, 79.40], [Q2, 79.40, 81.76],
	[R1, 81.76, 85.30], [R2, 85.30, 88.34], [R3a, 88.34, 89.40], [R3b, 89.40, 91.78], [R4, 91.78, 97.567],
];

export const Episode4: React.FC = () => (
	<AbsoluteFill style={{background: '#1a120c'}}>
		{SCENES.map(([Comp, a, b], i) => (
			<Sequence key={i} from={S(a)} durationInFrames={S(b) - S(a) + (i < SCENES.length - 1 ? 6 : 1)}>
				{i === 17 || i === 18 ? <Fade><Comp /></Fade> : <Comp />}
			</Sequence>
		))}
		<Img src={staticFile('grain.png')} style={{position: 'absolute', width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.12}} />
	</AbsoluteFill>
);
