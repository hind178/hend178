// «شمس وآدم — سبع سنوات» : shared kit — cast helper, cameras, sets that are new to this story, phone POV, mirror, cards.
import React from 'react';
import {Z, ZWho, ZC} from '../zahraa/Rig';
import {k, L, Grade, Shot} from '../zahraa/Common';
import {Cam, cl, CamV, useO} from '../hh/Core';
import {Tree, Glass, Door} from '../hh/Sets';
import {Memory, Cold, Warm, MemEdge} from '../hh/Kit';
import {FrontChair} from '../hh/Kit';
import {Room as NightRoom, Blanket, PhoneB, FLOOR as NF, BED_TOP, PHONE_POS, KS, KB} from './Test';

export {k, L, Grade, Cam, cl, Memory, Cold, Warm, MemEdge, NightRoom, Blanket, PhoneB, NF, BED_TOP, PHONE_POS, KS, KB};
export type {CamV, Shot};
export const F = 1450;
export type ZP = Partial<React.ComponentProps<typeof Z>>;
type P2 = [number, number];

/** a cast member standing on floor y at scale s */
export const C: React.FC<{w: ZWho; id: string; t: number; x: number; y?: number; s?: number} & ZP> = ({w, id, t, x, y = F, s = 1, ...p}) => <Z who={w} id={id} t={t} x={x} y={y} s={s} {...p} />;
/** eye line of a cast member (world y) */
export const eyeOf = (w: ZWho, s = 1, y = F) => y - (ZC[w].H - 95) * s;
export const CUc = (w: ZWho, x: number, s = 1, y = F, z = 2.6): CamV => ({fx: x, fy: eyeOf(w, s, y) + 150 * s, z: z / s});
export const MSc = (w: ZWho, x: number, s = 1, y = F, z = 1.55): CamV => ({fx: x, fy: eyeOf(w, s, y) + 380 * s, z: z / s});
export const pan = (a: CamV, b: CamV, t: number, t0: number, t1: number) => cl(a, b, k(t, t0, t1));
export const osc = (t: number, f = 9, a = 0.35) => Math.max(0, a + Math.sin(t * f) * a * 0.8 + Math.sin(t * f * 1.7) * 0.15);

type SF = (t: number, lt: number) => React.ReactNode;
export type Item = [number, SF, number?];
export const seq = (items: Item[], end: number): Shot[] => items.map(([a, f, x], i) => ({a, b: i + 1 < items.length ? items[i + 1][0] : end, x: x ?? 0.3, f}));

/* ---------- grades ---------- */
export const Night: React.FC<{a?: number}> = ({a = 1}) => <><Grade c="#1c2350" a={0.42 * a} /><Grade c="#6a7cc0" a={0.08 * a} mode="screen" /></>;
export const Sunset: React.FC<{a?: number}> = ({a = 1}) => <><Grade c="#f39a5a" a={0.32 * a} mode="soft-light" /><Grade c="#ffcf9a" a={0.12 * a} mode="screen" /></>;
export const Fade: React.FC<{a: number; c?: string}> = ({a, c = '#000'}) => a > 0 ? <rect x={-3000} y={-3000} width={9000} height={9000} fill={c} opacity={a} /> : null;

