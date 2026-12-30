/* EP1 «صورة مو إلها» — shots timed to Naya VO (83.8 s). Cut points sit inside the measured pauses. */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Frame, Cam, lerp, Stand, Sit, SitLegs, Tint, Glow, Memory, walkX, talkEnv, st} from './Kit';
import {Char, blinkAt, Who} from './Rig';
import {Street, Room, BedFront, Truck, Box, Hall, SofaBack, SofaFront} from './Sets';
import {Night, SittingShams, DoorBrother, PhonePhoto, Gathering, PhoneHeld, Seat} from './Common';

type S = React.FC<{d: number}>;
const useF = () => useCurrentFrame();

/* A 0–2.97 brother's line */
const A: S = () => {
	const f = useF();
	const t = (f > 3 && f < 75 ? Math.max(0, Math.abs(Math.sin(f * 0.9)) * 0.9 - (f > 22 && f < 34 ? 0.9 : 0)) : 0);
	return (<Frame><Cam x={760} y={1060} z={lerp(f, 0, 89, 0.8, 0.86)}>
		<Night><DoorBrother f={f} ex={f < 40 ? 'surprised' : 'n'} talk={t} />
			<SittingShams f={f} phoneOn={1} ex={f < 30 ? 'n' : 'nervous'} look={f < 30 ? -0.6 : 0.8} head={f < 30 ? '3q' : 'f'} /></Night>
		<Tint c="#0b1030" o={0.28} /><Glow x={450} y={1300} r={230} o={1} />
	</Cam></Frame>);
};
/* B phone off */
const B: S = ({d}) => {
	const f = useF();
	const off = lerp(f, 8, 14, 1, 0), hands = lerp(f, 10, 26, 0, 1);
	return (<Frame><Cam x={450} y={1330} z={lerp(f, 0, d, 1.55, 1.62)}>
		<Night><SittingShams f={f} phoneOn={off} ex="nervous" look={f < 20 ? 0 : 1} head={f < 20 ? '3q' : 'f'} hands={hands} /></Night>
		<Tint c="#0b1030" o={0.28} /><Glow x={450} y={1300} r={230} o={off} />
	</Cam></Frame>);
};
/* C brother in doorway */
const C: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 1170, 1150)} y={1010} z={1.42}>
		<Night><DoorBrother f={f + 90} ex={f < 30 ? 'surprised' : 'n'} talk={0} look={-1} /></Night><Tint c="#0b1030" o={0.2} />
	</Cam></Frame>);
};
/* D the secret */
const D: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={445} y={lerp(f, 0, d, 1330, 1300)} z={lerp(f, 0, d, 2.1, 2.5)}>
		<Night><SittingShams f={f + 7} phoneOn={0} ex={f < 50 ? 'nervous' : 'sad'} look={f < 40 ? 0.9 : -0.3} head={f < 40 ? 'f' : '3q'} hands={1} /></Night><Tint c="#0b1030" o={0.34} />
	</Cam></Frame>);
};
/* E the photo → memory */
const E: S = ({d}) => {
	const f = useF();
	return <Frame bg="#10131c"><PhonePhoto f={f} z={lerp(f, 0, d, 1, 1.18)} flash={lerp(f, d - 28, d, 0, 1)} /></Frame>;
};
/* F age 8: Shams out of her door, Adam (11) waits, they walk */
const F: S = () => {
	const f = useF();
	const fadeIn = lerp(f, 0, 12, 1, 0);
	const S = 0.95, wS = 0.22, vS = 42.8 * S * wS, sStart = 12;
	const sx = 160 + Math.max(0, f - sStart) * vS;
	const aTurn0 = 78, aWalk = 90, wA = wS * 42.8 / 55.5;
	const ax = 1090 + Math.max(0, f - aWalk) * vS;
	const camX = lerp(f, 40, aWalk, 540, 990) + Math.max(0, f - aWalk) * vS;
	const ap = f < aTurn0 ? {body: '3q' as const, flip: false} : f < aTurn0 + 4 ? {body: 'f' as const, flip: false} : f < aWalk ? {body: '3q' as const, flip: true} : {body: 'side' as const, flip: true};
	const wave = f > 30 && f < aTurn0 ? Math.sin(f * 0.35) * 14 : null;
	return (<Frame><Cam x={camX} y={960} z={1}>
		<Street f={f} door1={lerp(f, 4, 14, 0, 1)} />
		<Stand who="adam11" x={ax} y={1500} s={S} f={f} seed={5} {...ap} ex={f > 26 ? 'smile' : 'n'} look={f < aTurn0 ? -0.8 : 0.3} walk={f >= aWalk ? (f - aWalk) * wA : undefined} armL={wave !== null ? {a: 150 + wave, b: 170 + wave} : undefined} />
		<Stand who="shams8" x={sx} y={1530} s={S} f={f} seed={2} body={f < sStart ? 'f' : 'side'} flip={f >= sStart} ex="happy" look={0.3} walk={f >= sStart ? (f - sStart) * wS : undefined} />
		<rect x={-3000} y={-3000} width={9000} height={9000} fill="#fffaf0" opacity={fadeIn} />
	</Cam></Frame>);
};
/* G four kids walk to school (stride-matched speeds) */
const kidWalk = (who: Who, s: number, v: number, f: number) => {
	const ll = {shams8: 188, adam11: 244, bro10: 214, adamKid: 196}[who as 'shams8']!;
	const w = v * 2 * Math.PI / (1.43 * ll * s);
	return f * w;
};
const G: S = ({d}) => {
	const f = useF();
	const v = 8.4, s = 0.9;
	const base = 1500 + f * v;
	const kids: [Who, number, number, number][] = [['bro10', 520, 1490, 3], ['adamKid', 380, 1500, 4], ['adam11', 90, 1505, 5], ['shams8', 0, 1530, 2]];
	return (<Frame><Cam x={base + 260} y={1040} z={lerp(f, 0, d, 0.78, 0.72)}>
		<Street f={f} school />
		{kids.map(([w, off, y, seed]) => <Stand key={w} who={w} x={base + off} y={y} s={s} f={f} seed={seed} body="side" flip walk={kidWalk(w, s, v, f) + seed} ex={w === 'shams8' ? 'happy' : 'smile'} look={0.4} />)}
	</Cam></Frame>);
};
/* H at the school gate: Adam jokes with the boys, Shams beside them — ordinary childhood friends */
const H: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={3640} y={1180} z={lerp(f, 0, d, 1.05, 1.12)}>
		<Street f={f} school />
		<Stand who="bro10" x={3420} y={1500} s={0.9} f={f} seed={3} body="3q" flip ex={f > 30 ? 'smile' : 'n'} look={0.5} />
		<Stand who="adamKid" x={3880} y={1505} s={0.9} f={f} seed={4} body="3q" ex="smile" look={-0.5} />
		<Stand who="adam11" x={3660} y={1490} s={0.9} f={f} seed={5} body="f" ex={f > 40 ? 'laugh' : 'smile'} talk={talkEnv(f, 4, 40)} look={-0.3} armR={{a: -30 + Math.sin(f / 6) * 8, b: -100}} />
		<Stand who="shams8" x={3280} y={1530} s={0.9} f={f} seed={2} body="3q" flip ex="happy" look={0.7} />
	</Cam></Frame>);
};
/* I age 8 → 11 (same face, gradual), she looks at him */
const I: S = ({d}) => {
	const f = useF();
	const mix = lerp(f, 50, 80, 0, 1);
	return (<Frame><Cam x={lerp(f, 0, d, 760, 820)} y={1150} z={lerp(f, 0, d, 1.2, 1.1)}>
		<Street f={f} />
		<Stand who="adam15" x={1000} y={1480} s={0.88} f={f} seed={5} body="3q" ex={f > 80 ? 'smile' : 'n'} talk={talkEnv(f, 90, 140)} look={-0.4} />
		<Stand who="bro12" x={1200} y={1490} s={0.88} f={f} seed={3} body="3q" ex="warm" look={-0.6} />
		<g opacity={1 - mix}><Stand who="shams8" x={640} y={1530} s={0.95} f={f} seed={2} body="3q" flip ex="n" look={0.8} /></g>
		<g opacity={mix}><Stand who="shams11" x={640} y={1530} s={0.95} f={f} seed={2} body="3q" flip ex={f > 110 ? 'happy' : 'n'} look={0.8} armR={f > 120 ? {t: [-14, -300]} : undefined} /></g>
	</Cam></Frame>);
};
/* J he passes and greets everyone; she brightens, then hides it */
const J: S = ({d}) => {
	const f = useF();
	const s = 0.88, v = 6.5;
	const ax = 1500 - f * v;
	const wA = v * 2 * Math.PI / (1.43 * 312 * s);
	return (<Frame><Cam x={900} y={1150} z={1.05}>
		<Street f={f} />
		<Stand who="adam15" x={ax} y={1490} s={s} f={f} seed={5} body="side" walk={f * wA} ex="smile" look={0.6} armR={f > 30 && f < 70 ? {a: -150 + Math.sin(f * 0.4) * 12, b: -170} : undefined} />
		<Stand who="shams11" x={520} y={1530} s={0.95} f={f} seed={2} body="3q" flip ex={f < 55 ? 'happy' : 'n'} look={f < 55 ? 0.7 : -0.6} tilt={f < 55 ? 0 : 6} />
	</Cam></Frame>);
};
/* K when he's away she waits at the window */
const K: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 760, 820)} y={1010} z={1.3}>
		<Room light="evening" />
		<Stand who="shams11" x={640} y={1440} s={0.95} f={f} seed={2} body="3q" flip ex={f > 60 ? 'sad' : 'n'} look={0.6} />
		<BedFront />
	</Cam></Frame>);
};
/* L engagement: Adam's older brother & her sister, families around */
const L: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={820} y={1050} z={lerp(f, 0, d, 0.95, 1.0)}>
		<Hall />
		<Stand who="dadA" x={260} y={1430} s={0.86} f={f} seed={1} body="3q" flip ex="smile" look={0.5} />
		<Stand who="momA" x={450} y={1440} s={0.86} f={f} seed={2} body="3q" flip ex="smile" look={0.5} />
		<Stand who="sister" x={700} y={1460} s={0.88} f={f} seed={3} body="3q" flip ex="smile" look={0.3} />
		<Stand who="adamBig" x={930} y={1460} s={0.88} f={f} seed={4} body="3q" ex="smile" look={-0.3} />
		<Stand who="adam15" x={1170} y={1440} s={0.86} f={f} seed={5} body="3q" ex="smile" look={-0.4} />
		<Stand who="adamKid" x={1330} y={1450} s={0.86} f={f} seed={6} body="3q" ex="smile" look={-0.4} />
		<Stand who="shams11" x={560} y={1560} s={0.9} f={f} seed={7} body="3q" flip ex="happy" look={0.7} />
		<Stand who="bro12" x={1030} y={1570} s={0.88} f={f} seed={8} body="3q" ex="warm" look={-0.5} />
	</Cam></Frame>);
};
/* gathering seating used by M–Q */
const left = (f: number, sh: Partial<Seat> = {}): Seat[] => [
	{who: 'momA', x: -280, ex: 'smile', talk: talkEnv(f, 10, 50), body: '3q', flip: true, look: 0.4},
	{who: 'sister', x: -60, ex: 'smile', body: '3q', flip: true, look: 0.4},
	{who: 'dadA', x: 170, ex: 'n', body: '3q', flip: true, look: 0.5},
	{who: 'shams11', x: 420, ex: 'n', body: '3q', flip: true, look: 0.8, ...sh},
];
const right = (f: number, ad: Partial<Seat> = {}): Seat[] => [
	{who: 'bro12', x: 1150, ex: 'smile', body: '3q', look: -0.4},
	{who: 'adam15', x: 1390, ex: 'smile', body: '3q', look: -0.5, ...ad},
	{who: 'adamKid', x: 1620, ex: 'smile', body: '3q', look: -0.4},
	{who: 'adamBig', x: 1850, ex: 'n', body: '3q', talk: talkEnv(f, 60, 110), look: -0.5},
];
const M: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 300, 1400)} y={1150} z={0.78}>
		<Gathering f={f} left={left(f)} right={right(f, {talk: talkEnv(f, 70, 130)})} />
	</Cam></Frame>);
};
const N: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={420} y={lerp(f, 0, d, 1090, 1070)} z={lerp(f, 0, d, 2.0, 2.2)}>
		<Gathering f={f} left={left(f, {ex: f > 30 ? 'happy' : 'n', look: f > 60 ? -0.4 : 0.9})} right={right(f)} />
	</Cam></Frame>);
};
const O: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 1420, 1360)} y={1080} z={1.45}>
		<Gathering f={f} left={left(f)} right={right(f, {talk: talkEnv(f, 2, d - 8), ex: 'smile', head: 'f'})} />
	</Cam></Frame>);
};
const P: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={430} y={1070} z={lerp(f, 0, d, 2.3, 2.45)}>
		<Gathering f={f} left={left(f, {ex: 'sad', look: 0.9})} right={right(f)} />
	</Cam></Frame>);
};
const Q: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={800} y={1180} z={lerp(f, 0, d, 0.62, 0.66)}>
		<Gathering f={f} left={left(f, {ex: 'n', look: 0.2})} right={right(f, {talk: talkEnv(f, 4, d - 6), ex: 'laugh'})} />
	</Cam></Frame>);
};
/* R moving away */
const R: S = ({d}) => {
	const f = useF();
	const v = 5;
	const dx = 1550 - f * v;
	const wD = v * 2 * Math.PI / (1.43 * 330 * 0.9);
	return (<Frame><Cam x={lerp(f, 0, d, 700, 900)} y={1080} z={0.9}>
		<Street f={f} />
		<Truck x={-80} />
		<Box x={820} y={1520} /><Box x={960} y={1520} w={110} />
		<Stand who="dadA" x={dx} y={1500} s={0.9} f={f} seed={1} body="side" walk={f * wD} ex="n" armL={{t: [-120, -470]}} armR={{t: [-120, -470]}} />
		<g transform={`translate(${dx - 108},${1500 - 470 * 0.9 + 40})`}><Box x={0} y={0} w={120} /></g>
		<Stand who="shams14" x={1180} y={1530} s={0.92} f={f} seed={2} body="3q" flip ex="sad" look={0.8} />
	</Cam></Frame>);
};
/* S in the new home: a picture in her heart, and one on her brother's phone */
const Sx: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 430, 480)} y={1150} z={1.6}>
		<Room light="evening" wall="#d6e2d2" />
		<Sit who="shams14" x={330} y={1300} s={0.92} f={f} seed={2} body="3q" flip ex="sad" look={0.4} armR={{t: [-10, -400]}} armL={{t: [30, -330]}} />
		<BedFront /><SitLegs who="shams14" x={330} y={1300} s={0.92} />
	</Cam></Frame>);
};
/* T she has no phone; brother scrolls his */
const T: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={1340} y={1150} z={lerp(f, 0, d, 1.35, 1.45)}>
		<Hall />
		<SofaBack x={1020} w={1000} c="#8a6a5a" />
		<Sit who="bro16" x={1250} y={1340} s={0.9} f={f} seed={3} body="3q" flip ex="n" look={-0.2} head="3q" armL={{t: [60, -470]}} armR={{t: [100, -470]}} />
		<g transform={`translate(${1250 + 80 * 0.9},${1340 + (318 - 480) * 0.9})`}><PhoneHeld on={1} tilt={14} /></g>
		<Sit who="shams14" x={1520} y={1340} s={0.9} f={f} seed={2} body="3q" ex="n" look={-0.8} />
		<SofaFront x={1020} w={1000} c="#8a6a5a" />
		<SitLegs who="bro16" x={1250} y={1340} s={0.9} /><SitLegs who="shams14" x={1520} y={1340} s={0.9} />
	</Cam></Frame>);
};
/* U she waits till he sleeps, takes the phone */
const U: S = ({d}) => {
	const f = useF();
	const v = 6.2, s = 0.92;
	const arrive = 52;
	const x = 1400 - Math.min(f, arrive) * v;
	const w = v * 2 * Math.PI / (1.43 * 286 * s);
	const reach = lerp(f, arrive + 4, arrive + 16, 0, 1) * lerp(f, arrive + 22, arrive + 32, 1, 0.35);
	const took = f > arrive + 18;
	const tx = (790 - x) / s, ty = (1212 - 1440) / s;
	return (<Frame><Cam x={600} y={1040} z={1.08}>
		<Room light="night" wall="#bcc7dc" />
		<g transform="translate(640,1212) rotate(-90) scale(0.78)"><Char who="bro16" body="f" ex="n" blink sit /></g>
		<rect x={128} y={1148} width={530} height={220} rx={50} fill="#7f9bb8" {...st(4)} /><path d="M150,1180 Q400,1160 640,1185" fill="none" stroke="#6a86a3" strokeWidth={6} />
		<BedFront />
		<rect x={700} y={1230} width={170} height={170} rx={8} fill="#8a5a3c" {...st(4)} />
		{!took && <g transform="translate(790,1212) rotate(90) scale(0.9)"><PhoneHeld on={0} photo={false} /></g>}
		<Stand who="shams14" x={x} y={1440} s={s} f={f} seed={2} body={f < arrive ? 'side' : '3q'} ex="nervous" look={f < arrive ? 0 : -0.7} walk={f < arrive ? f * w : undefined}
			armL={f >= arrive ? {t: [-40 + (tx + 40) * reach, -330 + (ty + 330) * reach]} : undefined}
			propL={took ? <g transform="rotate(180) translate(0,-20) scale(0.8)"><PhoneHeld on={0} photo={false} /></g> : undefined} />
		<Tint c="#0b1030" o={0.25} />
	</Cam></Frame>);
};
/* V night living room: she opens the photo; the hall light comes on */
const V: S = ({d}) => {
	const f = useF();
	const door = lerp(f, 50, 58, 0, 1);
	return (<Frame><Cam x={lerp(f, 0, d, 520, 700)} y={lerp(f, 0, d, 1300, 1120)} z={lerp(f, 0, d, 1.5, 0.95)}>
		<Night door={door}>{door > 0.5 && <DoorBrother f={f} ex="surprised" talk={0} look={-1} />}
			<SittingShams f={f} phoneOn={1} ex={f < 55 ? 'happy' : 'nervous'} look={-0.6} /></Night>
		<Tint c="#0b1030" o={0.3} /><Glow x={450} y={1300} r={230} o={1} />
	</Cam></Frame>);
};
/* W «شمس… شتسوين بتلفوني؟» */
const Wb: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={1160} y={1000} z={1.5}>
		<Night><DoorBrother f={f} ex="surprised" talk={talkEnv(f, 2, d - 6)} look={-1} /></Night><Tint c="#0b1030" o={0.2} />
	</Cam></Frame>);
};
/* X she turns to him — end */
const X: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 560, 620)} y={1260} z={lerp(f, 0, d, 1.7, 1.55)}>
		<Night><DoorBrother f={f} ex="n" talk={0} look={-1} />
			<SittingShams f={f} phoneOn={lerp(f, 0, 10, 1, 0.6)} ex="nervous" look={f < 14 ? -0.6 : 1} head={f < 14 ? '3q' : 'f'} hands={lerp(f, 6, 20, 0, 0.6)} /></Night>
		<Tint c="#0b1030" o={0.28} /><Glow x={450} y={1300} r={200} o={0.6} />
	</Cam></Frame>);
};

export const EP1_SHOTS: [number, S][] = [
	[0, A], [2.97, B], [4.78, C], [6.71, D], [10.28, E], [14.42, F], [20.06, G], [23.88, H], [26.44, I], [32.26, J], [35.66, K],
	[40.14, L], [43.16, M], [48.2, N], [51.22, O], [54.9, P], [57.84, Q], [60.4, R], [64.14, Sx], [68.7, T], [70.22, U], [74.6, V], [77.16, Wb], [79.54, X],
];
export const EP1_LEN = 83.8;
export {Memory};
export {F as E1F, G as E1G, H as E1H, K as E1K, Q as E1Q, M as E1M};
