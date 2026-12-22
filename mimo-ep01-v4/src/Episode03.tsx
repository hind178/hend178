import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, wave} from './kit';
import {AdultHind, Mother, Father, Bust, Yasser, NeighbourBoy} from './hindC/rig';
import {Hind34, handPoint} from './hindC/Hind34';
import {Mimo, Nut} from './Mimo';
import {RoomWide, House} from './Room';
import {SetDefs, Sofa} from './Sets';
import {Mood, LivingRoom4, Hallway4} from './Sets4';
import {HindBack} from './Backs';
import {Snow, SnowyHouse, HouseInside} from './SetsEp2';
import {SnowStreet, Storehouse, SpringTree, WishWindow} from './SetsEp3';

/* MIMO — Episode 03 (finale). Same V5/EP02 characters, sets and engine; timed to the Episode 03 narration (98.35 s). */
type A3 = [number, number, number];
const useT = () => useCurrentFrame() / FPS;
const S_ = (s: number) => Math.round(s * FPS);
const mixA = (a: A3, b: A3, k: number): A3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const blinkAt = (t: number, k = 0) => ((t + 0.4 + k) % 3.3 < 0.12 ? 0.1 : 1);
const talk = (t: number, on: number) => on * (0.25 + 0.45 * Math.abs(Math.sin(t * 8.5)) * (0.6 + 0.4 * Math.sin(t * 2.3)));
const camOn = (fx: number, fy: number, z: number, cx = 540, cy = 960) => `translate(${cx},${cy}) scale(${z}) translate(${-fx},${-fy})`;
const Stage: React.FC<{children: React.ReactNode; cam?: string}> = ({children, cam}) => (
	<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
		<Defs /><SetDefs />
		<g transform={cam}>{children}</g>
	</svg>
);
const Fade: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 8}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: Math.min(1, f / d)}}>{children}</AbsoluteFill>;
};
const rot = (p: number[], c: number[], deg: number) => {const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];};
const hand = (side: 'L' | 'R', up: number, fore: number) => side === 'L' ? rot(rot([320, 1060], [320, 760], fore), [338, 505], up) : rot(rot([680, 1060], [680, 760], fore), [662, 505], up);
const toScreen = (p: number[], x: number, y: number, s: number) => [x + (p[0] - 500) * s, y + (p[1] - 1860) * s];
const H34 = (x: number, y: number, s: number) => (p: number[]) => [x + (p[0] - 560) * s, y + (p[1] - 700) * s];
const F_REST: A3 = [-6, 12, 0], N_REST: A3 = [6, -10, 0], N_CHEST: A3 = [-8, -125, 0], F_CHEEK: A3 = [-20, -150, 80];
const M34 = 0.76;

/* tears for the three-quarter Hind, in her local (unscaled) space */
const EYE_L = [566, 298], EYE_R = [638, 300];
const Tears: React.FC<{x: number; y: number; s: number; t: number; k: number; flip?: boolean}> = ({x, y, s, t, k, flip}) => {
	if (k <= 0) return null;
	const L = H34(x, y, s);
	return (<g opacity={k}>{[EYE_L, EYE_R].map((e, i) => {
		const ph = (t * 0.55 + i * 0.45) % 1;
		const [ex, ey] = L(flip ? [1120 - e[0], e[1]] : e);
		return (<g key={i}>
			<path d={`M ${ex - 4 * s},${ey + 12 * s} C ${ex - 6 * s},${ey + 40 * s} ${ex - 2 * s},${ey + 60 * s} ${ex - 4 * s},${ey + 80 * s}`} stroke="#d9ecf6" strokeWidth={4 * s} fill="none" opacity={0.75} strokeLinecap="round" />
			<ellipse cx={ex - 4 * s} cy={ey + (16 + 70 * ph) * s} rx={4.5 * s} ry={6.5 * s} fill="#e6f4fb" stroke="#9cc3d8" strokeWidth={0.8 * s} opacity={1 - ph * 0.6} />
			<ellipse cx={ex - 5.5 * s} cy={ey + (14 + 70 * ph) * s} rx={1.4 * s} ry={2 * s} fill="#fff" />
		</g>);
	})}</g>);
};
/* a second, wild squirrel: Mimo's code, a little smaller, darker and greyer coat */
const WildSquirrel: React.FC<{x: number; y: number; scale: number; flip?: boolean; pose: React.ComponentProps<typeof Mimo>['pose']}> = (p) => (
	<g style={{filter: 'hue-rotate(-14deg) saturate(0.72) brightness(0.86)'}}><Mimo {...p} /></g>
);
/* living room in winter (snow in the window) */
const WinterRoom: React.FC<{t: number; sofa?: boolean; evening?: number}> = ({t, sofa = true, evening = 0.7}) => (
	<g>
		<LivingRoom4 t={t} evening={evening} teaTable={false} sofa={sofa} />
		<rect x={117} y={307} width={286} height={436} fill="#9fb4cc" opacity={0.5} />
		<Snow t={t} x={117} y={307} w={286} h={436} n={50} seed={2} />
		<path d="M 117,700 C 180,690 330,694 403,700 L 403,743 L 117,743 Z" fill="#fbfdff" opacity={0.9} />
	</g>
);
const WinterBrotherRoom: React.FC<{t: number; empty?: boolean}> = ({t}) => (
	<g><RoomWide /><House x={820} y={560} />
		<rect x={78} y={258} width={304} height={454} fill="#c9d6e4" opacity={0.6} />
		<Snow t={t} x={78} y={258} w={304} h={454} n={40} seed={5} /></g>
);
const SpringBrotherRoom: React.FC<{t: number}> = ({t}) => (
	<g><RoomWide /><House x={820} y={560} />
		<path d="M 382,300 L 1000,1500 L 640,1500 L 230,712 Z" fill="#fff2c8" opacity={0.22 + 0.03 * wave(t, 0.3)} /></g>
);

