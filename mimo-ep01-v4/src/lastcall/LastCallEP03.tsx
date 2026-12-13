// «الاتصال الأخير» — الحلقة 3 والأخيرة: «الثقة». Driven by Hind's narration (progress/lc3_vo.wav, 100.7 s,
// three pauses inserted) + a 3.7 s ending card.
import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, blink as blinkFn, rnd} from '../kit';
import {Person, PersonProps} from './Person';
import {Cam, Pop, SkyDefs, Svg, useFonts, FR, Grain, WideCtx} from './LastCallEP01';

export const LC3_FRAMES = 3132; // 104.4 s
const S_ = (s: number) => Math.round(s * FPS);
const useLT = () => useCurrentFrame() / FPS;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const k = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const bl = (t: number, seed = 0) => 1 - blinkFn(t, seed);
const GAPS: [number, number][] = [[20.15, 2.5], [30.05, 0.8], [56.22, 1.0]];
const M = (t: number) => t + GAPS.filter(([a]) => t >= a).reduce((s, [, g]) => s + g, 0);

export const Vignette: React.FC<{o?: number}> = ({o = 0.6}) => (<>
	<defs><radialGradient id="vig3" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="1" /></radialGradient></defs>
	<FR fill="url(#vig3)" opacity={o} />
</>);
export const Say: React.FC<{t: number; a: number; b: number; who: string; y?: number; size?: number; col?: string; children: React.ReactNode}> = ({t, a, b, who, y = 330, size = 60, col = '#ffe3ee', children}) => {
	const op = k(t, a, a + 0.3) * (1 - k(t, b - 0.25, b));
	if (op <= 0) return null;
	return (<div dir="rtl" style={{position: 'absolute', top: y, width: 1080, display: 'flex', justifyContent: 'center', opacity: op, transform: `translateY(${(1 - op) * 10}px)`}}>
		<div style={{maxWidth: 940, textAlign: 'center', fontFamily: 'Tajawal', color: col}}>
			<div style={{fontSize: 34, fontWeight: 700, opacity: 0.75, marginBottom: 6}}>{who}</div>
			<div style={{fontSize: size, fontWeight: 700, lineHeight: 1.35, textShadow: '0 4px 24px rgba(0,0,0,0.75)'}}>«{children}»</div>
		</div>
	</div>);
};
export const Clock: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 60}) => {
	const sec = Math.floor(t) + k(t % 1, 0, 0.08);
	return (<g transform={`translate(${x},${y})`}><circle r={r + 8} fill="#5b4632" /><circle r={r} fill="#ece6d8" />
		{Array.from({length: 12}).map((_, i) => <rect key={i} x={-2.5} y={-r + 5} width={5} height={10} fill="#3b2f25" transform={`rotate(${i * 30})`} />)}
		<line y2={-r * 0.5} stroke="#2b2420" strokeWidth={7} strokeLinecap="round" transform="rotate(250)" /><line y2={-r * 0.72} stroke="#2b2420" strokeWidth={5} strokeLinecap="round" transform="rotate(60)" />
		<line y2={-r * 0.82} stroke="#b03a3a" strokeWidth={2.5} transform={`rotate(${sec * 6})`} /><circle r={5} fill="#2b2420" /></g>);
};

/* living room (الصالة): faded grey-beige; warm=1 turns it golden */
export const LivingRoom: React.FC<{t: number; warm?: number; clock?: boolean}> = ({t, warm = 0, clock = true}) => {
	const wall = warm > 0 ? `rgb(${Math.round(L(186, 236, warm))},${Math.round(L(182, 206, warm))},${Math.round(L(176, 160, warm))})` : '#bab6b0';
	return (<g>
		<rect x={-1700} y={-600} width={4500} height={3200} fill={wall} />
		<rect x={-1700} y={1200} width={4500} height={40} fill="#9a948c" />
		<rect x={-1700} y={1240} width={4500} height={1400} fill={warm > 0 ? '#b98f62' : '#8f8578'} />
		{Array.from({length: 10}).map((_, i) => <line key={i} x1={-800 + i * 300} y1={1240} x2={-1300 + i * 380} y2={2600} stroke="#000" strokeOpacity={0.06} strokeWidth={4} />)}
		<ellipse cx={540} cy={1560} rx={520} ry={150} fill="#7a3b3b" opacity={0.85} /><ellipse cx={540} cy={1560} rx={470} ry={120} fill="none" stroke="#d9a65a" strokeWidth={8} opacity={0.7} />
		{/* sofa back left & right */}
		<rect x={-420} y={980} width={480} height={260} rx={40} fill="#5f6b7a" /><rect x={-440} y={1080} width={520} height={180} rx={40} fill="#6e7a8a" />
		<rect x={1020} y={980} width={480} height={260} rx={40} fill="#5f6b7a" /><rect x={1000} y={1080} width={520} height={180} rx={40} fill="#6e7a8a" />
		{/* frames + window */}
		<rect x={140} y={520} width={150} height={190} fill="#6b4a36" /><rect x={152} y={532} width={126} height={166} fill="#d8cbb4" /><circle cx={215} cy={590} r={30} fill="#a59479" />
		<rect x={360} y={560} width={120} height={150} fill="#6b4a36" /><rect x={370} y={570} width={100} height={130} fill="#cfd8c4" />
		<rect x={640} y={420} width={360} height={520} rx={8} fill="#7d8691" /><rect x={656} y={436} width={328} height={488} fill={warm > 0 ? '#ffd9a0' : '#d9dee2'} opacity={0.9} />
		<path d="M640,420 L700,420 Q690,700 700,940 L640,940 Z M1000,420 L940,420 Q950,700 940,940 L1000,940 Z" fill="#8a6a7a" opacity={0.85} />
		{clock && <Clock t={t} x={540} y={430} r={58} />}
		{warm > 0 && <circle cx={820} cy={680} r={600} fill="#ffd28a" opacity={0.18 * warm} />}
	</g>);
};

