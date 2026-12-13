// New scenes for the long YouTube cut of «الاتصال الأخير» (drawn in the vertical 1080×1920 space; the film
// shows them through the wide window x≈-915…1995, y≈132…1768). Character lines that have no recording appear on screen.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, blink as blinkFn, rnd} from '../kit';
import {Person} from './Person';
import {Bedroom, Bike, Book, Cam, Courtyard, Pop, Rain, SkyDefs, Svg} from './LastCallEP01';
import {Heart, LivingRoom, Vignette} from './LastCallEP03';

/* wide dialogue line: spans the 16:9 window instead of the vertical column */
const Say: React.FC<{t: number; a: number; b: number; who: string; y?: number; size?: number; col?: string; children: React.ReactNode}> = ({t, a, b, who, y = 300, size = 60, col = '#ffe3ee', children}) => {
	const op = k(t, a, a + 0.3) * (1 - k(t, b - 0.25, b));
	if (op <= 0) return null;
	return (<div dir="rtl" style={{position: 'absolute', top: y, left: -660, width: 2400, display: 'flex', justifyContent: 'center', opacity: op, transform: `translateY(${(1 - op) * 10}px)`}}>
		<div style={{maxWidth: 2000, textAlign: 'center', fontFamily: 'Tajawal', color: col, background: 'rgba(12,10,24,0.5)', padding: '18px 44px 26px', borderRadius: 36}}>
			<div style={{fontSize: 44, fontWeight: 700, opacity: 0.75, marginBottom: 8}}>{who}</div>
			<div style={{fontSize: size * 1.3, fontWeight: 700, lineHeight: 1.35, textShadow: '0 4px 24px rgba(0,0,0,0.75)'}}>«{children}»</div>
		</div>
	</div>);
};

const useLT = () => useCurrentFrame() / FPS;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const k = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const bl = (t: number, seed = 0) => 1 - blinkFn(t, seed);
const BIG = {x: -1700, y: -800, width: 4500, height: 3400};

