// «الاتصال الأخير» — الحلقة 2: «الرد». Driven by Hind's narration with five dramatic pauses inserted
// (public audio: progress/lc2_vo.wav, 90.6 s) + a 4.4 s black ending.
import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, blink as blinkFn, rnd} from '../kit';
import {Person} from './Person';
import {Bedroom, Bike, Book, Cam, Pop, Rain, SkyDefs, Svg, useFonts, FR, Grain, WideCtx} from './LastCallEP01';

export const LC2_FRAMES = 2922; // 97.4 s
const S_ = (s: number) => Math.round(s * FPS);
const useLT = () => useCurrentFrame() / FPS;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const k = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const bl = (t: number, seed = 0) => 1 - blinkFn(t, seed);
// narration pauses: [original time, inserted seconds]
const GAPS: [number, number][] = [[20.85, 5.4], [37.65, 1.5], [40.45, 2.0], [57.65, 1.5], [68.85, 4.0]];
const M = (t: number) => t + GAPS.filter(([a]) => t >= a).reduce((s, [, g]) => s + g, 0);

/* ---------- shared bits ---------- */
const Grade: React.FC<{c: string; o: number}> = ({c, o}) => <rect x={-2000} y={-2000} width={6000} height={6000} fill={c} opacity={o} style={{mixBlendMode: 'multiply'}} />;
const Vignette: React.FC<{o?: number}> = ({o = 0.6}) => (<>
	<defs><radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="1" /></radialGradient></defs>
	<FR fill="url(#vig)" opacity={o} />
</>);

/* speaker line: who-coloured, on screen while the narration recounts it */
const Say: React.FC<{t: number; a: number; b: number; who: 'ريم' | 'زيد' | 'أم ريم' | 'داخلي'; y?: number; size?: number; children: React.ReactNode}> = ({t, a, b, who, y = 380, size = 60, children}) => {
	const op = k(t, a, a + 0.3) * (1 - k(t, b - 0.25, b));
	if (op <= 0) return null;
	const col = who === 'زيد' ? '#cfe3f7' : who === 'أم ريم' ? '#ffd2d2' : who === 'داخلي' ? '#e9e0ff' : '#ffe3ee';
	return (<div dir="rtl" style={{position: 'absolute', top: y, width: 1080, display: 'flex', justifyContent: 'center', opacity: op, transform: `translateY(${(1 - op) * 10}px)`}}>
		<div style={{maxWidth: 940, textAlign: 'center', fontFamily: 'Tajawal', color: col}}>
			<div style={{fontSize: 34, fontWeight: 700, opacity: 0.75, marginBottom: 6}}>{who === 'داخلي' ? 'ريم (بقلبها)' : who}</div>
			<div style={{fontSize: size, fontWeight: 700, lineHeight: 1.35, fontStyle: who === 'داخلي' ? 'italic' : 'normal', textShadow: '0 4px 24px rgba(0,0,0,0.75)'}}>«{children}»</div>
		</div>
	</div>);
};

const Clock: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 90}) => {
	const sec = Math.floor(t) + k(t % 1, 0, 0.08);
	return (<g transform={`translate(${x},${y})`}>
		<circle r={r + 10} fill="#5b4632" /><circle r={r} fill="#e9e3d6" />
		{Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-r + 6} width={6} height={14} fill="#3b2f25" transform={`rotate(${i * 30})`} />)}
		<line y2={-r * 0.5} stroke="#2b2420" strokeWidth={9} strokeLinecap="round" transform="rotate(95)" />
		<line y2={-r * 0.72} stroke="#2b2420" strokeWidth={6} strokeLinecap="round" transform="rotate(20)" />
		<line y2={-r * 0.82} stroke="#b03a3a" strokeWidth={3} transform={`rotate(${sec * 6})`} />
		<circle r={7} fill="#2b2420" />
	</g>);
};

/* Zaid's room: warm lamp in a dark flat, bookshelf, window */
const ZaidRoom: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={-1700} y={-600} width={4500} height={3200} fill="#2b2533" />
	<rect x={-1700} y={1480} width={4500} height={1200} fill="#211c28" />
	<rect x={600} y={420} width={360} height={520} rx={10} fill="#141a33" /><Rain t={t} x0={610} y0={430} w={340} h={500} n={30} op={0.4} />
	<rect x={770} y={420} width={14} height={520} fill="#3e3648" /><rect x={600} y={670} width={360} height={14} fill="#3e3648" />
	<g>{[0, 1, 2].map((r) => <g key={r}><rect x={-80} y={560 + r * 170} width={420} height={14} fill="#6a4e3a" />
		{Array.from({length: 9}).map((_, i) => <rect key={i} x={-70 + i * 44} y={470 + r * 170 + (i % 3) * 8} width={34} height={92 - (i % 3) * 8} fill={['#9c4a4a', '#4a6a8c', '#c9a44a', '#5c7d5a', '#7a5a8a'][(i + r) % 5]} />)}</g>)}</g>
	<circle cx={250} cy={1180} r={340} fill="url(#lampGlow)" />
	<rect x={180} y={1260} width={520} height={30} fill="#6a4e3a" /><rect x={200} y={1290} width={20} height={200} fill="#5a3e2c" /><rect x={660} y={1290} width={20} height={200} fill="#5a3e2c" />
	<rect x={240} y={1150} width={14} height={110} fill="#c9b48f" /><path d="M200,1150 L300,1150 L280,1080 L220,1080 Z" fill="#f3d79a" />
</g>);

