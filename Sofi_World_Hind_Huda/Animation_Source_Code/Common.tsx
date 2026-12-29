// Shared pieces for «زهراء»: captions, grade, paper, close-ups of hands and props.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FPS} from '../kit';
import {limb} from './Rig';

export const cl = (x: number) => Math.max(0, Math.min(1, x));
export const k = (t: number, a: number, b: number) => {const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x);};
export const L = (a: number, b: number, x: number) => a + (b - a) * x;
export const useLT = () => useCurrentFrame() / FPS;

export const Grade: React.FC<{c: string; a: number; mode?: 'multiply' | 'screen' | 'soft-light' | 'color'}> = ({c, a, mode = 'multiply'}) => a > 0 ? <rect x={-1500} y={-1000} width={4080} height={4000} fill={c} opacity={a} style={{mixBlendMode: mode}} /> : null;
/* landscape (YouTube 1920x1080): a 2844x1600 window around the vertical frame's centre */
export const ZLand = React.createContext(false);
export const LW = {x: -882, y: 160, w: 2844, h: 1600};
const LS = 1080 / LW.h;
export const LandFrame: React.FC<{land?: boolean; children: React.ReactNode}> = ({land, children}) => land ? (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
	<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${960 - 540 * LS}px,${540 - 960 * LS}px) scale(${LS})`}}>
		<ZLand.Provider value={true}>{children}</ZLand.Provider>
	</div></AbsoluteFill>) : <>{children}</>;
export const FadeBlack: React.FC<{o: number}> = ({o}) => {const w = React.useContext(ZLand); return <AbsoluteFill style={{background: '#000', opacity: o, ...(w ? {left: LW.x - 20, top: LW.y - 20, width: LW.w + 40, height: LW.h + 40} : {})}} />;};
export const Vig: React.FC<{a?: number}> = ({a = 0.5}) => {const w = React.useContext(ZLand); return w ? <rect x={LW.x} y={LW.y} width={LW.w} height={LW.h} fill="url(#zvig)" opacity={a * 0.8} /> : <rect x={0} y={0} width={1080} height={1920} fill="url(#zvig)" opacity={a} />;};
export const Paper: React.FC<{a?: number}> = ({a = 0.42}) => {const w = React.useContext(ZLand); return <Img src={staticFile('paper.png')} style={{position: 'absolute', left: w ? LW.x : 0, top: w ? LW.y : 0, width: w ? LW.w : 1080, height: w ? LW.h : 1920, mixBlendMode: 'multiply', opacity: a}} />;};

export const Captions: React.FC<{lines: [number, number, string][]}> = ({lines}) => {
	const t = useCurrentFrame() / FPS;
	const c = lines.find(([a, b]) => t >= a && t < b);
	if (!c) return null;
	const o = Math.min(1, (t - c[0]) * 7) * Math.min(1, (c[1] - t) * 7);
	const w = React.useContext(ZLand);
	return (<div dir="rtl" style={{position: 'absolute', top: w ? 1500 : 1370, left: w ? LW.x : 0, width: w ? LW.w : 1080, display: 'flex', justifyContent: 'center', opacity: o}}>
		<div style={{maxWidth: w ? 2000 : 940, padding: '12px 32px 16px', borderRadius: 26, background: 'rgba(30,20,16,0.55)', fontFamily: 'Tajawal', fontWeight: 700, fontSize: w ? 72 : 50, lineHeight: 1.38, color: '#fff7ea', textAlign: 'center', textShadow: '0 2px 10px rgba(0,0,0,0.4)'}}>{c[2]}</div>
	</div>);
};
export const Title: React.FC<{t: number; a: number; b: number; big: string; small: string; y?: number}> = ({t, a, b, big, small, y = 300}) => {
	const o = k(t, a, a + 0.6) * (1 - k(t, b - 0.6, b));
	const w = React.useContext(ZLand);
	if (o <= 0) return null;
	return (<div dir="rtl" style={{position: 'absolute', top: w ? 330 : y, width: 1080, textAlign: 'center', opacity: o, transform: w ? 'scale(1.7)' : undefined, transformOrigin: '50% 0'}}>
		<div style={{fontFamily: 'Tajawal', fontWeight: 700, fontSize: 36, color: '#fff3dc', letterSpacing: 2, opacity: 0.85, textShadow: '0 2px 16px rgba(0,0,0,0.5)'}}>{small}</div>
		<div style={{fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 120, color: '#fffaf0', textShadow: '0 4px 30px rgba(60,30,10,0.6)', transform: `translateY(${(1 - o) * 12}px)`}}>{big}</div>
	</div>);
};

/* ---------- props (drawn at a hand, origin = palm) ---------- */
export const Plate: React.FC<{food?: boolean}> = ({food = true}) => (<g><ellipse cx={0} cy={-6} rx={70} ry={18} fill="#f6f1e8" /><ellipse cx={0} cy={-8} rx={50} ry={11} fill="#e8e0d2" />
	{food && <><ellipse cx={-14} cy={-14} rx={20} ry={9} fill="#e9b04a" /><ellipse cx={14} cy={-13} rx={18} ry={8} fill="#c96a3a" /><ellipse cx={0} cy={-20} rx={16} ry={7} fill="#f3e2b0" /></>}</g>);
export const Glass: React.FC = () => (<g><path d="M-16,-44 L16,-44 L12,12 L-12,12 Z" fill="#e6f0f4" opacity={0.8} /><rect x={-12} y={-20} width={24} height={30} fill="#bcd7e6" opacity={0.8} /><path d="M-10,-40 L-8,8" stroke="#fff" strokeWidth={3} opacity={0.7} /></g>);
export const Tray: React.FC = () => (<g><ellipse cx={0} cy={0} rx={120} ry={26} fill="#c9a25a" /><ellipse cx={0} cy={-4} rx={108} ry={20} fill="#ddb86a" />
	<g transform="translate(-40,-10)"><Glass /></g><g transform="translate(40,-6)"><ellipse cx={0} cy={0} rx={40} ry={13} fill="#f4efe6" /><ellipse cx={0} cy={-6} rx={32} ry={9} fill="#e3b05a" /></g></g>);
export const Spoon: React.FC = () => (<g><rect x={-4} y={-60} width={8} height={70} rx={4} fill="#b9b5ae" /><ellipse cx={0} cy={-64} rx={12} ry={16} fill="#cfcbc4" /></g>);
export const Broom: React.FC = () => (<g><rect x={-6} y={-60} width={12} height={420} rx={5} fill="#9a6b3f" /><path d="M-50,350 L50,350 L80,470 L-80,470 Z" fill="#d6b56a" /><path d="M-60,360 L60,360" stroke="#a8823e" strokeWidth={8} /></g>);
export const Cloth: React.FC = () => (<g><rect x={-80} y={-50} width={160} height={36} rx={8} fill="#e8a58a" /><rect x={-80} y={-20} width={160} height={36} rx={8} fill="#f3dccb" /><rect x={-80} y={10} width={160} height={30} rx={8} fill="#c9d6dc" /></g>);
export const Ball: React.FC<{r?: number}> = ({r = 34}) => (<g><circle r={r} fill="#f3f0ea" /><path d={`M${-r},0 Q0,${-r * 0.6} ${r},0`} stroke="#d0473b" strokeWidth={5} fill="none" /><path d={`M${-r * 0.4},${-r * 0.9} Q${r * 0.1},0 ${-r * 0.3},${r * 0.95}`} stroke="#3c6aa8" strokeWidth={5} fill="none" /></g>);
export const Comb: React.FC = () => (<g><rect x={-60} y={-10} width={120} height={22} rx={6} fill="#c98a5a" />{Array.from({length: 11}).map((_, i) => <rect key={i} x={-56 + i * 11} y={10} width={5} height={26} fill="#c98a5a" />)}</g>);

/* ---------- close-up hands ---------- */
type HandSkin = {skin: string; skinS: string; sleeve: string; sleeveS: string; ring?: boolean; thread?: boolean};
export const MOM_H: HandSkin = {skin: '#eec7a6', skinS: '#d6a784', sleeve: '#3f6b6e', sleeveS: '#33585a', ring: true};
export const TEEN_H: HandSkin = {skin: '#f7dcc6', skinS: '#eabfa2', sleeve: '#7d7a4c', sleeveS: '#68663e', thread: true};
export const KID_H: HandSkin = {skin: '#f7dcc6', skinS: '#eabfa2', sleeve: '#e9a59a', sleeveS: '#d48b80'};

/** a big hand: wrist at (0,0) pointing along +y (rotate the group to aim it). curl: 0 open … 1 fist */
export const BigHand: React.FC<{h: HandSkin; curl?: number; s?: number; back?: boolean}> = ({h, curl = 0.2, s = 1, back}) => (<g transform={`scale(${s})`}>
	<path d="M-62,0 Q-70,70 -58,120 L58,120 Q70,70 62,0 Z" fill={back ? h.skinS : h.skin} />
	{[-42, -14, 14, 42].map((x, i) => {const len = [92, 108, 102, 82][i] * (1 - curl * 0.55); return <path key={i} d={limb(x, 112, x + (x * 0.08), 112 + len, 15, 12.5)} fill={i % 2 ? h.skin : mixHex(h.skin, h.skinS, 0.35)} />;})}
	<path d={limb(-64, 40, -108, 112 - curl * 20, 17, 13)} fill={h.skinS} />
	{[-42, -14, 14, 42].map((x, i) => <path key={'k' + i} d={`M${x - 8},${126} q8,6 16,0`} stroke={h.skinS} strokeWidth={2.5} fill="none" opacity={0.7} />)}
	{h.ring && <rect x={4} y={150} width={22} height={9} rx={4} fill="#d9b25a" />}
	{h.thread && <rect x={-66} y={-6} width={132} height={7} rx={3} fill="#c0392b" opacity={0.85} />}
</g>);
const mixHex = (a: string, b: string, q: number) => {const p = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * q).toString(16).padStart(2, '0')).join('');};
export const Sleeve: React.FC<{h: HandSkin; x1: number; y1: number; x2: number; y2: number}> = ({h, x1, y1, x2, y2}) => (<g><path d={limb(x1 + (x1 - x2) * 2, y1 + (y1 - y2) * 2, x2, y2, 95, 78)} fill={h.sleeve} /><path d={limb(x2 - (x2 - x1) * 0.06, y2 - (y2 - y1) * 0.06, x2, y2, 82, 80)} fill={h.sleeveS} /></g>);

/** sink close-up: two hands scrubbing a plate in soapy water */
export const WashClose: React.FC<{t: number; h: HandSkin; still?: number; warm?: number}> = ({t, h, still = 0, warm = 0}) => {
	const sc = (1 - still) * Math.sin(t * 7) * 26;
	return (<g>
		<rect x={-1500} y={-200} width={4080} height={2400} fill={warm ? '#e8c58e' : '#c9ced0'} />
		<rect x={-1500} y={700} width={4080} height={1500} fill={warm ? '#d9a868' : '#a7b1b6'} />
		<ellipse cx={540} cy={1180} rx={520} ry={330} fill={warm ? '#c08f5a' : '#8f9aa0'} />
		<ellipse cx={540} cy={1180} rx={480} ry={300} fill={warm ? '#e7cf9e' : '#c7d6de'} />
		<ellipse cx={540} cy={1200} rx={300} ry={110} fill="#f8f5ef" /><ellipse cx={540} cy={1196} rx={210} ry={70} fill="#ece6da" />
		{Array.from({length: 22}).map((_, i) => <circle key={i} cx={300 + ((i * 97) % 480) + Math.sin(t * 2 + i) * 6} cy={1120 + ((i * 53) % 160)} r={10 + (i % 4) * 6} fill="#fff" opacity={0.45} />)}
		<Sleeve h={h} x1={-120} y1={1900} x2={250} y2={1420} />
		<g transform={`translate(${300 + sc},${1300}) rotate(-130)`}><BigHand h={h} curl={0.35} /></g>
		<Sleeve h={h} x1={1200} y1={1900} x2={830} y2={1400} />
		<g transform={`translate(${790 - sc * 0.4},${1270}) rotate(140)`}><BigHand h={h} curl={0.25} back /></g>
		<g transform={`translate(${560 + sc},${1210})`}><rect x={-46} y={-22} width={92} height={44} rx={12} fill="#f2c94c" /><rect x={-46} y={-22} width={92} height={18} rx={10} fill="#6aa36a" /></g>
	</g>);
};
/** her hand over her mother's on the blanket */
export const HoldClose: React.FC<{t: number; m: 'ill' | 'night' | 'warm'; thumb?: number}> = ({t, m, thumb = 1}) => {
	const bl = m === 'night' ? '#6e6a80' : m === 'ill' ? '#b9a7a0' : '#c78f7a';
	return (<g>
		<rect x={-1500} y={-300} width={4080} height={2600} fill={bl} />
		{Array.from({length: 6}).map((_, i) => <path key={i} d={`M${-1300},${300 + i * 330} Q540,${240 + i * 330} 2400,${320 + i * 330}`} stroke="#000" strokeOpacity={0.08} strokeWidth={30} fill="none" />)}
		<Sleeve h={MOM_H} x1={1400} y1={480} x2={900} y2={820} />
		<g transform="translate(900,820) rotate(56)"><BigHand h={MOM_H} curl={0.12} s={1.25} back /></g>
		<Sleeve h={TEEN_H} x1={-250} y1={1620} x2={560} y2={1130} />
		<g transform={`translate(560,1130) rotate(${-134 + Math.sin(t * 1.2) * 2 * thumb})`}><BigHand h={TEEN_H} curl={0.42} s={1.15} /></g>
	</g>);
};

/* ---------- more props ---------- */
export const Chair: React.FC<{x: number; y: number; s?: number; c?: string; c2?: string}> = ({x, y, s = 1, c = '#8a5a3a', c2 = '#6e452b'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-95} y={-560} width={22} height={560} rx={8} fill={c2} /><rect x={73} y={-560} width={22} height={560} rx={8} fill={c2} />
	<rect x={-95} y={-560} width={190} height={26} rx={10} fill={c} /><rect x={-95} y={-470} width={190} height={18} rx={8} fill={c} />
	<rect x={-110} y={-262} width={220} height={34} rx={10} fill={c} /><rect x={-100} y={-228} width={18} height={228} fill={c2} /><rect x={82} y={-228} width={18} height={228} fill={c2} />
</g>);
export const Pillows: React.FC<{m: 'warm' | 'ill' | 'loss' | 'night' | 'mem'}> = ({m}) => {
	const c = m === 'loss' ? '#dfe4ea' : m === 'night' ? '#a9a8bc' : '#f5efe3', c2 = m === 'loss' ? '#c6ced8' : m === 'night' ? '#8f8ea6' : '#e3d8c4';
	return (<g filter="url(#wc)"><ellipse cx={420} cy={1080} rx={210} ry={120} fill={c2} /><ellipse cx={660} cy={1080} rx={210} ry={120} fill={c2} /><ellipse cx={540} cy={1110} rx={250} ry={120} fill={c} /></g>);
};
export const Book: React.FC = () => (<g><rect x={-58} y={-40} width={56} height={76} rx={4} fill="#7a5a8a" /><rect x={2} y={-40} width={56} height={76} rx={4} fill="#8a6a9a" /><rect x={-52} y={-34} width={48} height={64} fill="#f6f0e4" /><rect x={4} y={-34} width={48} height={64} fill="#f6f0e4" /></g>);
export const Phone: React.FC<{glow?: number}> = ({glow = 1}) => (<g><rect x={-22} y={-40} width={44} height={80} rx={8} fill="#22252b" /><rect x={-18} y={-34} width={36} height={66} rx={4} fill="#9fc6e6" opacity={glow} /></g>);
export const TeaCup: React.FC = () => (<g><ellipse cx={0} cy={-8} rx={40} ry={11} fill="#d9b25a" /><path d="M-16,-50 L16,-50 Q20,-30 12,-14 L-12,-14 Q-20,-30 -16,-50 Z" fill="#f3e8d6" opacity={0.9} /><rect x={-13} y={-40} width={26} height={22} fill="#b5532f" opacity={0.85} /></g>);

/** a figure's sleeve arm drawn as a free curve (shoulder → elbow → hand), used for hugs over another figure */
export const FreeArm: React.FC<{pts: [number, number][]; sleeve: string; skin: string; r?: number}> = ({pts, sleeve, skin, r = 20}) => {
	const [a, b, c] = pts;
	return (<g><path d={limb(a[0], a[1], b[0], b[1], r, r * 0.85)} fill={sleeve} /><path d={limb(b[0], b[1], c[0], c[1], r * 0.85, r * 0.72)} fill={sleeve} />
		<ellipse cx={c[0] + (c[0] - b[0]) * 0.12} cy={c[1] + (c[1] - b[1]) * 0.12} rx={r * 0.8} ry={r * 1.05} fill={skin} transform={`rotate(${(Math.atan2(c[1] - b[1], c[0] - b[0]) * 180) / Math.PI - 90} ${c[0] + (c[0] - b[0]) * 0.12} ${c[1] + (c[1] - b[1]) * 0.12})`} /></g>);
};

/* ---------- shot runner: shots dissolve into one another ---------- */
export type Shot = {a: number; b: number; x?: number; f: (t: number, lt: number) => React.ReactNode};
export const Shots: React.FC<{t: number; list: Shot[]}> = ({t, list}) => (<>
	{list.map((s, i) => {
		const x = s.x ?? 0.35;
		const nx = list[i + 1]?.x ?? 0.35;
		if (t < s.a || t >= s.b + nx) return null;
		const o = i === 0 || x === 0 ? 1 : k(t, s.a, s.a + x);
		return <g key={i} opacity={o}>{s.f(t, t - s.a)}</g>;
	})}
</>);