/* ---------- Iraqi house exterior: night (rain, one lit window) or morning ---------- */
const HouseExt: React.FC<{t: number; day?: number}> = ({t, day = 0}) => {
	const sky = day ? '#f3c79a' : '#141a35';
	return (<g>
		<defs><linearGradient id="hx_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={day ? '#8fb4d8' : '#0b0f24'} /><stop offset="1" stopColor={sky} /></linearGradient></defs>
		<rect {...BIG} fill="url(#hx_sky)" />
		{!day && Array.from({length: 40}).map((_, i) => <circle key={i} cx={-900 + rnd(i, 1) * 2900} cy={150 + rnd(i, 2) * 500} r={1.5 + rnd(i, 3) * 2} fill="#fff" opacity={0.3 + 0.4 * rnd(i, 4)} />)}
		<circle cx={day ? 1500 : 1450} cy={day ? 420 : 330} r={day ? 110 : 70} fill={day ? '#fff2c8' : '#f4efd8'} opacity={day ? 0.95 : 0.9} />
		{/* neighbours */}
		{[[-900, 760, 520, '#2b3150', '#d9b991'], [1500, 820, 560, '#262c48', '#d6b48a']].map(([x, y, w, n, d], i) => <g key={i}><rect x={x as number} y={y as number} width={w as number} height={1300 - (y as number)} fill={(day ? d : n) as string} />{[0, 1, 2].map((j) => <rect key={j} x={(x as number) + 60 + j * 150} y={(y as number) + 90} width={80} height={110} fill={day ? '#8fb4c9' : j === 1 ? '#f6c977' : '#151a30'} opacity={0.9} />)}</g>)}
		{/* the house */}
		<rect x={-150} y={520} width={1380} height={780} fill={day ? '#e6caa0' : '#3a3f5e'} />
		<rect x={-170} y={500} width={1420} height={40} fill={day ? '#c9a77a' : '#2e3350'} />
		{Array.from({length: 18}).map((_, i) => <rect key={i} x={-150 + i * 80} y={468} width={40} height={36} fill={day ? '#c9a77a' : '#2e3350'} />)}
		<rect x={-150} y={890} width={1380} height={18} fill={day ? '#d2b184' : '#30354f'} />
		{/* windows: upstairs right one is Reem's */}
		{[[40, 610], [330, 610], [760, 610]].map(([x, y], i) => {const lit = !day && i === 2; return (<g key={i}><rect x={x} y={y} width={190} height={210} fill={lit ? '#ffd27a' : day ? '#9ec2d6' : '#1b2038'} /><rect x={x} y={y} width={190} height={210} fill="none" stroke={day ? '#8b6b4b' : '#23283f'} strokeWidth={12} /><line x1={x + 95} y1={y} x2={x + 95} y2={y + 210} stroke={day ? '#8b6b4b' : '#23283f'} strokeWidth={8} />{lit && <rect x={x - 60} y={y - 40} width={310} height={290} fill="#ffd27a" opacity={0.12 + 0.03 * Math.sin(t * 3)} />}</g>);})}
		<rect x={420} y={1000} width={240} height={300} rx={10} fill={day ? '#7b5638' : '#2a2238'} /><circle cx={620} cy={1150} r={9} fill="#d9b25a" />
		{[[80, 1020], [800, 1020]].map(([x, y], i) => <rect key={i} x={x} y={y} width={200} height={160} fill={day ? '#9ec2d6' : '#1b2038'} stroke={day ? '#8b6b4b' : '#23283f'} strokeWidth={10} />)}
		{/* palm + street lamp */}
		<path d="M-520,1300 Q-500,900 -470,640" stroke={day ? '#7a5a3a' : '#2a2433'} strokeWidth={36} fill="none" />
		{[-60, -20, 20, 60, 100, 140].map((a, i) => <path key={i} d={`M-470,640 q${Math.cos((a - 90) * Math.PI / 180) * 180},${Math.sin((a - 90) * Math.PI / 180) * 120 + 60} ${Math.cos((a - 90) * Math.PI / 180) * 300},${Math.sin((a - 90) * Math.PI / 180) * 160 + 160}`} stroke={day ? '#5e8a4a' : '#1f3328'} strokeWidth={26} fill="none" strokeLinecap="round" />)}
		<rect x={1400} y={760} width={16} height={540} fill={day ? '#5a5a62' : '#22222c'} /><rect x={1360} y={740} width={96} height={30} rx={10} fill={day ? '#5a5a62' : '#22222c'} />
		{!day && <><ellipse cx={1408} cy={790} rx={180} ry={60} fill="#ffd9a0" opacity={0.18} /><path d="M1370,770 L1250,1300 L1570,1300 L1450,770 Z" fill="#ffd9a0" opacity={0.07} /></>}
		{/* street */}
		<rect x={-1700} y={1300} width={4500} height={1400} fill={day ? '#b9ab98' : '#1d2033'} />
		<rect x={-1700} y={1300} width={4500} height={24} fill={day ? '#a3947e' : '#2a2e46'} />
		{!day && [[870, 1500, '#ffd27a'], [1408, 1480, '#ffd9a0']].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={70} ry={200} fill={c as string} opacity={0.12} />)}
		{!day && <Rain t={t} x0={-1000} y0={0} w={3100} h={1800} n={170} op={0.5} />}
	</g>);
};

export const E1: React.FC = () => { // opening establishing shot + title
	const t = useLT();
	return (<AbsoluteFill><Svg bg="#0b0f24"><SkyDefs /><Cam fx={L(540, 850, k(t, 0, 8))} fy={L(950, 740, k(t, 0, 8))} z={L(1, 1.6, k(t, 0, 8))}><HouseExt t={t} /></Cam><Vignette o={0.6} /></Svg>
		<Pop t={t} at={1.2} out={7.2} x={540} y={520} size={130} font="Aref Ruqaa" color="#fff">الاتصال الأخير</Pop>
		<Pop t={t} at={2.2} out={7.2} x={540} y={640} size={44} color="#c9b8d8">فيلم قصير · قصة حقيقية</Pop>
	</AbsoluteFill>);
};
export const E4: React.FC = () => { // next morning, the same house
	const t = useLT();
	return (<AbsoluteFill><Svg bg="#8fb4d8"><SkyDefs /><Cam fx={540} fy={940} z={L(1.05, 1.0, k(t, 0, 6))}><HouseExt t={t} day={1} /></Cam><rect {...BIG} fill="#20304a" opacity={0.25} /><Vignette o={0.45} /></Svg></AbsoluteFill>);
};

