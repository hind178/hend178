import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Defs, FPS, ez, lerp, wave} from './kit';
import {Hind34, handPoint, Pose34} from './hindC/Hind34';
import {Father, Mother} from './hindC/rig';
import {Mimo} from './Mimo';
import {RoomWide, House} from './Room';
import {SetDefs, Bubble, DiningTable, Sofa} from './Sets';
import {Mood, LivingRoom4, DiningRoom} from './Sets4';

type A3 = [number, number, number];
const useT = () => useCurrentFrame() / FPS;
const mixA = (a: A3, b: A3, k: number): A3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const blinkAt = (t: number, k = 0) => ((t + 0.4 + k) % 3.3 < 0.12 ? 0.1 : 1);
const H34 = (x: number, y: number, s: number) => (p: number[]) => [x + (p[0] - 560) * s, y + (p[1] - 700) * s];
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
const camOn = (fx: number, fy: number, z: number, cx = 540, cy = 960) => `translate(${cx},${cy}) scale(${z}) translate(${-fx},${-fy})`;
const F_REST: A3 = [-6, 12, 0], N_REST: A3 = [6, -10, 0], N_CHEST: A3 = [-8, -125, 0];
export const F_CHEEK: A3 = [-20, -150, 80], F_UP: A3 = [-150, -25, 85];
const M = 0.76; // Mimo in Hind's local units

/* F 26.14–28.46 at the window at dusk: she never forgot */
export const F5: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="nostalgia"><Stage cam={camOn(560, 960, ez(t, 0, 2.4, 1, 1.05))}>
		<LivingRoom4 t={t} evening={0.85} teaTable={false} />
		<ellipse cx={260} cy={520} rx={200} ry={260} fill="#ffb878" opacity={0.22} filter="url(#sB30)" />
		<Hind34 x={760} y={1240} s={1.1} flip P={{t, gx: 6, gy: -3, smile: 0.45 + 0.1 * ez(t, 0.8, 1.6, 0, 1), headTilt: -2, blink: blinkAt(t), near: N_REST, far: F_REST}} />
		<Bubble x={250} y={430} r={80} op={0.7 * ez(t, 0.6, 1.2, 0, 1)} from={[420, 640]}>
			<rect x={160} y={340} width={180} height={180} fill="#fdf2dc" />
			<Mimo x={250} y={482} scale={0.4} flip pose={{t, hold: 0.3}} />
		</Bubble>
	</Stage></Mood></Fade>);
};

/* H 35.02–40.00 surprise, then joy — she faces her mother and the baby */
export const H5: React.FC = () => {
	const t = useT();
	const joy = ez(t, 2.2, 2.8, 0, 1);
	const toChest = ez(t, 0.6, 1.3, 0, 1);
	return (<Fade><Mood mood="happy"><Stage cam={camOn(560, 900, ez(t, 0, 5, 1, 1.05))}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={620} y={1280} s={1.55} flip P={{t, gx: 5, gy: 2, browUp: 9 * (1 - joy) + 2 * joy, smile: 0.1 + 0.9 * joy, laugh: joy * (1 - ez(t, 3.6, 4.0, 0, 1)) * 0.8, happyEyes: joy * (1 - ez(t, 3.4, 3.8, 0, 1)), headTilt: -3 * joy, blink: blinkAt(t, 1),
			near: mixA(N_REST, N_CHEST, toChest), far: F_REST}} />
	</Stage></Mood></Fade>);
};

/* K2 52.60–55.24 her tender smile down at the baby */
export const K25: React.FC = () => {
	const t = useT();
	return (<Fade><Mood mood="warm"><Stage cam={camOn(540, 900, ez(t, 0, 2.6, 1, 1.04))}>
		<g style={{filter: 'blur(3px)'}}><LivingRoom4 t={t} teaTable={false} /></g>
		<Hind34 x={440} y={1330} s={1.6} P={{t, gx: 5, gy: 7, smile: 0.85, headTilt: 4 + 1.5 * Math.sin(t * 1.2), blink: blinkAt(t, 2), near: mixA(N_REST, N_CHEST, ez(t, 0.4, 1.2, 0, 1)), far: F_REST}} />
	</Stage></Mood></Fade>);
};

