import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Z} from '../zahraa/Rig';
import {INK} from '../sy/Heads';
import {P} from '../sy/Geo';
import {useO} from '../hh/Core';

/* ─────────── helpers ─────────── */
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const lerp = (fr: number, a: number, b: number, v0: number, v1: number) => interpolate(fr, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const lp = (fr: number, a: number, b: number, p0: P, p1: P): P => [lerp(fr, a, b, p0[0], p1[0]), lerp(fr, a, b, p0[1], p1[1])];
const pick = <T,>(fr: number, list: [number, T][]): T => { let v = list[0][1]; for (const [t, x] of list) if (fr >= t) v = x; return v; };
const W = 1080, H = 1920;

/* ─────────── world (night bedroom of the brother) ─────────── */
export const FLOOR = 1500, BED_TOP = 1290, PHONE_POS: P = [790, 1268];
type BroState = {mode: 'lie' | 'sit'; rise?: number; mouth?: 'soft' | 'flat' | 'frown'; lid?: number; turn?: number; brows?: number};
type WorldProps = {fr: number; shams: React.ReactNode; bro: BroState; phoneOnTable: boolean; handPhone?: P | null; glow?: number; notif?: number; extra?: React.ReactNode};
export const KS = 505 / 900, KB = 550 / 1000;
export const Room: React.FC<{fr: number}> = ({fr}) => (
	<g>
		<defs>
			<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a4468" /><stop offset="1" stopColor="#2c3352" /></linearGradient>
			<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3c40" /><stop offset="1" stopColor="#2e2529" /></linearGradient>
			<linearGradient id="hall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6cf8e" /><stop offset="1" stopColor="#e9b46e" /></linearGradient>
			<radialGradient id="moon"><stop offset="0" stopColor="#fdf6dc" /><stop offset="1" stopColor="#e9e0c2" /></radialGradient>
		</defs>
		<rect x={-600} y={-800} width={2800} height={FLOOR + 800} fill="url(#wall)" />
		{/* subtle wallpaper stripes */}
		{Array.from({length: 30}, (_, i) => <rect key={i} x={-600 + i * 95} y={-800} width={3} height={FLOOR + 800} fill="#ffffff" opacity={0.03} />)}
		<rect x={-600} y={FLOOR - 40} width={2800} height={40} fill="#262c45" stroke={INK} strokeWidth={2} />
		<rect x={-600} y={FLOOR} width={2800} height={1200} fill="url(#floor)" />
		{Array.from({length: 9}, (_, i) => <line key={i} x1={-600} x2={2200} y1={FLOOR + 30 + i * i * 14} y2={FLOOR + 30 + i * i * 14} stroke="#241c20" strokeWidth={2} opacity={0.6} />)}
		{/* doorway with hallway light */}
		<rect x={60} y={820} width={270} height={FLOOR - 820} fill="url(#hall)" stroke={INK} strokeWidth={3} />
		<rect x={60} y={820} width={270} height={FLOOR - 820} fill="#c48a52" opacity={0.25} />
		<path d={`M60 820 L130 850 L130 ${FLOOR + 30} L60 ${FLOOR}`} fill="#5b4433" stroke={INK} strokeWidth={3} />
		<circle cx={118} cy={1180} r={7} fill="#c8a25a" stroke={INK} strokeWidth={2} />
		<rect x={44} y={804} width={302} height={18} fill="#4a3a30" stroke={INK} strokeWidth={2.5} />
		<rect x={330} y={804} width={16} height={FLOOR - 804} fill="#4a3a30" stroke={INK} strokeWidth={2.5} />
		{/* window + moon */}
		<rect x={1040} y={540} width={360} height={420} rx={8} fill="#1b2347" stroke={INK} strokeWidth={4} />
		<circle cx={1300} cy={650} r={44} fill="url(#moon)" />
		<circle cx={1318} cy={640} r={40} fill="#1b2347" opacity={0.0} />
		{[[1110, 610], [1180, 800], [1350, 860], [1240, 580], [1080, 900]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5} fill="#fff" opacity={0.5 + 0.4 * Math.sin(fr / 9 + i)} />)}
		<line x1={1220} x2={1220} y1={540} y2={960} stroke={INK} strokeWidth={4} />
		<line x1={1040} x2={1400} y1={750} y2={750} stroke={INK} strokeWidth={4} />
		<path d="M1010 520 Q1050 750 1020 990 L1080 990 Q1100 750 1070 520 Z" fill="#6a4f7a" stroke={INK} strokeWidth={3} />
		<path d="M1430 520 Q1390 750 1420 990 L1360 990 Q1340 750 1370 520 Z" fill="#6a4f7a" stroke={INK} strokeWidth={3} />
		<rect x={1000} y={506} width={440} height={16} rx={6} fill="#4a3a30" stroke={INK} strokeWidth={2.5} />
		{/* poster */}
		<rect x={560} y={760} width={170} height={230} fill="#3f5a7a" stroke={INK} strokeWidth={3} />
		<circle cx={645} cy={850} r={40} fill="#d8a650" opacity={0.7} />
		<path d="M580 970 L630 900 L670 940 L710 880 L710 970 Z" fill="#2a3e58" />
		{/* nightstand */}
		<rect x={712} y={1276} width={156} height={20} rx={4} fill="#7a5640" stroke={INK} strokeWidth={3} />
		<rect x={722} y={1294} width={136} height={FLOOR - 1294} fill="#6b4a35" stroke={INK} strokeWidth={3} />
		<rect x={736} y={1316} width={108} height={70} rx={4} fill="#5d3f2d" stroke={INK} strokeWidth={2} />
		<circle cx={790} cy={1351} r={5} fill="#c8a25a" stroke={INK} strokeWidth={1.5} />
		<rect x={736} y={1400} width={108} height={70} rx={4} fill="#5d3f2d" stroke={INK} strokeWidth={2} />
		{/* lamp (off) + glass */}
		<path d="M826 1276 L834 1230 L852 1230 L858 1276 Z" fill="#9a8f80" stroke={INK} strokeWidth={2} />
		<path d="M812 1236 L872 1236 L860 1188 L824 1188 Z" fill="#d9cdb6" stroke={INK} strokeWidth={2.5} />
		<rect x={730} y={1240} width={22} height={36} rx={3} fill="#9fc2d8" opacity={0.7} stroke={INK} strokeWidth={2} />
		{/* bed frame */}
		<rect x={1540} y={1060} width={60} height={FLOOR - 1060} rx={10} fill="#6b4a35" stroke={INK} strokeWidth={3} />
		<rect x={900} y={BED_TOP + 40} width={660} height={120} fill="#6b4a35" stroke={INK} strokeWidth={3} />
		<rect x={905} y={BED_TOP + 160} width={26} height={FLOOR - BED_TOP - 160} fill="#5a3c2a" stroke={INK} strokeWidth={2.5} />
		<rect x={1520} y={BED_TOP + 160} width={26} height={FLOOR - BED_TOP - 160} fill="#5a3c2a" stroke={INK} strokeWidth={2.5} />
		<rect x={900} y={BED_TOP} width={650} height={46} rx={14} fill="#e2dccf" stroke={INK} strokeWidth={3} />
		<path d={`M1400 ${BED_TOP - 8} Q1395 ${BED_TOP - 50} 1450 ${BED_TOP - 54} L1520 ${BED_TOP - 50} Q1545 ${BED_TOP - 20} 1530 ${BED_TOP + 4} Z`} fill="#f0ebe0" stroke={INK} strokeWidth={3} />
	</g>
);