export const X1: React.FC = () => { // whisper
	const t = useLT();
	const tr = Math.sin(t * 28) * 2 * (1 - k(t, 6, 8));
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560 + tr} fy={1010} z={L(1.7, 2.1, k(t, 0, 8))}>
		<Bedroom t={t} />
		<Person id="x1r" who="reem18" x={560} y={1640} armL={[14, -112]} phone="L" look={[0, 0.9]} blink={bl(t, 3) * 0.8} brows={-1} mouth="flat" tilt={-2} />
		<ellipse cx={600} cy={1120} rx={140} ry={110} fill="#bfe0ff" opacity={0.12 + 0.04 * Math.sin(t * 4)} />
	</Cam><Vignette o={0.7} /></Svg>
		<Say t={t} a={1.0} b={7.6} who="داخلي" col="#dfe6ff" y={300} size={62}>ست سنين وآني ساكتة… الليلة لازم أحچي</Say>
	</AbsoluteFill>);
};

export const E2: React.FC = () => { // the gathering: courtyard full of guests (wide)
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={L(500, 600, k(t, 0, 6))} fy={1050} z={0.95}>
		<Courtyard t={t} />
		<Person id="e2a" who="abu" x={-420} y={1640} s={0.9} look={[1, 0]} blink={bl(t, 1)} mouth={Math.sin(t * 3) > 0 ? 'talk' : 'smile'} talk={t} />
		<Person id="e2z" who="zaid" x={-200} y={1650} s={0.9} look={[-1, 0]} blink={bl(t, 2)} mouth="smile" />
		<Person id="e2u" who="um" x={1250} y={1640} s={0.88} look={[-1, 0]} blink={bl(t, 3)} mouth="smile" armL={[14, -112]} />
		<Person id="e2b" who="brother" x={1480} y={1650} s={0.9} look={[-1, 0]} blink={bl(t, 4)} mouth="talk" talk={t * 0.8} />
		<Person id="e2r" who="reem12" x={L(200, 520, k(t, 0.5, 4))} y={1660} s={0.95} look={[1, 0.3]} blink={bl(t, 5)} mouth="sad" armR={[30, -50]} />
		<Bike x={L(330, 650, k(t, 0.5, 4))} y={1660} s={0.95} broken={1} />
	</Cam><Vignette o={0.35} /></Svg>
		<Pop t={t} at={0.6} out={5.4} x={540} y={300} size={52} color="#fff" bg="rgba(40,30,20,0.45)">ريم · 12 سنة</Pop>
	</AbsoluteFill>);
};

export const X2: React.FC = () => { // "يلا، هسه يمشي أسرع منچ!" — Zaid speaks to a child, hands the bike back, returns to her father
	const t = useLT();
	const turn = k(t, 5.4, 6.2);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1100} z={1.25}>
		<Courtyard t={t} />
		<Bike x={540} y={1660} s={1.0} fixed={1} />
		<Person id="x2z" who="zaid" x={L(800, 980, turn)} y={1650} look={[turn > 0.5 ? 1 : -1, 0.3]} blink={bl(t, 2)} mouth={t > 1.2 && t < 4.6 ? 'talk' : 'smile'} talk={t} armR={[turn > 0.5 ? 0 : 25, turn > 0.5 ? 0 : -50]} />
		<Person id="x2a" who="abu" x={1350} y={1640} s={0.95} look={[-1, 0]} blink={bl(t, 1)} mouth="smile" />
		<Person id="x2r" who="reem12" x={250} y={1660} s={1.0} look={[1, -0.2]} blink={bl(t, 5)} mouth={t > 4 ? 'grin' : 'o'} sparkle={k(t, 3, 4) * 0.6} armL={[35, -40]} armR={[35, -40]} />
	</Cam><Vignette o={0.35} /></Svg>
		<Say t={t} a={1.2} b={5.0} who="زيد" col="#dbeeff" y={300} size={66}>يلا، هسه يمشي أسرع منچ!</Say>
	</AbsoluteFill>);
};

