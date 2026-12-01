import React from 'react';
import {AbsoluteFill, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, rnd, wave} from './kit';
import {AdultHind, Mother, Father, Bust} from './hindC/rig';
import {Mimo} from './Mimo';
import {RoomWide, House} from './Room';
import {SetDefs, LivingRoom, Hallway, CoatRack, Jacket, JacketPocketFront, JACKET_POCKET, DiningTable, Leaves, Bubble, Basket, MilkBowl, OldTV, Sofa} from './Sets';
import {ShotVisit, ShotNibble} from './Preview';

const useT = () => useCurrentFrame() / FPS;
// pictures from "Romeo's Blue Skies" supplied by the user, shown on the old TV
const TV1 = staticFile('tv/romeo1.jpg'), TV2 = staticFile('tv/romeo2.jpg');
if (typeof window !== 'undefined') {
	const h = delayRender('tv pictures');
	Promise.all([TV1, TV2].map((src) => new Promise((r) => {const i = new Image(); i.onload = i.onerror = () => r(null); i.src = src;}))).then(() => continueRender(h));
}
const S = (s: number) => Math.round(s * FPS);
const Stage: React.FC<{children: React.ReactNode; s?: number; fx?: number; fy?: number}> = ({children, s = 1, fx = 540, fy = 960}) => (
	<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
		<Defs /><SetDefs />
		<g transform={`translate(${fx},${fy}) scale(${s}) translate(${-fx},${-fy})`}>{children}</g>
	</svg>
);
const Fade: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 10}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: Math.min(1, f / d)}}>{children}</AbsoluteFill>;
};

/* forward kinematics: hand centre of an arm in rig space (feet at 500,1860) */
const rot = (p: number[], c: number[], deg: number) => {
	const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1];
	return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};
const hand = (side: 'L' | 'R', up: number, fore: number) => side === 'L'
	? rot(rot([320, 1060], [320, 760], fore), [338, 505], up)
	: rot(rot([680, 1060], [680, 760], fore), [662, 505], up);
const toScreen = (p: number[], x: number, y: number, s: number) => [x + (p[0] - 500) * s, y + (p[1] - 1860) * s];
const HOLD_L: [number, number] = [10, -60], HOLD_R: [number, number] = [-10, 60];
const blend = (a: [number, number], b: [number, number], k: number): [number, number] => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const REST_L: [number, number] = [1.5, 0], REST_R: [number, number] = [-1.5, 0];

