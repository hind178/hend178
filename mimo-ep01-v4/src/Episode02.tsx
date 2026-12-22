import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, wave} from './kit';
import {AdultHind, Mother, Father, Bust} from './hindC/rig';
import {Hind34, handPoint, Pose34} from './hindC/Hind34';
import {Mimo} from './Mimo';
import {RoomWide, House} from './Room';
import {SetDefs, CoatRack, Jacket, JacketPocketFront, JACKET_POCKET, Door, Sofa} from './Sets';
import {Mood, LivingRoom4, Hallway4} from './Sets4';
import {HindBack} from './Backs';
import {Chair, Snow, SnowyHouse, HouseInside} from './SetsEp2';

/* MIMO — Episode 02. Same V5 characters, sets and engine; timed to the Episode 02 narration (122.28 s). */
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
/* rig helpers (same as EP01) */
const rot = (p: number[], c: number[], deg: number) => {const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];};
const hand = (side: 'L' | 'R', up: number, fore: number) => side === 'L' ? rot(rot([320, 1060], [320, 760], fore), [338, 505], up) : rot(rot([680, 1060], [680, 760], fore), [662, 505], up);
const toScreen = (p: number[], x: number, y: number, s: number) => [x + (p[0] - 500) * s, y + (p[1] - 1860) * s];
const H34 = (x: number, y: number, s: number) => (p: number[]) => [x + (p[0] - 560) * s, y + (p[1] - 700) * s];
const F_REST: A3 = [-6, 12, 0], N_REST: A3 = [6, -10, 0], N_CHEST: A3 = [-8, -125, 0], F_CHEEK: A3 = [-20, -150, 80];
const M34 = 0.76;

/* father & jacket — exactly as at the end of Episode 01 */
const DAD = {x: 380, y: 1800, s: 0.75};
const ARM_R: [number, number] = [-35, 120];
const JS = 0.75;
const HR = toScreen(hand('R', ARM_R[0], ARM_R[1]), DAD.x, DAD.y, DAD.s);
const POCKET = [HR[0] + JACKET_POCKET.x * JS, HR[1] + 14 + JACKET_POCKET.y * JS];
const HOOK = toScreen(hand('R', -150, -10), DAD.x, DAD.y, DAD.s);