export const Blanket: React.FC<{y?: number}> = ({y = 0}) => (
	<g transform={`translate(0,${y})`}>
		<path d={`M1430 ${BED_TOP - 40} Q1380 ${BED_TOP - 70} 1300 ${BED_TOP - 74} Q1180 ${BED_TOP - 80} 1100 ${BED_TOP - 58} Q1000 ${BED_TOP - 40} 920 ${BED_TOP - 30} Q890 ${BED_TOP + 20} 900 ${BED_TOP + 120} L1440 ${BED_TOP + 120} Q1450 ${BED_TOP} 1430 ${BED_TOP - 40} Z`} fill="#56709a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
		<path d={`M1430 ${BED_TOP - 40} Q1410 ${BED_TOP - 10} 1430 ${BED_TOP + 20}`} stroke="#e8e2d6" strokeWidth={16} fill="none" />
		{[1000, 1120, 1240, 1360].map((x) => <path key={x} d={`M${x} ${BED_TOP - 60} Q${x + 10} ${BED_TOP + 20} ${x - 6} ${BED_TOP + 110}`} stroke="#465d84" strokeWidth={6} fill="none" opacity={0.8} />)}
		<path d={`M940 ${BED_TOP - 10} Q1080 ${BED_TOP - 40} 1240 ${BED_TOP - 30}`} stroke="#6f8ab4" strokeWidth={4} fill="none" />
	</g>
);