const Sparkles: React.FC<{t: number; n?: number; color?: string}> = ({t, n = 22, color = '#fff2c8'}) => (
	<g>{Array.from({length: n}, (_, i) => {
		const x = rnd(i, 1) * 1080, y = ((rnd(i, 2) * 1920 - t * (20 + 30 * rnd(i, 3))) % 1920 + 1920) % 1920;
		return <circle key={i} cx={x} cy={y} r={3 + 5 * rnd(i, 4)} fill={color} opacity={0.4 + 0.4 * Math.abs(wave(t, 0.5 + rnd(i, 5), i))} />;
	})}</g>
);
const WarmBg: React.FC<{c1?: string; c2?: string}> = ({c1 = '#f6e3c4', c2 = '#e9c9a0'}) => (
	<g><defs><radialGradient id="warmBg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient></defs><rect width={1080} height={1920} fill="url(#warmBg)" /></g>
);

/* ---------------- scenes ---------------- */
// A 0–5.40 "Imagine a wish you made as a child coming true years later"
const A: React.FC = () => {
	const t = useT();
	return (<Stage s={ez(t, 0, 5.6, 1, 1.06)} fy={900}>
		<WarmBg />
		<circle cx={540} cy={1000} r={520} fill="#fff6dc" opacity={0.6} filter="url(#sB30)" />
		<Bust who="hind" x={540} y={1228} scale={1.95} t={t} gx={2} gy={-5} smile={0.55 + 0.2 * ez(t, 2, 3, 0, 1)} browUp={2} />
		<Sparkles t={t} />
	</Stage>);
};
// B 5.40–10.26 young Hind watches the cartoon on an old TV
const B: React.FC = () => {
	const t = useT();
	const flick = 0.55 + 0.15 * wave(t, 0.7) + 0.1 * wave(t, 2.3, 1);
	return (<Fade><Stage s={ez(t, 0, 4.9, 1, 1.1)} fx={560} fy={1300}>
		<LivingRoom t={t} tv={false} />
		<Bust who="hind" x={690} y={1360} scale={0.72} t={t} gx={-7} gy={1} smile={0.45 + 0.25 * ez(t, 2.5, 3.2, 0, 1)} tilt={-3} />
		<ellipse cx={690} cy={1640} rx={250} ry={90} fill="#c96a5c" stroke="#7a3a30" strokeWidth={2} />
		<ellipse cx={690} cy={1620} rx={220} ry={60} fill="#e08a78" opacity={0.6} />
		<ellipse cx={600} cy={1280} rx={300} ry={360} fill="#bcd8ff" opacity={0.18 * flick} filter="url(#sB30)" style={{mixBlendMode: 'screen'}} />
		<OldTV x={190} y={1330} s={1.05} t={t} img={TV2} />
	</Stage></Fade>);
};
// C 10.26–13.22 on the screen: blue skies, and a little animal friend
const C_: React.FC = () => {
	const t = useT();
	return (<Fade><Stage>
		<WarmBg c1="#3a2a20" c2="#1e140e" />
		<rect x={60} y={380} width={960} height={1060} rx={90} fill="#4e3420" stroke="#2a180c" strokeWidth={6} />
		<clipPath id="scr"><rect x={130} y={450} width={820} height={920} rx={70} /></clipPath>
		<g clipPath="url(#scr)">
			{/* slow push toward Romeo's little white friend */}
			<g transform={`translate(${lerp(540, 640, ez(t, 0, 3, 0, 1))},${lerp(910, 980, ez(t, 0, 3, 0, 1))}) scale(${lerp(1, 1.3, ez(t, 0, 3, 0, 1))}) translate(-540,-910)`}>
				<image href={TV1} x={130} y={450} width={820} height={920} preserveAspectRatio="xMidYMid slice" />
			</g>
			<rect x={130} y={450} width={820} height={920} fill="#fff" opacity={0.05 + 0.04 * wave(t, 2.3)} />
			<rect x={130} y={450} width={820} height={920} fill="url(#scanLines)" opacity={0.15} />
		</g>
		<defs><pattern id="scanLines" width={4} height={4} patternUnits="userSpaceOnUse"><rect width={4} height={2} fill="#000" /></pattern></defs>
		<rect x={130} y={450} width={820} height={920} rx={70} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={30} filter="url(#sB12)" />
	</Stage></Fade>);
};
// D 13.22–20.82 the wish: "one day I'll get a squirrel and call him Mimo"
const D: React.FC = () => {
	const t = useT();
	const b = ez(t, 1.8, 2.6, 0, 1);
	return (<Fade><Stage s={ez(t, 0, 7.6, 1, 1.05)} fy={900}>
		<WarmBg />
		<Bust who="hind" x={430} y={1470} scale={1.3} t={t} gx={5 * b} gy={-5 * b} smile={0.5 + 0.5 * ez(t, 4.5, 5.2, 0, 1)} browUp={3 * b} tilt={2 * b} />
		<Bubble x={790} y={500} r={220} op={b} from={[600, 860]}>
			<rect x={560} y={270} width={460} height={460} fill="#fdf2dc" />
			<Mimo x={790} y={640} scale={0.95} flip pose={{t, hold: 0.3, tailFlick: 0.3, ear: 1}} />
		</Bubble>
		<Sparkles t={t} n={14} />
	</Stage></Fade>);
};
// E 20.82–26.14 years pass; she grows up
const E: React.FC = () => {
	const t = useT();
	const k = ez(t, 1.8, 3.4, 0, 1);
	return (<Fade><Stage s={ez(t, 0, 5.4, 1.04, 1)}>
		<WarmBg c1={k < 0.5 ? '#f2e2c4' : '#f4e6cc'} c2="#d9b48a" />
		<g opacity={1 - k}><Bust who="hind" x={540} y={1480} scale={1.25} t={t} smile={0.4} gy={-2} /></g>
		<g opacity={k}><AdultHind x={540} y={760 + 1560 * 1.22} scale={1.22} pose={{t, smile: 0.45}} /></g>
		<Leaves t={t} n={30} />
	</Stage></Fade>);
};
// F 26.14–28.46 she never forgot her wish
const F: React.FC = () => {
	const t = useT();
	return (<Fade><Stage s={ez(t, 0, 2.4, 1, 1.05)} fy={800}>
		<WarmBg />
		<AdultHind x={500} y={820 + 1560 * 1.45} scale={1.45} pose={{t, smile: 0.6, gx: 5, gy: -4, browUp: 2}} />
		<Bubble x={860} y={360} r={130} op={0.85 * ez(t, 0.4, 1.0, 0, 1)} from={[700, 600]}>
			<rect x={720} y={220} width={280} height={280} fill="#fdf2dc" />
			<g opacity={0.8}><Mimo x={860} y={445} scale={0.6} flip pose={{t, hold: 0.3}} /></g>
		</Bubble>
	</Stage></Fade>);
};
// G 28.46–35.02 mother comes home holding a tiny squirrel
const G: React.FC = () => {
	const t = useT();
	const k = ez(t, 0.6, 3.2, 0, 1);
	const x = lerp(935, 640, k), y = lerp(1440, 1800, k), sc = lerp(0.48, 0.72, k);
	const walk = t > 0.6 && t < 3.2 ? 1 : ez(t, 3.2, 3.5, 1, 0) * (t > 3.2 ? 1 : 0);
	const p = t * Math.PI * 2 * 0.9;
	const h = toScreen([500, 930], x, y, sc);
	return (<Fade><Stage s={ez(t, 3.4, 6.5, 1, 1.18)} fx={640} fy={1150}>
		<LivingRoom t={t} door={ez(t, 0, 0.8, 0, 1)} tv={false} />
		<Mother x={x} y={y} scale={sc} pose={{t, p, walk, smile: 0.7, armL: HOLD_L, armR: HOLD_R, gy: 4 * ez(t, 3.4, 4, 0, 1)}} />
		<Mimo x={h[0] + 6 * sc} y={h[1] + 10 * sc} scale={0.36 * sc / 0.72} flip pose={{t, hold: 0.25, headTurn: 6 * wave(t, 0.3), ear: t > 4 ? 1 : 0}} />
	</Stage></Fade>);
};
// H 35.02–40.00 Hind can't believe her eyes — the wish came true
const H: React.FC = () => {
	const t = useT();
	const joy = ez(t, 2.3, 2.9, 0, 1);
	return (<Fade><Stage s={ez(t, 0, 5, 1, 1.04)} fy={900}>
		<g filter="url(#sB12)"><LivingRoom t={t} tv={false} /></g>
		<AdultHind x={540} y={1000 + 1560 * 1.05} scale={1.05} pose={{t, smile: joy, mouthO: 1 - joy, browUp: 8 - 6 * joy, gx: -2, gy: 2, armL: blend(REST_L, HOLD_L, joy), armR: blend(REST_R, HOLD_R, joy)}} />
		<Sparkles t={t} n={18 * joy + 2} />
	</Stage></Fade>);
};
// I 40.00–42.74 she and her siblings are overjoyed
const I: React.FC = () => {
	const t = useT();
	const hop = (ph: number) => -Math.abs(Math.sin(t * 5 + ph)) * 18;
	return (<Fade><Stage s={ez(t, 0, 2.8, 1, 1.03)}>
		<g filter="url(#sB12)"><LivingRoom t={t} tv={false} /></g>
		<AdultHind x={540} y={780 + 1560 * 0.95} scale={0.95} pose={{t, smile: 1, gx: 0, gy: 5}} />
		<g transform={`translate(0,${hop(0)})`}><Bust who="brother" x={200} y={1160} scale={0.62} t={t} smile={1} gx={5} gy={4} /></g>
		<g transform={`translate(0,${hop(1.3)})`}><Bust who="sister" x={880} y={1160} scale={0.62} t={t} smile={1} gx={-5} gy={4} /></g>
		<DiningTable y={1420} />
		<Basket x={540} y={1500} s={0.9} />
		<Mimo x={540} y={1490} scale={0.5} flip pose={{t, hold: 0.25, headTurn: 8 * wave(t, 0.4), ear: 1, tailFlick: 0.5}} />
		<Basket x={540} y={1500} s={0.9} front />
		<Sparkles t={t} />
	</Stage></Fade>);
};
// J 42.74–49.48 his name was chosen years ago: Mimo
const J: React.FC = () => {
	const t = useT();
	const title = ez(t, 5.6, 6.2, 0, 1);
	return (<Fade><Stage s={ez(t, 0, 6.7, 1, 1.07)} fy={1250}>
		<WarmBg c1="#f9ead0" c2="#e4c39a" />
		<circle cx={540} cy={1150} r={460} fill="#fff6dc" opacity={0.6} filter="url(#sB30)" />
		<Basket x={540} y={1560} s={2.4} />
		<Mimo x={560} y={1560} scale={2.1} flip pose={{t, hold: 0.3, headTurn: 10 * wave(t, 0.25) - 4, ear: (t > 2 && t < 2.6) || (t > 4.6) ? 1 : 0, tailFlick: 0.3}} />
		<Basket x={540} y={1560} s={2.4} front />
		<g opacity={title} transform={`translate(540,${390 - 20 * title})`}>
			<text textAnchor="middle" fontFamily="Alexandria" fontWeight={600} fontSize={170} fill="#7a4526" style={{paintOrder: 'stroke'}} stroke="#fff6e4" strokeWidth={14}>ميمو</text>
			<text y={110} textAnchor="middle" fontFamily="Alexandria" fontSize={74} fill="#9a6040" stroke="#fff6e4" strokeWidth={10} style={{paintOrder: 'stroke'}}>Mimo</text>
		</g>
	</Stage></Fade>);
};
// K 49.48–55.24 he was tiny: they gave him milk and pampered him
const K: React.FC = () => {
	const t = useT();
	const lap = Math.max(0, wave(t, 0.8)) * 10;
	return (<Fade><Stage s={ez(t, 0, 5.8, 1, 1.05)} fy={1300}>
		<g filter="url(#sB12)"><LivingRoom t={t} tv={false} /></g>
		<AdultHind x={760} y={560 + 1560 * 1.25} scale={1.25} pose={{t, smile: 0.8, gx: -6, gy: 6, headTilt: -3}} />
		<DiningTable y={1500} />
		<MilkBowl x={640} y={1600} s={1.1} />
		<Mimo x={470} y={1650} scale={0.95} pose={{t, tilt: 14 + lap, hold: 0.2, headTurn: -10 - lap, ear: t > 3 ? 1 : 0, tailFlick: 0.3}} />
	</Stage></Fade>);
};
// L 55.24–58.38 little by little Mimo became the joy of the house
const L_: React.FC = () => {
	const t = useT();
	const hop = Math.abs(Math.sin(t * 4.2)) * 26;
	return (<Fade><Stage s={ez(t, 0, 3.2, 1.04, 1)}>
		<g filter="url(#sB12)"><LivingRoom t={t} tv={false} /></g>
		<Father x={300} y={760 + 1560 * 0.82} scale={0.82} pose={{t, smile: 1, gx: 4, gy: 6}} />
		<Mother x={790} y={790 + 1560 * 0.8} scale={0.8} pose={{t, smile: 1, gx: -4, gy: 6}} />
		<Bust who="brother" x={170} y={1290} scale={0.56} t={t} smile={1} gx={6} gy={4} />
		<Bust who="sister" x={910} y={1290} scale={0.56} t={t} smile={1} gx={-6} gy={4} />
		<DiningTable y={1480} />
		<Mimo x={540} y={1610 - hop} scale={0.85} pose={{t, tilt: 0, hold: 0.3, tailFlick: 1, ear: 1, headTurn: 6}} />
		<Sparkles t={t} n={26} />
	</Stage></Fade>);
};
// M 58.38–63.12 whatever the family eats, Mimo gets some — sometimes he likes it, sometimes not
const M: React.FC = () => {
	const t = useT();
	const dislike = ez(t, 3.55, 3.9, 0, 1);
	return (<Fade><Stage s={ez(t, 0, 4.7, 1, 1.06)} fy={1500}>
		<g filter="url(#sB12)"><LivingRoom t={t} tv={false} /></g>
		<Father x={250} y={760 + 1560 * 0.82} scale={0.82} pose={{t, smile: 0.9 - 0.5 * dislike, gx: 6, gy: 7}} />
		<Mother x={830} y={790 + 1560 * 0.8} scale={0.8} pose={{t, smile: 0.9 - 0.4 * dislike, gx: -6, gy: 7}} />
		<DiningTable y={1480} />
		<Mimo x={690} y={1660} scale={0.9} flip={dislike > 0.5} pose={{t, hold: 1 - dislike, nibble: (1 - dislike) * (t > 0.6 ? 1 : 0), food: dislike < 0.5 ? 'walnut' : null, headTurn: dislike * 18, ear: dislike, tailFlick: 0.6 * dislike}} />
	</Stage></Fade>);
};
// P 73.78–77.06 one day Mimo disappeared
const P_: React.FC = () => {
	const t = useT();
	return (<Fade><Stage s={ez(t, 0, 3.3, 1.12, 1.2)} fx={700} fy={900}>
		<RoomWide />
		<House x={820} y={560} />
		<AdultHind x={330} y={1835} scale={0.77} pose={{t, look: 1, browIn: 7, smile: 0, gx: 4 + 2 * wave(t, 0.4), gy: -5}} />
	</Stage></Fade>);
};
// Q 77.06–81.76 the whole family searched everywhere
const Q: React.FC = () => {
	const t = useT();
	const k = ez(t, 0, 3.2, 0, 1);
	const peek = (a: number) => ez(t, a, a + 0.5, 0, 1) * (1 - ez(t, a + 2.2, a + 2.7, 0, 1));
	return (<Fade><Stage s={ez(t, 0, 4.7, 1, 1.05)} fy={1200}>
		<LivingRoom t={t} tv noSofa />
		<g transform={`translate(0,${-170 * peek(0.4)})`}><Bust who="brother" x={360} y={1330} scale={0.5} t={t} browIn={6} smile={0} gx={-6} gy={2} /></g>
		<g transform={`translate(0,${-170 * peek(1.4)})`}><Bust who="sister" x={640} y={1330} scale={0.5} t={t} browIn={6} smile={0} gx={6} gy={2} /></g>
		<Sofa x={230} y={1140} />
		<OldTV x={130} y={1250} s={0.85} t={t} glow={0} />
		<Mother x={860} y={1790} scale={0.68} pose={{t, browIn: 7, smile: 0, gx: 6 * Math.sin(t * 1.3), gy: 2, headTilt: 3 * Math.sin(t * 1.3)}} />
		<AdultHind x={lerp(300, 380, k)} y={lerp(1700, 1840, k)} scale={lerp(0.62, 0.72, k)} pose={{t, p: t * Math.PI * 2 * 0.9, walk: t < 3.2 ? 1 : 0, browIn: 7, smile: 0, gx: -6 * Math.cos(t * 1.1), gy: 1}} />
	</Stage></Fade>);
};

/* father & jacket (81.76–97.57) */
const DAD = {x: 380, y: 1800, s: 0.75};
const HOOK = toScreen(hand('R', -150, -10), DAD.x, DAD.y, DAD.s);
const JS = 0.9; // jacket scale on screen in the hallway shot
// R1 81.76–85.30 he takes his jacket down from the coat rack
const R1: React.FC = () => {
	const t = useT();
	const reach = ez(t, 0.5, 1.4, 0, 1), carry = ez(t, 1.9, 3.0, 0, 1);
	const armR = blend(blend(REST_R, [-150, -10], reach), [-40, 120], carry);
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const onRack = t < 1.7;
	const jx = onRack ? HOOK[0] : hR[0], jy = onRack ? HOOK[1] : hR[1];
	const swing = onRack ? 0 : 4 * Math.sin((t - 1.7) * 5) * Math.exp(-(t - 1.7) * 1.5);
	return (<Fade><Stage s={ez(t, 0, 3.5, 1, 1.06)} fy={1000}>
		<Hallway />
		<CoatRack x={HOOK[0] + 60} top={HOOK[1] - 6} bottom={1760} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0.2, armR, look: 0.8 * reach * (1 - carry), gx: 4 * reach, gy: -4 * reach * (1 - carry) + 4 * carry}} />
		<g transform={`translate(${jx},${jy}) rotate(${swing}) scale(${JS})`}><Jacket /></g>
	</Stage></Fade>);
};
// R2 85.30–88.34 the pocket feels heavy… and warm
const R2: React.FC = () => {
	const t = useT();
	const armR: [number, number] = [-40, 120];
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const sag = t > 0.3 ? 14 * (1 - Math.exp(-(t - 0.3) * 3) * Math.cos((t - 0.3) * 9)) : 0;
	return (<Fade><Stage s={1.7} fx={520} fy={1050}>
		<Hallway />
		<CoatRack x={HOOK[0] + 60} top={HOOK[1] - 6} bottom={1760} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0.15 * (1 - ez(t, 0.6, 1.2, 0, 1)), armR, browIn: 6 * ez(t, 0.8, 1.4, 0, 1), gx: -2, gy: 6}} />
		<g transform={`translate(${hR[0]},${hR[1] + sag}) scale(${JS})`}><Jacket glow={ez(t, 1.2, 2.6, 0, 1)} bulge={ez(t, 0.4, 1, 0, 1)} t={t} /></g>
	</Stage></Fade>);
};
// R3 88.34–91.78 puzzled, he reaches inside the pocket
const R3: React.FC = () => {
	const t = useT();
	const armR: [number, number] = [-40, 120];
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const reach = ez(t, 1.0, 2.6, 0, 1);
	const armL = blend(REST_L, [-4, -22], reach);
	const surprised = ez(t, 0, 0.3, 0, 1) * (1 - ez(t, 1.0, 1.5, 0, 0.6));
	return (<Fade d={6}><Stage s={1.95} fx={500} fy={1000}>
		<Hallway />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0, armR, armL, browUp: 6 * surprised, mouthO: 0.6 * surprised, browIn: 5 * (1 - surprised), gx: -3, gy: 6}} />
		<g transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><Jacket glow={0.9} bulge={1} t={t} /></g>
		<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR, armL}} />
		<g opacity={ez(t, 1.6, 2.0, 0, 1)} transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><JacketPocketFront bulge={1} /></g>
	</Stage></Fade>);
};
// R4 91.78–97.57 what he found inside was the last thing he expected — cut to black before the reveal
const R4: React.FC = () => {
	const t = useT();
	const armR: [number, number] = [-40, 120];
	const hR = toScreen(hand('R', armR[0], armR[1]), DAD.x, DAD.y, DAD.s);
	const pk = [hR[0] + JACKET_POCKET.x * JS, hR[1] + 14 + JACKET_POCKET.y * JS];
	const wiggle = Math.sin(t * 7) * Math.max(0, Math.sin(t * 1.3)) * 0.6;
	const black = t > 4.85 ? 1 : 0;
	return (<AbsoluteFill>
		<Stage s={ez(t, 0, 4.8, 3.2, 4.2)} fx={pk[0]} fy={pk[1]}>
			<Hallway />
			<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, smile: 0, armR, armL: [-4, -22], browIn: 5, gx: -3, gy: 6}} />
			<g transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><Jacket glow={1} bulge={1 + wiggle * 0.4} t={t} /></g>
			<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR, armL: [-4, -22]}} />
			<g transform={`translate(${hR[0]},${hR[1] + 14}) scale(${JS})`}><JacketPocketFront bulge={1 + wiggle * 0.4} /></g>
		</Stage>
		<AbsoluteFill style={{background: '#000', opacity: black}} />
	</AbsoluteFill>);
};