/* ======================= SHOTS ======================= */
// 1 · 0–1.58 "Mimo disappeared again" — the empty little house
const S1: React.FC = () => {
	const t = useT();
	return (<Mood mood="worry"><Stage cam={camOn(540, 980, ez(t, 0, 1.6, 1.25, 1.15))}><HouseInside t={t} /></Stage></Mood>);
};
// 2 · 1.58–4.96 this time Hind was really afraid for him
const S2: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage cam={camOn(600, 680, ez(t, 0, 3.4, 1.55, 1.8))}>
		<g style={{filter: 'blur(3px)'}}><WinterBrotherRoom t={t} /></g>
		<Hind34 x={500} y={1300} s={1.5} P={{t, gx: 3 + 3 * Math.sin(t * 0.9), gy: 4, browIn: 9, browUp: 3, smile: 0, headTilt: -2 + 1.5 * Math.sin(t * 0.7), blink: blinkAt(t), near: mixA(N_REST, N_CHEST, ez(t, 0.6, 1.6, 0, 1)), far: F_REST}} />
	</Stage></Mood></Fade>);
};
// 3 · 4.96–8.72 her first thought: maybe her father took him to the village — she goes to him
const S3: React.FC = () => {
	const t = useT();
	const k = ez(t, 0.2, 2.8, 0, 1);
	return (<Fade><Mood mood="night"><Stage cam={camOn(560, 1150, 1.05)}>
		<WinterRoom t={t} />
		<Father x={780} y={1830} scale={0.68} pose={{t, smile: 0.2, turn: -0.4, gx: -6, gy: 1, look: ez(t, 2.4, 3.0, 0, 1)}} />
		<AdultHind x={lerp(160, 420, k)} y={lerp(1800, 1840, k)} scale={0.7} pose={{t, p: t * Math.PI * 2 * 0.95, walk: t > 0.2 && t < 2.8 ? 1 : 0, turn: 0.45, browIn: 7, browUp: 3, smile: 0, gx: 6, mouthO: talk(t, t > 3.0 ? 1 : 0)}} />
	</Stage></Mood></Fade>);
};
// 4 · 8.72–11.76 but when she asked, he said he knew nothing
const S4: React.FC = () => {
	const t = useT();
	const dad = {x: 640, y: 1830, s: 0.68};
	const head = toScreen([500, 300], dad.x, dad.y, dad.s);
	const shake = 7 * Math.sin(t * 7) * ez(t, 0.4, 0.7, 0, 1) * (1 - ez(t, 1.6, 2.0, 0, 1));
	return (<Fade><Mood mood="night"><Stage cam={camOn(head[0], head[1] + 90, 2.6)}>
		<WinterRoom t={t} />
		<Father x={dad.x} y={dad.y} scale={dad.s} pose={{t, smile: 0, browIn: 8, browUp: 4, turn: -0.25, gx: -5, gy: 2, headTilt: shake, mouthO: talk(t, t > 1.0 && t < 2.8 ? 1 : 0)}} />
	</Stage></Mood></Fade>);
};
// 5 · 11.76–13.82 it was cold, and snowing — no Mimo on the sill this time
const S5: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="night"><Stage cam={camOn(540, ez(t, 0, 2.1, 1000, 900), ez(t, 0, 2.1, 1.35, 1.1))}><SnowyHouse t={t} mimo={false} /></Stage></Mood></Fade>);
};
// 6 · 13.82–17.80 she feared he had gone outside and died of the cold — little paw prints vanish under the snow
const S6: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage cam={camOn(lerp(470, 620, ez(t, 0, 4, 0, 1)), lerp(1340, 1000, ez(t, 0, 4, 0, 1)), lerp(1.7, 1.05, ez(t, 0, 4, 0, 1)))}>
		<SnowStreet t={t} prints={1 - ez(t, 1.0, 3.8, 0, 1)} />
	</Stage></Mood></Fade>);
};
// 7 · 17.80–19.76 they searched everywhere
const S7: React.FC = () => {
	const t = useT();
	const k = ez(t, 0, 1.9, 0, 1);
	return (<Fade><Mood mood="worry"><Stage cam={camOn(620, 1050, 1.0)}>
		<WinterBrotherRoom t={t} />
		<Yasser x={620} y={1820} scale={0.74} pose={{t, look: 1, gx: 6, gy: -9, browIn: 6, browUp: 4, turn: 0.35, headTilt: -4, armR: [lerp(-20, -150, ez(t, 0.3, 1.0, 0, 1)), lerp(-30, 10, ez(t, 0.3, 1.0, 0, 1))]}} />
		<Mother x={lerp(120, 300, k)} y={1850} scale={0.66} pose={{t, p: t * Math.PI * 2 * 0.9, walk: 1, turn: 0.4, browIn: 7, smile: 0, gx: 5, gy: -3}} />
	</Stage></Mood></Fade>);
};
// 8 · 19.76–21.58 they even asked the neighbours
const S8: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage cam={camOn(300, 1200, 1.35)}>
		<SnowStreet t={t} />
		<Father x={250} y={1640} scale={0.5} pose={{t, turn: 0.6, browIn: 6, smile: 0, gx: 6, gy: -1, mouthO: talk(t, 1), armR: [-30, -40 + 6 * Math.sin(t * 3)]}} />
		<Yasser x={430} y={1660} scale={0.5} pose={{t, turn: 0.2, browIn: 6, smile: 0, gx: 4, gy: -2}} />
	</Stage></Mood></Fade>);
};
// 9 · 21.58–22.94 no news at all — they walk home with heavy steps
const S9: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage cam={camOn(480, 1040, 1.1)}>
		<SnowStreet t={t} />
		<Father x={lerp(380, 220, t / 1.4)} y={1660} scale={0.5} pose={{t, p: t * Math.PI * 2 * 0.8, walk: 0.8, turn: -0.5, browIn: 7, smile: 0, gx: -4, gy: 6, headTilt: -3}} />
		<Yasser x={lerp(560, 400, t / 1.4)} y={1680} scale={0.5} pose={{t, p: t * Math.PI * 2 * 0.8 + 1, walk: 0.8, turn: -0.5, browIn: 6, smile: 0, gx: -4, gy: 6}} />
	</Stage></Mood></Fade>);
};
// 10 · 22.94–25.64 Hind cried for Mimo
const S10: React.FC = () => {
	const t = useT();
	const x = 500, y = 1300, s = 1.5;
	return (<Fade><Mood mood="worry"><Stage cam={camOn(600, 700, ez(t, 0, 2.7, 1.7, 1.95))}>
		<g style={{filter: 'blur(3px)'}}><WinterBrotherRoom t={t} /></g>
		<Hind34 x={x} y={y} s={s} P={{t, gx: 2, gy: 8, browIn: 11, browUp: 7, smile: 0, blink: 0.55 + 0.1 * Math.sin(t * 2), headTilt: -4 + 1.2 * Math.sin(t * 5.5) * ez(t, 0.6, 1, 0, 1), breathe: 1.6, near: mixA(N_REST, N_CHEST, ez(t, 0.2, 1.2, 0, 1)), far: F_REST}} />
		<Tears x={x} y={y} s={s} t={t} k={ez(t, 0.3, 0.9, 0, 1)} />
	</Stage></Mood></Fade>);
};
// 11 · 25.64–28.32 three years he had been part of their lives (memory)
const S11: React.FC = () => {
	const t = useT();
	const hx = 430, hy = 1240, s = 1.35, L = H34(hx, hy, s);
	const palm = handPoint('far', F_CHEEK, 62);
	const f = L([620, 360]);
	return (<Fade d={10}><Mood mood="nostalgia"><Stage cam={camOn(f[0], f[1], ez(t, 0, 2.7, 1.1, 1.2))}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={hx} y={hy} s={s} P={{t, gx: 7, smile: 0.9, laugh: 0.4, happyEyes: 0.6, headTilt: 6, blink: blinkAt(t), far: F_CHEEK, farHand: 'offer', farInFront: true, near: mixA(N_REST, N_CHEST, 0.7)}}
			mimoOnShoulder={<Mimo x={palm[0] - 6} y={palm[1] - 6} scale={M34} flip pose={{t, age: 1, hold: 0.3, tilt: 8 + 6 * Math.max(0, Math.sin(t * 3)), headTurn: -6, ear: 1}} />} />
	</Stage></Mood></Fade>);
};
// 12 · 28.32–31.12 … and suddenly he was gone, without a word
const S12: React.FC = () => {
	const t = useT();
	return (<Fade d={10}><Mood mood="worry"><Stage cam={camOn(820, 480, ez(t, 0, 2.8, 1.6, 2.6))}>
		<WinterBrotherRoom t={t} />
	</Stage></Mood></Fade>);
};
// 13 · 31.12–35.08 the first day, the second, the third — light comes and goes on the window; Hind waits
const S13: React.FC = () => {
	const t = useT();
	const ev = 0.5 - 0.5 * Math.cos((t / 3.96) * Math.PI * 6);
	const hx = 420, hy = 1300, s = 1.35;
	return (<Fade><Mood mood="worry"><Stage cam={camOn(520, 1000, 1.02)}>
		<WinterRoom t={t} sofa={false} evening={ev} />
		<Sofa x={60} y={1140} w={900} />
		<Hind34 x={hx} y={hy} s={s} P={{t, gx: -2, gy: 9, smile: 0, browIn: 8, browUp: 3, blink: blinkAt(t), headTilt: -3, near: N_CHEST, nearHand: 'relaxed', far: F_REST}} />
	</Stage></Mood></Fade>);
};
/* the front door (opens inward), seen from inside; doorway x 400..660, sill y 1420 */
const FrontDoor: React.FC<{t: number; open: number; knock?: number}> = ({t, open, knock = 0}) => (
	<g>
		<Hallway4 t={t} />
		<rect x={386} y={546} width={288} height={888} fill="#7a4a26" stroke="#4a2812" strokeWidth={2} />
		<rect x={400} y={560} width={260} height={860} fill="#dfe8f2" />
		<path d="M 400,1300 C 480,1290 580,1294 660,1300 L 660,1420 L 400,1420 Z" fill="#fbfdff" />
		<Snow t={t} x={400} y={560} w={260} h={860} n={30} seed={8} />
		<g transform={`translate(${knock * 2},0) translate(400,0) scale(${1 - 0.86 * open},1) translate(-400,0)`}>
			<rect x={400} y={560} width={260} height={860} fill="url(#sWood)" stroke="#4a2812" strokeWidth={2} />
			<rect x={426} y={600} width={208} height={330} rx={6} fill="none" stroke="#5a341a" strokeWidth={3} />
			<rect x={426} y={1000} width={208} height={360} rx={6} fill="none" stroke="#5a341a" strokeWidth={3} />
			<circle cx={630} cy={990} r={10} fill="#d9b06a" stroke="#7a5528" strokeWidth={1.4} />
		</g>
	</g>
);
// 14 · 35.08–37.96 on the fourth day, a child knocked at their door
const S14: React.FC = () => {
	const t = useT();
	const knock = [0.25, 0.5, 0.75, 1.15, 1.4].some((k) => t > k && t < k + 0.08) ? 1 : 0;
	const open = ez(t, 1.8, 2.5, 0, 1);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(530, ez(t, 1.8, 2.8, 1000, 1080), ez(t, 1.8, 2.8, 1.5, 1.3))}>
		<FrontDoor t={t} open={open} knock={knock} />
		{open > 0.05 && <NeighbourBoy x={560} y={1420} scale={0.36} pose={{t, smile: 0.4, gx: -2, gy: -4, browUp: 4, turn: -0.1}} />}
		{open > 0.05 && <FrontDoorLeaf t={t} open={open} />}
	</Stage></Mood></Fade>);
};
const FrontDoorLeaf: React.FC<{t: number; open: number}> = ({open}) => (
	<g transform={`translate(400,0) scale(${1 - 0.86 * open},1) translate(-400,0)`}>
		<rect x={400} y={560} width={260} height={860} fill="url(#sWood)" stroke="#4a2812" strokeWidth={2} />
	</g>
);
// 15 · 37.96–42.74 "there's a squirrel in a storehouse, on the next street — maybe it's yours"
const S15: React.FC = () => {
	const t = useT();
	const boy = {x: 560, y: 1420, s: 0.36};
	const head = toScreen([500, 330], boy.x, boy.y, boy.s);
	return (<Fade><Mood mood="warm"><AbsoluteFill>
		<Stage cam={camOn(head[0] - 20, head[1] + 110, 2.6)}>
			<FrontDoor t={t} open={1} />
			<NeighbourBoy x={boy.x} y={boy.y} scale={boy.s} pose={{t, smile: 0.35 + 0.3 * ez(t, 3.4, 4.0, 0, 1), gx: -3, gy: -5, browUp: 5, mouthO: talk(t, t < 4.4 ? 1 : 0), headTilt: 3 * Math.sin(t * 1.3), armL: [lerp(1.5, 60, ez(t, 0.8, 1.4, 0, 1)) * (1 - ez(t, 3.0, 3.6, 0, 1)), lerp(0, 40, ez(t, 0.8, 1.4, 0, 1)) * (1 - ez(t, 3.0, 3.6, 0, 1))]}} />
		</Stage>
		<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}><Defs /><HindBack x={900} y={1680} s={1.1} tilt={-8} t={t} /></svg>
	</AbsoluteFill></Mood></Fade>);
};
// 16 · 42.74–46.62 at once Yasser, Hind's brother, went with the child to see
const S16: React.FC = () => {
	const t = useT();
	const k = t / 3.9;
	return (<Fade><Mood mood="worry"><Stage cam={camOn(lerp(320, 600, k), 1110, 1.2)}>
		<SnowStreet t={t} />
		<Yasser x={lerp(120, 640, k)} y={1700} scale={0.5} pose={{t, p: t * Math.PI * 2 * 0.95, walk: 1, turn: 0.55, browIn: 4, browUp: 3, smile: 0.1, gx: 6}} />
		<NeighbourBoy x={lerp(250, 790, k)} y={1720} scale={0.3} pose={{t, p: t * Math.PI * 2 * 1.3, walk: 1, turn: 0.55, smile: 0.4, gx: 6, armL: [lerp(-3, -20, ez(t, 1.5, 2, 0, 1)), -30]}} />
	</Stage></Mood></Fade>);
};
// 17 · 46.62–50.02 and it really was Mimo — Mimo was alive
const S17: React.FC = () => {
	const t = useT();
	return (<Fade d={6}><Mood mood="suspense" fx={600} fy={900} k={1.6}><Stage cam={camOn(lerp(420, 700, ez(t, 0.6, 2.6, 0, 1)), lerp(1200, 1110, ez(t, 0.6, 2.6, 0, 1)), lerp(1.0, 2.6, ez(t, 0.6, 2.6, 0, 1)))}>
		<Storehouse t={t} door={ez(t, 0, 0.6, 0, 1)} />
		<Mimo x={700} y={1180} scale={0.6} pose={{t, age: 1, hold: 0.3, headTurn: lerp(10, -14, ez(t, 1.4, 2.0, 0, 1)), ear: ez(t, 1.4, 1.8, 0, 1), tailFlick: 0.6}} />
	</Stage></Mood></Fade>);
};
// 18 · 50.02–54.62 despite all Yasser's attempts, Mimo would not come home
const S18: React.FC = () => {
	const t = useT();
	const yas = {x: 360, y: 1640, s: 0.62};
	const reach = ez(t, 0.4, 1.4, 0, 1) * (1 - ez(t, 3.6, 4.4, 0, 1));
	const armR: [number, number] = [lerp(-3, -78, reach), lerp(0, -18, reach)];
	const hp = toScreen(hand('R', armR[0], armR[1]), yas.x, yas.y, yas.s);
	const hop = ez(t, 1.9, 2.5, 0, 1);
	const mx = lerp(720, 690, hop), my = lerp(1180, 980, hop) - Math.sin(hop * Math.PI) * 120;
	return (<Fade><Mood mood="worry"><Stage cam={camOn(560, 1200, 1.25)}>
		<Storehouse t={t} door={1} />
		<Mimo x={mx} y={my} scale={0.6} pose={{t, age: 1, hold: hop > 0 && hop < 1 ? 0 : 0.3, run: hop > 0 && hop < 1 ? 1 : 0, runPh: t * 20, headTurn: -16, ear: 1, tailFlick: 0.8, tilt: hop > 0 && hop < 1 ? -20 : 0}} />
		<Yasser x={yas.x} y={yas.y} scale={yas.s} pose={{t, turn: 0.55, smile: 0.35 * (1 - ez(t, 2.4, 3, 0, 1)), browIn: 3 + 5 * ez(t, 2.4, 3, 0, 1), browUp: 3, gx: 7, gy: lerp(-3, -8, hop), mouthO: talk(t, t > 0.6 && t < 2.2 ? 0.8 : 0), armR}} />
		{reach > 0.05 && <g transform={`translate(${hp[0] + 6},${hp[1] - 4}) scale(1.1)`}><Nut kind="bread" /></g>}
	</Stage></Mood></Fade>);
};
// 19 · 54.62–58.18 so Hind and her family decided to let him be
const S19: React.FC = () => {
	const t = useT();
	const nod = 4 * Math.sin(t * 3.2) * ez(t, 1.6, 2.0, 0, 1) * (1 - ez(t, 2.8, 3.2, 0, 1));
	return (<Fade><Mood mood="night"><Stage cam={camOn(560, 1180, 1.02)}>
		<WinterRoom t={t} />
		<Mother x={230} y={1810} scale={0.6} pose={{t, smile: 0.15, browIn: 5, turn: 0.4, gx: 6, gy: 1}} />
		<Father x={820} y={1830} scale={0.66} pose={{t, smile: 0.15, browIn: 5, turn: -0.4, gx: -6, gy: 1, mouthO: talk(t, t < 1.6 ? 1 : 0), armL: [lerp(1.5, -20, ez(t, 0.2, 0.8, 0, 1)), lerp(0, -50, ez(t, 0.2, 0.8, 0, 1))]}} />
		<AdultHind x={530} y={1880} scale={0.66} pose={{t, smile: 0.1 + 0.15 * ez(t, 2.6, 3.4, 0, 1), browIn: 7, browUp: 3, gx: 3, gy: 4, headTilt: nod}} />
	</Stage></Mood></Fade>);
};
// 20 · 58.18–63.90 maybe Mimo was looking for another life — a family, living as squirrels do (spring)
const S20: React.FC = () => {
	const t = useT();
	const BY = 1000;
	const come = ez(t, 2.2, 3.8, 0, 1);
	const running = come > 0 && come < 1;
	return (<Fade d={12}><Mood mood="happy"><Stage cam={camOn(600, 940, ez(t, 0, 5.7, 1.25, 1.45))}>
		<SpringTree t={t} branchY={BY} melt={ez(t, 0, 2, 0, 1)} />
		<Mimo x={560} y={BY + 34} scale={0.5} pose={{t, age: 1, hold: 0.3, headTurn: lerp(-4, 14, ez(t, 2.8, 3.4, 0, 1)), ear: 1, tailFlick: 0.6}} />
		<WildSquirrel x={lerp(1000, 680, come)} y={BY + 22 - (running ? Math.abs(Math.sin(t * 18)) * 8 : 0)} scale={0.44} flip={false} pose={{t, age: 1, hold: running ? 0 : 0.3, run: running ? 1 : 0, runPh: t * 20, headTurn: -8, ear: 1, tailFlick: 0.7}} />
	</Stage></Mood></Fade>);
};
// 21 · 63.90–67.96 when Hind was a little girl she wished for a squirrel called Mimo
const S21: React.FC = () => {
	const t = useT();
	return (<Fade d={12}><Mood mood="nostalgia"><Stage cam={camOn(540, 1000, ez(t, 0, 4, 1.0, 1.12))}>
		<WishWindow t={t} />
		<Bust who="hind" x={460} y={1600} scale={0.7} t={t} smile={0.55} gx={6} gy={-9} tilt={6} browUp={3} />
	</Stage></Mood></Fade>);
};
// 22 · 67.96–70.44 and years later, her wish came true (a tiny Mimo in her palm)
const S22: React.FC = () => {
	const t = useT();
	const hx = 430, hy = 1240, s = 1.35, L = H34(hx, hy, s);
	const palm = handPoint('far', [-60, -95, 60], 62);
	const f = L([640, 520]);
	return (<Fade d={10}><Mood mood="nostalgia"><Stage cam={camOn(f[0], f[1], 1.25)}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={hx} y={hy} s={s} P={{t, gx: 4, gy: 8, smile: 1, headTilt: 7, blink: blinkAt(t), far: [-60, -95, 60], farHand: 'offer', farInFront: true, near: N_REST}}
			mimoOnShoulder={<Mimo x={palm[0] - 4} y={palm[1] - 4} scale={0.5} flip pose={{t, age: 0.25, hold: 0.3, headTurn: -10, ear: 1}} />} />
	</Stage></Mood></Fade>);
};
// 23 · 70.44–73.64 and she lived three years of the most beautiful memories with him
const S23: React.FC = () => {
	const t = useT();
	return (<Fade d={10}><Mood mood="nostalgia"><Stage cam={camOn(430, 1250, ez(t, 0, 3.2, 1.45, 1.55))}>
		<LivingRoom4 t={t} sofa={false} teaTable={false} />
		<Sofa x={200} y={1140} />
		<Mimo x={420} y={1160} scale={0.6} pose={{t, age: 1, hold: 1, nibble: 1, food: 'walnut', tailFlick: 0.8, ear: 1}} />
		<Bust who="brother" x={300} y={1500} scale={0.55} t={t} smile={1} gx={3} gy={-6} tilt={5} />
		<Bust who="hind" x={570} y={1500} scale={0.55} t={t} smile={1} gx={-4} gy={-6} tilt={-5} />
	</Stage></Mood></Fade>);
};
// 24 · 73.64–78.06 but Mimo taught her a lesson she never expected from a little squirrel (spring at the window)
const S24: React.FC = () => {
	const t = useT();
	return (<Fade d={10}><Mood mood="warm"><Stage cam={camOn(560, 900, ez(t, 0, 4.4, 1.05, 1.15))}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={560} y={1300} s={1.5} flip P={{t, gx: 7, gy: -2, browIn: 2, smile: 0.35 + 0.2 * ez(t, 2, 3, 0, 1), headTilt: -3 + 2 * Math.sin(t * 0.8), blink: blinkAt(t, 1), near: N_REST, far: F_REST}} />
	</Stage></Mood></Fade>);
};
// 25 · 78.06–83.78 not everything we love must stay ours; sometimes love means letting it be free
const S25: React.FC = () => {
	const t = useT();
	const BY = 1000;
	const go = ez(t, 2.6, 4.4, 0, 1);
	const run = go > 0 && go < 1 ? 1 : 0;
	return (<Fade d={10}><Mood mood="happy"><Stage cam={camOn(lerp(600, 560, go), lerp(1000, 900, go), ez(t, 0, 5.7, 1.0, 1.1))}>
		<SpringTree t={t} branchY={BY} />
		<g transform={`translate(${lerp(560, 300, go)},${lerp(BY + 34, BY - 60, go)}) rotate(${-14 * go})`}><Mimo x={0} y={0} scale={0.5} flip={go > 0} pose={{t, age: 1, hold: run ? 0 : 0.3, run, runPh: t * 20, ear: 1, tailFlick: 0.8}} /></g>
		<g transform={`translate(${lerp(690, 380, ez(t, 2.9, 4.6, 0, 1))},${lerp(BY + 22, BY - 70, ez(t, 2.9, 4.6, 0, 1))}) rotate(${-14 * ez(t, 2.9, 4.6, 0, 1)})`}><WildSquirrel x={0} y={0} scale={0.44} flip={t > 2.9} pose={{t, age: 1, hold: 0.3 * (1 - run), run, runPh: t * 20 + 1, ear: 1, tailFlick: 0.7}} /></g>
	</Stage></Mood></Fade>);
};
// 26 · 83.78–87.92 … even if our heart wishes it could stay with us forever
const S26: React.FC = () => {
	const t = useT();
	const x = 500, y = 1300, s = 1.5;
	return (<Fade><Mood mood="warm"><Stage cam={camOn(600, 720, ez(t, 0, 4.1, 1.5, 1.75))}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={x} y={y} s={s} P={{t, gx: 5, gy: 2, browIn: 6, browUp: 4, smile: 0.4 + 0.2 * ez(t, 1.5, 2.6, 0, 1), happyEyes: 0.3 * ez(t, 2, 3, 0, 1), headTilt: 4, blink: blinkAt(t), near: mixA(N_REST, N_CHEST, ez(t, 0.3, 1.4, 0, 1)), far: F_REST}} />
		<Tears x={x} y={y} s={s} t={t * 0.6} k={0.7 * ez(t, 1.0, 1.8, 0, 1)} />
	</Stage></Mood></Fade>);
};
// 27 · 87.92–92.42 even gone, Mimo stayed one of Hind's most beautiful memories (his house in the spring sun)
const S27: React.FC = () => {
	const t = useT();
	return (<Fade d={10}><Mood mood="nostalgia"><Stage cam={camOn(lerp(820, 700, ez(t, 0, 4.5, 0, 1)), lerp(480, 640, ez(t, 0, 4.5, 0, 1)), ez(t, 0, 4.5, 3.0, 1.6))}>
		<SpringBrotherRoom t={t} />
	</Stage></Mood></Fade>);
};
// 28 · 92.42–98.35 a wish she made as a child, lived as a grown-up, kept in her heart forever — fade to black
const S28: React.FC = () => {
	const t = useT();
	const BY = 1000;
	const look = ez(t, 0.6, 1.2, 0, 1) * (1 - ez(t, 2.8, 3.2, 0, 1));
	const go = ez(t, 3.2, 4.6, 0, 1);
	const run = go > 0 && go < 1 ? 1 : 0;
	const black = ez(t, 4.5, 5.9, 0, 1);
	return (<AbsoluteFill>
		<Fade d={10}><Mood mood="happy"><Stage cam={camOn(lerp(640, 520, go), lerp(1000, 760, ez(t, 3, 5.9, 0, 1)), ez(t, 0, 5.9, 1.7, 1.25))}>
			<SpringTree t={t} branchY={BY} />
			<WildSquirrel x={780} y={BY + 8} scale={0.44} pose={{t, age: 1, hold: 0.3, headTurn: 6, ear: 1, tailFlick: 0.5}} />
			<g transform={`translate(${lerp(640, 330, go)},${lerp(BY + 22, BY - 90, go)}) rotate(${-16 * go})`}><Mimo x={0} y={0} scale={0.5} flip={look > 0.5 || go > 0} pose={{t, age: 1, hold: run ? 0 : 0.3, run, runPh: t * 20, headTurn: 18 * look, ear: 1, tailFlick: 0.7}} /></g>
		</Stage></Mood></Fade>
		<AbsoluteFill style={{background: '#000', opacity: black, left: -1400, width: 3880}} />
	</AbsoluteFill>);
};