const Cake: React.FC<{n: number; t: number}> = ({n, t}) => (<g>
	<ellipse cx={0} cy={120} rx={330} ry={46} fill="#e9e1d6" />
	<rect x={-260} y={-40} width={520} height={160} rx={30} fill="#f2c6d2" /><rect x={-260} y={-40} width={520} height={44} rx={22} fill="#fbeef2" />
	{Array.from({length: n}).map((_, i) => {const x = -230 + (i + 0.5) * (460 / n); return (<g key={i}><rect x={x - 7} y={-120} width={14} height={80} fill={['#8fb4d8', '#f1c94e', '#9ed2a8', '#e2647a'][i % 4]} />
		<ellipse cx={x} cy={-138 + Math.sin(t * 9 + i) * 2} rx={9} ry={18} fill="#ffcf6a" /><circle cx={x} cy={-138} r={40} fill="#ffcf6a" opacity={0.12} /></g>);})}
</g>);
export const X3: React.FC = () => { // the years: 13 → 17 candles, notebook pages, «كبرت… والسر كبر وياي»
	const t = useLT();
	const n = Math.min(17, 13 + Math.floor(t / 1.6));
	return (<AbsoluteFill><Svg bg="#1a1424"><SkyDefs />
		<circle cx={540} cy={1050} r={900} fill="#ffb86a" opacity={0.12} />
		<g transform={`translate(-260,1000) scale(0.9) rotate(-6)`}><Book t={t * 2} glow={0.6} /></g>
		<g transform="translate(1300,1250) scale(1.15)"><Cake n={n} t={t} /></g>
		<g opacity={1 - k(t, 5, 7)}><Person id="x3a" who="reem12" x={540} y={1700} s={1.0} blink={bl(t, 1)} mouth="smile" look={[0.4, 0]} /></g>
		<g opacity={k(t, 5, 7)}><Person id="x3b" who="reemUni" x={540} y={1700} s={1.0} blink={bl(t, 1)} mouth="flat" look={[0.4, 0.4]} /></g>
		<Vignette o={0.65} />
	</Svg>
		<div style={{position: 'absolute', top: 260, width: 1080, textAlign: 'center', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 150, color: '#ffe2a8', textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>{n}</div>
		<Say t={t} a={7.4} b={11.8} who="داخلي" col="#ffe9d0" y={1250} size={62}>كبرت… والسر كبر ويّاي</Say>
	</AbsoluteFill>);
};

export const X4: React.FC = () => { // Sara ↔ Reem at university
	const t = useLT();
	const sara = t < 6.1;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={540} fy={1150} z={1.3}>
		<rect {...BIG} fill="#cfe6e0" /><rect x={-1700} y={1200} width={4500} height={1200} fill="#b8c9a4" />
		{[[-760, 480, 420], [-160, 560, 300], [780, 470, 460], [1380, 540, 380]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={760 - (y - 470)} fill="#d6c2a0" />{Array.from({length: 6}).map((_, j) => <rect key={j} x={x + 30 + (j % 3) * (w / 3.4)} y={y + 40 + Math.floor(j / 3) * 150} width={w / 5} height={90} fill="#8fb4c9" />)}</g>)}
		{[-420, 1180].map((x) => <g key={x}><rect x={x - 14} y={980} width={28} height={240} fill="#7a5a3a" /><circle cx={x} cy={940} r={110} fill="#6fae5c" /></g>)}
		<Person id="x4s" who="sara" x={760} y={1640} talk={sara ? t : 0} mouth={sara ? 'talk' : 'flat'} brows={sara ? -1 : -0.4} look={[-1, 0]} blink={bl(t, 6)} armR={sara ? [40, -70] : [0, 0]} />
		<Person id="x4r" who="reemUni" x={330} y={1640} talk={!sara ? t : 0} mouth={!sara ? 'talk' : 'flat'} look={[1, sara ? 0.5 : 0]} blink={bl(t, 3)} brows={sara ? -0.6 : 0.6} />
	</Cam><Vignette o={0.4} /></Svg>
		<Say t={t} a={0.4} b={6.0} who="سارة" col="#e6f2d8" y={280} size={58}>هذا أكبر منچ بأربعطعش سنة! وأهلچ إذا عرفوا؟</Say>
		<Say t={t} a={6.3} b={11.9} who="ريم" col="#ffe3ee" y={280} size={54}>إذا ما حچيت، راح أبقى طول عمري أگول: لو حچيت شنو چان صار؟</Say>
	</AbsoluteFill>);
};

/* glass cup on the living-room table */
export const Cup: React.FC<{crack?: number; fresh?: boolean; steam?: number; t?: number}> = ({crack = 0, fresh, steam = 0, t = 0}) => (<g>
	<ellipse cx={0} cy={118} rx={110} ry={18} fill="#000" opacity={0.18} />
	<path d="M-80,-110 L80,-110 L64,110 L-64,110 Z" fill={fresh ? '#f6efe4' : '#e3ecf2'} opacity={0.75} stroke="#ffffff" strokeWidth={4} />
	<path d="M-74,-30 L74,-30 L64,110 L-64,110 Z" fill={fresh ? '#b5582e' : '#c98a5a'} opacity={fresh ? 0.85 : 0.55} />
	<path d="M-64,-100 L-54,100" stroke="#fff" strokeWidth={8} opacity={0.5} />
	{crack > 0 && <path d={`M10,-110 L-6,-60 L18,-20 L-10,${-20 + 60 * crack} L14,${10 + 80 * crack}`} stroke="#2b3140" strokeWidth={4} fill="none" strokeDasharray={400} strokeDashoffset={400 * (1 - crack)} />}
	{crack > 0.5 && <path d={`M18,-20 L50,${-20 + 40 * crack} M-6,-60 L-40,-40`} stroke="#2b3140" strokeWidth={3} fill="none" opacity={(crack - 0.5) * 2} />}
	{steam > 0 && [-30, 0, 30].map((x, i) => <path key={i} d={`M${x},-130 q20,-40 0,-80 q-20,-40 0,-80`} stroke="#fff" strokeWidth={8} fill="none" opacity={steam * (0.25 + 0.15 * Math.sin(t * 2 + i))} transform={`translate(0,${-((t * 30 + i * 20) % 30)})`} />)}
</g>);
const Table: React.FC = () => (<g><rect x={-420} y={-20} width={840} height={40} rx={10} fill="#7a4e32" /><rect x={-380} y={20} width={30} height={260} fill="#5f3a24" /><rect x={350} y={20} width={30} height={260} fill="#5f3a24" /></g>);

export const X6: React.FC = () => { // father at the door: «…بس» — the cup cracks
	const t = useLT();
	const close = t > 4.2;
	return (<AbsoluteFill><Svg><SkyDefs />
		{!close ? <Cam fx={560} fy={1080} z={1.3}>
			<LivingRoom t={t} />
			<rect x={1240} y={540} width={300} height={700} fill="#3b3242" /><rect x={1228} y={528} width={324} height={712} fill="none" stroke="#6e5240" strokeWidth={18} />
			<Person id="x6a" who="abu" x={1390} y={1660} s={0.95} look={[-1, 0.5]} blink={bl(t, 1) * 0.7} brows={-0.8} mouth={t > 1.2 && t < 2.6 ? 'talk' : 'flat'} talk={t} />
			<Person id="x6u" who="um" x={330} y={1660} s={0.95} look={[1, 0]} blink={bl(t, 2)} brows={-0.8} mouth="sad" armL={[90, 90]} armsFront tilt={6} />
			<Person id="x6r" who="reem18" x={480} y={1650} look={[1, 0.3]} blink={bl(t, 3)} brows={-1} mouth="sad" tilt={-6} tears={0.5 + ((t * 1.1) % 1)} />
			<g transform="translate(860,1400)"><Table /><g transform="translate(0,-130) scale(0.6)"><Cup /></g></g>
		</Cam> : <g>
			<rect {...BIG} fill="#2b2a30" /><circle cx={540} cy={950} r={600} fill="#4a4752" opacity={0.6} />
			<g transform="translate(540,1250)"><g transform="scale(2.2)"><Table /></g><g transform="translate(0,-300) scale(2.4)"><Cup crack={k(t, 5.0, 7.0)} /></g></g>
		</g>}
		<rect {...BIG} fill="#7d838c" opacity={0.18} style={{mixBlendMode: 'multiply'}} /><Vignette o={0.6} />
	</Svg>
		<Say t={t} a={1.1} b={4.1} who="أبو ريم" col="#e8e4dc" y={300} size={84}>…بس</Say>
	</AbsoluteFill>);
};

export const X7: React.FC = () => { // mom by the window: «قلبي ما يرتاح…» (a knock — another suitor)
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={720} fy={1060} z={1.7}>
		<LivingRoom t={t} clock={false} />
		<Person id="x7u" who="um" x={780} y={1660} look={[0.8, -0.2]} blink={bl(t, 2) * 0.7} brows={-1} mouth={t > 1.5 && t < 4.5 ? 'talk' : 'sad'} talk={t * 0.6} armL={[-24, -153]} tilt={3} />
		<g transform="translate(980,1420)"><Table /><g transform="translate(0,-130) scale(0.6)"><Cup crack={1} /></g></g>
	</Cam><Vignette o={0.55} /></Svg>
		<Say t={t} a={1.4} b={6.8} who="أم ريم" col="#ffd2d2" y={300} size={70}>قلبي ما يرتاح…</Say>
	</AbsoluteFill>);
};