const SCENES: [React.FC, number, number][] = [
	[A, 0, 5.40], [B, 5.40, 10.26], [C_, 10.26, 13.22], [D, 13.22, 20.82], [E, 20.82, 26.14], [F, 26.14, 28.46],
	[G, 28.46, 35.02], [H, 35.02, 40.0], [I, 40.0, 42.74], [J, 42.74, 49.48], [K, 49.48, 55.24], [L_, 55.24, 58.38],
	[M, 58.38, 63.12], [ShotVisit, 63.12, 67.62], [ShotNibble, 67.62, 73.78], [P_, 73.78, 77.06], [Q, 77.06, 81.76],
	[R1, 81.76, 85.30], [R2, 85.30, 88.34], [R3, 88.34, 91.78], [R4, 91.78, 97.567],
];

export const Episode: React.FC = () => (
	<AbsoluteFill style={{background: '#f1e1c3'}}>
		{SCENES.map(([Comp, a, b], i) => (
			<Sequence key={i} from={S(a)} durationInFrames={S(b) - S(a) + (i < SCENES.length - 1 ? 9 : 1)}>
				{i === 13 || i === 14 ? <Fade><Comp /></Fade> : <Comp />}
			</Sequence>
		))}
		<Img src={staticFile('grain.png')} style={{position: 'absolute', width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.14}} />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(110,70,40,0.2))'}} />
	</AbsoluteFill>
);