/* ---------- small props ---------- */
export const Ball: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 34, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot})`}>
	<circle r={r} fill="#f4efe6" stroke="#5a3b2e" strokeWidth={3} /><path d={`M${-r},0 Q0,${-r * 0.5} ${r},0 M0,${-r} Q${r * 0.45},0 0,${r}`} stroke="#d0563f" strokeWidth={4} fill="none" /></g>;
export const BoxP: React.FC<{x: number; y: number; w?: number; c?: string; tape?: boolean}> = ({x, y, w = 200, c = '#c99a62', tape = true}) => <g>
	<rect x={x - w / 2} y={y - w * 0.78} width={w} height={w * 0.78} rx={6} fill={c} stroke="#7a5532" strokeWidth={3} />
	<path d={`M${x - w / 2},${y - w * 0.78} L${x},${y - w * 0.66} L${x + w / 2},${y - w * 0.78}`} fill="none" stroke="#7a5532" strokeWidth={2} />
	{tape && <rect x={x - 12} y={y - w * 0.78} width={24} height={w * 0.78} fill="#e8d6ae" opacity={0.85} />}</g>;
export const Tray: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
	<ellipse cx={0} cy={0} rx={120} ry={22} fill="#c9a24e" stroke="#8a6a2e" strokeWidth={3} />
	{[-60, 0, 60].map((gx) => <g key={gx}><path d={`M${gx - 14},-48 L${gx + 14},-48 L${gx + 10},-4 L${gx - 10},-4 Z`} fill="#fff" fillOpacity={0.55} stroke="#8a6a52" strokeWidth={2} /><path d={`M${gx - 12},-36 L${gx + 12},-36 L${gx + 9},-6 L${gx - 9},-6 Z`} fill="#b8482c" opacity={0.85} /></g>)}</g>;
export const Flowers: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
	{[-30, -10, 10, 30, 0].map((a, i) => <g key={i} transform={`rotate(${a})`}><path d="M0,0 L0,-110" stroke="#5f9049" strokeWidth={5} /><circle cx={0} cy={-120} r={18} fill={['#e8798a', '#f2c23a', '#f4f0e6', '#e8798a', '#c25f78'][i]} /></g>)}
	<path d="M-34,-40 L34,-40 L14,20 L-14,20 Z" fill="#e9dcc4" stroke="#a8906a" strokeWidth={2} /></g>;

/* ---------- apartment building of their childhood (warm, three floors, balconies, entrance) ---------- */
export const Building: React.FC<{t: number; dusk?: number}> = ({t, dusk = 0}) => (<g>
	<rect x={-1900} y={-800} width={4900} height={2300} fill={dusk ? '#f2b58a' : '#cfe6f2'} />
	{[[-700, 120], [700, 60], [1900, 160]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t * 0.1 + i) * 30},${y})`}><ellipse rx={140} ry={46} fill="#fff" opacity={0.9} /><ellipse cx={70} cy={-26} rx={90} ry={44} fill="#fff" opacity={0.9} /></g>)}
	<rect x={-1900} y={700} width={1300} height={560} fill="#e6c89c" /><rect x={1700} y={640} width={1300} height={620} fill="#dcb98a" />
	<rect x={-260} y={60} width={1600} height={1200} fill="#ecd3ad" stroke="#a8825a" strokeWidth={4} />
	<rect x={-280} y={40} width={1640} height={40} fill="#c9a26e" />
	{[0, 1, 2].map((r) => [0, 1, 2].map((c) => {
		const x = -170 + c * 520, y = 150 + r * 330;
		return <g key={`${r}${c}`}>
			<rect x={x} y={y} width={380} height={220} rx={6} fill={dusk ? '#f6d9a2' : '#a9cfe4'} stroke="#8a6a52" strokeWidth={4} />
			<path d={`M${x + 190},${y} L${x + 190},${y + 220}`} stroke="#8a6a52" strokeWidth={5} />
			<rect x={x - 20} y={y + 220} width={420} height={22} fill="#b98a5e" />
			{Array.from({length: 9}, (_, i) => <path key={i} d={`M${x - 6 + i * 49},${y + 160} L${x - 6 + i * 49},${y + 220}`} stroke="#6b5444" strokeWidth={5} />)}
			<path d={`M${x - 20},${y + 160} L${x + 400},${y + 160}`} stroke="#6b5444" strokeWidth={6} />
			{(r + c) % 2 === 0 && <path d={`M${x + 20},${y + 150} q90,${24 + Math.sin(t + r) * 4} 180,0`} stroke="#e8798a" strokeWidth={4} fill="none" />}
		</g>;
	}))}
	<rect x={420} y={1010} width={200} height={250} rx={8} fill="#6a4a30" stroke="#4a3422" strokeWidth={4} /><rect x={400} y={990} width={240} height={30} fill="#a8825a" />
	<rect x={-1900} y={1260} width={4900} height={70} fill="#d9c7a8" /><rect x={-1900} y={1330} width={4900} height={1300} fill="#cbb995" />
	<Tree x={-520} y={1300} t={t} s={1.0} /><Tree x={1560} y={1300} t={t} s={1.1} />
