import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';
import {Bg, Bubble, Cam, Fade, Glow, Motes, Part, Rig, S, Vig, ez, useT, wave} from './lib';

const BAY = 0.4; // seconds of overlap for crossfades

/* A 0-5.40 — opening: child Hind dreaming */
const A: React.FC = () => {
	const t = useT();
	return (<AbsoluteFill>
		<Cam t={t} d={5.8} s0={1.0} s1={1.08} fy={860}>
			<Bg name="warm" />
			<Glow x={540} y={860} r={620} color="rgba(255,236,200,0.9)" op={0.6} />
			<Vig src="child_dreamy" x={540} y={880} d={760} op={ez(t, 0.2, 1.4, 0, 1)} rot={0.8 * wave(t, 0.25)} />
		</Cam>
		<Motes t={t} fall={-18} seed={2} />
	</AbsoluteFill>);
};

/* B 5.40-10.26 — child watches the cartoon (TV glow only, no programme imagery) */
const B: React.FC = () => {
	const t = useT();
	const flick = 0.55 + 0.15 * wave(t, 0.7) + 0.08 * wave(t, 2.3, 1) + 0.05 * wave(t, 5.1, 2);
	return (<Fade t={t}><Cam t={t} d={5.3} s0={1.0} s1={1.14} fx={540} fy={1050}>
		<Bg name="tvroom" />
		<Part src="child_front" x={540} y={1640} w={330} oy={1} ox={0.5} sy={1 + 0.006 * wave(t, 0.4)} rot={0.4 * wave(t, 0.2)} />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(120,175,235,0.55), transparent 60%)', mixBlendMode: 'soft-light', opacity: flick}} />
		<Glow x={540} y={900} r={520} color="rgba(150,200,255,0.5)" op={flick * 0.7} />
	</Cam></Fade>);
};

/* C 10.26-13.22 — on the screen: blue skies */
const C: React.FC = () => {
	const t = useT();
	return (<Fade t={t}><AbsoluteFill>
		<Bg name="tvroom" filter="blur(6px) brightness(0.9)" />
		<div style={{position: 'absolute', left: 90, top: 420, width: 900, height: 1080, borderRadius: 60, overflow: 'hidden', border: '26px solid #6b4a33', boxShadow: '0 30px 80px rgba(60,35,20,0.45)'}}>
			<Img src={staticFile('bg/sky.jpg')} style={{position: 'absolute', width: 1080, height: 1920, left: -90 - t * 28, top: -420, transform: 'scale(1.25)'}} />
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, transparent 50%, rgba(30,50,90,0.35))'}} />
		</div>
		<Motes t={t} n={10} color="200,225,255" seed={4} fall={-10} />
	</AbsoluteFill></Fade>);
};

/* D 13.22-20.82 — the wish: "one day I'll get a squirrel and call him Mimo" */
const D: React.FC = () => {
	const t = useT();
	const b = ez(t, 2.0, 2.8, 0, 1);
	return (<Fade t={t}><Cam t={t} d={7.6} s0={1.02} s1={1.1} fy={900}>
		<Bg name="warm" />
		<Part src="child_portrait" x={430} y={1920} w={900} oy={1} rot={0.7 * wave(t, 0.22)} sy={1 + 0.006 * wave(t, 0.35)} />
		<Bubble x={760} y={520} d={430} op={b} from={[560, 900]}>
			<Part src="mimo_baby" x={215} y={360} w={340 * ez(t, 2.0, 3.0, 0.8, 1)} oy={1} rot={2 * wave(t, 0.4)} />
		</Bubble>
		<Glow x={760} y={520} r={330} color="rgba(255,230,170,0.7)" op={b * (0.5 + 0.2 * wave(t, 0.5))} />
	</Cam><Motes t={t} seed={5} fall={-14} /></Fade>);
};