const BroLying: React.FC<{fr: number; lift?: number}> = ({fr, lift = 0}) => {
	const br = Math.sin(fr / 30 * 2 * Math.PI / 4.2) * 3;
	return <g>
		<g transform={`translate(930,${BED_TOP - 30 - lift * 25}) rotate(${88 - lift * 14})`}><Z who="saBro" id="bl" t={fr / 30} x={0} y={0} s={KB} lid={lift > 0.3 ? 0.4 : 1} noBlink mouth="flat" legsOff part="body" /></g>
		<g transform={`translate(0,${br * 0.3})`}><Blanket /></g>
	</g>;
};
const BroSitting: React.FC<{fr: number; st: BroState}> = ({fr, st}) => {
	const rise = st.rise ?? 1;
	return <g>
		<g transform={`translate(0,${(1 - rise) * 160}) rotate(${(1 - rise) * 35},1380,${BED_TOP})`}>
			<Z who="saBro" id="bs" t={fr / 30} x={1380} y={BED_TOP + 300} s={KB} turn={st.turn ?? -0.45} mouth={st.mouth ?? 'flat'} lid={st.lid ?? 0} brows={st.brows ?? 0} look={[-0.6, 0]} legsOff />
		</g>
		<Blanket y={30} />
	</g>;
};

const World: React.FC<WorldProps> = ({fr, shams, bro, phoneOnTable, handPhone, glow = 0, notif = 0, extra}) => (
	<g>
		<Room fr={fr} />
		{bro.mode === 'lie' ? <BroLying fr={fr} lift={bro.rise} /> : <BroSitting fr={fr} st={bro} />}
		{phoneOnTable && <g>
			<rect x={PHONE_POS[0] - 30} y={PHONE_POS[1] - 2} width={60} height={10} rx={3} fill="#1b1d24" stroke={INK} strokeWidth={2} />
			<ellipse cx={PHONE_POS[0]} cy={PHONE_POS[1] + 4} rx={60} ry={10} fill="#9fd0ff" opacity={0.25 * notif} style={{mixBlendMode: 'screen'}} />
		</g>}
		{shams}
		{extra}
		{handPhone && <PhoneB c={handPhone} />}
		<rect x={-800} y={-1000} width={3200} height={4000} fill="#0c1233" opacity={0.4} style={{mixBlendMode: 'multiply'}} />
		<path d={`M60 ${FLOOR} L330 ${FLOOR} L620 ${FLOOR + 260} L-80 ${FLOOR + 260} Z`} fill="#f2c27f" opacity={0.18} style={{mixBlendMode: 'screen'}} />
		<path d={`M1040 960 L1400 960 L1300 ${FLOOR + 200} L760 ${FLOOR + 200} Z`} fill="#a9c3ff" opacity={0.07} style={{mixBlendMode: 'screen'}} />
		{glow > 0 && handPhone && <circle cx={handPhone[0]} cy={handPhone[1] - 30} r={220} fill="url(#pglow)" opacity={glow} style={{mixBlendMode: 'screen'}} />}
		<defs><radialGradient id="pglow"><stop offset="0" stopColor="#bfe0ff" stopOpacity={0.75} /><stop offset="0.5" stopColor="#7fb0ff" stopOpacity={0.25} /><stop offset="1" stopColor="#7fb0ff" stopOpacity={0} /></radialGradient></defs>
	</g>
);
/* phone held in the hand, back facing camera (photo stays hidden) */
export const PhoneB: React.FC<{c: P; rot?: number}> = ({c, rot = -6}) => <g transform={`translate(${c[0]},${c[1]}) rotate(${rot})`}>
	<rect x={-15} y={-28} width={30} height={54} rx={6} fill="#22252e" stroke={INK} strokeWidth={1.8} />
	<circle cx={-6} cy={-19} r={3.2} fill="#0e0f13" stroke="#555" strokeWidth={0.8} />
	<rect x={-15} y={-28} width={30} height={54} rx={6} fill="#bfe0ff" opacity={0.08} />