</g>);

/* ---------- phone held to camera (POV): a big phone filling the frame, with content drawn at 1080×1920 inside the screen ---------- */
export const PhonePOV: React.FC<{t: number; children: React.ReactNode; tilt?: number; glow?: number; thumb?: P2 | null}> = ({t, children, tilt = 0, glow = 1, thumb}) => {
	const sx = 170, sy = 260, sw = 740, sh = 1400;
	return (<g>
		<rect x={-3000} y={-3000} width={9000} height={9000} fill="#161a2e" />
		<circle cx={540} cy={900} r={900} fill="#5a78c8" opacity={0.16 * glow} />
		<g transform={`rotate(${tilt + Math.sin(t * 0.9) * 0.6} 540 960)`}>
			<rect x={sx - 34} y={sy - 60} width={sw + 68} height={sh + 120} rx={80} fill="#1b1d24" stroke="#4a4f5c" strokeWidth={4} />
			<defs><clipPath id="ppv"><rect x={sx} y={sy} width={sw} height={sh} rx={40} /></clipPath></defs>
			<g clipPath="url(#ppv)"><rect x={sx} y={sy} width={sw} height={sh} fill="#f4f1ec" /><g transform={`translate(${sx},${sy}) scale(${sw / 1080})`}>{children}</g></g>
			<rect x={sx + sw / 2 - 70} y={sy - 40} width={140} height={22} rx={11} fill="#0c0d12" />
		</g>
		{thumb && <g transform={`translate(${thumb[0]},${thumb[1]})`}><path d="M0,0 C40,-30 120,-20 200,40 L320,180 L120,320 C40,260 -10,160 0,0 Z" fill="#f2cfb3" stroke="#c99a7a" strokeWidth={4} /><ellipse cx={20} cy={10} rx={36} ry={28} fill="#f6dccb" /></g>}
	</g>);
};
/** the photo that started it all: Adam (17) with Shams' brother, arm over shoulder, on a sunny street */
export const ThePhoto: React.FC<{blur?: number; id: string}> = ({blur = 0, id}) => (<g>
	<defs><filter id={id + 'bl'}><feGaussianBlur stdDeviation={blur} /></filter></defs>
	<g filter={blur > 0 ? `url(#${id}bl)` : undefined}>
		<rect x={0} y={0} width={1080} height={1920} fill="#bfe0f2" />
		<rect x={0} y={1200} width={1080} height={800} fill="#d9c7a0" /><Tree x={900} y={1250} t={0} s={0.9} /><Tree x={120} y={1260} t={0} s={0.7} />
		<Z who="saBro" id={id + 'b'} t={0} x={380} y={1700} s={1.0} mouth="grin" noBlink armL={[40, -60]} breathe={0} />
		<Z who="saAd17" id={id + 'a'} t={0} x={700} y={1700} s={1.0} mouth="smile" noBlink armR={[40, -60]} breathe={0} />
	</g>
</g>);
/** gallery grid with one bright thumbnail */
export const Gallery: React.FC<{hi?: number}> = ({hi = 0}) => (<g>
	<rect x={0} y={0} width={1080} height={1920} fill="#f4f1ec" />
	<text x={1020} y={150} textAnchor="end" fontFamily="Alexandria" fontWeight={700} fontSize={64} fill="#2a2a30" direction="rtl">الصور</text>
	{Array.from({length: 15}, (_, i) => {const c = i % 3, r = Math.floor(i / 3), x = 30 + c * 345, y = 220 + r * 345;
		return <rect key={i} x={x} y={y} width={330} height={330} rx={10} fill={['#c9d6e2', '#e2cdb8', '#cfe0c4', '#e6c9cf', '#d6d0e6'][i % 5]} stroke={i === 7 ? '#ffd36a' : 'none'} strokeWidth={i === 7 ? 10 * hi : 0} />;})}
</g>);
/** a chat input where a message is typed and then erased (RTL) */
export const Typing: React.FC<{p: number; erase: number}> = ({p, erase}) => {
	const msg = 'آدم… أريد أگولك شي من زمان', n = Math.max(0, Math.round(msg.length * Math.min(p, 1 - erase)));
	return (<g>
		<rect x={0} y={0} width={1080} height={1920} fill="#ece5dd" />
		<rect x={0} y={0} width={1080} height={200} fill="#3f6f62" /><circle cx={960} cy={110} r={50} fill="#9fb8c8" /><text x={880} y={130} textAnchor="end" fontFamily="Alexandria" fontWeight={700} fontSize={54} fill="#fff" direction="rtl">آدم</text>
		<rect x={30} y={1720} width={1020} height={140} rx={70} fill="#fff" />
		<text x={980} y={1810} textAnchor="end" fontFamily="Alexandria" fontSize={50} fill="#2a2a30" direction="rtl">{msg.slice(0, n)}</text>
		{n === 0 && <text x={980} y={1810} textAnchor="end" fontFamily="Alexandria" fontSize={50} fill="#9a9a9a" direction="rtl">اكتب رسالة</text>}
	</g>);
};
/** generic news message on the phone (no readable names, only a blurred bubble) */
export const NewsMsg: React.FC<{p: number}> = ({p}) => (<g>
	<rect x={0} y={0} width={1080} height={1920} fill="#ece5dd" /><rect x={0} y={0} width={1080} height={200} fill="#3f6f62" />
	{[0, 1, 2].map((i) => <g key={i} opacity={k(p, i * 0.25, i * 0.25 + 0.2)}><rect x={300 - i * 40} y={500 + i * 260} width={720 + i * 40} height={200} rx={40} fill="#fff" />
		{[0, 1].map((j) => <rect key={j} x={360 - i * 40} y={555 + i * 260 + j * 60} width={560 - j * 160} height={26} rx={13} fill="#c9c3bb" />)}</g>)}
</g>);