/* E 20.82-26.14 — years pass: child becomes adult Hind */
const E: React.FC = () => {
	const t = useT();
	const k = ez(t, 1.6, 3.2, 0, 1);
	return (<Fade t={t}><Cam t={t} d={5.3} s0={1.08} s1={1.0}>
		<Bg name="years" filter={`hue-rotate(${-25 * k}deg) saturate(${1 + 0.2 * k})`} />
		<Part src="child_front" x={540} y={1700} w={300} oy={1} op={1 - k} sy={1 + 0.006 * wave(t, 0.4)} />
		<Part src="hind_front" x={540} y={1720} w={380} oy={1} op={k} sy={1 + 0.005 * wave(t, 0.33)} rot={0.3 * wave(t, 0.2)} />
	</Cam><Motes t={t} n={30} color="215,150,80" fall={90} size={14} seed={6} op={0.6} /></Fade>);
};

/* F 26.14-28.46 — she never forgot the wish */
const F: React.FC = () => {
	const t = useT();
	return (<Fade t={t}><Cam t={t} d={2.7} s0={1.0} s1={1.07} fy={700}>
		<Bg name="warm" />
		<Part src="hind_portrait" x={540} y={1920} w={980} oy={1} sy={1 + 0.005 * wave(t, 0.35)} />
		<Vig src="mimo_baby" x={850} y={420} d={300} op={0.75 * ez(t, 0.6, 1.4, 0, 1)} pos="center 60%" />
	</Cam></Fade>);
};

/* G 28.46-35.02 — mother comes home with a baby squirrel */
const G: React.FC = () => {
	const t = useT();
	const mx = ez(t, 0, 1.8, 1350, 560);
	const walking = t < 1.8 ? 1 : ez(t, 1.8, 2.2, 1, 0);
	const bob = -Math.abs(wave(t, 0.9)) * 14 * walking;
	return (<Fade t={t}><Cam t={t} d={6.6} s0={1.0} s1={1.1} fy={1300}>
		<Bg name="door" />
		<div style={{position: 'absolute', inset: 0, transform: `translate(${mx - 560}px, ${bob}px) rotate(${1.2 * wave(t, 0.9) * walking}deg)`, transformOrigin: '560px 1900px'}}>
			<Part src="mother" x={560} y={1920} w={880} oy={1} sy={1 + 0.005 * wave(t, 0.33)} />
			<Part src="mimo_baby" x={600} y={1890} w={400} oy={1} rot={2.5 * wave(t, 0.33, 1)} />
		</div>
		<Glow x={600} y={1700} r={260} color="rgba(255,225,170,0.6)" op={ez(t, 2.4, 3.5, 0, 0.7)} />
	</Cam></Fade>);
};

/* H 35.02-40.00 — Hind can't believe it; the wish came true */
const H: React.FC = () => {
	const t = useT();
	const k = ez(t, 2.4, 2.9, 0, 1);
	return (<Fade t={t}><Cam t={t} d={5} s0={1.0} s1={1.06} fy={900}>
		<Bg name="warm" />
		<Glow x={540} y={900} r={650} color="rgba(255,232,190,0.9)" op={0.5 + 0.3 * k} />
		<Vig src="hind_surprised" x={540} y={900} d={800} op={1 - k} scale={ez(t, 0, 0.6, 0.94, 1)} />
		<Vig src="hind_joy" x={540} y={900} d={800} op={k} scale={1 + 0.015 * wave(t, 0.5)} />
	</Cam><Motes t={t} n={26} color="255,220,150" fall={-40} seed={8} /></Fade>);
};

/* I 40.00-42.74 — she and her siblings rejoice */
const I: React.FC = () => {
	const t = useT();
	const pop = (a: number) => ez(t, a, a + 0.45, 0, 1);
	const hop = (ph: number) => -Math.abs(wave(t, 1.1, ph)) * 16;
	return (<Fade t={t}><Cam t={t} d={2.9} s0={1.0} s1={1.05}>
		<Bg name="warm" />
		<Part src="hind_hug" x={540} y={1800} w={820} oy={1} sy={1 + 0.008 * wave(t, 0.4)} rot={0.8 * wave(t, 0.3)} />
		<div style={{transform: `translateY(${hop(0)}px)`}}><Vig src="brother" x={230} y={520} d={400} op={pop(0.3)} scale={0.85 + 0.15 * pop(0.3)} pos="center 40%" /></div>
		<div style={{transform: `translateY(${hop(1.5)}px)`}}><Vig src="sister" x={850} y={520} d={400} op={pop(0.6)} scale={0.85 + 0.15 * pop(0.6)} pos="center 40%" /></div>
	</Cam><Motes t={t} n={24} color="255,215,140" fall={-50} seed={9} /></Fade>);
};