/* L2 56.30–57.30 a leap from the rug onto the sofa arm */
export const L25: React.FC = () => {
	const t = useT();
	const k = ez(t, 0.05, 0.65, 0, 1);
	const x = lerp(300, 440, k), y = lerp(1720, 1150, k) - Math.sin(k * Math.PI) * 160;
	return (<Fade d={4}><Mood mood="happy"><Stage cam={camOn(420, 1420, 1.6)}>
		<LivingRoom4 t={t} teaTable={false} />
		<Mimo x={x} y={y} scale={0.55} pose={{t, age: 0.8, tilt: k < 1 ? 30 - 30 * k : 0, hold: k < 1 ? 0 : 0.4, run: k < 1 ? 1 : 0, runPh: t * 20, tailFlick: 0.8}} />
	</Stage></Mood></Fade>);
};

/* M 58.38–63.12 dinner, seated: Hind offers bread (he likes it), the father offers cucumber (he doesn't) */
export const M5: React.FC = () => {
	const t = useT();
	const TABLE = 1420;
	const hs = 1.0, hx = 300, hy = 1200; // Hind seated, three-quarter, facing the table
	const L = H34(hx, hy, hs);
	const offer = ez(t, 0.2, 1.0, 0, 1) * (1 - ez(t, 2.9, 3.5, 0, 1));
	const far: A3 = mixA(F_REST, [-15, -80, 10], offer);
	const palm = L(handPoint('far', far, 60));
	const dad = {x: 880, y: TABLE + 0.72 * 910, s: 0.72};
	const dadReach = ez(t, 3.3, 3.8, 0, 1) * (1 - ez(t, 4.4, 4.7, 0, 0.6));
	const takes = t > 2.66, refuses = t > 3.85;
	const laugh = ez(t, 4.0, 4.2, 0, 1);
	const mx = 650, my = TABLE + 50;
	const mimoFaceRight = t > 3.55;
	return (<Fade><Mood mood="warm"><Stage cam={camOn(560, 1150, ez(t, 0, 4.7, 1, 1.05))}>
		<DiningRoom t={t} />
		<Mother x={560} y={TABLE + 0.6 * 910} scale={0.6} pose={{t, smile: 0.7 + 0.3 * laugh, gx: 2, gy: 7}} />
		<Father x={dad.x} y={dad.y} scale={dad.s} pose={{t, smile: 0.6 + 0.4 * laugh, turn: -0.35, gx: -6, gy: 6, armL: [lerp(1.5, -38, dadReach), lerp(0, -62, dadReach)]}} />
		<Hind34 x={hx} y={hy} s={hs} P={{t, gx: 7, gy: 5, smile: 0.6 + 0.3 * ez(t, 2.6, 3, 0, 1), laugh: laugh * 0.8 * (1 - ez(t, 4.5, 4.7, 0, 1)), happyEyes: laugh * (1 - ez(t, 4.4, 4.7, 0, 1)), blink: blinkAt(t), headTilt: 2, far, farHand: offer > 0.2 ? 'offer' : 'relaxed', farInFront: true, near: N_REST}} />
		<DiningTable y={TABLE} />
		{offer > 0.5 && !takes && <g transform={`translate(${palm[0] - 8},${palm[1] - 18}) scale(1.6)`}><path d="M -14,-10 C -4,-16 10,-14 15,-6 C 18,4 10,14 -2,14 C -14,14 -18,2 -14,-10 Z" fill="#e8c48a" stroke="#9a6a30" strokeWidth={1.2} /></g>}
		{dadReach > 0.4 && <g transform={`translate(${mx + 120},${my - 150})`}><ellipse rx={18} ry={16} fill="#8fbf5a" stroke="#4f7a2a" strokeWidth={2} /><ellipse rx={12} ry={10} fill="#e4f2c8" /></g>}
		<Mimo x={mx} y={my} scale={0.8} flip={!mimoFaceRight} pose={{t, age: 1, tilt: !takes && t > 1.0 ? 12 + 5 * Math.max(0, wave(t, 1.3)) : 0, hold: takes && !refuses ? 1 : refuses ? 0.4 : 0.3, nibble: takes && !refuses ? 1 : 0, food: takes && t < 3.55 ? 'bread' : null, headTurn: refuses ? 26 * ez(t, 3.85, 4.05, 0, 1) : 0, ear: refuses ? 1 : 0.3, tailFlick: refuses ? 1 : 0.3}} />
	</Stage></Mood></Fade>);
};

