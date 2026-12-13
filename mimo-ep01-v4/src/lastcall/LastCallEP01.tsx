// «الاتصال الأخير» — الحلقة 1: «السر». Driven by Hind's narration (public/audio/LastCall_EP01.wav, 72.6 s).
import React, {useState} from 'react';
import {AbsoluteFill, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {FPS, blink as blinkFn, ez, rnd} from '../kit';
import {Person, PersonProps} from './Person';

export const LC1_FRAMES = 2280; // 76 s
const S_ = (s: number) => Math.round(s * FPS);
const useLT = () => useCurrentFrame() / FPS;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const k = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};
const bl = (t: number, seed = 0) => 1 - blinkFn(t, seed);

const FONTS = [
	['Aref Ruqaa', 'fonts/aref-ruqaa-arabic-700-normal.woff2', '700'],
	['Tajawal', 'fonts/tajawal-arabic-700-normal.woff2', '700'],
	['Tajawal', 'fonts/tajawal-arabic-400-normal.woff2', '400'],
];
export const useFonts = () => {
	const [handle] = useState(() => delayRender('fonts'));
	React.useEffect(() => {
		Promise.all(FONTS.map(([fam, src, w]) => {const f = new FontFace(fam, `url(${staticFile(src)})`, {weight: w}); return f.load().then((ff) => {document.fonts.add(ff);});}))
			.then(() => continueRender(handle)).catch(() => continueRender(handle));
	}, [handle]);
};

/* ---------- camera + text helpers ---------- */
export const Cam: React.FC<{fx: number; fy: number; z: number; children: React.ReactNode; rot?: number}> = ({fx, fy, z, rot = 0, children}) => (
	<g transform={`translate(540,960) rotate(${rot}) scale(${z}) translate(${-fx},${-fy})`}>{children}</g>
);
export const WideCtx = React.createContext(false);
export const FRB = {x: -1050, y: 80, width: 3180, height: 1760};
export const FR: React.FC<React.SVGProps<SVGRectElement>> = (p) => {const w = React.useContext(WideCtx); return <rect {...(w ? FRB : {x: 0, y: 0, width: 1080, height: 1920})} {...p} />;};
export const Grain: React.FC<{o: number}> = ({o}) => {const w = React.useContext(WideCtx); return <Img src={staticFile('grain.png')} style={{position: 'absolute', left: w ? -1050 : 0, top: w ? 80 : 0, width: w ? 3180 : 1080, height: w ? 1760 : 1920, mixBlendMode: 'multiply', opacity: o}} />;};
export const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#000'}) => {
	const w = React.useContext(WideCtx);
	return (<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', background: w ? undefined : bg, overflow: w ? 'visible' : undefined}}>
		{w && bg !== 'transparent' && <rect x={-1500} y={-600} width={4080} height={3120} fill={bg} />}{children}</svg>);
};
export const Pop: React.FC<{t: number; at: number; out?: number; x: number; y: number; size: number; color?: string; font?: string; children: React.ReactNode; bg?: string; shadow?: boolean}> = ({t, at, out = 99, x, y, size, color = '#fff', font = 'Tajawal', children, bg, shadow = true}) => {
	const a = k(t, at, at + 0.35) * (1 - k(t, out, out + 0.3));
	if (a <= 0) return null;
	const sc = 0.7 + 0.3 * (1 - Math.pow(1 - k(t, at, at + 0.35), 3)) + 0.06 * Math.sin(Math.min(1, (t - at) * 3) * Math.PI);
	return (<div dir="rtl" style={{position: 'absolute', left: x - 500, top: y - size, width: 1000, textAlign: 'center', opacity: a, transform: `scale(${sc})`}}>
		<span style={{fontFamily: font, fontWeight: 700, fontSize: size, color, lineHeight: 1.3, padding: bg ? '10px 34px' : 0, borderRadius: 30, background: bg, textShadow: shadow && !bg ? '0 4px 24px rgba(0,0,0,0.55)' : 'none', whiteSpace: 'pre-line', display: 'inline-block'}}>{children}</span>
	</div>);
};

/* ---------- sets ---------- */
export const Rain: React.FC<{t: number; x0: number; y0: number; w: number; h: number; n?: number; op?: number}> = ({t, x0, y0, w, h, n = 70, op = 0.5}) => (<g opacity={op}>
	{Array.from({length: n}).map((_, i) => {
		const sp = 900 + rnd(i, 2) * 700; const yy = y0 + ((rnd(i, 3) * h + t * sp) % h); const xx = x0 + rnd(i, 1) * w;
		return <line key={i} x1={xx} y1={yy} x2={xx - 6} y2={yy + 40 + rnd(i, 4) * 40} stroke="#cfe0ff" strokeWidth={2.2} strokeLinecap="round" />;
	})}
</g>);

export const Bedroom: React.FC<{t: number; flash?: number}> = ({t, flash = 0}) => (<g>
	<rect x={-1700} y={-400} width={4600} height={3000} fill="#222849" />
	<rect x={-1700} y={1500} width={4600} height={1200} fill="#191d36" />
	<rect x={-1700} y={1490} width={4600} height={14} fill="#2d3358" />
	{/* window */}
	<g>
		<rect x={330} y={300} width={620} height={820} rx={14} fill="#0f1430" />
		<rect x={330} y={300} width={620} height={820} rx={14} fill="url(#nightSky)" />
		{Array.from({length: 22}).map((_, i) => <rect key={i} x={360 + rnd(i, 7) * 560} y={820 + rnd(i, 8) * 260} width={10 + rnd(i, 9) * 14} height={8} fill="#f5c76a" opacity={0.25 + 0.25 * rnd(i, 5)} />)}
		<path d="M330,980 L400,930 L470,960 L540,900 L620,950 L700,890 L790,940 L870,910 L950,960 L950,1120 L330,1120 Z" fill="#141a3a" />
		<Rain t={t} x0={340} y0={300} w={600} h={820} n={80} op={0.55} />
		{Array.from({length: 14}).map((_, i) => {const yy = 320 + ((rnd(i, 11) * 760 + t * (40 + rnd(i, 12) * 60)) % 780); return <ellipse key={i} cx={350 + rnd(i, 13) * 580} cy={yy} rx={5} ry={8} fill="#bcd4ff" opacity={0.5} />;})}
		<rect x={330} y={300} width={620} height={820} rx={14} fill="#fff" opacity={flash * 0.6} />
		<rect x={630} y={300} width={18} height={820} fill="#3a4170" />
		<rect x={330} y={700} width={620} height={18} fill="#3a4170" />
		<rect x={318} y={288} width={644} height={844} rx={20} fill="none" stroke="#4a5285" strokeWidth={24} />
		<rect x={300} y={1124} width={680} height={30} rx={8} fill="#4a5285" />
	</g>
	{/* curtains */}
	<path d={`M250,250 Q${300 + Math.sin(t) * 6},700 260,1180 L350,1180 Q${330 + Math.sin(t * 0.9) * 6},700 360,250 Z`} fill="#7c6aa8" />
	<path d={`M930,250 Q${940 + Math.sin(t * 1.1) * 6},700 930,1180 L1030,1180 Q${990 + Math.sin(t) * 6},700 1040,250 Z`} fill="#6b5a96" />
	<rect x={220} y={236} width={860} height={22} rx={10} fill="#a99a7a" />
	{/* bed + lamp */}
	<rect x={-200} y={1290} width={420} height={260} rx={30} fill="#5d5a8c" />
	<rect x={-200} y={1250} width={420} height={80} rx={30} fill="#e7e2f2" />
	<circle cx={90} cy={1010} r={220} fill="url(#lampGlow)" />
	<rect x={70} y={1040} width={40} height={200} fill="#c9b48f" />
	<path d="M30,1040 L150,1040 L125,960 L55,960 Z" fill="#f3d79a" />
	<rect x={20} y={1240} width={140} height={260} rx={10} fill="#4b3f62" />
</g>);