/* sitting on the floor: torso via Person (legsOff) + folded lap */
export const SitFloor: React.FC<PersonProps & {floor: number}> = ({floor, ...p}) => {
	const s = p.s ?? 1;
	return (<g>
		<ellipse cx={p.x} cy={floor + 6 * s} rx={150 * s} ry={22 * s} fill="#000" opacity={0.15} />
		<Person {...p} y={floor + 330 * s} legsOff />
		<ellipse cx={(p.x ?? 0) - 20 * s} cy={floor - 30 * s} rx={130 * s} ry={50 * s} fill="#9ba2c6" />
		<ellipse cx={(p.x ?? 0) + 40 * s} cy={floor - 20 * s} rx={110 * s} ry={40 * s} fill="#848bb5" />
		<ellipse cx={(p.x ?? 0) + 130 * s} cy={floor - 4 * s} rx={34 * s} ry={14 * s} fill="#f6d6bc" />
	</g>);
};
export const Box: React.FC = () => (<g><rect x={-40} y={-30} width={80} height={60} rx={6} fill="#c94a5a" /><rect x={-6} y={-30} width={12} height={60} fill="#f1c94e" /><rect x={-40} y={-6} width={80} height={12} fill="#f1c94e" /></g>);
export const Flowers: React.FC = () => (<g><path d="M-10,40 L0,-30 M10,40 L0,-30 M0,40 L0,-30" stroke="#4e8a4a" strokeWidth={5} /><path d="M-30,10 L30,10 L18,60 L-18,60 Z" fill="#f2e6d0" />
	{[[-22, -40, '#e2647a'], [0, -56, '#f2a6b8'], [22, -40, '#e2647a'], [-10, -24, '#fff'], [12, -26, '#f7c948']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={15} fill={c as string} />)}</g>);
export const Heart: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = '#e2647a'}) => <path d="M0,0 C-12,-16 -30,-4 0,20 C30,-4 12,-16 0,0Z" fill={c} opacity={o} transform={`translate(${x},${y}) scale(${s})`} />;

/* ---------- scenes ---------- */
const A: React.FC = () => { // 0 – 5.74 recap: mom found the message
	const t = useLT();
	return (<AbsoluteFill><Svg bg="#1a1c2c"><SkyDefs />
		<g transform={`translate(540,1000) scale(${1 + t * 0.03}) rotate(-4)`}>
			<ellipse rx={520} ry={620} fill="url(#phoneGlow)" />
			<rect x={-230} y={-440} width={460} height={880} rx={56} fill="#151722" />
			<rect x={-208} y={-418} width={416} height={836} rx={40} fill="#e6ddd4" />
			<rect x={-208} y={-418} width={416} height={110} rx={40} fill="#2f5d50" />
			<text x={150} y={-340} textAnchor="end" fontFamily="Tajawal" fontWeight={700} fontSize={36} fill="#fff">زيد</text>
			<foreignObject x={-190} y={-260} width={300} height={200}><div dir="rtl" style={{background: '#d6f3c4', borderRadius: 20, padding: '14px 18px', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 28, color: '#1d2b20', lineHeight: 1.35}}>أرجوك لا تحچي لأحد باللي گلتلك</div></foreignObject>
			{/* mom's hands (maroon sleeves) */}
			<path d="M-240,300 q-60,40 -60,200 l140,0 q-10,-120 40,-170z" fill="#efc6a6" /><rect x={-330} y={460} width={190} height={400} fill="#6a303a" />
			<path d="M240,300 q60,40 60,200 l-140,0 q10,-120 -40,-170z" fill="#ddb190" /><rect x={140} y={460} width={190} height={400} fill="#54222c" />
		</g>
		<Vignette o={0.7} />
	</Svg>
		<Pop t={t} at={0} out={5.4} x={540} y={250} size={50} bg="linear-gradient(135deg,#d9a65a,#a8743a)">الاتصال الأخير · الحلقة 3 والأخيرة</Pop>
		<Pop t={t} at={0.3} out={5.4} x={540} y={420} size={110} font="Aref Ruqaa" color="#fff">الثقة</Pop>
	</AbsoluteFill>);
};