/* Kitchen, grey morning */
const Kitchen: React.FC<{t: number}> = ({t}) => (<g>
	<rect x={-1700} y={-600} width={4500} height={3200} fill="#c9cbcc" />
	{Array.from({length: 14}).map((_, i) => Array.from({length: 5}).map((__, j) => <rect key={`${i}-${j}`} x={-200 + i * 110} y={880 + j * 80} width={104} height={74} fill="#dfe2e2" />))}
	<rect x={560} y={330} width={420} height={460} rx={8} fill="#aab3b8" /><rect x={575} y={345} width={390} height={430} fill="#e7ecef" opacity={0.9} />
	<rect x={762} y={345} width={14} height={430} fill="#aab3b8" />
	<rect x={-1700} y={1280} width={4500} height={50} fill="#8d9296" />
	<rect x={-1700} y={1330} width={4500} height={1400} fill="#7b7f84" />
	{[-150, 250, 650, 1050].map((x) => <g key={x}><rect x={x} y={1360} width={380} height={420} rx={6} fill="#868a8f" /><rect x={x + 170} y={1400} width={40} height={10} rx={5} fill="#5a5e62" /></g>)}
	<rect x={80} y={1140} width={110} height={140} rx={20} fill="#9aa0a6" /><path d="M190,1180 q40,0 40,40" stroke="#9aa0a6" strokeWidth={16} fill="none" />
	{[0, 1, 2].map((i) => <path key={i} d={`M${110 + i * 25},${1120 - ((t * 60 + i * 30) % 90)} q10,-20 0,-40`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.35} />)}
</g>);

/* phone lying on the counter, charging; lights up with a notification */
const PhoneOnCounter: React.FC<{x: number; y: number; s?: number; lit: number; text?: string}> = ({x, y, s = 1, lit, text = 'زيد'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<path d="M0,40 q-60,20 -120,10 t-140,30" stroke="#f2f2f2" strokeWidth={7} fill="none" />
	<rect x={-70} y={-130} width={140} height={260} rx={22} fill="#15171f" transform="skewX(-12)" />
	<rect x={-60} y={-120} width={120} height={240} rx={14} fill={lit > 0 ? '#e9f2ff' : '#1d2030'} opacity={0.3 + 0.7 * lit} transform="skewX(-12)" />
	{lit > 0.2 && <g transform="skewX(-12)" opacity={lit}><rect x={-52} y={-80} width={104} height={50} rx={10} fill="#fff" /><circle cx={30} cy={-55} r={14} fill="#a9c4dd" />
		<text x={8} y={-46} textAnchor="end" fontFamily="Tajawal" fontWeight={700} fontSize={26} fill="#20232e">{text}</text></g>}
	{lit > 0 && <circle r={220} fill="#bfe0ff" opacity={0.18 * lit} />}
</g>);

/* big phone in hand with arbitrary html screen */
const PhoneBig: React.FC<{t: number; screen: React.ReactNode; dark?: boolean; shake?: number; thumb?: [number, number]}> = ({t, screen, dark, shake = 0, thumb}) => {
	const sh = shake * (Math.sin(t * 41) * 3 + Math.sin(t * 29) * 2);
	return (<g transform={`translate(${540 + sh},${1040}) rotate(-3)`}>
		<ellipse cx={0} cy={60} rx={520} ry={600} fill="url(#phoneGlow)" />
		<rect x={-250} y={-470} width={500} height={960} rx={60} fill="#151722" />
		<rect x={-226} y={-446} width={452} height={912} rx={42} fill={dark ? '#0f1220' : '#eef3fb'} />
		<foreignObject x={-226} y={-446} width={452} height={912}><div dir="rtl" style={{width: 452, height: 912, fontFamily: 'Tajawal', position: 'relative', overflow: 'hidden', borderRadius: 42}}>{screen}</div></foreignObject>
		<rect x={-50} y={-436} width={100} height={22} rx={11} fill="#151722" />
		<path d="M250,-60 q46,-10 50,30 l10,560 l-120,30 z" fill="#e9c2a5" />
		{[0, 1, 2].map((i) => <rect key={i} x={238} y={-20 + i * 100} width={70} height={84} rx={36} fill="#f6d6bc" />)}
		<path d="M-300,540 Q-330,800 -120,900 L260,900 Q330,700 300,520 Z" fill="#f6d6bc" />
		<rect x={-380} y={860} width={760} height={300} fill="#9ba2c6" />
		{thumb && <g><line x1={-250} y1={720} x2={thumb[0]} y2={thumb[1]} stroke="#e9c2a5" strokeWidth={104} strokeLinecap="round" /><line x1={-250} y1={720} x2={thumb[0]} y2={thumb[1]} stroke="#f6d6bc" strokeWidth={92} strokeLinecap="round" /></g>}
	</g>);
};

const EarPhone: React.FC<{x: number; y: number; side: 1 | -1; sleeve: string; skin: string}> = ({x, y, side, sleeve, skin}) => (
	<g transform={`translate(${x},${y}) rotate(${-28 * side})`}><rect x={-26} y={0} width={52} height={240} rx={24} fill={sleeve} /><circle cx={0} cy={-6} r={24} fill={skin} /><rect x={-20} y={-80} width={40} height={96} rx={8} fill="#1d1f2a" /></g>);
const ZaidEar: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><EarPhone x={-66} y={-676} side={-1} sleeve="#dcae86" skin="#dcae86" /></g>;
const Pillow: React.FC = () => (<g><rect x={-95} y={-470} width={190} height={170} rx={50} fill="#f0ecf7" /><rect x={-95} y={-470} width={190} height={170} rx={50} fill="none" stroke="#d6cfe6" strokeWidth={6} /><path d="M-60,-390 Q0,-370 60,-392" stroke="#d6cfe6" strokeWidth={5} fill="none" /></g>);
const Towel: React.FC<{fall?: number}> = ({fall = 0}) => (<g transform={`translate(0,${fall * 900}) rotate(${fall * 40})`}>
	<path d="M-96,-700 Q0,-790 96,-700 L110,-610 Q60,-640 0,-650 Q-60,-640 -110,-610 Z" fill="#f2f0ea" />
	<path d="M-96,-700 Q0,-790 96,-700" stroke="#d9d4c8" strokeWidth={6} fill="none" />
</g>);
const Glass: React.FC = () => (<g><path d="M-16,-30 L16,-30 L12,26 L-12,26 Z" fill="#f4e9da" opacity={0.85} /><path d="M-14,-12 L14,-12 L11,24 L-11,24 Z" fill="#a8462a" /><rect x={-20} y={26} width={40} height={6} rx={3} fill="#c9c3b8" /></g>);
const towelArms = {armL: [140, -264] as [number, number], armR: [140, -264] as [number, number]};
const hugArms = {armL: [-20, -120] as [number, number], armR: [-20, -120] as [number, number]};

/* ---------- scenes ---------- */
const A: React.FC = () => { // 0 – 5.6  previously…
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1060} z={1.7 + t * 0.05}>
		<Bedroom t={t} />
		<g transform="translate(10,0)"><Person id="a1" who="reem18" x={560} y={1640} front={<Pillow />} {...hugArms} look={[-0.4, 0.3]} blink={bl(t, 2)} brows={-0.8} mouth="flat" tilt={-4} /></g>
		<g transform="translate(660,1060) rotate(14)"><rect x={-20} y={-70} width={40} height={90} rx={8} fill="#1d1f2a" /></g>
	</Cam><Vignette o={0.5} /></Svg>
		<Pop t={t} at={0} out={5.3} x={540} y={250} size={50} bg="linear-gradient(135deg,#5a6aa8,#2c3567)">الاتصال الأخير · الحلقة 2</Pop>
		<Pop t={t} at={0.3} out={5.3} x={540} y={420} size={110} font="Aref Ruqaa" color="#fff">الرد</Pop>
	</AbsoluteFill>);
};