/* J 42.74-49.48 — his name was chosen years ago: Mimo */
const J: React.FC = () => {
	const t = useT();
	const title = ez(t, 5.6, 6.3, 0, 1);
	return (<Fade t={t}><Cam t={t} d={6.8} s0={1.0} s1={1.1} fy={1100}>
		<Bg name="years" />
		<Rig name="mimo_flower" x={540} y={1850} w={800} t={t} tail={1.8} head={1.4} />
	</Cam>
		<div style={{position: 'absolute', top: 210, width: 1080, textAlign: 'center', opacity: title, transform: `scale(${0.9 + 0.1 * title})`,
			fontFamily: 'Alexandria', color: '#7a4a28', textShadow: '0 4px 24px rgba(255,240,215,0.9)'}}>
			<div style={{fontSize: 170, fontWeight: 600, lineHeight: 1.1}}>ميمو</div>
			<div style={{fontSize: 80, fontWeight: 400}}>Mimo</div>
		</div>
		<Motes t={t} seed={10} fall={-12} />
	</Fade>);
};

/* K 49.48-55.24 — tiny Mimo is given milk and pampered */
const K: React.FC = () => {
	const t = useT();
	const sip = Math.max(0, wave(t, 0.7)) * 7;
	return (<Fade t={t}><Cam t={t} d={5.8} s0={1.04} s1={1.12} fy={1350}>
		<Bg name="table" />
		<Part src="prop_milk" x={680} y={1560} w={440} oy={1} />
		<Part src="mimo_baby" x={400} y={1600} w={460} oy={1} ox={0.4} rot={sip} />
		<Vig src="hind_smile" x={540} y={560} d={560} op={ez(t, 2.8, 3.6, 0, 1)} />
	</Cam></Fade>);
};

/* L 55.24-58.38 — Mimo becomes the joy of the house */
const L: React.FC = () => {
	const t = useT();
	return (<Fade t={t}><Cam t={t} d={3.2} s0={1.0} s1={1.06}>
		<Bg name="warm" />
		<Glow x={540} y={1150} r={600} color="rgba(255,225,170,0.8)" op={0.7} />
		<Vig src="mother" x={250} y={470} d={400} op={ez(t, 0.2, 0.8, 0, 1)} pos="center 30%" />
		<Vig src="father_bust" x={830} y={470} d={400} op={ez(t, 0.5, 1.1, 0, 1)} pos="center 30%" />
		<Part src="mimo_happy" x={540} y={1550} w={640} oy={1} sy={1 + 0.012 * wave(t, 0.6)} rot={1.5 * wave(t, 0.5)} />
	</Cam><Motes t={t} n={26} color="255,220,160" fall={-30} seed={11} /></Fade>);
};

/* M 58.38-63.12 — family meals: whatever they eat, Mimo gets some */
const M: React.FC = () => {
	const t = useT();
	const k = ez(t, 3.4, 3.8, 0, 1); // 61.8s: "sometimes not"
	return (<Fade t={t}><Cam t={t} d={4.8} s0={1.0} s1={1.08} fy={1300}>
		<Bg name="table" />
		<Part src="father_bust" x={280} y={1180} w={520} oy={1} sy={1 + 0.005 * wave(t, 0.3)} />
		<Part src="mother" x={810} y={1180} w={480} oy={1} sy={1 + 0.005 * wave(t, 0.33, 1)} />
		<Part src="prop_walnut" x={250} y={1520} w={260} oy={1} />
		<Part src="prop_pistachio" x={830} y={1500} w={230} oy={1} />
		<Rig name="mimo_big_nut" x={540} y={1560} w={420} t={t} op={1 - k} nibble={1.2} />
		<Part src="mimo_alert" x={540} y={1560} w={400} oy={1} op={k} rot={-1.2 * k + 0.6 * wave(t, 0.4)} />
	</Cam></Fade>);
};