const B: React.FC = () => { // 5.74 – 14.44 sitting in the middle of the living room; she swears it's nothing
	const t = useLT(); const T = t + 5.74;
	const talk = T > 9.16;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={540} fy={L(1250, 1230, k(T, 9, 10))} z={L(1.05, 1.25, k(T, 9, 14))}>
		<LivingRoom t={t} />
		<Person id="bu" who="um" x={170} y={1720} s={0.95} brows={-1} mouth="sad" look={[1, 0.6]} blink={bl(t, 7)} armL={[14, -112]} phone="L" />
		<Person id="ba" who="abu" x={910} y={1710} s={0.97} brows={1} mouth="flat" look={[-1, 0.6]} blink={bl(t, 5)} armL={[-20, -120]} armR={[-20, -120]} />
		<SitFloor id="br" who="reem18" x={540} floor={1640} s={0.95} look={[0, talk ? -0.3 : 1]} tilt={talk ? 0 : 8} blink={talk ? bl(t, 3) : 0.55} brows={-1} mouth={talk ? 'talk' : 'sad'} talk={talk ? t : 0} armL={[-20, -120]} armR={[-20, -120]} tears={talk ? 0.6 + ((t * 1.1) % 1) : 0} />
	</Cam><rect x={-1500} y={-600} width={4080} height={3120} fill="#7d838c" opacity={0.2} style={{mixBlendMode: 'multiply'}} /><Vignette o={0.55} /></Svg>
		<Say t={T} a={11.6} b={14.4} who="ريم">والله ما أكو شي بيناتنا… هو رفضني</Say>
	</AbsoluteFill>);
};

const D: React.FC = () => { // 14.44 – 20.15 (+2.5 s): father's silence, the clock
	const t = useLT();
	const clockShot = t > 5.71;
	return (<AbsoluteFill><Svg><SkyDefs />
		{!clockShot ? <Cam fx={0} fy={-660} z={2.8 + t * 0.05}><g transform="translate(0,0)"><rect x={-2000} y={-2000} width={4000} height={3000} fill="#a9a59f" /><Person id="da" who="abu" brows={1} mouth="flat" look={[-0.3, 0.4]} blink={bl(t, 5) * 0.6} /></g></Cam>
			: <g><rect x={-1500} y={-600} width={4080} height={3120} fill="#2b2a30" /><Clock t={t} x={540} y={860} r={250} /></g>}
		<Vignette o={0.65} />
	</Svg>
		{clockShot && <Pop t={t} at={5.9} x={540} y={1330} size={70} color="#e0dbd0">تك… تك… تك…</Pop>}
	</AbsoluteFill>);
};

const E: React.FC = () => { // M(20.15) – M(24.88): "ليش ما جيتي حچيتي ويّانا؟"
	const t = useLT(); const T = t + 20.15;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={680} fy={1080} z={1.9}>
		<LivingRoom t={t + 6} />
		<SitFloor id="er" who="reem18" x={420} floor={1640} s={0.95} look={[1, -0.6]} blink={bl(t, 3)} brows={-1} mouth="o" tears={0.6 + ((t * 1.1) % 1)} armL={[-20, -120]} armR={[-20, -120]} />
		<Person id="ea" who="abu" x={860} y={1710} s={0.97} brows={-1} mouth={T > 22.9 ? 'talk' : 'flat'} talk={T > 22.9 ? t : 0} look={[-1, 0.7]} blink={bl(t, 5)} tilt={-3} />
	</Cam><rect x={-1500} y={-600} width={4080} height={3120} fill="#7d838c" opacity={0.18} style={{mixBlendMode: 'multiply'}} /><Vignette o={0.55} /></Svg>
		<Say t={T} a={22.9} b={24.88} who="أبو ريم" col="#e8e4dc" size={70}>ليش ما جيتي حچيتي ويّانا؟</Say>
	</AbsoluteFill>);
};