const B: React.FC = () => { // 5.6 – 9.02  "ألو؟" — her heart stopped
	const t = useLT();
	const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2.2)), 8);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1015} z={2.9 + beat * 0.04}>
		<Bedroom t={t} />
		<Person id="b1" who="reem18" x={560} y={1640} front={<Pillow />} {...hugArms} look={[0, 0]} blink={t > 1.2 ? bl(t, 3) * 0.3 : 0} sparkle={0.4} brows={-1} mouth="o" tilt={-3} />
		<g transform="translate(624,1012) rotate(-28)"><rect x={-26} y={0} width={52} height={240} rx={24} fill="#848bb5" /><circle cx={0} cy={-6} r={24} fill="#f6d6bc" /><rect x={-20} y={-80} width={40} height={96} rx={8} fill="#1d1f2a" /></g>
	</Cam><Vignette o={0.65} /></Svg>
		<Pop t={t} at={0.85} out={2.4} x={760} y={560} size={120} color="#20232e" bg="#ffffff" shadow={false}>ألو؟</Pop>
	</AbsoluteFill>);
};

/* split screen phone call: Zaid top (warm), Reem bottom (blue) */
const C: React.FC = () => { // 9.02 – 16.5
	const t = useLT(); const T = t + 9.02;
	const zTalk = T > 10.3 && T < 13.98;
	const rTalk = (T < 10.3) || (T > 13.98);
	return (<AbsoluteFill><Svg bg="#000"><SkyDefs />
		<svg x={0} y={0} width={1080} height={950} viewBox="0 0 1080 950"><g transform="translate(0,-485)"><Cam fx={430} fy={1020} z={2.4}>
			<ZaidRoom t={t} />
			<Person id="cz" who="zaid" x={430} y={1700} talk={zTalk ? t : 0} mouth={zTalk ? 'talk' : 'flat'} brows={T > 11.5 ? -0.7 : 0} blink={bl(t, 1)} look={[0.3, 0]} />
			<ZaidEar x={430} y={1700} />
		</Cam></g><rect x={0} y={0} width={1080} height={950} fill="#f0a050" opacity={0.06} /></svg>
		<rect x={0} y={946} width={1080} height={8} fill="#0b0d1a" />
		<svg x={0} y={954} width={1080} height={966} viewBox="0 0 1080 966"><g transform="translate(0,-477)"><Cam fx={560} fy={1070} z={2.4}>
			<Bedroom t={t} />
			<Person id="cr" who="reem18" x={560} y={1640} front={<Pillow />} {...hugArms} talk={rTalk ? t * 0.8 : 0} mouth={rTalk ? 'talk' : 'flat'} brows={-1} blink={bl(t, 3)} look={[-0.5, T > 13.9 ? 0.6 : 0]} tilt={-4} />
			<g transform="translate(624,1012) rotate(-28)"><rect x={-26} y={0} width={52} height={240} rx={24} fill="#848bb5" /><circle cx={0} cy={-6} r={24} fill="#f6d6bc" /><rect x={-20} y={-80} width={40} height={96} rx={8} fill="#1d1f2a" /></g>
		</Cam></g></svg>
	</Svg>
		<Say t={T} a={9.05} b={10.6} who="ريم" y={975} size={56}>زيد... آني ريم</Say>
		<Say t={T} a={10.8} b={13.95} who="زيد" y={170} size={56}>ريم؟ خير؟ صاير شي بالبيت؟</Say>
		<Say t={T} a={14.0} b={16.45} who="ريم" y={975} size={56}>لا... الشي بيّه آني</Say>
	</AbsoluteFill>);
};