const SCENES: [React.FC, number, number][] = [
	[S1, 0, 1.58], [S2, 1.58, 4.96], [S3, 4.96, 8.72], [S4, 8.72, 11.76], [S5, 11.76, 13.82], [S6, 13.82, 17.80],
	[S7, 17.80, 19.76], [S8, 19.76, 21.58], [S9, 21.58, 22.94], [S10, 22.94, 25.64], [S11, 25.64, 28.32], [S12, 28.32, 31.12],
	[S13, 31.12, 35.08], [S14, 35.08, 37.96], [S15, 37.96, 42.74], [S16, 42.74, 46.62], [S17, 46.62, 50.02], [S18, 50.02, 54.62],
	[S19, 54.62, 58.18], [S20, 58.18, 63.90], [S21, 63.90, 67.96], [S22, 67.96, 70.44], [S23, 70.44, 73.64], [S24, 73.64, 78.06],
	[S25, 78.06, 83.78], [S26, 83.78, 87.92], [S27, 87.92, 92.42], [S28, 92.42, 98.37],
];
export const EP03_FRAMES = 2951; // 98.351 s × 30

export const Episode03: React.FC = () => (
	<AbsoluteFill style={{background: '#1a120c'}}>
		{SCENES.map(([Comp, a, b], i) => (
			<Sequence key={i} from={S_(a)} durationInFrames={Math.min(EP03_FRAMES, S_(b)) - S_(a) + (i < SCENES.length - 1 ? 6 : 0)}>
				<Comp />
			</Sequence>
		))}
		<Img src={staticFile('grain.png')} style={{position: 'absolute', left: -1400, width: 3880, height: 1920, objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.12}} />
	</AbsoluteFill>
);