const F: React.FC = () => { // M(24.88) – M(30.05): mom hugs her — "سامحناچ يا بنتي"
	const t = useLT(); const T = t + 24.88;
	const hug = k(t, 0.2, 1.0);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={570} fy={1000} z={L(1.9, 2.3, k(t, 0, 5))}>
		<LivingRoom t={t + 10} warm={0.25 * hug} />
		<Person id="fr" who="reem18" x={640} y={1640} look={[-1, 0.2]} tilt={-9 * hug} blink={hug > 0.5 ? 1 : bl(t, 3)} brows={-1} mouth="sad" tears={0.8 + ((t * 1.1) % 1)} armL={[10, 0]} armR={[-10, -60]} />
		<Person id="fu" who="um" x={L(420, 500, hug)} y={1650} s={0.98} look={[1, 0]} tilt={7 * hug} blink={bl(t, 7) * 0.6} brows={-0.8} mouth={T > 26.2 && T < 28.3 ? 'talk' : 'sad'} talk={T > 26.2 && T < 28.3 ? t : 0} armL={[L(10, 90, hug), L(0, 90, hug)]} armsFront />
	</Cam><Vignette o={0.5} /></Svg>
		<Say t={T} a={26.2} b={28.4} who="أم ريم" col="#ffd2d2" size={70}>سامحناچ يا بنتي</Say>
	</AbsoluteFill>);
};

const G: React.FC = () => { // M(30.05) – M(38.38): trust didn't come back — mom eyes the phone; brother questions her
	const t = useLT(); const T = t + 30.05;
	return (<AbsoluteFill><Svg><SkyDefs />
		{T < 32.62 ? <g>
			<rect x={-1500} y={-600} width={4080} height={3120} fill="#2d2b33" />
			{/* a glass heart, cracked then taped */}
			<g transform={`translate(540,900) scale(9)`}><path d="M0,0 C-12,-16 -30,-4 0,20 C30,-4 12,-16 0,0Z" fill="#cfd8e6" opacity={0.8} />
				<path d={`M0,-1 L-3,5 L2,9 L-2,${12 + 4 * k(T, 30.6, 31.2)}`} stroke="#2d2b33" strokeWidth={0.8} fill="none" opacity={k(T, 30.4, 30.7)} />
				<rect x={-6} y={4} width={12} height={3} fill="#e8d8a0" opacity={k(T, 31.6, 32.0) * 0.9} transform="rotate(-20)" /></g>
		</g> : T < 35.38 ? <Cam fx={560} fy={1050} z={2.0}>
			<LivingRoom t={t} />
			<Person id="gr" who="reem18" x={620} y={1640} armL={[14, -112]} phone="L" look={[0, 0.8]} blink={bl(t, 3)} brows={-0.6} mouth="flat" />
			<Person id="gu" who="um" x={380} y={1660} s={0.98} look={[1, 0.9]} blink={0} brows={-0.4} mouth="flat" tilt={8} />
			<g opacity={(Math.sin(t * 20) > 0 ? 1 : 0.4)}><circle cx={700} cy={1100} r={30} fill="none" stroke="#bfe0ff" strokeWidth={5} /></g>
		</Cam> : <Cam fx={545} fy={1080} z={1.6}>
			<LivingRoom t={t} />
			<rect x={60} y={560} width={260} height={680} fill="#3b3242" /><rect x={50} y={550} width={280} height={690} fill="none" stroke="#6e5240" strokeWidth={16} />
			<Person id="gb" who="brother" x={330} y={1650} look={[1, 0]} blink={bl(t, 9)} brows={1} mouth="talk" talk={t} armL={[-20, -120]} armR={[-20, -120]} />
			<Person id="gr2" who="reemUni" x={760} y={1650} look={[-1, 0.4]} blink={bl(t, 3)} brows={-1} mouth="flat" tilt={4} />
		</Cam>}
		<rect x={-1500} y={-600} width={4080} height={3120} fill="#7d838c" opacity={0.15} style={{mixBlendMode: 'multiply'}} /><Vignette o={0.55} />
	</Svg>
		<Pop t={t} at={0.4} out={2.5} x={540} y={1380} size={90} font="Aref Ruqaa" color="#fff">الثقة ما رجعت…</Pop>
		<Say t={T} a={35.5} b={38.35} who="أخو ريم" col="#d9f0e2" size={66}>وين رايحة؟ وويّا منو؟</Say>
	</AbsoluteFill>);
};