const D: React.FC = () => { // 16.5 – 20.85 + 3 s silence: "آني أحبك من زمان" then the clock
	const t = useLT(); const T = t + 16.5; // original timeline until 20.85, then pause
	const clockK = k(t, 6.85, 7.4); // her recorded line plays t 4.55–6.75
	return (<AbsoluteFill><Svg><SkyDefs />
		<g opacity={1 - clockK}><Cam fx={560} fy={1000} z={3.4 + t * 0.06}>
			<Bedroom t={t} />
			<Person id="d1" who="reem18" x={560} y={1640} front={<Pillow />} {...hugArms} blink={t > 6.8 && t < 7.4 ? 1 : bl(t, 3) * 0.3} brows={-1} mouth={t > 4.55 && t < 6.75 ? 'talk' : 'flat'} talk={t > 4.55 && t < 6.75 ? t : 0} look={[0, 0.3]} tears={k(t, 5.6, 6.4) + ((t * 1.1) % 1)} />
			<EarPhone x={624} y={1012} side={1} sleeve="#848bb5" skin="#f6d6bc" />
		</Cam></g>
		<g opacity={clockK}><rect x={-1500} y={-600} width={4080} height={3120} fill="#1c2140" /><rect x={0} y={1300} width={1080} height={620} fill="#181c36" />
			<Clock t={t} x={540} y={820} r={260} />
		</g>
		<Vignette o={0.7} />
	</Svg>
		<Say t={T} a={21.0} b={23.6} who="ريم" y={360} size={84}>آني أحبك من زمان</Say>
		<Pop t={t} at={7.3} out={9.5} x={540} y={1300} size={70} color="#cfd6ff">تك… تك… تك…</Pop>
	</AbsoluteFill>);
};

const E: React.FC = () => { // M(20.85) – M(26.5)  long silence; Zaid wipes his face, breathes
	const t = useLT();
	const wipe = k(t, 0.8, 1.5) * (1 - k(t, 3.8, 4.4));
	const breath = Math.sin(t * 1.4) * 0.012;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={480} fy={1150} z={1.25 + t * 0.03}>
		<ZaidRoom t={t} />
		<g transform={`translate(440,1500) scale(1,${1 + breath}) translate(-440,-1500)`}>
			<Person id="e1" who="zaid" x={440} y={1500} s={0.95} armsFront armL={[L(8, -24, wipe), L(0, -153, wipe)]} blink={wipe > 0.5 ? 1 : bl(t, 1)} brows={-0.8} mouth="flat" look={[0, 0.6]} tilt={wipe * 4} />
			<ZaidEar x={440} y={1500} s={0.95} />
		</g>
		<Clock t={t + 4} x={-60} y={600} r={70} />
	</Cam><Vignette o={0.6} /></Svg></AbsoluteFill>);
};

const F: React.FC = () => { // M(26.5) – M(37.65)  his answer
	const t = useLT(); const T = t + 26.5;
	const onReem = T > 33.6;
	return (<AbsoluteFill><Svg><SkyDefs />
		{!onReem ? <Cam fx={440} fy={960} z={2.4 + t * 0.03}>
			<ZaidRoom t={t} />
			<Person id="f1" who="zaid" x={440} y={1640} talk={t} mouth="talk" brows={-0.4} blink={bl(t, 1)} look={[0.2, 0.3]} />
			<ZaidEar x={440} y={1640} />
		</Cam> : <Cam fx={560} fy={1010} z={3.2 + (T - 33.6) * 0.05}>
			<Bedroom t={t} />
			<Person id="f2" who="reem18" x={560} y={1640} front={<Pillow />} {...hugArms} blink={bl(t, 3) * 0.5} brows={-1} mouth="sad" look={[0, 0.5]} tears={k(T, 34, 34.6) + ((t * 1.2) % 1)} tilt={-6} />
			<g transform="translate(624,1012) rotate(-28)"><rect x={-26} y={0} width={52} height={240} rx={24} fill="#848bb5" /><circle cx={0} cy={-6} r={24} fill="#f6d6bc" /><rect x={-20} y={-80} width={40} height={96} rx={8} fill="#1d1f2a" /></g>
		</Cam>}
		<Vignette o={0.6} />
	</Svg>
		<Say t={T} a={29.2} b={32.75} who="زيد" y={250} size={56}>ريم... انتِ خوش بنية، والله. بس آني ما أريد أسوي علاقة وياج</Say>
		<Say t={T} a={32.8} b={36.4} who="زيد" y={250} size={56}>انتِ بعدج بأول حياتج، وآني أكبر منج بأربعطعش سنة</Say>
		<Say t={T} a={36.4} b={37.65} who="زيد" y={250} size={64}>هذا مو صح</Say>
	</AbsoluteFill>);
};

