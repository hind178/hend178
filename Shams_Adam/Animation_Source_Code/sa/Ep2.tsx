/* EP2 «أخوها عرف» — continues in the same night room, same clothes. VO 83.23 s. */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Frame, Cam, lerp, Stand, Sit, SitLegs, Tint, Glow, talkEnv, st, walkX} from './Kit';
import {Who} from './Rig';
import {Street, Room, BedFront, Hall, SofaBack, SofaFront} from './Sets';
import {Night, SittingShams, DoorBrother, PhoneHeld, Gathering, Seat} from './Common';
import {E1G} from './Ep1';

type S = React.FC<{d: number}>;
const useF = () => useCurrentFrame();
export const MemWrap: React.FC<{children: React.ReactNode}> = ({children}) => (<AbsoluteFill style={{filter: 'sepia(0.32) saturate(0.85) brightness(1.03)'}}>{children}
	<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(255,246,228,0) 52%, rgba(255,238,210,0.6) 100%)'}} /></AbsoluteFill>);

/* seated brother on the doshak beside Shams; phone handoff geometry (see notes) */
const BX = 690, SEAT = 1560, BS = 0.86;
const toLocal = (wx: number, wy: number): [number, number] => [(wx - BX) / BS, (wy - SEAT - 318 * BS) / BS];
const SitBro: React.FC<{f: number; ex: string; talk?: number; look?: number; armL?: any; armR?: any; head?: 'f' | '3q'}> = ({f, ex, talk = 0, look = -0.7, armL, armR, head = '3q'}) => (<g>
	<Sit who="bro16" x={BX} y={SEAT} s={BS} f={f} seed={3} body="3q" head={head} ex={ex} talk={talk} look={look} armL={armL} armR={armR} />
	<g transform={`translate(${BX},${SEAT})`}>
		<path d="M-120,-22 Q-130,30 -60,34 L70,34 Q130,30 120,-22 Q0,-40 -120,-22Z" fill="#2f2c2c" {...st(3.5)} />
		<path d="M-40,8 Q0,-6 50,10" fill="none" stroke="#1d1b1b" strokeWidth={4} />
		<ellipse cx={-118} cy={22} rx={26} ry={15} fill="#4a3a30" {...st(3)} /><ellipse cx={118} cy={22} rx={26} ry={15} fill="#4a3a30" {...st(3)} />
	</g>
</g>);
const NightCam: React.FC<{x: number; y: number; z: number; door?: number; children: React.ReactNode; glow?: number}> = ({x, y, z, door = 1, children, glow = 0.8}) => (
	<Frame><Cam x={x} y={y} z={z}><Night door={door}>{children}</Night><Tint c="#0b1030" o={0.28} /><Glow x={450} y={1340} r={240} o={glow} /></Cam></Frame>);