const H: React.FC = () => { // M(38.38) – M(44.56): accused all the time; she grows (18 → 19)
	const t = useLT();
	const grow = k(t, 4.6, 5.4);
	return (<AbsoluteFill><Svg bg="#14141e"><SkyDefs />
		<circle cx={540} cy={1100} r={420} fill="#2a2a3c" />
		{Array.from({length: 12}).map((_, i) => {
			const a = (i / 12) * Math.PI * 2 + 0.2; const r = 620 + 40 * Math.sin(t + i); const op = k(t, 0.2 + i * 0.15, 0.6 + i * 0.15);
			const x = 540 + Math.cos(a) * r * 0.8, y = 1050 + Math.sin(a) * r;
			const look = Math.atan2(1100 - y, 540 - x);
			return <g key={i} opacity={op} transform={`translate(${x},${y})`}><ellipse rx={70} ry={30 * (1 - bl(t, i) * 0.9)} fill="#e8e4ef" /><circle cx={Math.cos(look) * 22} cy={Math.sin(look) * 8} r={20} fill="#3a2a2a" /></g>;
		})}
		<g opacity={1 - grow}><Person id="h1" who="reemUni" x={540} y={1560} s={0.95} look={[Math.sin(t * 2) * 0.8, 0.4]} blink={bl(t, 3)} brows={-1} mouth="flat" armL={[-20, -120]} armR={[-20, -120]} /></g>
		<g opacity={grow}><Person id="h2" who="reem19" x={540} y={1560} s={0.98} look={[0, 0.5]} blink={bl(t, 3)} brows={-0.8} mouth="flat" /></g>
		<Vignette o={0.6} />
	</Svg>
		<Pop t={t} at={0.8} out={3.6} x={540} y={330} size={110} font="Aref Ruqaa" color="#f1d8e0">متّهمة</Pop>
		<Pop t={t} at={4.6} x={540} y={330} size={130} color="#fff">19</Pop>
	</AbsoluteFill>);
};

const I: React.FC = () => { // M(44.56) – M(50.84): a suitor; her friend warns "don't accept just to escape"
	const t = useLT(); const T = t + 44.56;
	return (<AbsoluteFill><Svg><SkyDefs />
		{T < 47.3 ? <Cam fx={540} fy={1180} z={1.15}>
			<LivingRoom t={t} />
			<Person id="ia" who="abu" x={280} y={1700} s={0.95} look={[1, 0]} blink={bl(t, 5)} mouth="smile" armL={[60, -40]} />
			<Person id="ih" who="haidar" x={L(1100, 720, k(t, 0, 1.4))} y={1710} s={0.97} look={[-1, 0]} blink={bl(t, 11)} mouth="smile" armR={[14, -112]} itemR={<Box />} />
		</Cam> : <Cam fx={540} fy={1160} z={1.25}>
			<rect x={-1600} y={-400} width={4400} height={1700} fill="#cfe6e0" /><rect x={-1600} y={1200} width={4400} height={1000} fill="#b8c9a4" />
			{[[-120, 520, 320], [700, 480, 420]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={720} fill="#d6c2a0" />{Array.from({length: 6}).map((_, j) => <rect key={j} x={x + 30 + (j % 3) * (w / 3.4)} y={y + 40 + Math.floor(j / 3) * 150} width={w / 5} height={90} fill="#8fb4c9" />)}</g>)}
			<Person id="is" who="sara" x={700} y={1640} talk={t} mouth="talk" brows={-1} look={[-1, 0]} blink={bl(t, 6)} armR={[40, -70]} />
			<Person id="ir" who="reem19" x={360} y={1640} look={[1, 0.3]} blink={bl(t, 3)} brows={-0.6} mouth="flat" />
		</Cam>}
		<Vignette o={0.45} />
	</Svg>
		<Pop t={t} at={0.3} out={2.6} x={540} y={330} size={66} color="#fff" bg="rgba(40,30,30,0.6)">بعمر 19… إجا واحد يخطبها</Pop>
		<Say t={T} a={47.4} b={50.8} who="سارة" col="#e6f2d8" size={62}>لا توافقين بس حتى تهربين</Say>
	</AbsoluteFill>);
};

const J: React.FC = () => { // M(50.84) – M(56.22)+1: tired; wants a fresh start… she accepts
	const t = useLT();
	const close = k(t, 1.5, 2.6);
	const nod = t > 4.2 ? Math.sin(Math.min(1, (t - 4.2) / 0.8) * Math.PI * 2) * 5 : 0;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1080} z={2.0}>
		<LivingRoom t={t} warm={0.3 * k(t, 3.5, 5.5)} clock={false} />
		<Person id="jr" who="reem19" x={560} y={1640} look={[0, t > 4 ? 0 : 0.8]} blink={t > 3 && t < 3.6 ? 1 : bl(t, 3)} brows={t > 4 ? 0 : -0.7} mouth={t > 4.4 ? 'smile' : 'flat'} tilt={nod} armL={[14, -112]} itemL={<g transform="translate(-10,-10)"><rect x={-50} y={-40} width={100} height={80} rx={8} fill="#c2547a" /><rect x={-50} y={-40} width={100 * (1 - close * 0.95)} height={80} rx={8} fill="#fbf5e8" /><path d="M0,-8 C-8,-18 -20,-8 0,10 C20,-8 8,-18 0,-8 Z" fill="#f6d6e0" opacity={close} /></g>} />
	</Cam><Vignette o={0.5} /></Svg>
		<Pop t={t} at={4.4} x={540} y={330} size={100} font="Aref Ruqaa" color="#fff">ووافقت</Pop>
	</AbsoluteFill>);
};