export const X8: React.FC = () => { // «أريد أطلع من هالشك» — folds «البطل» and shuts the drawer
	const t = useLT();
	const fold = k(t, 4.2, 6.4), shut = k(t, 6.8, 8.4);
	return (<AbsoluteFill><Svg bg="#2a2433"><SkyDefs />
		<rect {...BIG} fill="#3a2f3e" /><circle cx={540} cy={900} r={700} fill="#ffcf8a" opacity={0.12} />
		{/* desk + drawer */}
		<rect x={-500} y={1230} width={2080} height={40} fill="#6b4a36" /><rect x={-500} y={1270} width={2080} height={600} fill="#55392a" />
		<g transform={`translate(${L(330, 330, shut)},${L(1300, 1300, shut)})`}><rect x={0} y={0} width={420} height={L(280, 60, shut)} fill="#7a543c" stroke="#3f2a1e" strokeWidth={8} /><rect x={170} y={L(110, 18, shut)} width={80} height={18} rx={9} fill="#d9b25a" /></g>
		{/* paper with the knight */}
		<g transform={`translate(${L(540, 540, fold)},${L(900, L(1000, 1380, shut), fold)}) scale(${L(1, 0.35, fold)},${L(1, 0.5, fold)})`} opacity={1 - shut * 0.9}>
			<rect x={-260} y={-330} width={520} height={660} fill="#fbf5e8" stroke="#d6c7aa" strokeWidth={6} />
			<g stroke="#4a5a8a" strokeWidth={6} fill="none" strokeLinecap="round"><circle cx={0} cy={-150} r={50} /><path d="M0,-100 L0,90 M0,-40 L-80,20 M0,-40 L90,-120 M0,90 L-60,220 M0,90 L60,220" /><path d="M90,-120 L120,-260" strokeWidth={8} /><path d="M-40,-190 L0,-230 L40,-190" /></g>
			<text x={0} y={290} textAnchor="middle" fontFamily="Aref Ruqaa" fontWeight={700} fontSize={70} fill="#c2547a">البطل</text>
		</g>
		{/* her hands */}
		<g opacity={1 - shut}><ellipse cx={L(250, 380, fold)} cy={L(1180, 1050, fold)} rx={50} ry={34} fill="#f6d6bc" /><ellipse cx={L(830, 700, fold)} cy={L(1180, 1050, fold)} rx={50} ry={34} fill="#f6d6bc" /></g>
		<Vignette o={0.6} />
	</Svg>
		<Say t={t} a={0.5} b={4.2} who="ريم" col="#ffe3ee" y={300} size={70}>أريد أطلع من هالشك</Say>
	</AbsoluteFill>);
};