const A: S = ({d}) => {
	const f = useF();
	return (<NightCam x={lerp(f, 0, d, 760, 720)} y={1140} z={lerp(f, 0, d, 0.95, 1.05)}>
		<DoorBrother f={f} ex="n" talk={0} look={-1} />
		<SittingShams f={f} phoneOn={0.6} ex="nervous" look={1} head="f" hands={0.6} talk={talkEnv(f, 2, 100)} />
	</NightCam>);
};
const B: S = ({d}) => {
	const f = useF();
	return (<NightCam x={455} y={1330} z={lerp(f, 0, d, 2.2, 2.35)} glow={0.5}>
		<SittingShams f={f + 9} phoneOn={0.6} ex={f < 30 ? 'happy' : 'nervous'} look={0.9} head="f" hands={0.6} />
	</NightCam>);
};
const C: S = ({d}) => {
	const f = useF();
	return (<NightCam x={455} y={lerp(f, 0, d, 1430, 1440)} z={3.0} glow={0.6}>
		<SittingShams f={f + 40} phoneOn={0} ex="nervous" look={0.3} head="f" hands={lerp(f, 0, 20, 0.6, 0.9)} />
	</NightCam>);
};
/* brother walks in from the door and sits beside her */
const D: S = ({d}) => {
	const f = useF();
	const s = 0.86, v = 5.2;
	const sitAt = 74;
	const bx = Math.max(BX + 40, 1190 - f * v);
	const w = v * 2 * Math.PI / (1.43 * 318 * s);
	return (<NightCam x={lerp(f, 0, d, 900, 650)} y={1260} z={1.15}>
		{f < sitAt ? <Stand who="bro16" x={bx} y={1560} s={s} f={f} seed={3} body={bx > BX + 41 ? 'side' : '3q'} ex="n" talk={talkEnv(f, 10, 60)} look={0} walk={bx > BX + 41 ? f * w : undefined} />
			: <SitBro f={f} ex="n" talk={talkEnv(f, sitAt, d - 6)} />}
		<SittingShams f={f + 60} phoneOn={0} ex="nervous" look={f < 30 ? 1 : 0.6} head="f" hands={0.8} />
	</NightCam>);
};
const E: S = ({d}) => {
	const f = useF();
	return (<NightCam x={520} y={1310} z={1.9}>
		<SitBro f={f} ex="n" look={-0.9} />
		<SittingShams f={f + 90} phoneOn={0} ex="nervous" look={0.8} head={Math.floor(f / 9) % 2 ? 'f' : '3q'} hands={0.8} talk={talkEnv(f, 2, d - 4)} />
	</NightCam>);
};
/* he asks for the phone, she hesitates then hands it over */
const PH: [number, number] = [470, 1400];
const F: S = ({d}) => {
	const f = useF();
	const give = lerp(f, 46, 66, 0, 1);
	const reach = lerp(f, 6, 20, 0, 1);
	const hand: [number, number] = [lerp(give, 0, 1, 448, 520), lerp(give, 0, 1, 1424, 1410)];
	const [tx, ty] = toLocal(hand[0] + 8, hand[1] + 30);
	return (<NightCam x={560} y={1330} z={1.75}>
		<SitBro f={f} ex="n" look={-0.8} head="f" armL={reach > 0 ? {t: [-60 + (tx + 60) * reach, -330 + (ty + 330) * reach]} : undefined} />
		<SittingShams f={f + 120} phoneOn={0} ex="nervous" look={0.7} head="f" hands={lerp(f, 0, 40, 0.8, 0.2)} phone={false} />
		<g transform={`translate(${hand[0]},${hand[1]})`}><PhoneHeld on={0} photo={false} tilt={-8 + give * 20} /></g>
	</NightCam>);
};
/* he looks at the photo — understands (screen glow on his face) */
const G: S = ({d}) => {
	const f = useF();
	const [tx, ty] = toLocal(612, 1400);
	return (<NightCam x={640} y={1290} z={lerp(f, 0, d, 2.0, 2.25)} glow={0}>
		<SittingShams f={f + 150} phoneOn={0} ex="sad" look={0.6} head="3q" hands={0.9} phone={false} />
		<SitBro f={f} ex={f < 40 ? 'surprised' : 'n'} look={-0.3} head="f" armL={{t: [tx, ty]}} armR={{t: [tx + 70, ty + 10]}} />
		<g transform="translate(620,1388)"><PhoneHeld on={1} tilt={6} /></g>
		<Glow x={640} y={1250} r={190} o={0.9} id="b" />
	</NightCam>);
};
/* «تحبينه؟» */
const H: S = ({d}) => {
	const f = useF();
	const [tx, ty] = toLocal(640, 1525);
	return (<NightCam x={600} y={1240} z={1.9} glow={0}>
		<SittingShams f={f + 180} phoneOn={0} ex="nervous" look={0.8} head="f" hands={0.9} phone={false} />
		<SitBro f={f} ex="n" look={-1} head="f" talk={talkEnv(f, 48, 80)} armL={{t: [tx, ty]}} />
		<g transform="translate(646,1535) rotate(80)"><PhoneHeld on={0} photo={false} /></g>
	</NightCam>);
};
const I: S = ({d}) => {
	const f = useF();
	return (<NightCam x={455} y={1320} z={lerp(f, 0, d, 2.6, 2.75)} glow={0}>
		<SittingShams f={f + 200} phoneOn={0} ex="sad" look={-0.2} head="3q" hands={0.9} phone={false} />
	</NightCam>);
};
const J: S = ({d}) => {
	const f = useF();
	return (<NightCam x={460} y={lerp(f, 0, d, 1320, 1290)} z={lerp(f, 0, d, 2.4, 3.0)} glow={0}>
		<SittingShams f={f + 220} phoneOn={0} ex={f < 90 ? 'nervous' : 'sad'} look={f < 90 ? 0.2 : 0.8} head="f" hands={0.9} phone={false} />
		<Tint c="#0b1030" o={lerp(f, 0, d, 0, 0.15)} />
	</NightCam>);
};
const K: S = ({d}) => {
	const f = useF();
	const [tx, ty] = toLocal(640, 1525);
	return (<NightCam x={580} y={1280} z={1.6} glow={0}>
		<SittingShams f={f + 260} phoneOn={0} ex="sad" look={0.9} head="f" hands={0.9} phone={false} talk={talkEnv(f, 3, d - 4)} />
		<SitBro f={f} ex="n" look={-1} head="3q" armL={{t: [tx, ty]}} />
		<g transform="translate(646,1535) rotate(80)"><PhoneHeld on={0} photo={false} /></g>
	</NightCam>);
};
/* he promises, hands the phone back */
const L: S = ({d}) => {
	const f = useF();
	const back = lerp(f, 8, 28, 0, 1);
	const hand: [number, number] = [lerp(back, 0, 1, 646, 500), lerp(back, 0, 1, 1525, 1420)];
	const [tx, ty] = toLocal(hand[0], hand[1] + 10);
	return (<NightCam x={560} y={1280} z={1.6} glow={0}>
		<SittingShams f={f + 300} phoneOn={0} ex={f > 26 ? 'happy' : 'sad'} look={0.9} head="f" hands={0.9} phone={false} />
		<SitBro f={f} ex="warm" look={-1} head="3q" armL={{t: [tx, ty]}} talk={talkEnv(f, 2, 18)} />
		<g transform={`translate(${hand[0]},${hand[1]}) rotate(${80 - back * 80})`}><PhoneHeld on={0} photo={false} /></g>
	</NightCam>);
};
/* day: family at home, he keeps the secret (just a warm glance) */
const M: S = ({d}) => {
	const f = useF();
	const left: Seat[] = [
		{who: 'momA', x: -200, ex: 'smile', body: '3q', flip: true, look: 0.4, talk: talkEnv(f, 10, 60)},
		{who: 'dadA', x: 40, ex: 'n', body: '3q', flip: true, look: 0.4},
		{who: 'shams14', x: 280, ex: f > 40 ? 'happy' : 'n', body: '3q', flip: true, look: f > 30 ? 0.9 : 0.1},
	];
	const right: Seat[] = [{who: 'bro16', x: 1200, ex: f > 30 ? 'warm' : 'n', body: '3q', look: -0.9}];
	return (<Frame><Cam x={lerp(f, 0, d, 560, 700)} y={1150} z={0.85}><Gathering f={f} left={left} right={right} /></Cam></Frame>);
};
/* news reaches her — no source shown */
const N: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 420, 380)} y={1120} z={lerp(f, 0, d, 1.5, 1.9)}>
		<Room light="day" />
		<Sit who="shams14" x={330} y={1300} s={0.92} f={f} seed={2} body="3q" flip head={f < 50 ? '3q' : 'f'} ex={f < 50 ? 'n' : 'nervous'} look={f < 50 ? 0.5 : 0} />
		<BedFront /><SitLegs who="shams14" x={330} y={1300} s={0.92} />
	</Cam></Frame>);
};
/* Adam (≈17) alone, smiling at something on his phone — the girl is never shown */
const O: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 980, 940)} y={1150} z={1.3}>
		<Street f={f} />
		<Stand who="adam15" x={900} y={1500} s={0.95} f={f} seed={5} body="3q" ex="smile" look={-0.2} armL={{t: [-20, -380]}} armR={{t: [10, -372]}} />
		<g transform={`translate(${900 - 6 * 0.95},${1500 - 400 * 0.95})`}><PhoneHeld on={1} photo={false} tilt={-4} /></g>
	</Cam></Frame>);
};
/* upset: hugging a pillow on her bed, turns away */
const P: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={360} y={1150} z={lerp(f, 0, d, 1.5, 1.65)}>
		<Room light="evening" />
		<Sit who="shams14" x={330} y={1300} s={0.92} f={f} seed={2} body={f < 60 ? '3q' : 'side'} flip={f < 60} head={f < 60 ? '3q' : 'side'} ex="sad" look={0.4} armL={{t: [10, -340]}} armR={{t: [50, -350]}} />
		<rect x={262} y={1195} width={140} height={100} rx={40} fill="#fff" {...st(4)} />
		<BedFront /><SitLegs who="shams14" x={330} y={1300} s={0.92} side={f >= 60} />
	</Cam></Frame>);
};
const Q: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 820, 860)} y={1000} z={1.35}>
		<Room light="night" />
		<Stand who="shams14" x={640} y={1440} s={0.95} f={f} seed={2} body="3q" flip ex={f < 30 ? 'sad' : 'n'} look={0.8} />
		<BedFront /><Tint c="#0b1030" o={0.22} /><Glow x={930} y={690} r={300} o={0.6} c="#cfd8f5" id="m" />
	</Cam></Frame>);
};
const R: S = ({d}) => <MemWrap><E1G d={d} /></MemWrap>;
/* time passes: light & clothes change at the window (14 → 17) */
const Sx: S = ({d}) => {
	const f = useF();
	const k = Math.min(3, Math.floor(f / (d / 4)));
	const L = (['day', 'autumn', 'sunset', 'evening'] as const)[k];
	const who: Who = k < 2 ? 'shams14' : 'shams17';
	return (<Frame><Cam x={820} y={1050} z={1.3}>
		<Room light={L} />
		<Stand who={who} x={640} y={1440} s={0.95} f={f} seed={2} body="3q" flip ex="n" look={0.8} />
		<BedFront />
	</Cam></Frame>);
};
/* she sees him far away (Adam 20) */
const T: S = ({d}) => {
	const f = useF();
	const v = 3.2, s = 0.5;
	const ax = 1120 + f * v;
	const w = v * 2 * Math.PI / (1.43 * 362 * s);
	return (<Frame><Cam x={lerp(f, 0, d, 900, 980)} y={1200} z={1.15}>
		<Street f={f} />
		<g transform="translate(0,-150)"><Stand who="adam20" x={ax} y={1500} s={s} f={f} seed={5} body="side" flip walk={f * w} ex="n" /></g>
		<Stand who="shams17" x={620} y={1640} s={1.15} f={f} seed={2} body="3q" flip ex="sad" look={0.9} />
	</Cam></Frame>);
};
/* months later: autumn street, Adam walks alone */
const U: S = ({d}) => {
	const f = useF();
	const v = 4.6, s = 0.9;
	const ax = 1500 - f * v;
	const w = v * 2 * Math.PI / (1.43 * 362 * s);
	return (<Frame><Cam x={lerp(f, 0, d, 1250, 1050)} y={1120} z={1.05}>
		<Street f={f} season="autumn" />
		<Stand who="adam20" x={ax} y={1500} s={s} f={f} seed={5} body="side" walk={f * w} ex="think" look={0.2} tilt={4} />
	</Cam></Frame>);
};
const V: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={400} y={1110} z={lerp(f, 0, d, 1.7, 1.85)}>
		<Room light="day" />
		<Sit who="shams17" x={330} y={1300} s={0.9} f={f} seed={2} body="3q" flip ex={f < 45 ? 'happy' : 'n'} look={f < 45 ? 0.5 : -0.5} tilt={f < 45 ? 0 : -5} />
		<BedFront /><SitLegs who="shams17" x={330} y={1300} s={0.9} />
	</Cam></Frame>);
};
const W: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={360} y={1000} z={2.6}>
		<Room light="day" />
		<Sit who="shams17" x={330} y={1300} s={0.9} f={f + 70} seed={2} body="3q" flip head="f" ex="sad" look={0.2} talk={talkEnv(f, 2, d - 4)} />
		<BedFront />
	</Cam></Frame>);
};
/* she thinks of telling him: steps toward him across the street, then stops */
const X: S = ({d}) => {
	const f = useF();
	const v = 4.2, s = 0.95;
	const go = Math.min(f, 40);
	const sx = 200 + go * v;
	const w = v * 2 * Math.PI / (1.43 * 340 * s);
	return (<Frame><Cam x={720} y={1140} z={1.0}>
		<Street f={f} />
		<Stand who="adam20" x={1240} y={1490} s={0.88} f={f} seed={5} body="3q" ex="n" look={-0.2} />
		<Stand who="adamBig" x={1440} y={1495} s={0.88} f={f} seed={6} body="3q" ex="smile" talk={talkEnv(f, 4, d)} look={-0.6} />
		<Stand who="shams17" x={sx} y={1540} s={s} f={f} seed={2} body={f < 40 ? 'side' : '3q'} flip ex={f < 40 ? 'n' : 'nervous'} look={f < 60 ? 0.8 : -0.3} walk={f < 40 ? f * w : undefined} />
	</Cam></Frame>);
};
const Y: S = ({d}) => {
	const f = useF();
	const left: Seat[] = [
		{who: 'momA', x: -280, ex: 'smile', body: '3q', flip: true, look: 0.4, talk: talkEnv(f, 4, 40)},
		{who: 'sister', x: -60, ex: 'smile', body: '3q', flip: true, look: 0.4},
		{who: 'dadA', x: 170, ex: 'smile', body: '3q', flip: true, look: 0.5},
		{who: 'shams17', x: 420, ex: 'nervous', body: '3q', flip: true, look: 0.8},
	];
	const right: Seat[] = [
		{who: 'momB' as Who, x: 1150, ex: 'smile', body: '3q', look: -0.4},
		{who: 'adam20', x: 1390, ex: 'smile', body: '3q', look: -0.5, talk: talkEnv(f, 20, 50)},
		{who: 'adamBig', x: 1620, ex: 'laugh', body: '3q', look: -0.4},
		{who: 'dadB' as Who, x: 1850, ex: 'n', body: '3q', look: -0.5},
	];
	return (<Frame><Cam x={800} y={1180} z={lerp(f, 0, d, 0.66, 0.7)}><Gathering f={f} left={left} right={right} /></Cam></Frame>);
};
const Z: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={420} y={1090} z={2.4}>
		<Gathering f={f} left={[{who: 'dadA', x: 170, ex: 'smile', body: '3q', flip: true, look: 0.5}, {who: 'shams17', x: 420, ex: 'sad', body: '3q', flip: true, look: -0.2}]} right={[]} />
	</Cam></Frame>);
};
/* the hallway: she stops, turns toward the lit room — hears the name */
const AA: S = ({d}) => {
	const f = useF();
	const v = 3.6, s = 0.95;
	const stop = 60;
	const sx = 300 + Math.min(f, stop) * v;
	const w = v * 2 * Math.PI / (1.43 * 340 * s);
	const turn = f > stop + 20;
	return (<Frame><Cam x={lerp(f, 0, d, 700, 880)} y={1080} z={lerp(f, 0, d, 1.05, 1.35)}>
		<NightRoomDay />
		<Stand who="shams17" x={sx} y={1440} s={s} f={f} seed={2} body={f < stop ? 'side' : turn ? 'f' : '3q'} flip={f < stop || !turn} ex={turn ? 'nervous' : 'n'} look={turn ? -0.4 : 0.4} walk={f < stop ? f * w : undefined} />
	</Cam></Frame>);
};
const NightRoomDay: React.FC = () => (<g>
	<rect x={-1700} y={-400} width={5200} height={1800} fill="#e7d9c4" />
	{Array.from({length: 40}, (_, i) => <path key={i} d={`M${-1700 + i * 130},-400 l0,1795`} stroke="#ddccb2" strokeWidth={30} />)}
	<rect x={-1700} y={1395} width={5200} height={1600} fill="#a9825c" /><path d="M-1700,1395 L3500,1395" {...st(4)} />
	<rect x={1040} y={560} width={300} height={840} fill="#4a3a35" {...st(6)} /><rect x={1058} y={576} width={264} height={824} fill="#f6d79a" />
	<path d="M1058,1400 L900,1560 L1500,1560 L1322,1400Z" fill="#f6d79a" opacity={0.25} />
	{[[-200, 620], [420, 600]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={180} height={140} rx={6} fill="#c9a66b" {...st(4)} /><rect x={x + 15} y={y + 15} width={150} height={110} fill={i ? '#8fb3a0' : '#b98a8a'} /></g>)}
	<rect x={1500} y={1180} width={260} height={220} rx={8} fill="#7a5a44" {...st(4)} /><ellipse cx={1630} cy={1150} rx={60} ry={40} fill="#5f9e5a" {...st(3)} />
</g>);
const AB: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 520, 530)} y={lerp(f, 0, d, 960, 950)} z={lerp(f, 0, d, 2.6, 3.0)}>
		<NightRoomDay />
		<Stand who="shams17" x={516} y={1440} s={0.95} f={f + 100} seed={2} body="f" ex="nervous" look={-0.6} blink={false} />
	</Cam></Frame>);
};
const AC: S = ({d}) => {
	const f = useF();
	return (<Frame><Cam x={lerp(f, 0, d, 560, 600)} y={1080} z={lerp(f, 0, d, 1.6, 1.45)}>
		<NightRoomDay />
		<Stand who="shams17" x={516} y={1440} s={0.95} f={f + 160} seed={2} body="f" ex="sad" look={-0.6} />
	</Cam></Frame>);
};

export const EP2_SHOTS: [number, S][] = [
	[0, A], [3.78, B], [6.08, C], [8.68, D], [12.12, E], [13.96, F], [16.5, G], [19.48, H], [22.32, I], [24.02, J], [29.8, K], [32.66, L],
	[33.96, M], [36.86, N], [40.82, O], [43.1, P], [47.16, Q], [49.24, R], [52.9, Sx], [56.34, T], [58.68, U], [61.64, V], [64.72, W], [66.28, X],
	[69.42, Y], [71.28, Z], [72.36, AA], [77.08, AB], [79.1, AC],
];
export const EP2_LEN = 83.23;