export const Park: React.FC<{t: number}> = ({t}) => (<g>
	<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6b26b" /><stop offset="0.6" stopColor="#ffe0a8" /><stop offset="1" stopColor="#fff2d6" /></linearGradient></defs>
	<rect x={-1700} y={-600} width={4500} height={1900} fill="url(#gold)" />
	<circle cx={760} cy={760} r={150} fill="#fff4c8" opacity={0.9} />
	<path d="M-800,1150 Q0,1020 540,1100 T1900,1080 L1900,1300 L-800,1300 Z" fill="#c9a26a" />
	{[-60, 1100].map((x) => <g key={x}><rect x={x - 18} y={900} width={36} height={360} fill="#7a5a3a" /><circle cx={x} cy={860} r={160} fill="#d9a04a" /><circle cx={x - 70} cy={930} r={100} fill="#c98a3a" /></g>)}
	<rect x={-1700} y={1260} width={4500} height={1400} fill="#a9b86a" />
	{Array.from({length: 16}).map((_, i) => <circle key={i} cx={rnd(i, 1) * 1080} cy={((rnd(i, 2) * 1300 - t * 30) % 1300 + 1300) % 1300} r={4 + rnd(i, 3) * 5} fill="#fff7d6" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
</g>);
const K: React.FC = () => { // M(56.22)+… – M(64.96): the surprise — he was the best thing in her life
	const t = useLT();
	const give = k(t, 1.2, 2.2);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1180} z={L(1.15, 1.45, k(t, 0, 8))}>
		<Park t={t} />
		<Person id="kh" who="haidar" x={700} y={1720} look={[-1, 0]} blink={bl(t, 11)} mouth="grin" armR={[L(10, 60, give), L(0, -30, give)]} itemR={<g opacity={give}><Flowers /></g>} tilt={-3} />
		<Person id="kr" who="reem19" x={420} y={1710} look={[1, -0.2]} blink={bl(t, 3)} mouth={give > 0.5 ? 'grin' : 'smile'} sparkle={give} tilt={4 * give} />
		{Array.from({length: 7}).map((_, i) => <Heart key={i} x={560 + (rnd(i, 4) - 0.5) * 500} y={1000 - ((t * 70 + i * 90) % 520)} s={1.2 + rnd(i, 5)} o={k(t, 2.0, 2.6) * (0.4 + 0.5 * rnd(i, 6))} />)}
	</Cam><Vignette o={0.35} /></Svg>
		<Pop t={t} at={1.0} out={4.4} x={540} y={330} size={84} font="Aref Ruqaa" color="#7a2238" shadow={false}>وهنا إجت المفاجأة</Pop>
	</AbsoluteFill>);
};

const Lf: React.FC = () => { // M(64.96) – M(68.06): she laughed from her heart
	const t = useLT();
	const bob = Math.sin(t * 12) * 3;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={480} fy={1000} z={2.4}>
		<Park t={t} />
		<Person id="lh" who="haidar" x={700} y={1720 + bob * 0.5} look={[-1, 0]} blink={1} mouth="grin" tilt={-4} />
		<Person id="lr" who="reem19" x={430} y={1710 + bob} blink={1} mouth="grin" tilt={6 + bob} />
	</Cam><Vignette o={0.3} /></Svg>
		<Pop t={t} at={0.4} x={540} y={330} size={84} color="#7a2238" shadow={false}>ضحكت من قلبها</Pop>
	</AbsoluteFill>);
};

