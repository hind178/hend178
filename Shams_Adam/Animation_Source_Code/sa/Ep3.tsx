/* EP3 «مو كل ذكرى وعد» — VO 91.79 s. Calm, complete ending. */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Frame, Cam, lerp, Stand, Sit, SitLegs, Tint, talkEnv, st} from './Kit';
import {Who} from './Rig';
import {Street, Room, BedFront, Building, Rail} from './Sets';
import {Gathering, Seat} from './Common';
import {E1G, E1H, E1K, E1Q, E1F} from './Ep1';
import {MemWrap} from './Ep2';

type S = React.FC<{d: number}>;
const useF = () => useCurrentFrame();
const wv = (v: number, ll: number, s: number) => v * 2 * Math.PI / (1.43 * ll * s);

/* A the cousin on her balcony — ordinary intro */
const A: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 560, 600)} y={lerp(f, 0, d, 900, 860)} z={lerp(f, 0, d, 1.25, 1.5)}>
		<Building f={f} />
		<Stand who="cousin" x={560} y={1022} s={0.62} f={f} seed={7} body="3q" flip ex="smile" look={0.4} armL={{t: [60 + Math.sin(f / 9) * 6, -330]}} />
		<Rail r={2} c={1} />
		{[440, 520, 640].map((x, i) => <g key={i}><rect x={x - 22} y={928} width={44} height={36} rx={6} fill="#b5523f" {...st(3)} /><circle cx={x} cy={916} r={22} fill="#5f9e5a" {...st(3)} /></g>)}
	</Cam></Frame>);
};
/* B Shams (17) on the street below recognises her */
const B: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={760} y={1200} z={1.3}>
		<Building f={f} />
		<Stand who="shams17" x={820} y={1560} s={0.95} f={f} seed={2} body="3q" head={f < 12 ? '3q' : 'f'} ex="n" look={0.2} tilt={-6} />
	</Cam></Frame>);
};
/* C she walks home slowly — heavier */
const C: S = ({d}) => {
	const f = useF();
	const v = 3.4, s = 1;
	const x = 900 - f * v;
	return (<Frame><Cam x={x - 40} y={1180} z={1.35}>
		<Street f={f} season="autumn" />
		<Stand who="shams17" x={x} y={1540} s={s} f={f} seed={2} body="side" walk={f * wv(v, 340, s)} ex="sad" look={0.1} tilt={6} />
	</Cam></Frame>);
};
/* D Adam (20) walks by, not waiting for anyone */
const D: S = ({d}) => {
	const f = useF();
	const v = 5.6, s = 0.92;
	const x = 300 + f * v;
	return (<Frame><Cam x={lerp(f, 0, d, 520, 760)} y={1130} z={1.0}>
		<Street f={f} />
		<Stand who="adam20" x={x} y={1500} s={s} f={f} seed={5} body="side" flip walk={f * wv(v, 362, s)} ex="n" look={0.3} />
	</Cam></Frame>);
};
/* E sunset window — wishing something would change */
const E: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 760, 860)} y={1030} z={lerp(f, 0, d, 1.2, 1.4)}>
		<Room light="sunset" />
		<Stand who="shams17" x={640} y={1440} s={0.95} f={f} seed={2} body="3q" flip ex={f < 80 ? 'n' : 'sad'} look={0.8} />
		<BedFront />
	</Cam></Frame>);
};
/* F formal visit: the young man's family comes through his parents (no ceremony details) */
const visitors = (f: number, fi: Partial<Seat> = {}): Seat[] => [
	{who: 'momB', x: 1150, ex: 'smile', body: '3q', look: -0.4, talk: talkEnv(f, 20, 70)},
	{who: 'fiance', x: 1420, ex: 'n', body: '3q', look: -0.5, ...fi},
	{who: 'dadB', x: 1700, ex: 'smile', body: '3q', look: -0.5, talk: talkEnv(f, 80, 140)},
];
const hosts = (f: number, sh?: Partial<Seat>): Seat[] => [
	{who: 'momA', x: -200, ex: 'smile', body: '3q', flip: true, look: 0.4},
	{who: 'dadA', x: 60, ex: 'smile', body: '3q', flip: true, look: 0.5, talk: talkEnv(f, 40, 90)},
	...(sh ? [{who: 'shams17' as Who, x: 330, ex: 'n', body: '3q' as const, flip: true, look: 0.8, ...sh}] : []),
];
const F: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 1500, 700)} y={1180} z={0.7}><Gathering f={f} left={hosts(f)} right={visitors(f)} /></Cam></Frame>);
};
/* G in her room: «يمكن صار وقت أنسى…» */
const G: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 420, 380)} y={lerp(f, 0, d, 1120, 1060)} z={lerp(f, 0, d, 1.7, 2.1)}>
		<Room light="evening" />
		<Sit who="shams17" x={330} y={1300} s={0.9} f={f} seed={2} body="3q" flip head={f < 60 ? '3q' : 'f'} ex={f < 100 ? 'sad' : 'n'} look={f < 60 ? 0.6 : 0} talk={talkEnv(f, 4, d - 6)} />
		<BedFront /><SitLegs who="shams17" x={330} y={1300} s={0.9} />
	</Cam></Frame>);
};
/* H she agrees — her mother at the door, smiling */
const H: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={620} y={1080} z={1.15}>
		<Room light="evening" />
		<Sit who="shams17" x={330} y={1300} s={0.9} f={f + 160} seed={2} body="3q" flip ex={f > 20 ? 'happy' : 'n'} look={0.9} tilt={f > 14 && f < 30 ? 7 : 0} />
		<BedFront /><SitLegs who="shams17" x={330} y={1300} s={0.9} />
		<Stand who="momA" x={980} y={1430} s={0.9} f={f} seed={1} body="3q" ex={f > 22 ? 'happy' : 'smile'} look={-0.6} />
	</Cam></Frame>);
};
/* I respectful meeting with families present */
const I: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 880, 900)} y={1150} z={lerp(f, 0, d, 0.78, 0.86)}>
		<Gathering f={f} left={hosts(f, {ex: 'n', look: 0.8})} right={visitors(f, {talk: talkEnv(f, 60, 120), ex: 'smile'})} />
	</Cam></Frame>);
};
/* J closer: she smiles, he speaks warmly */
const J: S = ({d}) => {
	const f = useF();
	const half = f < d / 2;
	return (<Frame><Cam x={half ? 360 : 1400} y={1090} z={2.0}>
		<Gathering f={f} left={hosts(f, {ex: half ? 'happy' : 'n', look: 0.8, head: 'f'})} right={visitors(f, {ex: 'smile', talk: half ? 0 : talkEnv(f - d / 2, 2, 60), look: -0.7})} />
	</Cam></Frame>);
};
const K: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={880} y={1130} z={1.0}>
		<Gathering f={f} left={hosts(f, {ex: 'happy', look: 0.8})} right={visitors(f, {ex: 'laugh', look: -0.7})} />
	</Cam></Frame>);
};
/* L Adam looks up at the building where the cousin lives */
const L: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 900, 760)} y={lerp(f, 0, d, 1250, 1050)} z={1.0}>
		<Building f={f} />
		<Stand who="cousin" x={560} y={1022} s={0.62} f={f} seed={7} body="3q" ex="smile" look={0.4} />
		<Rail r={2} c={1} />
		<Stand who="adam20" x={1150} y={1580} s={0.95} f={f} seed={5} body="3q" ex="smile" look={-0.3} tilt={-8} />
	</Cam></Frame>);
};
/* M calm in her room */
const M: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={400} y={1110} z={1.8}>
		<Room light="day" />
		<Sit who="shams17" x={330} y={1300} s={0.9} f={f + 40} seed={2} body="3q" flip ex="n" look={0.4} tilt={Math.sin(f / 10) * 3} />
		<BedFront /><SitLegs who="shams17" x={330} y={1300} s={0.9} />
	</Cam></Frame>);
};
/* N «الله يختار الخير إله وإلي» */
const N: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={360} y={1000} z={lerp(f, 0, d, 2.6, 2.8)}>
		<Room light="day" />
		<Sit who="shams17" x={330} y={1300} s={0.9} f={f + 90} seed={2} body="3q" flip head="f" ex="happy" look={0.2} talk={talkEnv(f, 2, d - 18)} blink={f > d - 16} />
		<BedFront />
	</Cam></Frame>);
};
/* O at the window again, memories surface */
const O: S = ({d}) => {
	const f = useF();
	return (<AbsoluteFill><Frame><Cam x={820} y={1050} z={1.3}>
		<Room light="day" />
		<Stand who="shams17" x={640} y={1440} s={0.95} f={f} seed={2} body="3q" flip ex="n" look={0.8} />
		<BedFront />
	</Cam></Frame><AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(255,246,228,0) 50%, rgba(255,238,210,0.7) 100%)', opacity: lerp(f, d - 40, d, 0, 1)}} /></AbsoluteFill>);
};
const P: S = ({d}) => <MemWrap><E1G d={d} /></MemWrap>;
const Q: S = ({d}) => <MemWrap><E1K d={d} /></MemWrap>;
const R: S = ({d}) => <MemWrap><E1Q d={d} /></MemWrap>;
const Sx: S = ({d}) => <MemWrap><E1H d={d} /></MemWrap>;
/* T memory: young Adam walks off ahead down the road */
const T: S = ({d}) => <MemWrap><E1F d={d + 100} /></MemWrap>;
/* U present: she stands, breathes, a small smile */
const U: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 640, 560)} y={lerp(f, 0, d, 1040, 960)} z={lerp(f, 0, d, 1.5, 2.1)}>
		<Room light="day" />
		<Stand who="shams17" x={560} y={1440} s={0.95} f={f} seed={2} body="f" ex={f > 40 ? 'happy' : 'n'} look={0} />
		<BedFront />
	</Cam></Frame>);
};
/* V she walks the street in daylight */
const V: S = ({d}) => {
	const f = useF();
	const v = 5.2, s = 0.95;
	const x = -300 + f * v;
	return (<Frame><Cam x={x + 120} y={1140} z={1.05}>
		<Street f={f} />
		<Stand who="shams17" x={x} y={1530} s={s} f={f} seed={2} body="side" flip walk={f * wv(v, 340, s)} ex="happy" look={0.3} />
	</Cam></Frame>);
};
/* W past the school road: she stops and looks at it */
const W: S = ({d}) => {
	const f = useF();
	const v = 5.2, s = 0.95;
	const stop = 40;
	const x = 3200 + Math.min(f, stop) * v;
	return (<Frame><Cam x={lerp(f, 0, d, 3400, 3560)} y={1100} z={0.95}>
		<Street f={f} school />
		<Stand who="shams17" x={x} y={1560} s={s} f={f} seed={2} body={f < stop ? 'side' : '3q'} flip walk={f < stop ? f * wv(v, 340, s) : undefined} ex={f < stop ? 'n' : 'happy'} look={0.4} tilt={f > stop ? -4 : 0} />
	</Cam></Frame>);
};
/* X both families together, calm and warm (no wedding) */
const X: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 820, 860)} y={1170} z={lerp(f, 0, d, 0.72, 0.8)}>
		<Gathering f={f} left={[...hosts(f, {ex: 'happy', look: 0.7}), ]} right={visitors(f, {ex: 'smile', look: -0.6, talk: talkEnv(f, 30, 70)})} />
	</Cam></Frame>);
};
/* Y final close-up, warm light, fade */
const Y: S = ({d}) => {
	const f = useF();
	return (<AbsoluteFill><Frame><Cam x={560} y={lerp(f, 0, d, 980, 960)} z={lerp(f, 0, d, 2.3, 2.6)}>
		<Room light="sunset" />
		<Stand who="shams17" x={560} y={1440} s={0.95} f={f + 50} seed={2} body="f" ex="happy" look={0} />
	</Cam></Frame>
		<AbsoluteFill style={{background: '#fff3df', opacity: lerp(f, d - 50, d - 10, 0, 1)}} />
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: lerp(f, d - 40, d - 20, 0, 1)}}>
			<div style={{fontFamily: 'Aref Ruqaa', fontSize: 96, color: '#6e2f3c', direction: 'rtl'}}>سرّ الصورة</div>
			<div style={{fontFamily: 'Alexandria', fontSize: 40, color: '#8a6a52', marginTop: 10, direction: 'rtl'}}>النهاية</div>
		</AbsoluteFill>
	</AbsoluteFill>);
};

export const EP3_SHOTS: [number, S][] = [
	[0, A], [3.92, B], [5.24, C], [9.06, D], [11.02, E], [16.54, F], [19.36, G], [24.96, H], [26.56, I], [32.58, J], [37.86, K],
	[41.04, L], [44.88, M], [48.2, N], [51.32, O], [54.1, P], [57.4, Q], [60.04, R], [63.68, Sx], [67.92, T], [69.62, U], [73.06, V],
	[79.56, W], [82.7, X], [87.78, Y],
];
export const EP3_LEN = 91.79;