const G: React.FC = () => { // M(37.65) – M(40.45)+2  "…تمام", hangs up, rain, the notebook falls open on the old hero drawing; cries till dawn
	const t = useLT(); // 0..1.5 pause ("تمام"), 1.5..4.3 narration, 4.3..6.3 pause
	const fall = k(t, 2.0, 2.6);
	const dawn = k(t, 4.4, 6.2);
	return (<AbsoluteFill><Svg><SkyDefs />
		{t < 2.0 ? <Cam fx={560} fy={1010} z={3.2}>
			<Bedroom t={t * 1.6} flash={t > 1.3 && t < 1.5 ? 1 : 0} />
			<Person id="g1" who="reem18" x={560} y={1640} front={<Pillow />} {...hugArms} blink={0.6} brows={-1} mouth="sad" tears={1 + ((t * 1.2) % 1)} tilt={-8} />
		</Cam> : <g>
			<rect x={-1500} y={-600} width={4080} height={3120} fill={`rgb(${Math.round(L(30, 120, dawn))},${Math.round(L(36, 126, dawn))},${Math.round(L(70, 136, dawn))})`} />
			<Rain t={t * 1.6} x0={0} y0={0} w={1080} h={1920} n={110} op={0.35 * (1 - dawn * 0.6)} />
			<rect x={0} y={1250} width={1080} height={670} fill="#3b3550" opacity={0.9} />
			<g transform={`translate(540,${L(300, 1330, fall)}) rotate(${L(-30, 0, fall)})`}>
				{fall < 1 ? <rect x={-200} y={-140} width={400} height={280} rx={16} fill="#6b4a36" /> : null}
				<g opacity={fall}>
					<rect x={-430} y={-300} width={860} height={600} rx={18} fill="#6b4a36" />
					<rect x={-410} y={-280} width={400} height={560} fill="#fbf5e8" /><rect x={10} y={-280} width={400} height={560} fill="#f5ecd9" />
					<g transform="translate(-210,120) scale(0.9)"><g transform="translate(-60,0)"><path d="M-40,-20 L-70,-150 L-10,-150 Z" fill="#c94a5a" /><rect x={-40} y={-170} width={60} height={100} rx={18} fill="#8f9bb0" /><circle cx={-10} cy={-200} r={32} fill="#b9c3d4" /><line x1={30} y1={-150} x2={70} y2={-240} stroke="#d8dde6" strokeWidth={10} strokeLinecap="round" /></g></g>
					<g transform="translate(210,160) scale(0.6)"><Bike x={0} y={0} /></g>
					{[0, 1, 2].map((i) => <path key={i} d="M0,0 C-12,-16 -30,-4 0,20 C30,-4 12,-16 0,0Z" fill="#e2647a" transform={`translate(${120 + i * 90},${-200 + (i % 2) * 30}) scale(1.3)`} />)}
					<text x={-210} y={-200} textAnchor="middle" fontFamily="Aref Ruqaa" fontWeight={700} fontSize={56} fill="#4a3a6a">البطل</text>
				</g>
			</g>
		</g>}
		<Vignette o={0.6} />
	</Svg>
		<Say t={t} a={0.1} b={1.6} who="ريم" y={360} size={70}>...تمام</Say>
		<Pop t={t} at={4.6} x={540} y={420} size={92} font="Aref Ruqaa" color="#fff">لحد الصبح…</Pop>
	</AbsoluteFill>);
};

const H: React.FC = () => { // M(40.45)+… → M(49.08): heavy days montage (grey)
	const t = useLT(); const T = t + 40.45; // original time
	const notif = (T > 43.9 && T < 46.0);
	const jolt = notif ? Math.max(0, 1 - (T - 44.4) * 3) : 0;
	return (<AbsoluteFill><Svg bg="#8d9196"><SkyDefs />
		{T < 43.9 ? <g>
			{/* top-down: lying on the bed, staring at the ceiling */}
			<rect x={-1500} y={-600} width={4080} height={3120} fill="#9a9ea4" />
			<rect x={140} y={260} width={800} height={1480} rx={40} fill="#6e6c8e" />
			<rect x={180} y={300} width={720} height={260} rx={50} fill="#e7e5ee" />
			<g transform="translate(540,1760) scale(1.5)"><Person id="h1" who="reem18" legsOff blink={bl(t, 3) * 0.4} look={[0, 0]} brows={-0.8} mouth="flat" armL={[12, 0]} armR={[12, 0]} /></g>
			<rect x={150} y={1000} width={780} height={760} rx={40} fill="#5d5a8c" />
			{/* untouched plate */}
			<g transform="translate(860,1650)"><ellipse rx={110} ry={60} fill="#f4f4f4" /><ellipse rx={70} ry={36} fill="#d9a65a" /><ellipse cx={-15} cy={-6} rx={30} ry={14} fill="#c9553a" /></g>
		</g> : <g>
			<Cam fx={560} fy={1000} z={3.0}><Bedroom t={t} />
				<Person id="h2" who="reem18" x={560} y={1640 - jolt * 20} blink={jolt > 0.3 ? 0 : bl(t, 3) * 0.5} sparkle={0} brows={-1} mouth={jolt > 0.2 ? 'o' : 'flat'} look={[0.8, 0.2]} armL={[14, -112]} phone="L" tilt={-jolt * 6} />
			</Cam>
			{notif && <g opacity={k(T, 44.3, 44.45)} transform={`translate(0,${-40 * (1 - k(T, 44.3, 44.6))})`}><rect x={120} y={140} width={840} height={140} rx={34} fill="#f4f6fa" opacity={0.95} /><circle cx={880} cy={210} r={40} fill="#5aa0e0" />
				<text x={820} y={225} textAnchor="end" fontFamily="Tajawal" fontWeight={700} fontSize={40} fill="#20232e">إشعار جديد</text></g>}
		</g>}
		<rect x={-1500} y={-600} width={4080} height={3120} fill="#7d838c" opacity={0.25} style={{mixBlendMode: 'multiply'}} />
		<Vignette o={0.55} />
	</Svg>
		<Say t={T} a={46.1} b={47.5} who="داخلي" y={360} size={64}>شلون سويتها؟</Say>
		<Say t={T} a={47.5} b={49.05} who="داخلي" y={360} size={60}>إذا حچى لأحد... إذا أهلي عرفوا...</Say>
	</AbsoluteFill>);
};