/* ======================= SHOTS ======================= */
// 1 · 0–3.86 "What do you think Abu Hind found in his jacket pocket?"
const S1: React.FC = () => {
	const t = useT();
	const out = ez(t, 2.6, 3.8, 0, 1);
	const armL: [number, number] = [lerp(8, 1.5, out), lerp(-45, 0, out)];
	return (<Mood mood="suspense" fx={540} fy={960} k={1.1}><Stage cam={camOn(POCKET[0], POCKET[1], ez(t, 0, 3.86, 3.6, 4.2))}>
		<Hallway4 t={t} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR: ARM_R, armL, browIn: 5, gx: -3, gy: 7}} />
		<g transform={`translate(${HR[0]},${HR[1] + 14}) scale(${JS})`}><Jacket glow={1.4} bulge={1 + 0.3 * Math.sin(t * 5)} t={t} /></g>
		<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR: ARM_R, armL}} />
		<g transform={`translate(${HR[0]},${HR[1] + 14}) scale(${JS})`}><JacketPocketFront bulge={1} /></g>
	</Stage></Mood>);
};
// 2 · 3.86–7.62 the reveal: Mimo asleep, warm and peaceful, in the pocket
const S2: React.FC = () => {
	const t = useT();
	return (<Fade d={6}><Mood mood="warm"><Stage cam={camOn(POCKET[0], POCKET[1] - 18, ez(t, 0, 3.76, 4.6, 4.9))}>
		<Hallway4 t={t} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR: ARM_R, armL: [1.5, 0], smile: 1, gx: -3, gy: 7}} />
		<g transform={`translate(${HR[0]},${HR[1] + 14}) scale(${JS})`}>
			<Jacket glow={0.9} bulge={1} t={t} />
			<g transform={`translate(${JACKET_POCKET.x + 4},${JACKET_POCKET.y + 46})`}><Mimo x={0} y={0} scale={0.42} flip pose={{t, age: 1, sleep: 1, tilt: 30, hold: 0.3, tailFlick: 0}} /></g>
			<JacketPocketFront bulge={1} />
		</g>
		<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR: ARM_R, armL: [1.5, 0]}} />
		<circle cx={POCKET[0]} cy={POCKET[1] - 10} r={60} fill="#ffcf8a" opacity={0.18 + 0.04 * wave(t, 0.6)} filter="url(#sB30)" />
	</Stage></Mood></Fade>);
};
// 3 · 7.62–10.50 the father smiles down — as if the pocket were Mimo's second home
const S3: React.FC = () => {
	const t = useT();
	const head = toScreen([500, 330], DAD.x, DAD.y, DAD.s);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(lerp(head[0], (head[0] + POCKET[0]) / 2, ez(t, 0, 2.9, 0, 1)), lerp(head[1] + 30, (head[1] + POCKET[1]) / 2, ez(t, 0, 2.9, 0, 1)), ez(t, 0, 2.9, 3.4, 2.2))}>
		<Hallway4 t={t} />
		<Father x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR: ARM_R, armL: [1.5, 0], smile: 1, gx: -3, gy: 8, headTilt: 3}} />
		<g transform={`translate(${HR[0]},${HR[1] + 14}) scale(${JS})`}>
			<Jacket glow={0.6} bulge={1} t={t} />
			<g transform={`translate(${JACKET_POCKET.x + 4},${JACKET_POCKET.y + 46})`}><Mimo x={0} y={0} scale={0.42} flip pose={{t, age: 1, sleep: 1, tilt: 30, hold: 0.3}} /></g>
			<JacketPocketFront bulge={1} />
		</g>
		<Father only="armL" x={DAD.x} y={DAD.y} scale={DAD.s} pose={{t, armR: ARM_R, armL: [1.5, 0]}} />
	</Stage></Mood></Fade>);
};
/* jacket on the coat rack, Mimo asleep in its pocket */
const RackPocket: React.FC<{t: number; peek: number}> = ({t, peek}) => (
	<g>
		<CoatRack x={HOOK[0] + 60} top={HOOK[1] - 6} bottom={1760} />
		<g transform={`translate(${HOOK[0]},${HOOK[1]}) scale(${JS})`}>
			<Jacket glow={0.3} bulge={1} t={t} />
			<g transform={`translate(${JACKET_POCKET.x + 4},${JACKET_POCKET.y + 46 - 16 * peek})`}><Mimo x={0} y={0} scale={0.42} flip pose={{t, age: 1, sleep: peek > 0.5 ? 0 : 1, tilt: 30 - 20 * peek, hold: 0.3, ear: peek}} /></g>
			<JacketPocketFront bulge={1} />
		</g>
	</g>
);
// 4 · 10.50–12.90 from that day: his habit — sleeping in the jacket pocket (morning)
const S4: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="warm"><Stage cam={camOn(HOOK[0] - 20, HOOK[1] + 220, ez(t, 0, 2.4, 1.8, 2.0))}>
		<Hallway4 t={t} /><RackPocket t={t} peek={0} />
	</Stage></Mood></Fade>);
};
// 5 · 12.90–15.30 … again in the evening: a sleepy peek, then back to sleep
const S5: React.FC = () => {
	const t = useT();
	const peek = ez(t, 0.5, 0.9, 0, 1) * (1 - ez(t, 1.8, 2.2, 0, 1));
	const pk = [HOOK[0] + JACKET_POCKET.x * JS, HOOK[1] + JACKET_POCKET.y * JS];
	return (<Fade><Mood mood="night"><Stage cam={camOn(pk[0], pk[1] - 20, 3.6)}>
		<Hallway4 t={t} /><RackPocket t={t} peek={peek} />
	</Stage></Mood></Fade>);
};
// 6 · 15.30–18.46 the days pass and Mimo grows up (on the windowsill, day after day)
const S6: React.FC = () => {
	const t = useT();
	const k = t / 3.16;
	const ev = 0.5 - 0.5 * Math.cos(k * Math.PI * 4);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(260, 760, 2.1)}>
		<LivingRoom4 t={t} evening={ev} teaTable={false} />
		<rect x={60} y={736} width={400} height={24} rx={6} fill="#a8693c" stroke="#4a2812" strokeWidth={1.4} />
		<Mimo x={250} y={738} scale={lerp(0.3, 0.52, k)} pose={{t, age: lerp(0.2, 1, k), hold: 0.3, headTurn: -6, tailFlick: 0.3}} />
	</Stage></Mood></Fade>);
};
// 7 · 18.46–22.30 he chose his own place: up the wardrobe in her brother's room
const S7: React.FC = () => {
	const t = useT();
	const climb = ez(t, 0.3, 2.6, 0, 1);
	const onTop = t > 2.6;
	const cy = lerp(1400, 600, climb) - Math.abs(Math.sin(t * 10)) * 8 * (onTop ? 0 : 1);
	const sit = ez(t, 2.6, 3.1, 0, 1);
	return (<Fade><Mood mood="happy"><Stage cam={camOn(lerp(640, 690, climb), lerp(1150, 700, climb), 1.6)}>
		<RoomWide />
		{!onTop && <g transform={`translate(612,${cy}) rotate(-84)`}><Mimo x={0} y={0} scale={0.82} pose={{t, age: 1, hold: 0.1, run: 0.8, runPh: t * 22, tailFlick: 1}} /></g>}
		{onTop && <Mimo x={lerp(650, 720, sit)} y={555} scale={0.82} pose={{t, age: 1, hold: 0.3, tilt: 20 * (1 - sit), headTurn: -8, ear: 1, tailFlick: 0.5}} />}
	</Stage></Mood></Fade>);
};
// 8 · 22.30–25.52 there, they made him a small wooden house
const S8: React.FC = () => {
	const t = useT();
	const lift = ez(t, 0.2, 1.8, 0, 1);
	const dad = {x: 820, y: 1514, s: 0.5};
	const armL: [number, number] = [lerp(150, 176, lift), 0], armR: [number, number] = [lerp(-150, -176, lift), 0];
	const hl = toScreen(hand('L', armL[0], armL[1]), dad.x, dad.y, dad.s), hr = toScreen(hand('R', armR[0], armR[1]), dad.x, dad.y, dad.s);
	const hx = (hl[0] + hr[0]) / 2, hy = Math.min(hl[1], hr[1]);
	const placed = lift > 0.98;
	return (<Fade><Mood mood="happy"><Stage cam={camOn(760, 900, 1.15)}>
		<RoomWide />
		<House x={placed ? 820 : hx} y={placed ? 560 : hy} />
		<Mimo x={660} y={555} scale={0.82} pose={{t, age: 1, hold: 0.3, headTurn: 10, ear: 1, tailFlick: 0.4}} />
		<Father x={dad.x} y={dad.y} scale={dad.s} pose={{t, armL, armR, smile: 0.8, look: 1, gx: 2, gy: -6}} />
	</Stage></Mood></Fade>);
};
// 9 · 25.52–30.14 they never moved it — he had chosen the place himself
const S9: React.FC = () => {
	const t = useT();
	const peek = ez(t, 0.4, 1.2, 0, 1);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(820, 480, 3.2)}>
		<RoomWide />
		<House x={820} y={560} />
		<clipPath id="holeClip"><circle cx={820} cy={476} r={30} /></clipPath>
		<g clipPath="url(#holeClip)"><Mimo x={808} y={560 - 40 * peek + 20} scale={0.42} pose={{t, age: 1, hold: 0.3, headTurn: 6 * Math.sin(t * 0.8), ear: 1}} /></g>
	</Stage></Mood></Fade>);
};
// 10 · 30.14–33.14 three years with them: the joy of the house
const S10: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="happy"><Stage cam={camOn(430, 1250, 1.45)}>
		<LivingRoom4 t={t} sofa={false} teaTable={false} />
		<Sofa x={200} y={1140} />
		<Mimo x={420} y={1160} scale={0.6} pose={{t, age: 1, hold: 0.3, tailFlick: 0.8, ear: 1, headTurn: -10 + 8 * Math.sin(t * 1.5)}} />
		<Bust who="brother" x={300} y={1500} scale={0.55} t={t} smile={1} gx={3} gy={-6} tilt={5} />
		<Bust who="sister" x={570} y={1500} scale={0.55} t={t} smile={1} gx={-4} gy={-6} tilt={-5} />
	</Stage></Mood></Fade>);
};
// 11 · 33.14–35.74 … and Hind's closest friend
const S11: React.FC = () => {
	const t = useT();
	const hx = 430, hy = 1240, s = 1.35, L = H34(hx, hy, s);
	const palm = handPoint('far', F_CHEEK, 62);
	const f = L([620, 360]);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(f[0], f[1], 1.1)}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={hx} y={hy} s={s} P={{t, gx: 7, smile: 0.9, laugh: 0.6 * ez(t, 0.6, 0.8, 0, 1) * (1 - ez(t, 1.6, 1.9, 0, 1)), happyEyes: ez(t, 0.6, 0.8, 0, 1) * (1 - ez(t, 1.6, 1.9, 0, 1)), headTilt: 6, blink: blinkAt(t), far: F_CHEEK, farHand: 'offer', farInFront: true, near: mixA(N_REST, N_CHEST, 0.7)}}
			mimoOnShoulder={<Mimo x={palm[0] - 6} y={palm[1] - 6} scale={M34} flip pose={{t, age: 1, hold: 0.3, tilt: 8 + 6 * Math.max(0, Math.sin(t * 3)), headTurn: -6, ear: 1}} />} />
	</Stage></Mood></Fade>);
};
// 12 · 35.74–40.26 one day, Hind sat in the guest room with her tea
const S12: React.FC = () => {
	const t = useT();
	const sip = ez(t, 1.8, 2.4, 0, 1) * (1 - ez(t, 3.0, 3.6, 0, 1));
	const near: A3 = mixA(N_CHEST, [-14, -140, 0], sip);
	const hx = 420, hy = 1300, s = 1.35;
	return (<Fade><Mood mood="warm"><Stage cam={camOn(540, 1000, ez(t, 0, 4.5, 1, 1.05))}>
		<LivingRoom4 t={t} evening={0.25} teaTable={false} sofa={false} />
		<Sofa x={60} y={1140} w={900} />
		<Hind34 x={hx} y={hy} s={s} P={{t, gx: 3, gy: 6 - 4 * sip, smile: 0.45, blink: blinkAt(t), headTilt: 2 - 3 * sip, near, nearHand: 'relaxed', far: F_REST}} />
		{(() => {const g = H34(hx, hy, s)(handPoint('near', near, 50)); return <g transform={`translate(${g[0] + 10},${g[1] - 20})`}><ellipse cx={0} cy={40} rx={30} ry={8} fill="#e9e4da" stroke="#9a8f7e" strokeWidth={1} /><path d="M -16,-30 C -10,0 -16,24 -12,40 L 12,40 C 16,24 10,0 16,-30 Z" fill="#b5502c" opacity={0.85} stroke="#7a2e18" strokeWidth={1.4} /></g>;})()}
	</Stage></Mood></Fade>);
};
// 13 · 40.26–44.54 a soft knock at the door — she turns her head
const S13: React.FC = () => {
	const t = useT();
	const knock = [0.35, 0.65, 0.95, 1.6, 1.9].some((k) => t > k && t < k + 0.08) ? 1 : 0;
	if (t < 2.3) return (<Fade><Mood mood="warm"><Stage cam={camOn(940, 1000, 1.9)}>
		<LivingRoom4 t={t} evening={0.25} teaTable={false} sofa={false} />
		<g transform={`translate(${knock * 2},0)`}><Door x={820} y={560} open={0} /></g>
	</Stage></Mood></Fade>);
	const tt = t - 2.3;
	return (<Mood mood="warm"><Stage cam={camOn(560, 900, 1.05)}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} evening={0.25} teaTable={false} /></g>
		<Hind34 x={480} y={1300} s={1.5} P={{t, gx: lerp(3, 7, ez(tt, 0, 0.3, 0, 1)), gy: 1, browUp: 6 * ez(tt, 0, 0.3, 0, 1), smile: 0.3, blink: blinkAt(t), headTilt: 3, near: N_CHEST, far: F_REST}} />
	</Stage></Mood>);
};
// 14 · 44.54–51.16 she wonders: who would knock like that? — then rises
const S14: React.FC = () => {
	const t = useT();
	const rise = ez(t, 5.6, 6.6, 0, 1);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(560, 880 - 120 * rise, ez(t, 0, 5.5, 1.15, 1.3))}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} evening={0.25} teaTable={false} /></g>
		<Hind34 x={500} y={1300 - 160 * rise} s={1.5} P={{t, gx: 7, gy: 0, browIn: 5 * ez(t, 0.4, 1, 0, 1), browUp: 2, smile: 0.25 + 0.25 * ez(t, 3.2, 4, 0, 1), headTilt: 5 * Math.sin(t * 0.7), blink: blinkAt(t, 1), near: mixA(N_CHEST, N_REST, ez(t, 4.6, 5.6, 0, 1)), far: F_REST}} />
	</Stage></Mood></Fade>);
};
// 15 · 51.16–52.90 she crosses the room to the door (we watch from the door)
const S15: React.FC = () => {
	const t = useT();
	const k = ez(t, 0, 1.5, 0, 1);
	return (<Fade><Mood mood="warm"><Stage cam={camOn(540, 1100, 1.05)}>
		<LivingRoom4 t={t} evening={0.25} teaTable={false} />
		<AdultHind x={lerp(560, 600, k)} y={lerp(1640, 1880, k)} scale={lerp(0.6, 0.78, k)} pose={{t, p: t * Math.PI * 2 * 0.95, walk: t < 1.5 ? 1 : 0, smile: 0.3, browIn: 3, armR: [lerp(-1.5, -40, ez(t, 1.1, 1.7, 0, 1)), lerp(0, -60, ez(t, 1.1, 1.7, 0, 1))]}} />
	</Stage></Mood></Fade>);
};
// 16 · 52.90–55.88 she opens the door — Mimo is standing there, looking up at her
const S16: React.FC = () => {
	const t = useT();
	const open = ez(t, 0, 0.7, 0.15, 1);
	return (<Fade d={5}><Mood mood="happy"><Stage cam={camOn(560, 1500, 1.6)}>
		<Hallway4 t={t} />
		<rect x={300} y={1130} width={14} height={800} fill="#7a4a26" />
		<rect x={780} y={1130} width={14} height={800} fill="#7a4a26" />
		<g transform={`translate(780,0) scale(${1 - 0.85 * open},1) translate(-780,0)`}><rect x={314} y={1130} width={466} height={800} fill="url(#sWood)" stroke="#4a2812" strokeWidth={2} /></g>
		<Mimo x={540} y={1790} scale={0.95} pose={{t, age: 1, hold: 0.4, headTurn: 14, knock: ez(t, 1.4, 1.6, 0, 0.6) * (1 - ez(t, 2.2, 2.4, 0, 1)), ear: 1, tailFlick: 0.6}} />
	</Stage>
		<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}><Defs /><HindBack x={930} y={240} s={0.9} tilt={14} t={t} /></svg>
	</Mood></Fade>);
};
// 17 · 55.88–59.72 even Mimo had learned to knock when he wanted to come in
const S17: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="happy"><Stage cam={camOn(760, 1640, 2.0)}>
		<Hallway4 t={t} />
		<rect x={860} y={900} width={300} height={1100} fill="url(#sWood)" stroke="#4a2812" strokeWidth={2} />
		<rect x={890} y={960} width={240} height={420} rx={8} fill="none" stroke="#5a341a" strokeWidth={3} />
		<Mimo x={760} y={1760} scale={0.85} pose={{t, age: 1, hold: 0.3, knock: t < 2.4 || t > 3.0 ? 1 : 0, headTurn: 6, ear: 0.6, tailFlick: 0.4}} />
	</Stage></Mood></Fade>);
};
// 18 · 59.72–63.06 and yet, despite all the love… Mimo alone on the windowsill
const S18: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage cam={camOn(260, 700, ez(t, 0, 3.3, 2.0, 2.2))}>
		<LivingRoom4 t={t} evening={0.15} teaTable={false} />
		<rect x={60} y={736} width={400} height={24} rx={6} fill="#a8693c" stroke="#4a2812" strokeWidth={1.4} />
		<Mimo x={230} y={738} scale={0.52} pose={{t, age: 1, hold: 0.2, headTurn: 14, tailFlick: 0.1}} />
	</Stage></Mood></Fade>);
};
// 19 · 63.06–68.02 Hind and her family began to notice — over her shoulder, Mimo alone on the wardrobe
const S19: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><AbsoluteFill>
		<Stage cam={camOn(720, 720, ez(t, 0, 5, 1.5, 1.7))}>
			<RoomWide />
			<House x={820} y={560} />
			<Mimo x={690} y={555} scale={0.82} pose={{t, age: 1, hold: 0.2, headTurn: 12, tailFlick: 0.05}} />
			<Mother x={330} y={1830} scale={0.7} pose={{t, browIn: 6, smile: 0, turn: 0.4, gx: 6, gy: -6}} />
		</Stage>
		<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}><Defs /><HindBack x={860} y={1600} s={1.15} tilt={-6} t={t} /></svg>
	</AbsoluteFill></Mood></Fade>);
};
// 20 · 68.02–70.38 sometimes he seemed to feel lonely
const S20: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry"><Stage cam={camOn(700, 470, 3.4)}>
		<RoomWide /><House x={820} y={560} />
		<Mimo x={700} y={555} scale={0.82} pose={{t, age: 1, hold: 0, tilt: 8, headTurn: -16 + 3 * Math.sin(t * 0.6), tailFlick: 0}} />
	</Stage></Mood></Fade>);
};
/* winter living room: snow in the window */
const WinterRoom: React.FC<{t: number; sofa?: boolean}> = ({t, sofa = true}) => (
	<g>
		<LivingRoom4 t={t} evening={0.7} teaTable={false} sofa={sofa} />
		<rect x={117} y={307} width={286} height={436} fill="#9fb4cc" opacity={0.5} />
		<Snow t={t} x={117} y={307} w={286} h={436} n={50} seed={2} />
		<path d="M 117,700 C 180,690 330,694 403,700 L 403,743 L 117,743 Z" fill="#fbfdff" opacity={0.9} />
	</g>
);
// 21 · 70.38–76.50 a winter evening: the father speaks — "poor squirrel…"
const S21: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="night"><Stage cam={camOn(560, 1150, 1.05)}>
		<WinterRoom t={t} />
		<Mother x={300} y={1800} scale={0.62} pose={{t, smile: 0.2, browIn: 4, turn: 0.45, gx: 6, gy: 1}} />
		<Father x={760} y={1830} scale={0.68} pose={{t, smile: 0.2, browIn: 5, turn: -0.4, gx: -6, gy: 1, mouthO: talk(t, t > 3.3 ? 1 : 0), armL: [lerp(1.5, -20, ez(t, 3.4, 4.0, 0, 1)), lerp(0, -60, ez(t, 3.4, 4.0, 0, 1)) + 8 * Math.sin(t * 2)]}} />
	</Stage></Mood></Fade>);
};
// 22 · 76.50–80.88 "maybe he's lonely, and needs to live with squirrels like him"
const S22: React.FC = () => {
	const t = useT();
	const dad = {x: 640, y: 1830, s: 0.68};
	const head = toScreen([500, 300], dad.x, dad.y, dad.s);
	return (<Fade><Mood mood="night"><Stage cam={camOn(head[0], head[1] + 90, 2.6)}>
		<WinterRoom t={t} />
		<Father x={dad.x} y={dad.y} scale={dad.s} pose={{t, smile: 0.25, browIn: 6, turn: -0.25, gx: -5, gy: 2, headTilt: 2 * Math.sin(t), mouthO: talk(t, 1)}} />
	</Stage></Mood></Fade>);
};
// 23 · 80.88–84.68 "when spring comes, let's take him to the village" — Hind listens
const S23: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="night"><Stage cam={camOn(560, 900, ez(t, 0, 3.8, 1.05, 1.12))}>
		<g style={{filter: 'blur(3px)'}}><WinterRoom t={t} /></g>
		<Hind34 x={560} y={1300} s={1.5} flip P={{t, gx: 6, gy: 1, browIn: 4, smile: 0.25 + 0.15 * ez(t, 2.2, 3, 0, 1), headTilt: -3 + 2 * Math.sin(t * 1.4), blink: blinkAt(t, 2), near: N_REST, far: F_REST}} />
	</Stage></Mood></Fade>);
};
// 24 · 84.68–88.60 outside: snow falls on the house
const S24: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="night"><Stage cam={camOn(540, ez(t, 0, 3.9, 900, 1050), ez(t, 0, 3.9, 1, 1.35))}><SnowyHouse t={t} /></Stage></Mood></Fade>);
};
// 25 · 88.60–92.60 "not now — it's cold, and he's used to the warmth of home" (asleep in the warm pocket)
const S25: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="night"><Stage cam={camOn(HOOK[0] + JACKET_POCKET.x * JS, HOOK[1] + JACKET_POCKET.y * JS - 20, ez(t, 0, 4, 2.6, 3.0))}>
		<Hallway4 t={t} /><RackPocket t={t} peek={0} />
	</Stage></Mood></Fade>);
};
// 26 · 92.60–96.52 no one expected what would come next (night, his house on the wardrobe)
const S26: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="suspense" fx={540} fy={900} k={1.3}><Stage cam={camOn(820, 470, ez(t, 0, 3.9, 1.6, 2.6))}>
		<RoomWide /><House x={820} y={560} />
		<rect x={78} y={258} width={304} height={454} fill="#4a5a7a" opacity={0.55} />
		<Snow t={t} x={78} y={258} w={304} h={454} n={40} seed={4} />
	</Stage></Mood></Fade>);
};
/* brother's room in winter daylight */
const WinterBrotherRoom: React.FC<{t: number}> = ({t}) => (
	<g><RoomWide /><House x={820} y={560} />
		<rect x={78} y={258} width={304} height={454} fill="#c9d6e4" opacity={0.6} />
		<Snow t={t} x={78} y={258} w={304} h={454} n={40} seed={5} /></g>
);
// 27 · 96.52–104.48 she comes in and calls, as always: "Mimo… Mimo…"
const S27: React.FC = () => {
	const t = useT();
	const k = ez(t, 0, 2.6, 0, 1);
	const calling = t > 5.2 ? 1 : 0;
	return (<Fade><Mood mood="worry"><Stage cam={camOn(lerp(540, 620, ez(t, 3, 7, 0, 1)), lerp(1100, 950, ez(t, 3, 7, 0, 1)), ez(t, 3, 7.9, 1, 1.15))}>
		<WinterBrotherRoom t={t} />
		<AdultHind x={lerp(260, 360, k)} y={lerp(1700, 1835, k)} scale={lerp(0.66, 0.77, k)} pose={{t, p: t * Math.PI * 2 * 0.95, walk: t < 2.6 ? 1 : 0, look: ez(t, 2.8, 3.4, 0, 1), smile: 0.4 * (1 - calling), mouthO: talk(t, calling) * 1.3, browUp: 2, gx: 5}} />
	</Stage></Mood></Fade>);
};
// 28 · 104.48–108.00 but this time — nothing moves
const S28: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="worry">
		{t < 1.9 ? <Stage cam={camOn(820, 470, 2.8)}><WinterBrotherRoom t={t} /></Stage>
			: <Stage cam={camOn(560, 880, 1.05)}><g style={{filter: 'blur(3px)'}}><WinterBrotherRoom t={t} /></g>
				<Hind34 x={480} y={1300} s={1.5} P={{t, gx: 6, gy: -6, browIn: 6, browUp: 3, smile: 0, headTilt: -2, blink: blinkAt(t), near: N_REST, far: F_REST}} /></Stage>}
	</Mood></Fade>);
};
// 29 · 108.00–112.74 she brings a chair, climbs onto it, and looks into his house
const S29: React.FC = () => {
	const t = useT();
	const CHAIR_X = 560, SEAT = 1590;
	const bring = ez(t, 0, 1.4, 0, 1);
	const chairX = lerp(160, CHAIR_X, bring);
	const climb = ez(t, 1.6, 2.8, 0, 1);
	const hx = lerp(lerp(100, CHAIR_X - 10, bring), CHAIR_X, climb);
	const feetY = lerp(1835, SEAT - 4, climb) - Math.sin(climb * Math.PI) * 40;
	if (t < 3.4) return (<Fade><Mood mood="worry"><Stage cam={camOn(600, ez(t, 1.6, 3.2, 1150, 900), 1.0)}>
		<WinterBrotherRoom t={t} />
		<Chair x={chairX} seatY={SEAT} s={0.75} />
		<AdultHind x={hx} y={feetY} scale={0.77} pose={{t, p: t * Math.PI * 2, walk: t < 1.4 ? 0.8 : climb > 0 && climb < 1 ? 0.7 : 0, turn: t < 1.4 ? 0.45 : 0, browIn: 6, smile: 0, look: ez(t, 2.6, 3.2, 0, 1), armL: t < 1.4 ? [20, -50] : undefined, armR: t < 1.4 ? [-20, 50] : undefined}} />
	</Stage></Mood></Fade>);
	const tt = t - 3.4;
	return (<Mood mood="worry"><Stage cam={camOn(760, 560, 2.2)}>
		<WinterBrotherRoom t={t} />
		<g transform="translate(0,0)"><Hind34 x={600} y={720} s={0.62} P={{t, gx: 7, gy: 1, browIn: 7, smile: 0, headTilt: 4, blink: blinkAt(t), far: [-60, -60, 10], farHand: 'relaxed', farInFront: true, near: N_REST}} /></g>
	</Stage></Mood>);
};
// 30 · 112.74–115.74 inside the little house: empty
const S30: React.FC = () => {
	const t = useT();
	return (<Fade d={6}><Mood mood="worry"><Stage cam={camOn(540, 980, ez(t, 0, 3, 1, 1.25))}><HouseInside t={t} /></Stage></Mood></Fade>);
};
// 31 · 115.74–122.28 "Mimo disappeared again… but this time, it was different" — her worried face, fade to black
const S31: React.FC = () => {
	const t = useT();
	const black = ez(t, 5.3, 6.4, 0, 1);
	return (<AbsoluteFill>
		<Fade><Mood mood="worry"><Stage cam={camOn(600, 640, ez(t, 0, 6.4, 1.4, 1.9))}>
			<g style={{filter: 'blur(3px)'}}><WinterBrotherRoom t={t} /></g>
			<Hind34 x={500} y={1300} s={1.5} P={{t, gx: 4 + 2 * Math.sin(t * 0.5), gy: 3, browIn: 9, browUp: 2, smile: 0, headTilt: -3, blink: blinkAt(t, 1), near: mixA(N_REST, N_CHEST, ez(t, 1, 2.2, 0, 1)), far: F_REST}} />
		</Stage></Mood></Fade>
		<AbsoluteFill style={{background: '#000', opacity: black, left: -1400, width: 3880}} />
	</AbsoluteFill>);
};

