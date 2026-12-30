/* «سرّ الصورة» EP1 — first 20 s test (TEST_20s). 1080×1920, 30 fps. Timed to Naya VO pauses:
 * 0–2.97 brother's line · 2.97–4.78 phone off · 4.78–6.71 brother in doorway · 6.71–10.28 the secret ·
 * 10.28–14.42 the photo → memory · 14.42–20 age 8, Adam (11) the neighbour. */
import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {Char, blinkAt} from './Rig';
import {OL} from './Heads';
import {useHHFonts} from '../hh/Core';

const ease = Easing.inOut(Easing.cubic);
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const st = (w = 3) => ({stroke: OL, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
const Cam: React.FC<{x: number; y: number; z: number; children: React.ReactNode}> = ({x, y, z, children}) => (
	<g transform={`translate(540,960) scale(${z}) translate(${-x},${-y})`}>{children}</g>);

/* ============ phone ============ */
const PhoneHeld: React.FC<{on: number; tilt?: number}> = ({on, tilt = -8}) => (
	<g transform={`rotate(${tilt})`}>
		<rect x={-30} y={-56} width={60} height={112} rx={10} fill="#22252c" {...st(3)} />
		<rect x={-25} y={-49} width={50} height={98} rx={5} fill="#0e1015" />
		<rect x={-25} y={-49} width={50} height={98} rx={5} fill="#cfe1f4" opacity={on} />
		{on > 0.5 && <g opacity={on}><rect x={-21} y={-30} width={42} height={48} rx={3} fill="#9cc7a5" /><circle cx={-8} cy={-14} r={7} fill="#d8a47b" /><circle cx={9} cy={-13} r={7} fill="#eec2a0" /><path d="M-8,-21 q-7,-1 -7,6 M-15,-15 q2,-9 13,-7" stroke="#1c1a1d" strokeWidth={5} fill="none" /><rect x={-15} y={-6} width={14} height={18} fill="#1f5f6e" /><rect x={2} y={-6} width={15} height={18} fill="#6b7a3a" /></g>}
	</g>);

/* ============ night living room (world 1500 wide, floor at 1400 back / 1560 mattress) ============ */
const NightRoom: React.FC<{door?: number}> = ({door = 1}) => (<g>
	<rect x={-400} y={-200} width={2400} height={1600} fill="#2b3350" />
	<rect x={-400} y={1395} width={2400} height={1400} fill="#3a2f3c" />
	<path d="M-400,1395 L2000,1395" {...st(4)} />
	{/* wallpaper stripes */}
	{Array.from({length: 26}, (_, i) => <rect key={i} x={-400 + i * 92} y={-200} width={40} height={1595} fill="#313a5a" />)}
	{/* window with moon */}
	<rect x={40} y={520} width={330} height={420} rx={10} fill="#16203f" {...st(6)} />
	<circle cx={270} cy={640} r={48} fill="#f3ecd0" opacity={0.95} /><circle cx={292} cy={626} r={44} fill="#16203f" />
	{[[90, 590], [140, 820], [320, 860], [200, 560]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#f3ecd0" />)}
	<path d="M205,520 L205,940 M40,730 L370,730" stroke="#6b5444" strokeWidth={10} />
	<path d="M20,500 Q90,700 30,960 L0,960 L0,500Z M390,500 Q320,700 380,960 L410,960 L410,500Z" fill="#6e2f3c" {...st(3)} />
	{/* framed photo + shelf */}
	<rect x={560} y={600} width={150} height={120} rx={6} fill="#c9a66b" {...st(4)} /><rect x={575} y={615} width={120} height={90} fill="#5e6d8a" />
	{/* doorway with warm hall light */}
	<rect x={1040} y={560} width={300} height={840} fill="#4a3a35" {...st(6)} />
	<rect x={1058} y={576} width={264} height={824} fill="#f0c67c" opacity={door} />
	<rect x={1058} y={576} width={264} height={824} fill="#2a2230" opacity={1 - door} />
	<path d="M1058,1400 L900,1560 L1500,1560 L1322,1400Z" fill="#f0c67c" opacity={0.18 * door} />
	{/* floor mattress (doshak) + cushions */}
	<rect x={120} y={1540} width={720} height={110} rx={26} fill="#9c3a3f" {...st(4)} />
	{Array.from({length: 7}, (_, i) => <path key={i} d={`M${170 + i * 100},1560 l20,30 l-20,30 l-20,-30Z`} fill="#d8a648" opacity={0.8} />)}
	<rect x={120} y={1420} width={150} height={140} rx={30} fill="#3f6f7a" {...st(4)} />
</g>);

/* sitting Shams (14) on the mattress; group origin = her feet line hidden under blanket */
const SittingShams: React.FC<{f: number; phoneOn: number; ex: string; look: number; head?: 'f' | '3q'; hands?: number}> = ({f, phoneOn, ex, look, head = '3q', hands = 0}) => {
	// hands: 0 = phone up at chest, 1 = phone pressed down to lap
	const hy = -400 + hands * 70;
	return (<g transform="translate(470,1846)">
		<Char who="shams14" body="3q" head={head} ex={ex} look={look} blink={blinkAt(f, 1)} breath={f} sit
			armL={{t: [-40, hy + 6]}} armR={{t: [4, hy]}} />
		<g transform={`translate(-22,${hy - 30 + hands * 18}) rotate(${hands * -60})`}><PhoneHeld on={phoneOn} /></g>
		{/* blanket over the legs */}
		<path d="M-190,-300 Q-60,-330 120,-296 Q170,-200 150,-150 L-210,-150 Q-230,-230 -190,-300Z" fill="#e7c98e" {...st(4)} />
		<path d="M-150,-280 Q-40,-300 90,-275" fill="none" stroke="#c9a66b" strokeWidth={5} />
	</g>);
};
const Brother: React.FC<{f: number; ex: string; talk: number; look?: number}> = ({f, ex, talk, look = -0.6}) => (
	<g transform="translate(1190,1400) scale(0.86)">
		<Char who="bro16" body="f" head="3q" ex={ex} talk={talk} look={look} blink={blinkAt(f, 3)} breath={f + 40}
			armR={{t: [150, -470]}} />
	</g>);
/* hand on the door frame */

const Night: React.FC<{children: React.ReactNode}> = ({children}) => <g>{children}</g>;
const Dark: React.FC<{o?: number}> = ({o = 0.28}) => <rect x={-2000} y={-2000} width={6000} height={6000} fill="#0b1030" opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; o: number}> = ({x, y, r, o}) => (
	<g style={{mixBlendMode: 'screen'}}><defs><radialGradient id="pg"><stop offset="0" stopColor="#a9c9f0" stopOpacity={0.55} /><stop offset="1" stopColor="#a9c9f0" stopOpacity={0} /></radialGradient></defs>
		<circle cx={x} cy={y} r={r} fill="url(#pg)" opacity={o} /></g>);

/* talk envelope for the brother's line (0.10–2.50 s) */
const talkAt = (f: number) => (f > 3 && f < 75 ? Math.max(0, Math.abs(Math.sin(f * 0.9)) * 0.9 - (f > 22 && f < 34 ? 0.9 : 0)) : 0);

const Shot1: React.FC = () => {
	const f = useCurrentFrame();
	const z = lerp(f, 0, 89, 0.8, 0.86);
	return (<svg viewBox="0 0 1080 1920" width="100%" height="100%"><Cam x={760} y={1060} z={z}>
		<NightRoom />
		<Brother f={f} ex={f < 40 ? 'surprised' : 'n'} talk={talkAt(f)} />
		<SittingShams f={f} phoneOn={1} ex={f < 30 ? 'n' : 'nervous'} look={f < 30 ? -0.6 : 0.8} head={f < 30 ? '3q' : 'f'} />
		<Dark /><Glow x={450} y={1300} r={230} o={1} />
	</Cam></svg>);
};
const Shot2: React.FC = () => {
	const f = useCurrentFrame();
	const off = lerp(f, 8, 14, 1, 0), hands = lerp(f, 10, 26, 0, 1);
	return (<svg viewBox="0 0 1080 1920" width="100%" height="100%"><Cam x={450} y={1330} z={lerp(f, 0, 54, 1.55, 1.62)}>
		<NightRoom />
		<SittingShams f={f} phoneOn={off} ex="nervous" look={f < 20 ? 0 : 1} head={f < 20 ? '3q' : 'f'} hands={hands} />
		<Dark /><Glow x={450} y={1300} r={230} o={off} />
	</Cam></svg>);
};
const Shot3: React.FC = () => {
	const f = useCurrentFrame();
	return (<svg viewBox="0 0 1080 1920" width="100%" height="100%"><Cam x={lerp(f, 0, 58, 1170, 1150)} y={1010} z={1.42}>
		<NightRoom />
		<Brother f={f + 90} ex={f < 30 ? 'surprised' : 'n'} talk={0} look={-1} />
		<Dark o={0.2} />
	</Cam></svg>);
};
const Shot4: React.FC = () => {
	const f = useCurrentFrame();
	return (<svg viewBox="0 0 1080 1920" width="100%" height="100%"><Cam x={445} y={lerp(f, 0, 107, 1330, 1300)} z={lerp(f, 0, 107, 2.1, 2.5)}>
		<NightRoom />
		<SittingShams f={f + 7} phoneOn={0} ex={f < 50 ? 'nervous' : 'sad'} look={f < 40 ? 0.9 : -0.3} head={f < 40 ? 'f' : '3q'} hands={1} />
		<Dark o={0.34} />
	</Cam></svg>);
};

/* ============ the photo on the phone ============ */
const Daylight: React.FC = () => (<g>
	<rect x={0} y={0} width={700} height={900} fill="#bfe0f2" />
	<circle cx={560} cy={150} r={60} fill="#fff3c4" />
	<rect x={0} y={640} width={700} height={300} fill="#a9cf8e" />
	{[[90, 560], [620, 600]].map(([x, y], i) => <g key={i}><rect x={x - 12} y={y} width={24} height={110} fill="#8a5a3c" {...st(3)} /><circle cx={x} cy={y - 30} r={80} fill="#5f9e5a" {...st(3)} /></g>)}
</g>);
const Shot5: React.FC = () => {
	const f = useCurrentFrame();
	const z = lerp(f, 0, 124, 1, 1.18);
	const flash = lerp(f, 96, 124, 0, 1);
	const sway = Math.sin(f / 14) * 4;
	return (<AbsoluteFill style={{background: '#10131c'}}><svg viewBox="0 0 1080 1920" width="100%" height="100%">
		<g transform={`translate(540,${980 + sway}) scale(${z}) rotate(${Math.sin(f / 20) * 0.8})`}>
			{/* phone body */}
			<rect x={-390} y={-760} width={780} height={1520} rx={70} fill="#22252c" {...st(5)} />
			<clipPath id="scr"><rect x={-350} y={-700} width={700} height={1400} rx={40} /></clipPath>
			<g clipPath="url(#scr)">
				<rect x={-350} y={-700} width={700} height={1400} fill="#0e0f13" />
				<g transform="translate(-350,-460)"><Daylight />
					{/* group photo: Adam (20) with Shams's brother — a normal photo, not a chat */}
					<g transform="translate(230,900) scale(0.62)"><Char who="adam20" body="f" ex="smile" armR={{a: -30, b: -8}} /></g>
					<g transform="translate(470,900) scale(0.62)"><Char who="bro16" body="f" ex="warm" armL={{a: 30, b: 8}} /></g>
				</g>
				<rect x={-350} y={-700} width={700} height={110} fill="#0e0f13" opacity={0.85} />
				<text x={0} y={-630} textAnchor="middle" fontFamily="Alexandria" fontSize={40} fill="#e9eef5">الصور</text>
				<rect x={-350} y={560} width={700} height={140} fill="#0e0f13" opacity={0.85} />
				{[-200, 0, 200].map((x) => <circle key={x} cx={x} cy={630} r={18} fill="none" stroke="#e9eef5" strokeWidth={4} />)}
			</g>
			{/* her thumbs on the phone edges */}
			{[-1, 1].map((s) => <g key={s}><ellipse cx={s * 395} cy={420} rx={58} ry={150} fill="#f7d6bd" {...st(4)} /><ellipse cx={s * 360} cy={330} rx={34} ry={60} fill="#f7d6bd" {...st(4)} transform={`rotate(${s * -20},${s * 360},330)`} /></g>)}
		</g>
		<rect x={0} y={0} width={1080} height={1920} fill="#fffaf0" opacity={flash} />
	</svg></AbsoluteFill>);
};

/* ============ morning street (world wider than frame; camera pans) ============ */
const House: React.FC<{x: number; w: number; c: string; door: number; roof: string}> = ({x, w, c, door, roof}) => (<g>
	<rect x={x} y={760} width={w} height={740} fill={c} {...st(5)} />
	<path d={`M${x - 30},770 L${x + w / 2},560 L${x + w + 30},770Z`} fill={roof} {...st(5)} />
	{[0.22, 0.78].map((k) => <g key={k}><rect x={x + w * k - 70} y={880} width={140} height={150} rx={8} fill="#cfe8f5" {...st(4)} /><path d={`M${x + w * k},880 L${x + w * k},1030 M${x + w * k - 70},955 L${x + w * k + 70},955`} stroke="#8a6a52" strokeWidth={6} /></g>)}
	<rect x={x + w / 2 - 85} y={1170} width={170} height={330} fill="#2a1f1a" {...st(5)} />
	<g transform={`translate(${x + w / 2 - 85},1170) scale(${1 - door * 0.85},1)`}><rect x={0} y={0} width={170} height={330} fill="#8a5a3c" {...st(5)} /><circle cx={140} cy={175} r={9} fill="#e3c26b" /></g>
	<rect x={x + w / 2 - 110} y={1495} width={220} height={22} fill="#b8aa98" {...st(3)} />
</g>);
const Street: React.FC<{f: number}> = ({f}) => (<g>
	<rect x={-300} y={-100} width={3600} height={1700} fill="#cfe8f6" />
	<circle cx={2200} cy={300} r={90} fill="#fff0b8" />
	{[[200, 260], [900, 200], [1700, 320], [2600, 240]].map(([x, y], i) => <g key={i} transform={`translate(${x + (f * 0.15) % 40},${y})`}><ellipse cx={0} cy={0} rx={110} ry={42} fill="#fff" /><ellipse cx={60} cy={-24} rx={70} ry={40} fill="#fff" /></g>)}
	<House x={-120} w={560} c="#e8cfa9" door={lerp(f, 4, 14, 0, 1)} roof="#b5523f" />
	<House x={560} w={560} c="#d9e2c8" door={0} roof="#5f7f8f" />
	<House x={1240} w={560} c="#f0d9c9" door={0} roof="#8c5a3c" />
	<House x={1920} w={560} c="#dfd3e8" door={0} roof="#a0603e" />
	{[480, 1170, 1850, 2550].map((x) => <g key={x}><rect x={x - 14} y={1180} width={28} height={330} fill="#8a5a3c" {...st(4)} /><circle cx={x} cy={1120} r={110} fill="#6aa85f" {...st(4)} /><circle cx={x - 60} cy={1180} r={70} fill="#6aa85f" {...st(4)} /></g>)}
	<rect x={-300} y={1500} width={3600} height={170} fill="#d8cdbd" />
	{Array.from({length: 40}, (_, i) => <path key={i} d={`M${-300 + i * 90},1500 l0,170`} stroke="#c3b6a3" strokeWidth={4} />)}
	<rect x={-300} y={1670} width={3600} height={300} fill="#6f7277" />
	{Array.from({length: 22}, (_, i) => <rect key={i} x={-300 + i * 170} y={1800} width={90} height={14} fill="#e9e4d8" />)}
</g>);
const Shot6: React.FC = () => {
	const f = useCurrentFrame();         // local 0 = 14.42 s
	const fadeIn = lerp(f, 0, 12, 1, 0);
	// Shams (8) walks out of her door (x=160) to the right; ω=.22 rad/frame, speed matched to stride → no foot sliding
	const S = 0.95, wS = 0.22, vS = 42.8 * S * wS;
	const sStart = 12;
	const sx = 160 + Math.max(0, f - sStart) * vS;
	// Adam (11) waits by his door (x=840), turns and walks with her
	const aTurn0 = 78, aWalk = 90, wA = wS * 42.8 / 55.5;
	const ax = 1090 + Math.max(0, f - aWalk) * vS;
	const camX = lerp(f, 40, aWalk, 540, 990) + Math.max(0, f - aWalk) * vS;
	const adamPose = f < aTurn0 ? {body: '3q' as const, flip: false} : f < aTurn0 + 4 ? {body: 'f' as const, flip: false} : f < aWalk ? {body: '3q' as const, flip: true} : {body: 'side' as const, flip: true};
	const wave = f > 30 && f < aTurn0 ? Math.sin(f * 0.35) * 14 : null;
	return (<svg viewBox="0 0 1080 1920" width="100%" height="100%">
		<g transform={`translate(${540 - camX},0)`}>
			<Street f={f} />
			<g transform={`translate(${ax},1500) scale(${S})`}>
				<Char who="adam11" {...adamPose} ex={f > 26 ? 'smile' : 'n'} look={f < aTurn0 ? -0.8 : 0.3} blink={blinkAt(f, 5)} breath={f}
					walk={f >= aWalk ? (f - aWalk) * wA : undefined}
					armL={wave !== null ? {a: 150 + wave, b: 170 + wave} : undefined} />
			</g>
			<g transform={`translate(${sx},1530) scale(${S})`}>
				<Char who="shams8" body={f < sStart ? 'f' : 'side'} flip={f >= sStart} ex="happy" look={0.3} blink={blinkAt(f, 2)} breath={f}
					walk={f >= sStart ? (f - sStart) * wS : undefined} />
			</g>
		</g>
		<rect x={0} y={0} width={1080} height={1920} fill="#fffaf0" opacity={fadeIn} />
	</svg>);
};

/* episode title card (brief) */
const Title: React.FC = () => {
	const f = useCurrentFrame();
	const o = lerp(f, 6, 18, 0, 1) * lerp(f, 70, 86, 1, 0);
	return (<AbsoluteFill style={{alignItems: 'center', paddingTop: 230, opacity: o}}>
		<div style={{fontFamily: 'Aref Ruqaa', fontSize: 92, color: '#fff6e4', textShadow: '0 4px 18px rgba(0,0,0,.6)', direction: 'rtl'}}>سرّ الصورة</div>
		<div style={{fontFamily: 'Alexandria', fontSize: 40, color: '#f0c67c', marginTop: 6, direction: 'rtl'}}>الحلقة الأولى</div>
	</AbsoluteFill>);
};

export const CUTS = [0, 89, 143, 201, 308, 432, 600];
const SHOTS = [Shot1, Shot2, Shot3, Shot4, Shot5, Shot6];
export const SATest20: React.FC = () => {
	useHHFonts();
	return (<AbsoluteFill style={{background: '#000'}}>
		{SHOTS.map((C, i) => <Sequence key={i} from={CUTS[i]} durationInFrames={CUTS[i + 1] - CUTS[i]}><AbsoluteFill><C /></AbsoluteFill></Sequence>)}
		<Sequence from={0} durationInFrames={89}><Title /></Sequence>
		<Audio src={staticFile('sa/ep1_vo.mp3')} />
		<Sequence from={0} durationInFrames={432}><Audio src={staticFile('sa/sfx/roomnt.mp3')} volume={(f) => 0.32 * Math.min(1, (432 - f) / 20)} /></Sequence>
		<Sequence from={432}><Audio src={staticFile('sa/sfx/birds.mp3')} volume={(f) => 0.3 * Math.min(1, f / 15)} /></Sequence>
		<Sequence from={434}><Audio src={staticFile('sa/sfx/door.mp3')} volume={0.35} /></Sequence>
		<Sequence from={444}><Audio src={staticFile('sa/sfx/steps.mp3')} loop volume={0.4} /></Sequence>
	</AbsoluteFill>);
};
export const SATestComp = () => <Composition id="SATest20" component={SATest20} width={1080} height={1920} fps={30} durationInFrames={600} />;
export {Night};