const MSG = 'أرجوك لا تحچي لأحد باللي گلتلك';
const I: React.FC = () => { // M(49.08) – M(61.06): writes, deletes, rewrites, sends; breathes
	const t = useLT(); const o = t + 49.08; // original time (pause of 1.5 s sits after 57.65)
	const T = o > 57.65 ? (o - 1.5 < 57.65 ? 57.65 : o - 1.5) : o;
	// typing: v1 typed 49.3–50.6, deleted 50.6–51.0, v2 typed 51.0–53.6, sent 54.1
	let shown = '';
	if (T < 50.6) shown = MSG.slice(0, Math.floor(MSG.length * 0.6 * cl((T - 49.3) / 1.3)));
	else if (T < 51.0) shown = MSG.slice(0, Math.floor(MSG.length * 0.6 * (1 - cl((T - 50.6) / 0.4))));
	else shown = MSG.slice(0, Math.floor(MSG.length * cl((T - 51.0) / 2.6)));
	const sent = T > 54.1;
	const relief = k(o, 55.2, 56.5);
	const screen = (<div style={{position: 'absolute', inset: 0, background: '#e6ddd4'}}>
		<div style={{height: 120, background: '#2f5d50', display: 'flex', alignItems: 'flex-end', padding: '0 24px 18px', gap: 16, color: '#fff', fontSize: 38, fontWeight: 700}}><div style={{width: 60, height: 60, borderRadius: 30, background: '#a9c4dd'}} />زيد</div>
		{sent && <div style={{position: 'absolute', top: 200, left: 24, maxWidth: 360, background: '#d6f3c4', borderRadius: 22, padding: '18px 22px', fontSize: 34, fontWeight: 700, color: '#1d2b20', lineHeight: 1.35, transform: `translateY(${(1 - k(T, 54.1, 54.4)) * 300}px)`}}>{MSG}<div style={{fontSize: 22, color: '#4fa3e0', textAlign: 'left', marginTop: 4}}>✓✓</div></div>}
		<div style={{position: 'absolute', bottom: 30, left: 20, right: 20, minHeight: 90, background: '#fff', borderRadius: 45, padding: '20px 30px 20px 110px', fontSize: 32, color: '#20232e', lineHeight: 1.3}}>{sent ? '' : shown}{!sent && Math.floor(t * 2) % 2 === 0 ? '|' : ''}
			<div style={{position: 'absolute', left: 12, bottom: 10, width: 72, height: 72, borderRadius: 36, background: '#2f9e6a'}} /></div>
	</div>);
	return (<AbsoluteFill><Svg bg="#151a2e"><SkyDefs />
		{o < 55.0 ? <PhoneBig t={t} screen={screen} shake={0.6} thumb={[L(-60, -170, k(T, 53.7, 54.0)), L(380, 360, (Math.sin(t * 14) + 1) / 2)]} /> :
			<Cam fx={560} fy={1000} z={L(3.0, 2.6, relief)}><Bedroom t={t} />
				<g transform={`translate(560,1640) scale(1,${1 + 0.02 * relief * Math.sin(Math.min(1, o - 55.2) * Math.PI)}) translate(-560,-1640)`}>
					<Person id="i1" who="reem18" x={560} y={1640} armL={[14, -112]} phone="L" blink={o > 55.2 && o < 57.6 ? 1 : bl(t, 3)} brows={L(-1, 0, relief)} mouth={relief > 0.5 ? 'smile' : 'flat'} look={[0, 0.3]} tilt={-3} />
				</g>
			</Cam>}
		<Vignette o={0.55} />
	</Svg>
		<Say t={o} a={57.7} b={61.0} who="داخلي" y={330} size={60}>{o < 59.6 ? 'خلص... هاي آخر مرة' : 'خلص... هاي آخر مرة. محد راح يعرف'}</Say>
	</AbsoluteFill>);
};

const J: React.FC = () => { // M(61.06) – M(64.16): "…but she forgot one thing"
	const t = useLT();
	return (<AbsoluteFill><Svg bg="#0e1020"><SkyDefs />
		<g transform={`translate(540,1000) scale(${1.3 + t * 0.25}) translate(-540,-1000)`}>
			<rect x={-1500} y={-600} width={4080} height={3120} fill="#14172b" />
			<ellipse cx={540} cy={1100} rx={420} ry={140} fill="#2a2f4a" />
			<PhoneOnCounter x={540} y={1050} lit={0} />
		</g>
		<Vignette o={0.8} />
	</Svg>
		<Pop t={t} at={1.2} x={540} y={420} size={96} font="Aref Ruqaa" color="#ffd6d6">بس نسيت شي واحد…</Pop>
	</AbsoluteFill>);
};