/* ---------- mirror: oval frame on the wall with a flipped close-up inside ---------- */
export const Mirror: React.FC<{cx: number; cy: number; rx: number; ry: number; children: React.ReactNode; id: string}> = ({cx, cy, rx, ry, children, id}) => (<g>
	<defs><clipPath id={id}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
	<ellipse cx={cx} cy={cy} rx={rx + 34} ry={ry + 34} fill="#b8925e" stroke="#7a5a32" strokeWidth={6} />
	<g clipPath={`url(#${id})`}><rect x={cx - rx} y={cy - ry} width={rx * 2} height={ry * 2} fill="#d9e2e6" />{children}
		<path d={`M${cx - rx * 0.7},${cy - ry * 0.6} L${cx - rx * 0.3},${cy - ry * 0.9}`} stroke="#fff" strokeWidth={30} opacity={0.25} /></g>
</g>);

/* ---------- end card / follow line ---------- */
export const Card: React.FC<{t: number; a: number; text: string; sub?: string; size?: number}> = ({t, a, text, sub, size}) => {
	const o = useO(); const W = o === 'l' ? 1920 : 1080, H = o === 'l' ? 1080 : 1920;
	const v = k(t, a, a + 0.6);
	if (v <= 0) return null;
	return (<g opacity={v}>
		<rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.55} />
		<text x={W / 2} y={H / 2} textAnchor="middle" fontFamily="Alexandria" fontWeight={800} fontSize={size ?? (o === 'l' ? 74 : 86)} fill="#fff4e2" direction="rtl">{text}</text>
		{sub && <text x={W / 2} y={H / 2 + 110} textAnchor="middle" fontFamily="Alexandria" fontWeight={500} fontSize={o === 'l' ? 44 : 50} fill="#f2c27f" direction="rtl">{sub}</text>}
	</g>);
};
export {Tree, Glass, Door};

/** seated on a visible upholstered chair (front view) */
export const Seat: React.FC<{w: ZWho; id: string; t: number; x: number; c?: string} & ZP> = ({w, id, t, x, c = '#9c4a2e', ...p}) => <g><FrontChair w={w} x={x} c={c} /><C w={w} id={id} t={t} x={x} sit="chair" {...p} /></g>;