const Tray: React.FC = () => (<g><ellipse cx={0} cy={0} rx={110} ry={26} fill="#d9b25a" />
	{[-60, -20, 20].map((x, i) => <g key={i} transform={`translate(${x},-24)`}><path d="M-12,-26 L12,-26 L8,18 L-8,18 Z" fill="#f4e9da" opacity={0.9} /><rect x={-10} y={-8} width={20} height={24} fill="#b5582e" opacity={0.85} /></g>)}
	<g transform="translate(66,-18)"><path d="M-30,10 L30,10 L22,-14 L-22,-14 Z" fill="#f2c6d2" /><rect x={-22} y={-22} width={44} height={10} fill="#fbeef2" /></g></g>);
export const X9: React.FC = () => { // Haidar: «ما أدري شتحبين، فجبت كلشي» → golden montage with the new cup
	const t = useLT();
	const shot2 = t > 8;
	return (<AbsoluteFill><Svg><SkyDefs />
		{!shot2 ? <Cam fx={600} fy={1060} z={1.45}>
			<LivingRoom t={t} warm={1} clock={false} />
			<g transform="translate(560,1420)"><Table />
				{[[-300, -60, '#f2c6d2'], [-150, -50, '#f7e0a8'], [180, -50, '#d9a65a'], [300, -55, '#f2c6d2']].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={-10} rx={70} ry={14} fill="#fff" /><circle cx={x as number} cy={(y as number) + 10} r={34} fill={c as string} /></g>)}
				<g transform="translate(0,-110) scale(0.55)"><Cup fresh steam={1} t={t} /></g></g>
			<Person id="x9h" who="haidar" x={850} y={1660} look={[-1, 0]} blink={bl(t, 11)} mouth={t > 1 && t < 5.4 ? 'talk' : 'grin'} talk={t} armR={[14, -112]} itemR={<g transform="translate(-10,-20)"><Tray /></g>} tilt={-3} />
			<Person id="x9r" who="reem19" x={330} y={1650} look={[1, -0.2]} blink={t > 5.6 && t < 7.4 ? 1 : bl(t, 3)} mouth={t > 5.6 ? 'grin' : 'o'} sparkle={k(t, 5.6, 6.4)} armL={[-24, -153]} />
		</Cam> : <Cam fx={540} fy={1000} z={L(1.2, 1.4, k(t, 8, 14))}>
			<LivingRoom t={t} warm={1} clock={false} />
			<circle cx={900} cy={700} r={500} fill="#ffe2a0" opacity={0.25} />
			<g transform="translate(540,1300)"><g transform="scale(1.4)"><Table /></g><g transform="translate(0,-210) scale(1.5)"><Cup fresh steam={1} t={t} /></g></g>
			{Array.from({length: 6}).map((_, i) => <Heart key={i} x={540 + (rnd(i, 4) - 0.5) * 700} y={900 - ((t * 60 + i * 80) % 420)} s={1 + rnd(i, 5)} o={0.5 * k(t, 9, 10)} />)}
		</Cam>}
		<Vignette o={0.35} />
	</Svg>
		<Say t={t} a={1.0} b={5.5} who="حيدر" col="#fff1d6" y={300} size={62}>ما أدري شتحبين… فجبت كلشي</Say>
		<Pop t={t} at={9} out={13.6} x={540} y={420} size={70} font="Aref Ruqaa" color="#7a2238" shadow={false}>كوب جديد… وبداية جديدة</Pop>
	</AbsoluteFill>);
};