const Mq: React.FC = () => { // M(68.06) – M(80.82): Reem's words
	const t = useLT(); const T = t + 68.06;
	const lock = k(T, 72.0, 72.6);
	return (<AbsoluteFill><Svg><SkyDefs />
		{T < 74.46 ? <Cam fx={560} fy={1000} z={2.3}>
			<LivingRoom t={t} warm={0.6} clock={false} />
			<Person id="mr" who="reem19" x={560} y={1640} look={[0, 0.7]} blink={bl(t, 3)} brows={-0.3} mouth={T < 74.4 ? 'talk' : 'smile'} talk={t * 0.7} armL={[14, -112]} itemL={<g transform="translate(-10,-10)"><rect x={-50} y={-40} width={100} height={80} rx={8} fill="#c2547a" /><path d="M0,-8 C-8,-18 -20,-8 0,10 C20,-8 8,-18 0,-8 Z" fill="#f6d6e0" /><path d={`M38,-14 L38,${-26 + lock * 10} A10,10 0 0 1 58,${-26 + lock * 10} L58,-14`} fill="none" stroke="#e8c160" strokeWidth={5} /><rect x={34} y={-14} width={28} height={22} rx={4} fill="#e8c160" /></g>} />
		</Cam> : <g>
			<FR fill="url(#gold)" />
			<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6b26b" /><stop offset="0.6" stopColor="#ffe0a8" /><stop offset="1" stopColor="#fff2d6" /></linearGradient></defs>
			<circle cx={540} cy={900} r={260} fill="#fff4c8" />
			{/* two hands joined, ring */}
			<g transform="translate(540,1150)"><rect x={-420} y={-60} width={380} height={120} rx={60} fill="#4b5068" /><circle cx={-40} cy={0} r={80} fill="#d9a982" />
				<rect x={40} y={-56} width={380} height={112} rx={56} fill="#7b2d3a" /><circle cx={40} cy={0} r={74} fill="#f6d6bc" />
				<circle cx={60} cy={-30} r={14} fill="none" stroke="#e8c160" strokeWidth={6} opacity={k(T, 77.4, 78.0)} /></g>
		</g>}
		<Vignette o={0.4} />
	</Svg>
		<Say t={T} a={68.9} b={74.4} who="ريم" col="#ffffff" size={56}>{T < 71.4 ? 'الحب اللي شلته وآني طفلة' : 'كلّفني ثقة أهلي… والثقة صعبة ترجع'}</Say>
		<Pop t={t} at={74.6 - 68.06} out={77.3 - 68.06} x={540} y={420} size={80} font="Aref Ruqaa" color="#7a2238" shadow={false}>{'الحب الحقيقي ما يجي\nبالسر ولا بالخوف'}</Pop>
		<Pop t={t} at={77.5 - 68.06} x={540} y={420} size={80} font="Aref Ruqaa" color="#7a2238" shadow={false}>{'يجي بوقته… وبالحلال'}</Pop>
	</AbsoluteFill>);
};

const Nm: React.FC = () => { // M(80.82) – M(89.04): message to every girl
	const t = useLT(); const T = t + 80.82;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={570} fy={960} z={1.8}>
		<LivingRoom t={t} warm={0.8} clock={false} />
		<Person id="nr" who="reem19" x={640} y={1640} look={[-1, 0]} tilt={-8} blink={1} mouth="smile" armR={[-10, -60]} />
		<Person id="nu" who="um" x={500} y={1650} s={0.98} look={[1, 0]} tilt={7} blink={1} mouth="smile" armL={[90, 90]} armsFront />
	</Cam><Vignette o={0.35} /></Svg>
		<Pop t={t} at={0.3} out={83.95 - 80.82} x={540} y={360} size={92} font="Aref Ruqaa" color="#fff">ما أكو حب قبل الزواج</Pop>
		<Pop t={t} at={84.5 - 80.82} x={540} y={360} size={72} font="Aref Ruqaa" color="#fff">{'إذا قلبچ شايل شي…\nاحچي ويّا أمچ'}</Pop>
	</AbsoluteFill>);
};

const O: React.FC = () => { // M(89.04) – M(96.4): send me your story
	const t = useLT();
	const env = k(t, 0.3, 1.0);
	const wide = React.useContext(WideCtx);
	return (<AbsoluteFill>
		<div style={{position: 'absolute', left: wide ? -1050 : 0, top: wide ? 80 : 0, width: wide ? 3180 : 1080, height: wide ? 1760 : 1920, background: 'radial-gradient(circle at 50% 40%, #4a3628, #1a120c 75%)'}} />
		<Svg bg="transparent">
			{Array.from({length: 26}).map((_, i) => <circle key={i} cx={rnd(i, 1) * 1080} cy={rnd(i, 2) * 1920} r={2 + rnd(i, 3) * 3} fill="#ffe0a8" opacity={0.3 + 0.4 * Math.sin(t * 2 + i)} />)}
			<g transform={`translate(540,780) scale(${0.6 + 0.4 * env})`} opacity={env}>
				<rect x={-150} y={-100} width={300} height={200} rx={16} fill="#fbf1e2" />
				<path d={`M-150,-100 L0,${10 - 40 * k(t, 1.2, 1.8)} L150,-100`} fill="#efe0c8" stroke="#d9c5a5" strokeWidth={4} />
				<Heart x={0} y={-6} s={2.2} />
			</g>
		</Svg>
		<Pop t={t} at={0.8} x={540} y={1120} size={64} color="#fff">إذا إنتِ عدچ حچاية</Pop>
		<Pop t={t} at={1.3} x={540} y={1240} size={58} color="#fff" bg="linear-gradient(135deg,#e2647a,#a83a5c)">ارسليها إلي على الخاص</Pop>
		<Pop t={t} at={3.5} x={540} y={440} size={84} font="Aref Ruqaa" color="#ffe2a8">{'يمكن الحچاية الجاية\nتكون حچايتچ إنتِ'}</Pop>
	</AbsoluteFill>);
};