const K: React.FC = () => { // M(64.16) – M(68.85)+4: kitchen morning; mom reads «زيد»; the cup stops; music cuts
	const t = useLT(); // narration 0..4.69, then 4 s silent
	const enter = k(t, 1.2, 3.0);
	const lit = t > 4.2 ? 1 : 0;
	const eye = t > 5.3 && t < 7.0;
	const cupStop = t > 7.0;
	return (<AbsoluteFill><Svg><SkyDefs />
		{!eye && !cupStop && <Cam fx={540} fy={1150} z={1.15}>
			<Kitchen t={t} />
			<rect x={300} y={1240} width={600} height={40} fill="#a6aaae" />
			<PhoneOnCounter x={690} y={1230} s={0.45} lit={lit} />
			<Person id="k1" who="um" x={L(-200, 380, enter)} y={1700} s={0.95} armL={[14, -112]} itemL={<Glass />} look={[t > 4.4 ? 1 : 0.5, t > 4.4 ? 0.9 : 0]} blink={bl(t, 7)} mouth="smile" brows={t > 4.6 ? -0.5 : 0} />
		</Cam>}
		{eye && <g><rect x={-1500} y={-600} width={4080} height={3120} fill="#b9bcbf" />
			<g transform="translate(540,900) scale(5.2) translate(0,623)"><Person id="k2" who="um" look={[0.6, 0.8]} brows={-1} mouth="o" sparkle={0.6} blink={0} /></g>
			<rect x={0} y={1180} width={1080} height={740} fill="#9da1a5" />
			<g transform="translate(540,1450) scale(1.4)"><PhoneOnCounter x={0} y={0} lit={1} /></g>
		</g>}
		{cupStop && <Cam fx={380} fy={1150} z={2.3}>
			<Kitchen t={0} />
			<Person id="k3" who="um" x={380} y={1700} s={0.95} armL={[14, -112]} itemL={<Glass />} look={[0.6, 0.6]} blink={0} brows={-1} mouth="o" sparkle={0.3} />
		</Cam>}
		<rect x={-1500} y={-600} width={4080} height={3120} fill="#8a9097" opacity={0.18} style={{mixBlendMode: 'multiply'}} />
		<Vignette o={0.5} />
	</Svg>
		{eye && <Pop t={t} at={5.4} x={540} y={420} size={110} color="#20232e" bg="#ffffff" shadow={false}>زيد</Pop>}
	</AbsoluteFill>);
};

const Door: React.FC<{open: number}> = ({open}) => (<g>
	<rect x={-40} y={420} width={430} height={1110} fill="#1d1a24" />
	<g transform={`translate(-40,420) scale(${1 - open * 0.86},1)`}><rect x={0} y={0} width={430} height={1110} fill="#8a6a4e" /><rect x={40} y={60} width={350} height={440} fill="none" stroke="#6e5240" strokeWidth={10} /><rect x={40} y={580} width={350} height={440} fill="none" stroke="#6e5240" strokeWidth={10} /><circle cx={380} cy={580} r={16} fill="#d9b65a" /></g>
</g>);
const N: React.FC = () => { // M(68.85)+4 – M(78.6): back in her room drying her hair; door bursts open; mom + dad; "ريم... شنو هذا؟!"; towel falls; black
	const t = useLT(); const o = t + 68.85; // original time (pause already passed)
	const open = k(o, 71.0, 71.25);
	const shake = open > 0 && open < 1 ? 1 : Math.max(0, 1 - (o - 71.25) * 4);
	const fall = k(o, 77.6, 78.3);
	const shock = k(o, 71.1, 71.4);
	const close = o > 75.4;
	return (<AbsoluteFill><Svg><SkyDefs />
		<g transform={`translate(${Math.sin(t * 60) * 10 * shake},0)`}>
			<Cam fx={close ? 560 : 400} fy={close ? 1010 : 1180} z={close ? L(2.6, 3.2, k(o, 75.4, 78.3)) : 1.1}>
				<rect x={-1700} y={-600} width={4500} height={3200} fill="#4b4f6e" />
				<rect x={-1700} y={1500} width={4500} height={1200} fill="#3a3d58" />
				<rect x={600} y={360} width={420} height={560} rx={10} fill="#b9c3d6" /><rect x={800} y={360} width={14} height={560} fill="#6a6f90" />
				<Door open={open} />
				{open > 0.3 && <g opacity={k(o, 71.2, 71.6)}>
					<Person id="n3" who="abu" x={260} y={1560} s={0.9} brows={1} mouth="flat" look={[1, 0]} blink={bl(t, 5)} />
					<Person id="n2" who="um" x={130} y={1590} s={0.93} brows={-1} mouth={o > 75.5 ? 'talk' : 'o'} talk={o > 75.5 && o < 78.3 ? t : 0} armL={[14, -112]} phone="L" look={[1, 0]} blink={bl(t, 7) * 0.3} />
				</g>}
				<Person id="n1" who="reem18" x={560} y={1640} armsFront={fall < 0.05} {...(fall < 0.05 && shock < 0.5 ? {armL: [L(140, 140, 0), -264 + Math.sin(t * 9) * 12] as [number, number], armR: [140, -264 - Math.sin(t * 9) * 12] as [number, number]} : {armL: [10, 0] as [number, number], armR: [10, 0] as [number, number]})} overHead={<Towel fall={shock > 0.5 ? Math.max(fall, 0) : 0} />} look={[shock > 0.5 ? -1 : 0, 0]} blink={shock > 0.5 ? 0 : bl(t, 3)} brows={shock > 0.5 ? -1 : 0} mouth={shock > 0.5 ? 'o' : 'smile'} sparkle={shock * 0.3} />
			</Cam>
		</g>
		<Vignette o={0.55} />
		{o > 78.3 && <rect x={-1500} y={-600} width={4080} height={3120} fill="#000" />}
	</Svg>
		{o < 78.3 && <Say t={o} a={76.4} b={78.3} who="أم ريم" y={330} size={84}>ريم... شنو هذا؟!</Say>}
	</AbsoluteFill>);
};