const SCENES: [React.FC, number, number][] = [
	[S1, 0, 3.86], [S2, 3.86, 7.62], [S3, 7.62, 10.50], [S4, 10.50, 12.90], [S5, 12.90, 15.30], [S6, 15.30, 18.46],
	[S7, 18.46, 22.30], [S8, 22.30, 25.52], [S9, 25.52, 30.14], [S10, 30.14, 33.14], [S11, 33.14, 35.74], [S12, 35.74, 40.26],
	[S13, 40.26, 44.54], [S14, 44.54, 51.16], [S15, 51.16, 52.90], [S16, 52.90, 55.88], [S17, 55.88, 59.72], [S18, 59.72, 63.06],
	[S19, 63.06, 68.02], [S20, 68.02, 70.38], [S21, 70.38, 76.50], [S22, 76.50, 80.88], [S23, 80.88, 84.68], [S24, 84.68, 88.60],
	[S25, 88.60, 92.60], [S26, 92.60, 96.52], [S27, 96.52, 104.48], [S28, 104.48, 108.00], [S29, 108.00, 112.74], [S30, 112.74, 115.74],
	[S31, 115.74, 122.3],
];
export const EP02_FRAMES = 3669; // 122.279 s × 30

export const Episode02: React.FC = () => (
	<AbsoluteFill style={{background: '#1a120c'}}>
		{SCENES.map(([Comp, a, b], i) => (
			<Sequence key={i} from={S_(a)} durationInFrames={Math.min(EP02_FRAMES, S_(b)) - S_(a) + (i < SCENES.length - 1 ? 6 : 0)}>
				<Comp />
			</Sequence>
		))}
		<Img src={staticFile('grain.png')} style={{position: 'absolute', left: -1400, width: 3880, height: 1920, objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.12}} />
	</AbsoluteFill>
);