export const X10: React.FC = () => { // conclusion: Reem by the window, warm light, talking to camera (40 s)
	const t = useLT();
	const LINES: [number, number, string][] = [
		[1.0, 13.2, 'چنت أفكر الحب اللي بقلبي من وآني صغيرة هو كلشي… بس هو كلّفني ثقة أهلي، والثقة صعبة ترجع'],
		[14.0, 26.2, 'الحب الحقيقي ما يجي بالسر ولا بالخوف… يجي بوقته، وبالحلال، ويّا شخص يصونچ'],
		[27.0, 39.4, 'لكل بنية: ماكو حب قبل الزواج. وإذا قلبچ شايل شي… احچي ويّا أمچ قبل ما يكبر بالظلام'],
	];
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={L(620, 580, k(t, 0, 40))} fy={L(1020, 990, k(t, 0, 40))} z={L(1.6, 2.1, k(t, 0, 40))}>
		<LivingRoom t={t} warm={1} clock={false} />
		<circle cx={820} cy={680} r={520} fill="#ffe2a0" opacity={0.3} />
		<Person id="x10" who="reem19" x={600} y={1650} look={[0, 0]} blink={bl(t, 3)} mouth={LINES.some(([a, b]) => t > a && t < b) ? 'talk' : 'smile'} talk={t * 0.55} brows={0.1} tilt={Math.sin(t * 0.4) * 2} />
	</Cam><Vignette o={0.4} /></Svg>
		{LINES.map(([a, b, s], i) => <Say key={i} t={t} a={a} b={b} who="ريم" col="#fffaf0" y={230} size={62}>{s}</Say>)}
	</AbsoluteFill>);
};

export const X11: React.FC = () => { // the old cracked cup on the shelf, the new one in the light
	const t = useLT();
	return (<AbsoluteFill><Svg bg="#f3d7a8"><SkyDefs />
		<rect {...BIG} fill="#f0d2a0" /><circle cx={980} cy={600} r={700} fill="#fff4c8" opacity={0.5} />
		<rect x={-1700} y={1240} width={4500} height={1200} fill="#c9925e" />
		<g transform="translate(160,1150) scale(1.2)" opacity={0.6}><Cup crack={1} /></g>
		<g transform={`translate(760,1130) scale(${L(1.6, 1.75, k(t, 0, 6))})`}><Cup fresh steam={1} t={t} /></g>
		<Vignette o={0.3} />
	</Svg></AbsoluteFill>);
};