const Z: React.FC = () => { // ending card
	const t = useLT();
	return (<AbsoluteFill style={{background: '#000'}}>
		<Pop t={t} at={0.9} x={540} y={820} size={130} font="Aref Ruqaa" color="#fff">يتبع…</Pop>
		<Pop t={t} at={1.4} x={540} y={1000} size={56} color="#c9b8d8">الحلقة الأخيرة قريباً</Pop>
		<Pop t={t} at={2.0} x={540} y={1240} size={52} color="#fff" bg="linear-gradient(135deg,#e2647a,#a83a5c)">لو إنتِ ريم… شنو تسوين؟ اكتبوا بالتعليقات</Pop>
	</AbsoluteFill>);
};

/* narration captions (original times → mapped) */
const CAPS0: [number, number, string][] = [
	[0.0, 2.7, 'بالحلقة اللي فاتت، ريم سوّت أول اتصال'], [2.7, 5.55, 'بعد ست سنين من السكوت'],
	[5.6, 9.0, 'گال: ألو؟ وحسّت قلبها وگف'], [9.02, 11.2, 'گالت له اسمها، وهو خاف'], [11.2, 13.95, 'وسألها: خير؟ صاير شي بالبيت؟'],
	[13.98, 16.45, 'گالت: لا… الشي بيّه آني'], [16.5, 20.8, 'وبعدين گالتها، الجملة اللي شالتها ست سنين'],
	[20.85, 26.45, 'سكت سكوت طويل… حتى صوت ساعة الحايط صار مسموع'], [26.5, 29.2, 'وبعدين حچى بهدوء واحترام'],
	[29.24, 32.75, 'انتِ خوش بنية، بس آني ما أريد أسوّي علاقة وياج'], [32.78, 36.4, 'انتِ بأول حياتج، وآني أكبر منج بأربعطعش سنة'], [36.44, 37.45, 'هذا مو صح'],
	[37.46, 40.2, 'سدّت الخط… وبچت للصبح'], [40.22, 43.85, 'بالأيام اللي بعدها، لا تاكل ولا تنام'], [43.9, 46.1, 'كل ما يرن موبايلها ترتعب'],
	[46.12, 49.05, 'خافت يحچي لأحد… خافت أهلها يعرفون'], [49.08, 54.0, 'فكتبت له آخر رسالة: أرجوك لا تحچي لأحد باللي گلتلك'],
	[53.96, 57.55, 'داست إرسال… وتنفّست لأول مرة من أيام'], [57.58, 61.0, 'گالت بنفسها: خلص، هاي آخر مرة'], [61.06, 64.1, 'محد راح يعرف… بس نسيت شي واحد'],
	[64.16, 67.55, 'ثاني يوم الصبح، خلّت موبايلها بالمطبخ على الشحن'], [67.6, 68.85, 'وأمها دخلت…'],
	[68.86, 70.6, 'لمّا طلعت ريم من الحمام'], [70.64, 72.05, 'الباب انفتح بقوة'], [72.08, 75.45, 'أمها واقفة، والموبايل بإيدها، وأبوها وراها'], [75.5, 78.5, 'وسمعتها تگول: ريم… شنو هذا؟'],
];
const CAPS = CAPS0.map(([a, b, s]) => [M(a), M(b), s] as [number, number, string]);
const Captions: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const c = CAPS.find(([a, b]) => t >= a && t < b);
	if (!c) return null;
	const kk = Math.min(1, (t - c[0]) * 8);
	return (<div dir="rtl" style={{position: 'absolute', top: 1580, width: 1080, display: 'flex', justifyContent: 'center', opacity: kk}}>
		<div style={{maxWidth: 960, padding: '14px 34px', borderRadius: 24, background: 'rgba(10,10,22,0.66)', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 50, lineHeight: 1.35, color: '#fff8ee', textAlign: 'center'}}>{c[2]}</div>
	</div>);
};

const SC: [React.FC, number, number][] = [
	[A, 0, 5.6], [B, 5.6, 9.02], [C, 9.02, 16.5], [D, 16.5, M(20.85)], [E, M(20.85), M(26.5)], [F, M(26.5), M(37.65) - 1.5],
	[G, M(37.65) - 1.5, M(40.45)], [H, M(40.45), M(49.08)], [I, M(49.08), M(61.06)], [J, M(61.06), M(64.16)], [K, M(64.16), M(68.85)],
	[N, M(68.85), M(78.6)], [Z, M(78.6), 97.4],
];
export const LastCallEP02: React.FC = () => {
	useFonts();
	const f = useCurrentFrame();
	return (<AbsoluteFill style={{background: '#000'}}>
		{SC.map(([Comp, a, b], i) => {
			const from = S_(a), dur = S_(b) - S_(a);
			const hard = i === 0 || i >= SC.length - 2 || i === 10 || i === 11; // cuts into kitchen/door/black are hard
			const op = hard ? 1 : Math.min(1, (f - from + 1) / 8);
			return <Sequence key={i} from={from} durationInFrames={dur + (hard ? 0 : 0) + (i < SC.length - 3 ? 8 : 0)}><AbsoluteFill style={{opacity: op}}><Comp /></AbsoluteFill></Sequence>;
		})}
		<Grain o={0.09} />
		<Captions />
	</AbsoluteFill>);
};