/* N2 65.30–67.62 she reaches up; Mimo steps from the wardrobe top onto her palm, and she brings him down */
export const N25: React.FC = () => {
	const t = useT();
	const z = 1.7, fx = 700, fy = 640;
	const W = [fx + (640 - fx) * z + 540 - fx, fy + (560 - fy) * z + 960 - fy]; // wardrobe top-left corner on screen
	const s = 1.0;
	const reach = ez(t, 0, 0.7, 0, 1), lower = ez(t, 1.4, 2.3, 0, 1);
	const far = mixA(mixA(F_REST, F_UP, reach), F_CHEEK, lower);
	const palmUp = handPoint('far', F_UP, 62);
	const hx = W[0] - (palmUp[0] - 560) * s - 20, hy = W[1] - (palmUp[1] - 700) * s + 6;
	const palm = handPoint('far', far, 62);
	const step = ez(t, 0.8, 1.2, 0, 1);
	const onWard = [700, 555];
	return (<Fade><Mood mood="happy"><AbsoluteFill>
		<Stage cam={camOn(fx, fy, z)}><RoomWide /><House x={820} y={560} />
			{t < 0.8 && <Mimo x={onWard[0]} y={onWard[1]} scale={0.82} flip pose={{t, age: 1, hold: 0.3, headTurn: -10, ear: 1, tailFlick: 0.5}} />}
		</Stage>
		<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
			<Defs /><SetDefs />
			<Hind34 x={hx} y={hy} s={s} P={{t, gx: 6, gy: -6 + 7 * lower, smile: 0.7 + 0.3 * ez(t, 1.2, 1.6, 0, 1), blink: blinkAt(t), headTilt: 2 + 4 * lower, far, farHand: 'offer', farInFront: true, near: N_REST}}
				mimoOnShoulder={t >= 0.8 ? <Mimo x={lerp(palm[0] + 60, palm[0], step) - 6} y={palm[1] - 6 - Math.sin(step * Math.PI) * 40} scale={M} flip pose={{t, age: 1, hold: 0.3, tilt: step < 1 ? 14 : 0, headTurn: -6, ear: 1, tailFlick: 0.4}} /> : null} />
		</svg>
	</AbsoluteFill></Mood></Fade>);
};

/* O 67.62–73.78 held in her palm beside her cheek, he eats — the camera moves in to his little hands */
export const O5: React.FC = () => {
	const t = useT();
	const hx = 430, hy = 1240, s = 1.35;
	const L = H34(hx, hy, s);
	const palm = handPoint('far', F_CHEEK, 62);
	const pawLocal = [palm[0] - 6 - 60 * M, palm[1] - 6 - 150 * M];
	const k = ez(t, 3.0, 5.0, 0, 1);
	const face = L([600, 330]), paws = L(pawLocal);
	const cam = camOn(lerp((face[0] + paws[0]) / 2, paws[0], k), lerp((face[1] + paws[1]) / 2 + 40, paws[1], k), lerp(1.05, 2.6, k));
	return (<Fade><Mood mood="warm"><Stage cam={cam}>
		<g style={{filter: 'blur(3px)'}}><g transform="translate(-60,-200) scale(1.15)"><RoomWide /></g></g>
		<Hind34 x={hx} y={hy} s={s} P={{t, gx: 7, gy: 0, smile: 0.85, laugh: ez(t, 1.4, 1.6, 0, 0.5) * (1 - ez(t, 2.2, 2.5, 0, 1)), happyEyes: ez(t, 1.4, 1.6, 0, 1) * (1 - ez(t, 2.2, 2.5, 0, 1)), headTilt: 5 + 2 * Math.sin(t * 1.1), blink: blinkAt(t, 1),
			far: [F_CHEEK[0] + 1.5 * Math.sin(t * 1.3), F_CHEEK[1], F_CHEEK[2]], farHand: 'offer', farInFront: true, near: mixA(N_REST, N_CHEST, ez(t, 0.2, 1.0, 0, 0.8))}}
			mimoOnShoulder={<Mimo x={palm[0] - 6} y={palm[1] - 6} scale={M} flip pose={{t, age: 1, hold: 1, nibble: 1, food: t < 3.2 ? 'pistachio' : 'walnut', turnNut: 12 * wave(t, 0.4), ear: (t > 1 && t < 1.4) || (t > 4.4 && t < 4.8) ? 1 : 0, tailFlick: 0.3}} />} />
	</Stage></Mood></Fade>);
};