</g>;

const Cam: React.FC<{fx: number; fy: number; z: number; rot?: number; children: React.ReactNode}> = ({fx, fy, z, rot = 0, children}) => {
	const o = useO();
	if (o === 'l') { // landscape: wider framing of the same world, clamped inside the room
		const lz = Math.max(0.72, z * 0.62), hw = 960 / lz, cfx = Math.min(Math.max(fx, -600 + hw), 2200 - hw);
		return <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}><g transform={`translate(960,540) rotate(${rot}) scale(${lz}) translate(${-cfx},${-(fy + 40 / z)})`}>{children}</g></svg>;
	}
	return <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
		<g transform={`translate(${W / 2},${H / 2}) rotate(${rot}) scale(${z}) translate(${-fx},${-fy})`}>{children}</g>
	</svg>;
};
const Vignette: React.FC<{k?: number}> = ({k = 0.55}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(5,6,20,${k}) 100%)`}} />;

/* ─────────── Shams helpers ─────────── */
type ZPr = Partial<React.ComponentProps<typeof Z>>;
const SX = 650;
const EYE = FLOOR - (900 - 95) * KS;
const Sh: React.FC<{fr: number; x: number; p?: ZPr; id?: string}> = ({fr, x, p = {}, id = 'sh'}) => <Z who="saSh14" id={id} t={fr / 30} x={x} y={FLOOR} s={KS} {...p} />;
const REST: P = [SX + 42, FLOOR - 232];
const PH: P = [PHONE_POS[0] - 4, PHONE_POS[1] - 8];
const CHEST: P = [SX + 14, FLOOR - 300];

// S1 0–108: establishing — phone glowing on the nightstand, Shams waiting at the door
const S1: React.FC<{fr: number}> = ({fr}) => {
	const z = lerp(fr, 0, 108, 0.68, 0.78), fx = lerp(fr, 0, 108, 880, 820), fy = lerp(fr, 0, 108, 1150, 1200);
	return <Cam fx={fx} fy={fy} z={z}>
		<World fr={fr} bro={{mode: 'lie'}} phoneOnTable notif={0.6 + 0.4 * Math.sin(fr / 6)}
			shams={<Sh fr={fr} x={225} p={{turn: 0.45, mouth: 'frown', brows: -0.6, look: [0.8, 0.1], reachL: [338, FLOOR - 330]}} />} />
	</Cam>;
};

// S2 108–171: at the nightstand, reaches and lifts the phone
const S2: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 108;
	const hand = t < 30 ? lp(t, 0, 30, REST, PH) : lp(t, 36, 60, PH, CHEST);
	const holding = t >= 34;
	return <Cam fx={lerp(t, 0, 63, 760, 720)} fy={1150} z={lerp(t, 0, 63, 1.55, 1.7)}>
		<World fr={fr} bro={{mode: 'lie'}} phoneOnTable={!holding} notif={0.4} handPhone={holding ? [hand[0], hand[1] - 18] : null} glow={holding ? 0.4 : 0}
			shams={<Sh fr={fr} x={SX} p={{turn: 0.4, lean: lerp(t, 0, 30, 0, 6) - lerp(t, 36, 60, 0, 6), mouth: 'frown', brows: -0.5, look: t < 34 ? [0.6, 0.5] : [1, -0.1], reachL: hand}} />} />
	</Cam>;
};

// S3 171–285: phone screen POV — gallery, one photo, tap (photo stays hidden)
const S3: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 171;
	const scroll = lerp(t, 0, 26, 0, -260);
	const hi = t > 4 ? 0.5 + 0.5 * Math.sin(t / 4) : 0;
	const thumb = lp(t, 0, 28, [330, 1620], [205, 1150]);
	const tapPress = t > 28 && t < 34 ? 1 : 0;
	const open = lerp(t, 32, 46, 0, 1);
	const camZ = lerp(t, 0, 114, 1, 1.08);
	const cols = ['#b9cbe0', '#e7c9a4', '#a9c7b0', '#d8b2b8', '#c4bde2', '#e2d6a8', '#9fb7cf', '#d7c0a8', '#b6d1c8', '#e0b9a0', '#aab6d8', '#cdb7d6', '#d9cfb9', '#b0c9a1', '#c9a9a9'];
	const sx = 270, sy = 360, sw = 540, sh = 1080;
	const o = useO();
	return <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #26304f 0%, #0b0e1f 75%)'}}>
		<svg width={o === 'l' ? 1920 : W} height={o === 'l' ? 1080 : H} viewBox={`0 0 ${W} ${H}`}>
			<defs>
				<clipPath id="scr"><rect x={sx} y={sy} width={sw} height={sh} rx={36} /></clipPath>
				<filter id="bl"><feGaussianBlur stdDeviation={22} /></filter>
				<filter id="bl2"><feGaussianBlur stdDeviation={9} /></filter>
			</defs>
			<g transform={`translate(${W / 2},${H / 2}) scale(${camZ}) translate(${-W / 2},${-H / 2})`}>
				{/* sleeves + hands behind phone */}
				<path d="M-40 1920 L120 1500 Q180 1440 250 1470 L300 1560 L180 1920 Z" fill="#3f7d72" stroke={INK} strokeWidth={4} />
				<path d="M1120 1920 L960 1500 Q900 1440 830 1470 L780 1560 L900 1920 Z" fill="#3f7d72" stroke={INK} strokeWidth={4} />
				<path d="M200 1480 Q230 1300 262 1180 Q290 1150 300 1200 L300 1560 Q240 1580 200 1480 Z" fill="#f6d6bc" stroke={INK} strokeWidth={4} />
				<path d="M880 1480 Q850 1300 818 1180 Q790 1150 780 1200 L780 1560 Q840 1580 880 1480 Z" fill="#f6d6bc" stroke={INK} strokeWidth={4} />
				{/* phone */}
				<rect x={sx - 22} y={sy - 22} width={sw + 44} height={sh + 44} rx={56} fill="#15171e" stroke={INK} strokeWidth={5} />
				<g clipPath="url(#scr)">
					<rect x={sx} y={sy} width={sw} height={sh} fill="#f4f6fa" />
					<g opacity={1 - open}>
						<rect x={sx} y={sy} width={sw} height={120} fill="#ffffff" />
						<rect x={sx + 40} y={sy + 66} width={130} height={18} rx={9} fill="#c9ced8" />
						<circle cx={sx + sw - 60} cy={sy + 75} r={16} fill="none" stroke="#9aa3b5" strokeWidth={4} />
						<g transform={`translate(0,${scroll})`}>
							{cols.concat(cols).map((c, i) => {
								const col = i % 3, row = Math.floor(i / 3);
								const x = sx + 8 + col * 176, y = sy + 128 + row * 176;
								const special = i === 13;
								return <g key={i}>
									<rect x={x} y={y} width={170} height={170} fill={c} />
									<circle cx={x + 50 + (i * 37) % 70} cy={y + 60} r={22} fill="#fff" opacity={0.35} />
									<path d={`M${x} ${y + 170} L${x + 60} ${y + 100 + (i * 13) % 30} L${x + 110} ${y + 140} L${x + 170} ${y + 90} L${x + 170} ${y + 170} Z`} fill="#000" opacity={0.12} />
									{special && <g>
										<rect x={x} y={y} width={170} height={170} fill="#f0c98a" />
										<g filter="url(#bl2)"><Z who="saAd11" id="th" t={0} x={x + 85} y={y + 230} s={0.237} mouth="grin" noBlink /></g>
										<rect x={x - 3} y={y - 3} width={176} height={176} fill="none" stroke="#ffd27a" strokeWidth={6 + 4 * hi} opacity={0.4 + 0.6 * hi} />
									</g>}
								</g>;
							})}
						</g>
					</g>
					{open > 0 && <g opacity={open}>
						<rect x={sx} y={sy} width={sw} height={sh} fill="#101218" />
						<g transform={`translate(${sx + sw / 2},${sy + sh / 2}) scale(${0.35 + 0.65 * open}) translate(${-(sx + sw / 2)},${-(sy + sh / 2)})`}>
							<rect x={sx} y={sy + 220} width={sw} height={640} fill="#f0c98a" />
							<g filter="url(#bl)"><Z who="saAd11" id="ph" t={0} x={sx + sw / 2} y={sy + 1120} s={0.7} mouth="grin" noBlink /></g>
						</g>
						<rect x={sx} y={sy} width={sw} height={sh} fill="#ffe7b8" opacity={0.12 + 0.05 * Math.sin(t / 5)} />
					</g>}
				</g>
				{/* thumb */}
				<g transform={`translate(${thumb[0]},${thumb[1] + tapPress * 8}) rotate(-28)`}>
					<path d="M-34 0 Q-38 -70 0 -84 Q38 -70 34 0 L48 300 Q0 330 -48 300 Z" fill="#f6d6bc" stroke={INK} strokeWidth={4} />
					<path d="M-20 -50 Q0 -70 20 -50 L18 -24 Q0 -14 -18 -24 Z" fill="#fbe7da" stroke={INK} strokeWidth={2.5} opacity={0.9} />
				</g>
				<path d="M780 1250 Q830 1220 880 1260 L900 1600 L780 1600 Z" fill="#f6d6bc" stroke={INK} strokeWidth={4} />
			</g>
			{/* screen light bloom */}
			<rect x={0} y={0} width={W} height={H} fill="#0c1233" opacity={0.25} style={{mixBlendMode: 'multiply'}} />
		</svg>
		<Vignette k={0.7} />
	</AbsoluteFill>;
};

// S4 285–498: face close-up lit by the phone — look, smile, tear, kiss the screen, lower it
const S4: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 285;
	const kr = t < 120 ? 0 : t < 180 ? lerp(t, 120, 138, 0, 1) : lerp(t, 180, 205, 1, 0);
	const ph: P = [lerp(kr, 0, 1, SX + 6, SX + 4), lerp(kr, 0, 1, FLOOR - 372, EYE + 34)];
	const hands: [P, P] = [[ph[0] - 10, ph[1] + 20], [ph[0] + 10, ph[1] + 20]];
	const phase = t < 39 ? 'tender' : t < 84 ? 'smile' : t < 126 ? 'cry' : t < 180 ? 'kiss' : 'after';
	const tear = lerp(t, 84, 110, 0, 1);
	const p: ZPr = phase === 'tender' ? {mouth: 'soft', lid: 0.3, look: [0, 0.6]} : phase === 'smile' ? {mouth: 'smile', lid: 0.15, look: [0, 0.6]} : phase === 'cry' ? {mouth: 'sad', brows: -1, tear, lid: 0.2, look: [0, 0.5]} : phase === 'kiss' ? {mouth: 'soft', lid: 1, noBlink: true, tear: 1, brows: -0.5} : {mouth: 'sad', tear: 1, brows: -0.8, look: [0.2, 0.5]};
	const zoom = lerp(t, 0, 213, 5.0, 5.8) + lerp(t, 115, 135, 0, 1.2) - lerp(t, 178, 200, 0, 1.2);
	return <Cam fx={SX + 6} fy={lerp(t, 0, 213, EYE + 62, EYE + 42) - kr * 20} z={zoom}>
		<World fr={fr} bro={{mode: 'lie'}} phoneOnTable={false} glow={0} handPhone={ph}
			shams={<Sh fr={fr} x={SX} p={{turn: 0.15, reachR: hands[0], reachL: hands[1], ...p}} />} />
		<circle cx={ph[0]} cy={ph[1] - 50} r={140} fill="url(#pglow)" opacity={0.55} style={{mixBlendMode: 'screen'}} />
	</Cam>;
};

// S5 498–566: puts the phone back, glancing at her brother
const S5: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 498;
	const holding = t < 30;
	const hand = t < 30 ? lp(t, 0, 28, CHEST, PH) : lp(t, 34, 60, PH, REST);
	return <Cam fx={760} fy={lerp(t, 0, 68, 1120, 1160)} z={lerp(t, 0, 68, 1.6, 1.5)}>
		<World fr={fr} bro={{mode: 'lie'}} phoneOnTable={!holding} notif={0} handPhone={holding ? [hand[0], hand[1] - 18] : null} glow={holding ? 0.35 : 0}
			shams={<Sh fr={fr} x={SX} p={{turn: 0.55, lean: lerp(t, 0, 28, 0, 6) - lerp(t, 34, 60, 0, 6), mouth: 'frown', brows: -0.7, look: [1, -0.2], reachL: t < 62 ? hand : undefined}} />} />
	</Cam>;
};

// S6 566–655: tiptoes away toward the door; brother stirs
const S6: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 566;
	const x = SX - t * 2.4;
	return <Cam fx={lerp(t, 0, 89, 820, 760)} fy={1180} z={lerp(t, 0, 89, 0.95, 1.0)}>
		<World fr={fr} bro={{mode: 'lie', rise: lerp(t, 70, 89, 0, 0.5)}} phoneOnTable notif={0}
			shams={<Sh fr={fr} x={x} p={{turn: -0.5, walkAmt: 0.6, mouth: 'frown', brows: -0.6, look: [-0.6, 0.1], reachR: [x - 8, FLOOR - 340]}} />} />
	</Cam>;
};

// S6b 655–717: brother sits up behind her
const S6b: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 655;
	return <Cam fx={1320} fy={lerp(t, 0, 62, 1060, 1040)} z={lerp(t, 0, 62, 1.55, 1.7)}>
		<World fr={fr} bro={{mode: 'sit', rise: lerp(t, 0, 20, 0, 1), lid: t < 22 ? 0.7 : t > 34 && t < 38 ? 1 : 0.1, mouth: 'flat', brows: t > 22 ? -0.5 : 0}} phoneOnTable notif={0} shams={null} />
	</Cam>;
};

// S7 717–810: extreme close-up — she freezes, the brother's words land
const S7: React.FC<{fr: number}> = ({fr}) => {
	const t = fr - 717;
	const x = SX - 89 * 2.4;
	const shake = t < 10 ? Math.sin(t * 2.3) * (10 - t) * 0.5 : 0;
	const fade = lerp(t, 80, 93, 0, 1);
	return <AbsoluteFill>
		<Cam fx={x + 4 + shake} fy={EYE + 30} z={lerp(t, 0, 93, 5.6, 6.4)}>
			<World fr={fr} bro={{mode: 'sit', rise: 1}} phoneOnTable notif={0}
				shams={<Sh fr={fr} x={x} p={{turn: lerp(t, 0, 8, -0.4, 0.5), mouth: t < 4 ? 'frown' : 'sad', brows: -1, lid: -0.2, look: [0.9, -0.05], reachR: [x - 4, FLOOR - 335]}} />} />
		</Cam>
		<AbsoluteFill style={{background: '#000', opacity: fade}} />
	</AbsoluteFill>;
};
export const SA7Test: React.FC<{mute?: boolean}> = ({mute}) => {
	const fr = useCurrentFrame();
	const shot = fr < 108 ? <S1 fr={fr} /> : fr < 171 ? <S2 fr={fr} /> : fr < 285 ? <S3 fr={fr} /> : fr < 498 ? <S4 fr={fr} /> : fr < 566 ? <S5 fr={fr} /> : fr < 655 ? <S6 fr={fr} /> : fr < 717 ? <S6b fr={fr} /> : <S7 fr={fr} />;
	const fadeIn = interpolate(fr, [0, 8], [1, 0], {extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{background: '#000'}}>
		{shot}
		<Vignette k={0.5} />
		<AbsoluteFill style={{background: '#000', opacity: fadeIn}} />
		{!mute && <>
		<Audio src={staticFile('sy/test_vo.mp3')} />
		<Audio src={staticFile('sy/roomnt.mp3')} volume={0.22} loop />
		<Sequence from={150} durationInFrames={30}><Audio src={staticFile('sy/pick.wav')} volume={0.5} /></Sequence>
		<Sequence from={199} durationInFrames={20}><Audio src={staticFile('sy/tap.mp3')} volume={0.35} /></Sequence>
		<Sequence from={524} durationInFrames={30}><Audio src={staticFile('sy/pick.wav')} volume={0.45} /></Sequence>
		<Sequence from={570} durationInFrames={90}><Audio src={staticFile('sy/steps.mp3')} volume={0.16} /></Sequence>
		<Sequence from={636} durationInFrames={60}><Audio src={staticFile('sy/rustle.wav')} volume={0.5} /></Sequence>
		<Sequence from={655} durationInFrames={60}><Audio src={staticFile('sy/rustle.wav')} volume={0.7} /></Sequence>
		<Sequence from={718} durationInFrames={60}><Audio src={staticFile('sy/thump.wav')} volume={0.6} /></Sequence>
		</>}
	</AbsoluteFill>;
};

export const SA7TestComps: React.FC = () => <>
	<Composition id="SA7Test" component={SA7Test} durationInFrames={810} fps={30} width={W} height={H} />
</>;