/* N 63.12-67.62 — Hind comes home and goes to see Mimo */
const N: React.FC = () => {
	const t = useT();
	const p = ez(t, 0, 3.2, 0, 1);
	const walking = t < 3.2 ? 1 : ez(t, 3.2, 3.6, 1, 0);
	const bob = -Math.abs(wave(t, 0.95)) * 12 * walking;
	return (<Fade t={t}><Cam t={t} d={4.5} s0={1.0} s1={1.2} fx={760} fy={950}>
		<Bg name="room" />
		<Rig name="mimo_cupboard" x={820} y={1400} w={560} t={t} tail={3} head={1.5} />
		<Part src="hind_back" x={300 + 160 * p} y={1950 - 120 * p + bob} w={360 - 50 * p} oy={1} rot={1.0 * wave(t, 0.95) * walking} />
	</Cam></Fade>);
};

/* O 67.62-73.78 — macro: little hands holding a nut */
const O: React.FC = () => {
	const t = useT();
	return (<Fade t={t}><Cam t={t} d={6.2} s0={1.0} s1={1.08} fy={900}>
		<Bg name="warm" filter="blur(4px)" />
		<Rig name="mimo_big_nut" x={-420} y={60} w={1560} t={t} ox={0} oy={0} nibble={1.6} head={0.8} tail={1.2} breathe={0.004} />
		<Part src="prop_pistachio" x={230} y={1820} w={420 * ez(t, 3.2, 3.7, 0.7, 1)} oy={1} op={ez(t, 3.2, 3.7, 0, 1)} />
		<Part src="prop_walnut" x={860} y={1860} w={360} oy={1} op={ez(t, 3.4, 3.9, 0, 1)} />
	</Cam></Fade>);
};

/* P 73.78-77.06 — one day Mimo disappeared */
const P: React.FC = () => {
	const t = useT();
	return (<Fade t={t}><Cam t={t} d={3.3} s0={1.06} s1={1.0} dx={-30}>
		<Bg name="table" filter="saturate(0.6) brightness(0.95)" />
		<div style={{position: 'absolute', left: 390, top: 1490, width: 300, height: 50, borderRadius: '50%', background: 'rgba(90,60,40,0.18)', filter: 'blur(8px)'}} />
		<Part src="prop_milk" x={250} y={1540} w={380} oy={1} filter="saturate(0.7)" />
		<Part src="prop_walnut" x={820} y={1540} w={300} oy={1} filter="saturate(0.7)" />
	</Cam></Fade>);
};

/* Q 77.06-81.76 — the family searches everywhere */
const Q: React.FC = () => {
	const t = useT();
	const k = ez(t, 2.2, 2.7, 0, 1);
	return (<Fade t={t}><Cam t={t} d={4.7} s0={1.0} s1={1.05}>
		<Bg name="cool" />
		<div style={{transform: `translateX(${-120 * k}px)`}}>
			<Vig src="hind_worried" x={540 + 20 * wave(t, 0.3)} y={820} d={760} op={1 - k} rot={-1.5 * wave(t, 0.35)} />
		</div>
		<div style={{transform: `translateX(${120 * (1 - k)}px)`}}>
			<Vig src="father_thinking" x={540} y={820} d={760} op={k} rot={1.2 * wave(t, 0.3)} />
		</div>
	</Cam></Fade>);
};