export const SkyDefs: React.FC = () => (<defs>
	<linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1230" /><stop offset="1" stopColor="#2d3a6e" /></linearGradient>
	<radialGradient id="lampGlow"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd88a" stopOpacity="0" /></radialGradient>
	<linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd0ec" /><stop offset="1" stopColor="#e8f4f6" /></linearGradient>
	<linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a36a" /><stop offset="1" stopColor="#f7d9a8" /></linearGradient>
	<radialGradient id="spot"><stop offset="0" stopColor="#3b4270" /><stop offset="1" stopColor="#0b0d1a" /></radialGradient>
	<radialGradient id="phoneGlow"><stop offset="0" stopColor="#9fd8ff" stopOpacity="0.5" /><stop offset="1" stopColor="#9fd8ff" stopOpacity="0" /></radialGradient>
	<radialGradient id="warmGlow"><stop offset="0" stopColor="#fff0c8" stopOpacity="0.9" /><stop offset="1" stopColor="#fff0c8" stopOpacity="0" /></radialGradient>
</defs>);

export const Courtyard: React.FC<{t: number; dusk?: boolean}> = ({t, dusk}) => (<g>
	<rect x={-1700} y={-600} width={4500} height={1700} fill={dusk ? 'url(#duskSky)' : 'url(#daySky)'} />
	<ellipse cx={850} cy={280} rx={80} ry={80} fill={dusk ? '#ffd27a' : '#fff6cf'} opacity={0.9} />
	{/* palm */}
	<path d="M880,1180 Q860,800 905,520" stroke="#8a6440" strokeWidth={34} fill="none" />
	{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M905,520 q${Math.cos(i * 1.05 + 0.3) * 120},${-60 + Math.sin(i * 1.05) * 60 + Math.sin(t * 1.3 + i) * 6} ${Math.cos(i * 1.05 + 0.3) * 230},${40 + Math.sin(i * 1.05) * 70}`} stroke="#4e8a4a" strokeWidth={30} fill="none" strokeLinecap="round" />)}
	{/* house walls */}
	<rect x={-1700} y={620} width={4500} height={620} fill="#e7cfa6" />
	<rect x={-1700} y={600} width={4500} height={30} fill="#d6b98a" />
	<path d="M120,1240 L120,860 Q220,740 320,860 L320,1240 Z" fill="#6e4a30" />
	<path d="M140,1240 L140,868 Q220,770 300,868 L300,1240 Z" fill="#3d2a1e" />
	{[-380, 520].map((x, i) => <g key={i}><path d={`M${x},1000 L${x},780 Q${x + 70},700 ${x + 140},780 L${x + 140},1000 Z`} fill="#5f7fa0" /><path d={`M${x + 70},700 L${x + 70},1000 M${x},880 L${x + 140},880`} stroke="#d6b98a" strokeWidth={8} /></g>)}
	{/* string lights */}
	<path d="M-400,660 Q300,760 1400,660" stroke="#7a5a3a" strokeWidth={3} fill="none" />
	{Array.from({length: 16}).map((_, i) => {const x = -400 + i * 115; const y = 660 + Math.sin((i / 15) * Math.PI) * 74; return <circle key={i} cx={x} cy={y + 10} r={9} fill={['#ffd36b', '#ff9e7a', '#a8e0ff'][i % 3]} opacity={dusk ? 0.95 : 0.6} />;})}
	{/* floor */}
	<rect x={-1700} y={1240} width={4500} height={1200} fill="#d9b98a" />
	{Array.from({length: 16}).map((_, i) => <line key={i} x1={-800 + i * 180} y1={1240} x2={-1400 + i * 260} y2={2400} stroke="#c9a676" strokeWidth={3} />)}
	{[1330, 1480, 1680, 1950].map((y, i) => <line key={i} x1={-800} y1={y} x2={1900} y2={y} stroke="#c9a676" strokeWidth={3} />)}
	{/* rug + tea */}
	<rect x={560} y={1330} width={420} height={120} rx={10} fill="#9c3b3b" /><rect x={580} y={1345} width={380} height={90} rx={6} fill="none" stroke="#e3b25d" strokeWidth={6} />
	{[620, 700, 780].map((x) => <g key={x}><rect x={x} y={1300} width={18} height={30} rx={4} fill="#d97a3a" opacity={0.8} /><rect x={x - 3} y={1328} width={24} height={6} fill="#c9c3b8" /></g>)}
	{/* plants */}
	{[-300, 1150].map((x) => <g key={x}><path d={`M${x - 40},1240 L${x + 40},1240 L${x + 30},1170 L${x - 30},1170 Z`} fill="#b8643a" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={x + (i - 2) * 22} cy={1130 - Math.abs(i - 2) * -10} rx={20} ry={50} fill="#5c9a52" transform={`rotate(${(i - 2) * 20} ${x + (i - 2) * 22} 1160)`} />)}</g>)}
</g>);

/* bicycle: broken = rear wheel drops & chain hangs */
export const Bike: React.FC<{x: number; y: number; s?: number; broken?: number; fixed?: number}> = ({x, y, s = 1, broken = 0, fixed = 0}) => {
	const b = broken * (1 - fixed);
	return (<g transform={`translate(${x},${y}) scale(${s})`}>
		<ellipse cx={0} cy={0} rx={190} ry={14} fill="#000" opacity={0.12} />
		<g transform={`translate(${-110},${-80 + b * 18}) rotate(${b * 25})`}><circle r={80} fill="none" stroke="#2b2b33" strokeWidth={13} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={0} x2={Math.cos(i) * 74} y2={Math.sin(i) * 74} stroke="#9aa" strokeWidth={3} />)}</g>
		<g transform={`translate(110,-80)`}><circle r={80} fill="none" stroke="#2b2b33" strokeWidth={13} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={0} x2={Math.cos(i) * 74} y2={Math.sin(i) * 74} stroke="#9aa" strokeWidth={3} />)}</g>
		<path d="M-110,-80 L-20,-80 L40,-190 L-60,-190 Z M-20,-80 L-60,-190 M40,-190 L110,-80" fill="none" stroke="#e24b6a" strokeWidth={14} strokeLinejoin="round" />
		<path d="M-60,-190 L-70,-220 M-95,-225 L-40,-225" stroke="#2b2b33" strokeWidth={12} strokeLinecap="round" />
		<path d="M40,-190 L55,-250 M30,-255 L90,-245" stroke="#2b2b33" strokeWidth={10} strokeLinecap="round" />
		<circle cx={-20} cy={-80} r={20} fill="#777" />
		{b > 0.05 ? <path d={`M-20,-60 Q-60,${-10 + b * 30} -110,-62`} stroke="#555" strokeWidth={5} fill="none" strokeDasharray="6 4" /> : <path d="M-20,-60 L-110,-62 M-20,-100 L-110,-98" stroke="#555" strokeWidth={5} fill="none" strokeDasharray="6 4" />}
		<circle cx={90} cy={-250} r={9} fill="#f1c94e" />
	</g>);
};

/* big phone held in a hand (close-up) */
export const PhoneClose: React.FC<{t: number; mode: 'idle' | 'calling'; press: number; tremble: number}> = ({t, mode, press, tremble}) => {
	const sh = tremble * (Math.sin(t * 47) * 3 + Math.sin(t * 31) * 2);
	return (<g transform={`translate(540,1060) rotate(-4)`}>
		<ellipse cx={0} cy={60} rx={520} ry={600} fill="url(#phoneGlow)" />
		<rect x={-250} y={-470} width={500} height={960} rx={60} fill="#151722" />
		<rect x={-226} y={-446} width={452} height={912} rx={42} fill={mode === 'calling' ? '#1f6f4a' : '#eef3fb'} />
		<rect x={-50} y={-436} width={100} height={22} rx={11} fill="#151722" />
		<foreignObject x={-226} y={-446} width={452} height={912}>
			<div dir="rtl" style={{width: 452, height: 912, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Tajawal'}}>
				{mode === 'idle' ? <>
					<div style={{marginTop: 120, width: 170, height: 170, borderRadius: 100, background: '#a9c4dd', color: '#fff', fontSize: 96, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}><svg width={170} height={170} viewBox="0 0 170 170"><circle cx={85} cy={66} r={34} fill="#fff" /><path d="M25,170 Q30,108 85,108 Q140,108 145,170 Z" fill="#fff" /></svg></div>
					<div style={{marginTop: 30, fontSize: 64, fontWeight: 700, color: '#20232e'}}>زيد</div>
					<div style={{marginTop: 6, fontSize: 30, color: '#7a8090'}}>موبايل</div>
				</> : <>
					<div style={{marginTop: 120, width: 170, height: 170, borderRadius: 100, background: '#a9c4dd', color: '#fff', fontSize: 96, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: `0 0 0 ${10 + 14 * (0.5 + 0.5 * Math.sin(t * 6))}px rgba(255,255,255,0.18)`}}><svg width={170} height={170} viewBox="0 0 170 170"><circle cx={85} cy={66} r={34} fill="#fff" /><path d="M25,170 Q30,108 85,108 Q140,108 145,170 Z" fill="#fff" /></svg></div>
					<div style={{marginTop: 30, fontSize: 64, fontWeight: 700, color: '#fff'}}>زيد</div>
					<div style={{marginTop: 6, fontSize: 34, color: '#c9f2dc'}}>جارِ الاتصال…</div>
				</>}
			</div>
		</foreignObject>
		{mode === 'idle' && <g transform="translate(0,300)"><circle r={70 * (1 - press * 0.12)} fill="#2fb36a" /><path d="M-26,-14 q8,-16 18,-4 l-6,10 q8,16 22,22 l10,-6 q12,10 -4,18 q-36,4 -40,-40z" fill="#fff" transform="scale(1.3)" /></g>}
		{mode === 'calling' && <g transform="translate(0,300)"><circle r={70} fill="#e0464f" /><path d="M-34,6 q34,-26 68,0 l-6,12 l-16,-4 l-2,-10 q-20,-6 -20,0 l-2,10 l-16,4z" fill="#fff" transform="scale(1.3)" /></g>}
		{/* hand */}
		<path d="M-290,520 Q-300,200 -250,120 L-230,480 Z" fill="#f6d6bc" />
		<path d="M250,-60 q46,-10 50,30 l10,560 l-120,30 z" fill="#e9c2a5" />
		{[0, 1, 2].map((i) => <rect key={i} x={238} y={-20 + i * 100} width={70} height={84} rx={36} fill="#f6d6bc" />)}
		<path d="M-300,540 Q-330,800 -120,900 L260,900 Q330,700 300,520 Z" fill="#f6d6bc" />
		<path d="M-300,540 Q-330,800 -120,900 L-60,900 Q-240,760 -250,540 Z" fill="#9ba2c6" opacity={0} />
		<rect x={-380} y={860} width={760} height={300} fill="#9ba2c6" />
		{/* thumb */}
		{(() => {const tx = -70 + sh + press * 70, ty = 420 + sh * 0.6 - press * 110; return <g>
			<line x1={-250} y1={720} x2={tx} y2={ty} stroke="#e9c2a5" strokeWidth={104} strokeLinecap="round" />
			<line x1={-250} y1={720} x2={tx} y2={ty} stroke="#f6d6bc" strokeWidth={92} strokeLinecap="round" />
			<ellipse cx={tx + 4} cy={ty - 4} rx={30} ry={24} fill="#fbe7da" transform={`rotate(-50 ${tx} ${ty})`} />
		</g>;})()}
	</g>);
};

/* ---------- scenes ---------- */
const Rem: React.FC<Partial<PersonProps> & {who?: PersonProps['who']}> = (p) => <Person id={p.id ?? 'r'} who={p.who ?? 'reem18'} {...p} />;

const S1: React.FC = () => { // 0 – 8.24 rainy night, phone in hand
	const t = useLT();
	const z = 1.25 + t * 0.045; const fy = 980 - t * 18;
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={fy} z={z}>
		<Bedroom t={t} flash={t > 3.2 && t < 3.45 ? 1 - Math.abs(t - 3.32) * 8 : 0} />
		<circle cx={600} cy={1090} r={180} fill="url(#phoneGlow)" />
		<Rem id="s1" x={560} y={1640} s={1.0} armL={[14, -112]} phone="L" look={[-0.3, 0.9]} tilt={-4} blink={bl(t, 2)} brows={-0.6} mouth="flat" />
	</Cam></Svg>
		<Pop t={t} at={0.0} out={5.7} x={540} y={250} size={56} bg="linear-gradient(135deg,#e2647a,#a83a5c)">قصة حقيقية… وصلتني من متابعة</Pop>
		<Pop t={t} at={0.25} out={5.7} x={540} y={420} size={104} font="Aref Ruqaa" color="#fff3e0">الاتصال الأخير</Pop>
		<Pop t={t} at={6.3} out={8.0} x={300} y={760} size={92} font="Aref Ruqaa" color="#ffe2ec">ريم</Pop>
	</AbsoluteFill>);
};

const S2: React.FC = () => { // 8.24 – 14.4 phone close-up, finger trembling over one name
	const t = useLT();
	const z = 0.92 + t * 0.02;
	return (<AbsoluteFill><Svg bg="#141a36"><SkyDefs /><g opacity={0.6}><Rain t={t} x0={0} y0={0} w={1080} h={1920} n={60} op={0.35} /></g>
		<g transform={`translate(540,960) scale(${z}) translate(-540,-960)`}><PhoneClose t={t} mode="idle" press={0} tremble={k(t, 2.8, 3.6)} /></g>
	</Svg></AbsoluteFill>);
};

const S3: React.FC = () => { // 14.4 – 18.8 six years of silence → tonight
	const t = useLT();
	const z = 2.5 + t * 0.06;
	const det = k(t, 2.0, 2.6);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1000 - 0} z={z}>
		<Bedroom t={t} />
		<Rem id="s3" x={560} y={1640} armL={[14, -112]} phone="L" look={[0, lerpN(0.9, 0, det)]} tilt={-2} blink={bl(t + 1, 3)} brows={lerpN(-0.8, 1, det)} mouth={det > 0.5 ? 'flat' : 'sad'} />
		<rect x={0} y={0} width={1200} height={2000} fill="#7fb0ff" opacity={0.08} />
	</Cam></Svg>
		<Pop t={t} at={0.2} out={2.0} x={540} y={420} size={150} font="Aref Ruqaa" color="#dbe6ff">6 سنين</Pop>
		<Pop t={t} at={2.1} x={540} y={420} size={110} font="Aref Ruqaa" color="#ffe2a8">الليلة…</Pop>
	</AbsoluteFill>);
};
const lerpN = (a: number, b: number, x: number) => a + (b - a) * x;

const S4: React.FC = () => { // 18.8 – 20.96 rewind to the beginning
	const t = useLT();
	const w = k(t, 0.6, 2.1);
	const bg = `rgb(${Math.round(lerpN(20, 245, w))},${Math.round(lerpN(26, 214, w))},${Math.round(lerpN(54, 160, w))})`;
	return (<AbsoluteFill><Svg bg={bg}>
		<g transform="translate(540,900)">
			{Array.from({length: 12}).map((_, i) => <circle key={i} r={60 + i * 60 + ((t * 300) % 60)} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={6} />)}
			<circle r={230} fill="#fff" opacity={0.92} /><circle r={230} fill="none" stroke="#d9a65a" strokeWidth={14} />
			{Array.from({length: 12}).map((_, i) => <rect key={i} x={-5} y={-210} width={10} height={26} fill="#5a4630" transform={`rotate(${i * 30})`} />)}
			<line x1={0} y1={0} x2={0} y2={-160} stroke="#3a2a1e" strokeWidth={14} strokeLinecap="round" transform={`rotate(${-t * 900})`} />
			<line x1={0} y1={0} x2={0} y2={-110} stroke="#a83a5c" strokeWidth={18} strokeLinecap="round" transform={`rotate(${-t * 120})`} />
			<circle r={16} fill="#3a2a1e" />
			<g transform="translate(0,380)" fill="#fff" opacity={0.9}><path d="M-10,-50 L-90,0 L-10,50 Z M80,-50 L0,0 L80,50 Z" /></g>
		</g>
		{Array.from({length: 10}).map((_, i) => <rect key={i} x={0} y={(i * 211 + t * 900) % 1920} width={1080} height={6} fill="#fff" opacity={0.08} />)}
	</Svg>
		<Pop t={t} at={0.3} x={540} y={1400} size={96} font="Aref Ruqaa" color="#fff">نرجع للبداية</Pop>
	</AbsoluteFill>);
};

const S5: React.FC = () => { // 20.96 – 26.68 age 12, the bicycle breaks, she cries
	const t = useLT(); const T = t + 20.96;
	const broken = k(T, 24.0, 24.5);
	const cry = k(T, 25.4, 25.9);
	const z = lerpN(1.05, 1.5, k(T, 22.8, 25.2));
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={lerpN(540, 470, k(T, 22.8, 25.2))} fy={lerpN(1150, 1270, k(T, 22.8, 25.2))} z={z}>
		<Courtyard t={t} />
		<Person id="abu5" who="abu" x={760} y={1320} s={0.58} armR={[18, -40]} talk={t} mouth="talk" blink={bl(t, 5)} look={[-0.5, 0]} />
		<Person id="zd5" who="zaid" x={960} y={1325} s={0.6} armL={[12, -50]} blink={bl(t, 1)} look={[-1, 0]} mouth="smile" />
		<Bike x={620} y={1640} s={0.85} broken={broken} />
		<Person id="r12" who="reem12" x={300} y={1650} s={1.05} armL={[lerpN(10, 30, broken), lerpN(0, -60, broken)]} armR={[cry > 0 ? 40 : 10, cry > 0 ? -120 : 0]} look={[broken > 0.5 ? 1 : 0.6, broken > 0.5 ? 0.8 : 0]} blink={cry > 0.5 ? 0.6 : bl(t, 4)} mouth={cry > 0.4 ? 'sad' : broken > 0.5 ? 'o' : 'grin'} brows={broken > 0.4 ? -1 : 0} tears={cry > 0 ? cry + ((T * 1.3) % 1) : 0} tilt={cry * 6} />
	</Cam></Svg>
		<Pop t={t} at={0.15} out={1.9} x={540} y={420} size={140} font="Aref Ruqaa" color="#fff">12 سنة</Pop>
	</AbsoluteFill>);
};

const Hands: React.FC<{t: number}> = ({t}) => { // close-up: chain being fixed
	const fixedK = k(t, 2.3, 2.7);
	return (<g>
		<rect x={-1500} y={-600} width={4080} height={3120} fill="#d9b98a" />
		{Array.from({length: 8}).map((_, i) => <line key={i} x1={i * 180 - 200} y1={0} x2={i * 260 - 500} y2={1920} stroke="#c9a676" strokeWidth={4} />)}
		<g transform="translate(540,1000) scale(2.6)"><Bike x={0} y={150} broken={1} fixed={fixedK} /></g>
		{/* sprocket close */}
		<g transform={`translate(490,1150) rotate(${t * 120 * fixedK})`}><circle r={70} fill="#8a8f98" />{Array.from({length: 12}).map((_, i) => <rect key={i} x={-8} y={-84} width={16} height={22} fill="#8a8f98" transform={`rotate(${i * 30})`} />)}<circle r={22} fill="#5c616a" /></g>
		{/* Zaid's hands, from above */}
		<g transform={`translate(${600 + Math.sin(t * 9) * 10 * (1 - fixedK)},${1020 + Math.sin(t * 7) * 8}) rotate(-55)`}>
			<rect x={-60} y={-700} width={120} height={720} rx={50} fill="#dcae86" />
			<rect x={-70} y={-720} width={140} height={200} rx={40} fill="#a9c4dd" />
			<circle cx={0} cy={30} r={70} fill="#dcae86" />
			<rect x={-14} y={30} width={28} height={180} rx={10} fill="#7d828c" transform="rotate(-20)" />
		</g>
		<g transform={`translate(${330 + Math.sin(t * 8) * 8},${1080}) rotate(60)`}>
			<rect x={-60} y={-900} width={120} height={900} rx={50} fill="#c99772" />
			<rect x={-70} y={-920} width={140} height={300} rx={40} fill="#8fb0d0" />
			<circle cx={0} cy={10} r={68} fill="#dcae86" />
		</g>
		{fixedK > 0 && Array.from({length: 8}).map((_, i) => {const a = (i / 8) * Math.PI * 2; const r = 120 + 140 * fixedK; return <path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" fill="#fff3b0" transform={`translate(${490 + Math.cos(a) * r},${1150 + Math.sin(a) * r}) scale(${1.6 * (1 - k(t, 2.9, 3.2))})`} />;})}
	</g>);
};
const S6: React.FC = () => { // 26.68 – 29.9 fixed in a minute
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs /><Hands t={t} /></Svg>
		<Pop t={t} at={2.4} out={3.1} x={540} y={420} size={120} font="Aref Ruqaa" color="#fff">بدقيقة!</Pop>
	</AbsoluteFill>);
};

const S7: React.FC = () => { // 29.9 – 32.86 back to chatting with her father as if nothing happened
	const t = useLT();
	const walk = k(t, 0, 1.4);
	const zx = lerpN(520, 860, walk);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={600} fy={1180} z={1.1}>
		<Courtyard t={t + 9} />
		<Person id="abu7" who="abu" x={1080} y={1390} s={0.78} armR={[20, -50]} talk={t > 1.3 ? t : 0} mouth={t > 1.3 ? 'grin' : 'smile'} blink={bl(t, 5)} look={[-1, 0]} tilt={t > 1.3 ? Math.sin(t * 6) * 2 : 0} />
		<Person id="zd7" who="zaid" x={zx} y={1400 + Math.abs(Math.sin(walk * Math.PI * 4)) * -8 * (walk < 1 ? 1 : 0)} s={0.8} armR={[10 + Math.sin(t * 8) * 10 * (1 - walk), 0]} armL={t > 1.4 ? [14, -60] : [10 - Math.sin(t * 8) * 10, 0]} talk={t > 1.5 ? t + 3 : 0} mouth={t > 1.5 ? 'talk' : 'smile'} blink={bl(t, 1)} look={[1, 0]} />
		<Bike x={470} y={1650} s={0.8} broken={0} />
		<Person id="r12b" who="reem12" x={290} y={1690} s={1.0} armL={[35, -40]} look={[1, -0.3]} blink={bl(t, 4)} mouth="smile" sparkle={k(t, 1.6, 2.4) * 0.6} />
	</Cam></Svg></AbsoluteFill>);
};

export const Book: React.FC<{t: number; glow: number}> = ({t, glow}) => (<g>
	<path d="M90,1720 Q300,1620 540,1700 L540,1880 Q300,1800 90,1900 Z" fill="#f7ecd6" />
	<path d="M990,1720 Q780,1620 540,1700 L540,1880 Q780,1800 990,1900 Z" fill="#efe0c4" />
	<path d="M540,1700 L540,1880" stroke="#c9a676" strokeWidth={6} />
	{/* storybook hero: a cartoon knight with cape (classic tale) */}
	<g transform="translate(300,1700) scale(0.9)" opacity={glow}>
		<path d="M-40,-20 L-70,-150 L-10,-150 Z" fill="#c94a5a" />
		<rect x={-40} y={-170} width={60} height={100} rx={18} fill="#8f9bb0" />
		<circle cx={-10} cy={-200} r={32} fill="#b9c3d4" /><rect x={-30} y={-206} width={40} height={8} fill="#2a2f3b" />
		<line x1={30} y1={-150} x2={70} y2={-240} stroke="#d8dde6" strokeWidth={10} strokeLinecap="round" />
	</g>
	<g transform="translate(780,1690)" opacity={glow}>
		<path d="M-60,0 L-60,-120 L-20,-120 L-20,-160 L20,-160 L20,-120 L60,-120 L60,0 Z" fill="#c9a676" />
		<path d="M-20,-160 L0,-200 L20,-160" fill="#c94a5a" />
	</g>
	{Array.from({length: 10}).map((_, i) => <path key={i} d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" fill="#fff1a8" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} transform={`translate(${150 + rnd(i, 3) * 780},${1450 + rnd(i, 4) * 240}) scale(${1 + rnd(i, 5)})`} />)}
</g>);

const S8: React.FC = () => { // 32.86 – 39.2 like a storybook hero; 14 years older
	const t = useLT(); const T = t + 32.86;
	const ages = k(T, 36.8, 37.3);
	return (<AbsoluteFill><Svg bg="#f2c98a"><SkyDefs />
		<circle cx={540} cy={820} r={700} fill="url(#warmGlow)" />
		<Cam fx={0} fy={-560} z={2.25}>
			<Person id="r12c" who="reem12" x={0} y={0} s={1} armL={[20, 0]} armR={[20, 0]} look={[0.4, -0.6]} blink={bl(t, 4) * 0.8} mouth="o" sparkle={1} tilt={-3} />
		</Cam>
		<Book t={t} glow={1 - ages} />
	</Svg>
		<div style={{position: 'absolute', inset: 0, opacity: ages}}>
			<div style={{position: 'absolute', left: 90, top: 1120, width: 340, height: 300, borderRadius: 40, background: '#fff7e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Tajawal', fontWeight: 700, color: '#a83a5c', boxShadow: '0 12px 40px rgba(0,0,0,.2)'}}><div style={{fontSize: 140, lineHeight: 1}}>12</div><div style={{fontSize: 44}}>ريم</div></div>
			<div style={{position: 'absolute', left: 650, top: 1120, width: 340, height: 300, borderRadius: 40, background: '#fff7e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Tajawal', fontWeight: 700, color: '#3d6b9a', boxShadow: '0 12px 40px rgba(0,0,0,.2)'}}><div style={{fontSize: 140, lineHeight: 1}}>26</div><div style={{fontSize: 44}}>هو</div></div>
		</div>
		<Pop t={t} at={4.4} x={540} y={1320} size={80} color="#fff" bg="#a83a5c" shadow={false}>+14 سنة</Pop>
		<Pop t={t} at={1.8} out={3.9} x={540} y={300} size={96} font="Aref Ruqaa" color="#7a2238" shadow={false}>مثل أبطال القصص</Pop>
	</AbsoluteFill>);
};

const S9: React.FC = () => { // 39.2 – 42.82 a secret nobody knows
	const t = useLT();
	const close = k(t, 0.3, 1.2); const lock = k(t, 1.9, 2.2);
	return (<AbsoluteFill><Svg bg="#2a2240">
		<circle cx={540} cy={960} r={600} fill="#3b2f5a" />
		<g transform="translate(540,1000)">
			<rect x={-300} y={-380} width={600} height={760} rx={30} fill="#c2547a" />
			<rect x={-300} y={-380} width={60} height={760} rx={20} fill="#9c3a5c" />
			<g transform={`scale(${1 - close * 0},1)`}><rect x={-250} y={-330} width={500} height={660} rx={20} fill="none" stroke="#f4c6d6" strokeWidth={6} strokeDasharray="14 10" /></g>
			<path d="M0,-80 C-60,-160 -170,-80 0,60 C170,-80 60,-160 0,-80 Z" fill="#f6d6e0" />
			{/* strap + heart lock */}
			<rect x={220} y={-60} width={150} height={120} rx={20} fill="#7a2a48" />
			<g transform={`translate(330,0)`}>
				<path d={`M-30,-20 L-30,${-60 + lock * 20} A30,30 0 0 1 30,${-60 + lock * 20} L30,-20`} fill="none" stroke="#e8c160" strokeWidth={12} />
				<path d="M0,0 C-30,-40 -70,-5 0,55 C70,-5 30,-40 0,0 Z" fill="#e8c160" transform="translate(0,-15) scale(1.1)" />
				<circle cx={0} cy={18} r={7} fill="#7a5a20" />
			</g>
		</g>
		{lock > 0.9 && Array.from({length: 6}).map((_, i) => <circle key={i} cx={870 + Math.cos(i) * (40 + (t - 2.2) * 200)} cy={1000 + Math.sin(i) * (40 + (t - 2.2) * 200)} r={6} fill="#ffe9a0" opacity={1 - k(t, 2.2, 2.8)} />)}
	</Svg>
		<Pop t={t} at={0.9} x={540} y={420} size={160} font="Aref Ruqaa" color="#ffd6e2">سر</Pop>
		<Pop t={t} at={2.3} x={540} y={1650} size={64} color="#f4dbe6">محد يدري بيه</Pop>
	</AbsoluteFill>);
};

const S10: React.FC = () => { // 42.82 – 47.68 notebook at night, then years pass 12 → 18
	const t = useLT(); const T = t + 42.82;
	const grow = k(T, 45.75, 46.1);
	const flash = k(T, 45.5, 45.9) * (1 - k(T, 46.0, 46.5));
	const age = Math.round(lerpN(12, 18, k(T, 45.0, 47.0)));
	const draw = k(t, 0.2, 2.3);
	return (<AbsoluteFill><Svg bg="#1e1a2e">
		<circle cx={540} cy={700} r={700} fill="url(#lampGlowW)" />
		<defs><radialGradient id="lampGlowW"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffd88a" stopOpacity="0" /></radialGradient></defs>
		<g opacity={1 - k(T, 45.0, 45.5)}>
			<rect x={60} y={420} width={960} height={1100} rx={24} fill="#6b4a36" />
			<rect x={110} y={470} width={420} height={1000} fill="#fbf5e8" /><rect x={550} y={470} width={420} height={1000} fill="#f5ecd9" />
			{Array.from({length: 18}).map((_, i) => <line key={i} x1={130} y1={540 + i * 52} x2={510} y2={540 + i * 52} stroke="#c8d6e8" strokeWidth={2} />)}
			{/* handwriting lines */}
			{Array.from({length: 7}).map((_, i) => <path key={i} d={`M500,${560 + i * 104} q-30,-14 -60,0 t-60,0 t-60,0 t-60,0 t-60,0 t-60,0`} fill="none" stroke="#4a3a6a" strokeWidth={4} strokeDasharray="420" strokeDashoffset={420 * (1 - cl(draw * 7 - i))} />)}
			{/* sketch: bicycle + hearts + stars on right page */}
			<g transform="translate(760,980) scale(0.75)" opacity={k(t, 1.0, 1.8)}><Bike x={0} y={0} /></g>
			{[0, 1, 2].map((i) => <path key={i} d="M0,0 C-12,-16 -30,-4 0,20 C30,-4 12,-16 0,0Z" fill="#e2647a" opacity={k(t, 1.6 + i * 0.3, 2.0 + i * 0.3)} transform={`translate(${640 + i * 110},${640 + (i % 2) * 40}) scale(1.4)`} />)}
			<g transform={`translate(${700 + Math.sin(t * 6) * 60},${1180 + Math.cos(t * 5) * 30}) rotate(30)`}><rect x={-10} y={-160} width={20} height={160} fill="#e8c160" /><path d="M-10,0 L0,24 L10,0 Z" fill="#3a2a1e" /></g>
		</g>
		<g opacity={k(T, 45.0, 45.5)} transform="translate(540,1700)">
			<g opacity={1 - grow}><Person id="r12g" who="reem12" s={1.25 + grow * 0.3} blink={bl(t, 4)} look={[0, 0]} mouth="smile" /></g>
			<g opacity={grow}><Person id="r18g" who="reemUni" s={lerpN(1.0, 1.25, grow)} blink={bl(t, 2)} mouth="smile" armL={[8, 0]} /></g>
			<ellipse cx={0} cy={-500} rx={420} ry={620} fill="url(#warmGlow)" opacity={flash} />
		</g>
	</Svg>
		<Pop t={t} at={2.3} out={45.0 - 42.82} x={540} y={300} size={86} font="Aref Ruqaa" color="#ffe2a8">بدفترها… بالليل</Pop>
		{T > 45.0 && <div style={{position: 'absolute', top: 220, width: 1080, textAlign: 'center', fontFamily: 'Tajawal', fontWeight: 700, color: '#fff', fontSize: 170, opacity: k(T, 45.0, 45.3)}}>{age}<div style={{fontSize: 48, opacity: 0.8}}>سنة ورا سنة</div></div>}
	</AbsoluteFill>);
};

const S11: React.FC = () => { // 47.68 – 51.08 and he didn't even know
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1160} z={1.12}>
		<Courtyard t={t} dusk />
		{/* Reem peeking at the doorway */}
		<g transform="translate(220,1250)"><Person id="r11" who="reemUni" s={0.55} look={[1, 0]} blink={bl(t, 2)} mouth="flat" armL={[10, -30]} /></g>
		<rect x={300} y={860} width={20} height={380} fill="#6e4a30" />
		<Person id="abu11" who="abu" x={980} y={1420} s={0.8} talk={t} mouth="talk" armR={[30, -60]} blink={bl(t, 5)} look={[-1, 0]} />
		<Person id="zd11" who="zaid" x={680} y={1430} s={0.82} mouth={Math.sin(t * 2) > 0 ? 'grin' : 'smile'} armL={[16, -40]} blink={bl(t, 1)} look={[1, 0]} tilt={Math.sin(t * 5) * 2} />
	</Cam></Svg>
		<Pop t={t} at={1.3} x={540} y={420} size={92} font="Aref Ruqaa" color="#fff">حتى هو… ما چان يدري</Pop>
	</AbsoluteFill>);
};

const S12: React.FC = () => { // 51.08 – 58.98 she tells her friend; friend warns her
	const t = useLT(); const T = t + 51.08;
	const saraTalk = T > 54.4;
	const bubble = k(T, 57.7, 58.1);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={540} fy={1160} z={lerpN(1.0, 1.3, k(T, 53.8, 55.0))}>
		<rect x={-1600} y={-400} width={4400} height={1700} fill="#cfe6e0" />
		<rect x={-1600} y={700} width={4400} height={520} fill="#e9dcc6" />
		{[[-120, 520, 320], [700, 480, 420]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={720} fill="#d6c2a0" />{Array.from({length: 8}).map((_, j) => <rect key={j} x={x + 30 + (j % 3) * (w / 3.4)} y={y + 40 + Math.floor(j / 3) * 150} width={w / 5} height={90} fill="#8fb4c9" />)}</g>)}
		{[60, 980].map((x) => <g key={x}><rect x={x - 16} y={950} width={32} height={300} fill="#7a5a3a" /><circle cx={x} cy={920} r={130} fill="#7fae6a" /><circle cx={x - 60} cy={970} r={90} fill="#6e9c5c" /></g>)}
		<rect x={-1600} y={1200} width={4400} height={1000} fill="#b8c9a4" />
		<rect x={-1600} y={1200} width={4400} height={18} fill="#a3b68e" />
		<Person id="r12x" who="reemUni" x={360} y={1640} s={0.95} talk={!saraTalk ? t : 0} mouth={!saraTalk ? 'talk' : T > 57.5 ? 'sad' : 'flat'} look={[1, 0]} blink={bl(t, 2)} brows={saraTalk ? -0.6 : 0} armL={[16, -70]} tilt={saraTalk ? -3 : 0} />
		<Person id="sara" who="sara" x={720} y={1640} s={0.95} talk={saraTalk ? t : 0} mouth={saraTalk ? 'talk' : 'o'} look={[-1, 0]} blink={bl(t, 6)} brows={saraTalk ? -1 : 0} armR={saraTalk ? [40, -70] : [8, 0]} />
	</Cam>
		<g opacity={bubble} transform={`translate(700,520) scale(${0.6 + 0.4 * bubble})`}>
			<circle cx={-180} cy={300} r={20} fill="#fff" /><circle cx={-130} cy={240} r={32} fill="#fff" />
			<ellipse cx={0} cy={0} rx={300} ry={220} fill="#fff" />
			<g transform="translate(-90,150) scale(0.5)"><Person id="abuB" who="abu" brows={1} mouth="flat" legsOff armR={[30, -110]} /></g>
			<g transform="translate(90,150) scale(0.5)"><Person id="umB" who="um" brows={-1} mouth="o" legsOff /></g>
			<text x={150} y={-120} fontSize={90} fontFamily="Tajawal" fontWeight={700} fill="#c03a4a">!</text>
		</g>
	</Svg>
		<Pop t={t} at={56.0 - 51.08} out={57.6 - 51.08} x={540} y={420} size={96} color="#fff" bg="rgba(192,58,74,0.9)">أكبر منچ بهواي!</Pop>
	</AbsoluteFill>);
};

const S13: React.FC = () => { // 58.98 – 64.12 her one fear: a lifetime of "what if"
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs />
		<FR fill="url(#spot)" />
		{Array.from({length: 14}).map((_, i) => {const yy = ((rnd(i, 2) * 1920 + t * (120 + rnd(i, 3) * 80)) % 2100) - 100; return <g key={i} transform={`translate(${rnd(i, 1) * 1080},${yy}) rotate(${t * 40 * (rnd(i, 4) - 0.5) + i * 20})`} opacity={0.5}><rect x={-50} y={-60} width={100} height={120} rx={8} fill="#e8e2d6" /><rect x={-50} y={-60} width={100} height={30} fill="#c94a5a" /><text x={0} y={40} fontSize={46} textAnchor="middle" fontFamily="Tajawal" fontWeight={700} fill="#333">{1 + Math.floor(rnd(i, 6) * 30)}</text></g>;})}
		<ellipse cx={540} cy={1660} rx={330} ry={50} fill="#fff" opacity={0.08} />
		<Person id="r13" who="reemUni" x={540} y={1660} s={1.15} look={[0, 1]} blink={bl(t, 2) * 0.5 + 0.25} brows={-1} mouth="sad" tilt={-5} armL={[6, 0]} armR={[6, 0]} />
		<text x={540} y={560} fontSize={420} textAnchor="middle" fontFamily="Tajawal" fontWeight={700} fill="#fff" opacity={0.08 + 0.1 * k(t, 2.4, 3.5)}>؟</text>
	</Svg>
		<Pop t={t} at={0.6} x={540} y={300} size={80} color="#f1d8e0">خايفة من شي واحد بس</Pop>
		<Pop t={t} at={2.9} x={540} y={430} size={72} color="#ffe2a8">طول عمرها تسأل نفسها…</Pop>
	</AbsoluteFill>);
};

const S14: React.FC = () => { // 64.12 – 66.48 "what if I had spoken?"
	const t = useLT();
	return (<AbsoluteFill><Svg><SkyDefs />
		<rect x={-1500} y={-600} width={4080} height={3120} fill="#14172b" />
		<Cam fx={0} fy={-560} z={2.6 + t * 0.06}><Person id="r14" who="reemUni" look={[0.3, -0.4]} blink={bl(t, 2) * 0.4} brows={-1} mouth="sad" tears={k(t, 0.5, 1.2) + ((t * 1.1) % 1)} /></Cam>
	</Svg>
		<Pop t={t} at={0.1} x={540} y={420} size={104} font="Aref Ruqaa" color="#fff">{'لو حچيت…\nشنو چان صار؟'}</Pop>
	</AbsoluteFill>);
};

const S15: React.FC = () => { // 66.48 – 69.16 tonight she pressed call
	const t = useLT(); const T = t + 66.48;
	const press = k(T, 67.6, 67.95) * (1 - k(T, 68.1, 68.4));
	const calling = T > 68.0;
	return (<AbsoluteFill><Svg bg="#141a36"><SkyDefs /><Rain t={t + 20} x0={0} y0={0} w={1080} h={1920} n={60} op={0.3} />
		<g transform={`translate(540,960) scale(${0.96 + t * 0.02}) translate(-540,-960)`}><PhoneClose t={t} mode={calling ? 'calling' : 'idle'} press={press} tremble={calling ? 0 : 1} /></g>
	</Svg></AbsoluteFill>);
};

const S16: React.FC = () => { // 69.16 – 72.6 ring… ring… and she heard his voice
	const t = useLT(); const T = t + 69.16;
	const ring = (a: number) => k(T, a, a + 0.15) * (1 - k(T, a + 0.6, a + 0.8));
	const alo = k(T, 71.35, 71.6);
	return (<AbsoluteFill><Svg><SkyDefs /><Cam fx={560} fy={1020} z={2.55 + t * 0.05}>
		<Bedroom t={t} />
		<Person id="r16" who="reem18" x={560} y={1640} look={[-0.6, 0]} blink={alo > 0.5 ? 0 : bl(t, 3)} brows={alo > 0.5 ? 0 : -0.5} mouth={alo > 0.5 ? 'o' : 'flat'} sparkle={alo * 0.6} armR={[10, 0]} armL={[10, 0]} tilt={-6} />
		{/* phone at her ear: forearm from below */}
		<g transform="translate(624,1012) rotate(-28)">
			<rect x={-26} y={0} width={52} height={240} rx={24} fill="#848bb5" />
			<circle cx={0} cy={-6} r={24} fill="#f6d6bc" />
			<rect x={-20} y={-80} width={40} height={96} rx={8} fill="#1d1f2a" />
		</g>
		{[69.16, 70.02].map((a, i) => <g key={i} opacity={ring(a)}>{[0, 1, 2].map((j) => <path key={j} d={`M${700 + j * 22},${780 - j * 14} q${30 + j * 14},${40 + j * 10} 0,${80 + j * 30}`} fill="none" stroke="#bfe6fb" strokeWidth={6} strokeLinecap="round" />)}</g>)}
	</Cam></Svg>
		<Pop t={t} at={0.0} out={0.75} x={760} y={560} size={110} color="#bfe6fb">رن…</Pop>
		<Pop t={t} at={0.86} out={1.6} x={760} y={560} size={110} color="#bfe6fb">رن…</Pop>
		<Pop t={t} at={71.35 - 69.16} x={760} y={560} size={120} color="#20232e" bg="#ffffff" shadow={false}>ألو؟</Pop>
	</AbsoluteFill>);
};

const S17: React.FC = () => { // 72.6 – 76 black → to be continued
	const t = useLT();
	return (<AbsoluteFill style={{background: '#000'}}>
		<Pop t={t} at={0.8} x={540} y={820} size={130} font="Aref Ruqaa" color="#fff">يتبع…</Pop>
		<Pop t={t} at={1.3} x={540} y={1000} size={58} color="#c9b8d8">الاتصال الأخير · الحلقة 1: السر</Pop>
		<Pop t={t} at={1.9} x={540} y={1240} size={54} color="#fff" bg="linear-gradient(135deg,#e2647a,#a83a5c)">شنو تتوقعون صار؟ اكتبوا بالتعليقات</Pop>
	</AbsoluteFill>);
};

/* ---------- captions (narration, corrected Iraqi spelling) ---------- */
const CAPS: [number, number, string][] = [
	[0.0, 2.15, 'هاي الحكاية وصلتني من متابعة'], [2.15, 5.85, 'وطلبت أحچيها حتى تكون عبرة لكل بنت'], [5.9, 8.2, 'خلّي نسمّيها ريم'],
	[8.24, 11.9, 'بليلة ممطرة، چانت ريم ماسكة موبايلها'], [11.9, 14.35, 'وإصبعها يرجف فوق اسم واحد'],
	[14.4, 16.45, 'ست سنين وهي ساكتة'], [16.45, 18.75, 'وهالليلة قررت تحچي'], [18.8, 20.9, 'بس خلّي نرجع للبداية'],
	[20.96, 22.7, 'چان عمرها ثنعش سنة'], [22.72, 26.65, 'بعزيمة ببيتهم انكسر البايسكل مالها وگعدت تبچي'],
	[26.68, 29.95, 'إجا واحد من معارف أهلها، صلّحه بدقيقة'], [29.95, 32.85, 'ورجع يحچي ويّا أبوها وكأنه ما صار شي'],
	[32.86, 36.85, 'بعيون طفلة صغيرة، شافته مثل أبطال القصص'], [36.85, 39.15, 'وهو چان أكبر منها بأربعطعش سنة'],
	[39.2, 42.8, 'من ذاك اليوم صار عدها سر محد يدري بيه'],
	[42.82, 45.5, 'كتبته بدفترها ورسمته بالليل'], [45.5, 47.65, 'وكبر ويّاها سنة ورا سنة'],
	[47.68, 51.05, 'وتدرون الغريبة؟ حتى هو ما چان يدري'], [51.08, 54.35, 'لمّا صار عمرها ثمنطعش حچت لصديقتها'],
	[54.4, 57.7, 'وصديقتها گالت لها: هذا أكبر منچ بهواي'], [57.7, 58.95, 'وإذا أهلچ عرفوا؟'],
	[58.98, 61.7, 'بس ريم چانت خايفة من شي واحد بس'], [61.7, 64.1, 'إنها تبقى طول عمرها تسأل نفسها'],
	[64.12, 66.45, 'لو حچيت… شنو چان صار؟'], [66.48, 69.1, 'وهالليلة داست اتصال'], [69.16, 72.55, 'رن… رن… وسمعت صوته'],
];
const Captions: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	const c = CAPS.find(([a, b]) => t >= a && t < b);
	if (!c) return null;
	const kk = Math.min(1, (t - c[0]) * 8);
	return (<div dir="rtl" style={{position: 'absolute', top: 1560, width: 1080, display: 'flex', justifyContent: 'center', opacity: kk, transform: `translateY(${(1 - kk) * 14}px)`}}>
		<div style={{maxWidth: 960, padding: '16px 36px', borderRadius: 26, background: 'rgba(12,10,24,0.66)', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 56, lineHeight: 1.35, color: '#fff8ee', textAlign: 'center'}}>{c[2]}</div>
	</div>);
};

const SCENES: [React.FC, number, number][] = [
	[S1, 0, 8.24], [S2, 8.24, 14.4], [S3, 14.4, 18.8], [S4, 18.8, 20.96], [S5, 20.96, 26.68], [S6, 26.68, 29.9], [S7, 29.9, 32.86],
	[S8, 32.86, 39.2], [S9, 39.2, 42.82], [S10, 42.82, 47.68], [S11, 47.68, 51.08], [S12, 51.08, 58.98], [S13, 58.98, 64.12],
	[S14, 64.12, 66.48], [S15, 66.48, 69.16], [S16, 69.16, 72.6], [S17, 72.6, 76],
];

export const LastCallEP01: React.FC = () => {
	useFonts();
	const f = useCurrentFrame();
	return (<AbsoluteFill style={{background: '#000'}}>
		{SCENES.map(([C, a, b], i) => {
			const from = S_(a), dur = S_(b) - S_(a);
			const fade = i === 0 || i === SCENES.length - 1 ? 0 : 6; // short crossfade in
			const op = fade ? Math.min(1, (f - from + 1) / fade) : 1;
			return <Sequence key={i} from={from} durationInFrames={dur + (i < SCENES.length - 2 ? 6 : 0)}><AbsoluteFill style={{opacity: op}}><C /></AbsoluteFill></Sequence>;
		})}
		<Grain o={0.08} />
		<Captions />
	</AbsoluteFill>);
};