const Z: React.FC = () => {
	const t = useLT();
	return (<AbsoluteFill style={{background: '#000'}}>
		<Pop t={t} at={0.3} x={540} y={840} size={140} font="Aref Ruqaa" color="#fff">النهاية</Pop>
		<Pop t={t} at={0.8} x={540} y={1010} size={54} color="#c9b8d8">مسلسل «الاتصال الأخير»</Pop>
		<Pop t={t} at={1.3} x={540} y={1130} size={46} color="#e2a3b8">تابعوني لحكايات جاية 🤍</Pop>
	</AbsoluteFill>);
};

const CAPS0: [number, number, string][] = [
	[0.0, 2.95, 'بالحلقة اللي فاتت، أم ريم لگت الرسالة'], [2.95, 5.7, 'وانكشف السر اللي شالته ست سنين'],
	[5.74, 9.1, 'گعدت ريم بنص الصالة وراسها بالگاع'], [9.16, 11.65, 'حلفت لهم إنه ما أكو شي بيناتهم'], [11.65, 14.4, 'هو رفضها… وهاي كل القصة'],
	[14.44, 17.15, 'أبوها ما حچى… وصدگوني'], [17.15, 20.1, 'سكوته چان أصعب من أي صراخ'],
	[20.15, 22.9, 'وبعد لحظة طويلة، گال جملة وحدة:'], [22.9, 24.85, 'ليش ما جيتي حچيتي ويّانا؟'],
	[24.88, 28.4, 'أمها حضنتها وگالت: سامحناچ يا بنتي'], [28.4, 30.0, 'وفعلاً سامحوها'], [30.05, 32.6, 'بس الثقة ما رجعت مثل قبل'],
	[32.62, 35.35, 'صارت أمها تباوع لموبايلها كل ما يرن'], [35.35, 38.35, 'وأخوها يسألها: وين رايحة؟ وويّا منو؟'],
	[38.38, 41.1, 'وريم حسّت نفسها متّهمة طول الوقت'], [41.1, 44.5, 'وكل ما تكبر وتحلى، الشك يكبر ويّاها'],
	[44.56, 47.25, 'بعمر تسعطعش، إجا واحد يخطبها'], [47.3, 50.8, 'صديقتها گالت لها: لا توافقين بس حتى تهربين'],
	[50.84, 52.5, 'بس ريم چانت تعبانة'], [52.5, 56.2, 'رادت تطلع من الشك وتبدي من جديد… ووافقت'],
	[56.22, 58.7, 'وهنا إجت المفاجأة'], [58.7, 61.3, 'زوجها طلع أحسن شي صار بحياتها'], [61.36, 64.9, 'مدلّلها ومخلّيها بعيونه، واللي تريده يسوّيه'],
	[64.96, 68.0, 'ولأول مرة من سنين، ضحكت من قلبها'], [68.06, 71.4, 'وتگول ريم: الحب اللي شلته وآني طفلة'], [71.44, 74.4, 'كلّفني ثقة أهلي… والثقة صعبة ترجع'],
	[74.46, 77.45, 'الحب الحقيقي ما يجي بالسر ولا بالخوف'], [77.48, 80.8, 'يجي بوقته، وبالحلال، ويّا شخص يصونچ'],
	[80.82, 84.45, 'ورسالتها لكل بنت: ما أكو حب قبل الزواج'], [84.5, 89.0, 'وإذا قلبچ شايل شي، احچي ويّا أمچ قبل ما يكبر بالظلام'],
	[89.04, 92.4, 'وإذا إنتِ عدچ حچاية، ارسليها إلي على الخاص'], [92.44, 96.35, 'لأن يمكن الحچاية الجاية تكون حچايتچ إنتِ'],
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
	[A, 0, 5.74], [B, 5.74, 14.44], [D, 14.44, M(20.15)], [E, M(20.15), M(24.88)], [F, M(24.88), M(30.05)], [G, M(30.05), M(38.38)],
	[H, M(38.38), M(44.56)], [I, M(44.56), M(50.84)], [J, M(50.84), M(56.22)], [K, M(56.22), M(64.96)], [Lf, M(64.96), M(68.06)],
	[Mq, M(68.06), M(80.82)], [Nm, M(80.82), M(89.04)], [O, M(89.04), M(96.4)], [Z, M(96.4), 104.4],
];
export const LastCallEP03: React.FC = () => {
	useFonts();
	const f = useCurrentFrame();
	return (<AbsoluteFill style={{background: '#000'}}>
		{SC.map(([Comp, a, b], i) => {
			const from = S_(a), dur = S_(b) - S_(a);
			const op = i === 0 || i === SC.length - 1 ? 1 : Math.min(1, (f - from + 1) / 9);
			return <Sequence key={i} from={from} durationInFrames={dur + (i < SC.length - 2 ? 9 : 0)}><AbsoluteFill style={{opacity: op}}><Comp /></AbsoluteFill></Sequence>;
		})}
		<Grain o={0.08} />
		<Captions />
	</AbsoluteFill>);
};