/* R 81.76-97.57 — the father's jacket; heavy, warm pocket; ends before the reveal */
const R: React.FC<{off?: number}> = ({off = 0}) => {
	const t = useT() + off;
	const J = 3.6; // jacket scale
	const down = ez(t, 1.6, 3.4, 0, 1); // takes the jacket down from the hook
	const sag = t > 3.6 ? Math.exp(-(t - 3.6) * 2.2) * Math.sin((t - 3.6) * 9) * 10 + ez(t, 3.6, 4.0, 0, 14) : 0; // heavy pocket
	const jx = 632, jy = 470 + 282 * down + sag;
	const swing = 1.4 * wave(t, 0.5) * (1 - down) + 0.6 * wave(t, 0.45);
	const pocket = {x: jx + 72 * J, y: jy + 150 * J};
	// 89.9-91.8s: fist meets the pocket opening (-64deg), then sinks behind the pocket front (-52deg)
	const armRot = -95 + 50 * down - 19 * ez(t, 8.2, 9.1, 0, 1) + 12 * ez(t, 9.1, 10.0, 0, 1);
	const warm = ez(t, 4.2, 5.5, 0, 1) * (0.7 + 0.3 * wave(t, 0.6));
	const end = ez(t, 15.0, 15.8, 0, 1);
	const camS = ez(t, 10.0, 15.6, 1, 1.75);
	return (<Fade t={t}><AbsoluteFill style={{transformOrigin: `${pocket.x}px ${pocket.y}px`, transform: `scale(${camS})`}}>
		<Bg name="hall" />
		<div style={{position: 'absolute', left: jx + 60 * J - 14, top: 438, width: 28, height: 50, borderRadius: 8, background: '#5a3d2a'}} />
		<div style={{position: 'absolute', inset: 0, transformOrigin: `${jx + 64 * J}px ${jy}px`, transform: `rotate(${swing}deg)`}}>
			<Part src="father_jacket" x={jx} y={jy} w={129 * J} ox={0} oy={0} />
			<Glow x={pocket.x} y={pocket.y + 40} r={240} color="rgba(255,190,110,0.8)" op={warm * 0.55} />
		</div>
		<Part src="father_portrait" x={ez(t, 0, 1.2, -500, 230)} y={1940} w={640} oy={1} sy={1 + 0.005 * wave(t, 0.33)} />
		{/* arm: pivot at the shoulder; rotations bring the fist to the jacket, then into the pocket */}
		<Part src="father_arm_bent" x={ez(t, 0, 1.2, -260, 470)} y={1385} w={450} ox={35 / 150} oy={15 / 148} rot={armRot} op={ez(t, 0.6, 1.2, 0, 1)} />
		{/* pocket front drawn over the hand so it really goes inside */}
		<div style={{position: 'absolute', inset: 0, transformOrigin: `${jx + 64 * J}px ${jy}px`, transform: `rotate(${swing}deg)`, opacity: ez(t, 8.6, 8.9, 0, 1)}}>
			<Part src="jacket_pocket_front" x={jx} y={jy} w={129 * J} ox={0} oy={0} />
		</div>
	</AbsoluteFill>
		<AbsoluteFill style={{background: '#f3e6d0', opacity: end}} />
	</Fade>);
};
/* Rs 88.34-89.90 — he is puzzled (supplied expression, full-frame cutaway) */
const Rs: React.FC = () => {
	const t = useT();
	return (<Fade t={t} inS={0.2}><Cam t={t} d={1.6} s0={1.0} s1={1.06} fy={850}>
		<Bg name="hall" filter="blur(5px)" />
		<Vig src="father_surprised" x={540} y={880} d={820} scale={ez(t, 0, 0.4, 0.96, 1)} pos="center 35%" />
	</Cam></Fade>);
};
const R2: React.FC = () => <R off={89.9 - 81.76} />;

export const SCENES: [React.FC, number, number][] = [
	[A, 0, 5.40], [B, 5.40, 10.26], [C, 10.26, 13.22], [D, 13.22, 20.82], [E, 20.82, 26.14], [F, 26.14, 28.46],
	[G, 28.46, 35.02], [H, 35.02, 40.00], [I, 40.00, 42.74], [J, 42.74, 49.48], [K, 49.48, 55.24], [L, 55.24, 58.38],
	[M, 58.38, 63.12], [N, 63.12, 67.62], [O, 67.62, 73.78], [P, 73.78, 77.06], [Q, 77.06, 81.76], [R, 81.76, 88.34], [Rs, 88.34, 89.9], [R2, 89.9, 97.567],
];

export const Film: React.FC = () => (
	<AbsoluteFill style={{background: '#f3e6d0'}}>
		{SCENES.map(([Comp, a, b], i) => (
			<Sequence key={i} from={S(a)} durationInFrames={S(b) - S(a) + (i < SCENES.length - 1 ? S(BAY) : 0)}>
				<Comp />
			</Sequence>
		))}
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<Img src={staticFile('bg/grain.png')} style={{width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: 0.18}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(120,80,50,0.22))'}} />
		</AbsoluteFill>
	</AbsoluteFill>
);
