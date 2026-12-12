// Flat-vector cast of «الاتصال الأخير», matching the fixed character sheet:
// front view, big anime eyes, two-tone shading (right half darker), rounded limbs.
import React from 'react';

export type Who = 'reem12' | 'reem18' | 'reemUni' | 'reem19' | 'zaid' | 'sara' | 'abu' | 'um' | 'brother' | 'haidar';
export type Mouth = 'smile' | 'o' | 'sad' | 'flat' | 'talk' | 'grin';

export type PersonProps = {
	who: Who; x?: number; y?: number; s?: number; id: string;
	armL?: [number, number]; armR?: [number, number]; // [shoulder deg, elbow deg]; 0 = hanging down, + = outward
	blink?: number; mouth?: Mouth; talk?: number; look?: [number, number]; tilt?: number;
	tears?: number; brows?: number; // brows: -1 worried, 0 neutral, 1 determined
	sparkle?: number; phone?: 'R' | 'L' | 'ear'; flip?: boolean; opacity?: number; legsOff?: boolean;
	itemL?: React.ReactNode; itemR?: React.ReactNode; armsFront?: boolean; front?: React.ReactNode; overHead?: React.ReactNode;
};

type Cfg = {
	leg: number; torso: number; sw: number; hs: number; skin: string; skinS: string; hair: string; hairHi: string;
	top: string; topS: string; low: string; lowS: string; shoe: string; long?: 'dress' | 'skirt' | 'robe' | 'kid';
	sleeve: 'long' | 'rolled' | 'short'; hairStyle: 'long' | 'braids' | 'short' | 'bob' | 'bald' | 'hijab' | 'spiky'; clip?: boolean;
	beard?: string; moustache?: string; glasses?: boolean; dots?: boolean; inner?: string; buttons?: boolean; blushA?: number; lines?: boolean;
};

const C: Record<Who, Cfg> = {
	reem12: {leg: 250, torso: 150, sw: 60, hs: 0.93, skin: '#f6d6bc', skinS: '#e9c2a5', hair: '#16132a', hairHi: '#3b3d6a', top: '#f2c14e', topS: '#d6a534', low: '#f6d6bc', lowS: '#e9c2a5', shoe: '#e0464f', long: 'kid', sleeve: 'short', hairStyle: 'braids', blushA: 0.55},
	reem18: {leg: 330, torso: 205, sw: 78, hs: 1, skin: '#f6d6bc', skinS: '#e9c2a5', hair: '#16132a', hairHi: '#3b3d6a', top: '#9ba2c6', topS: '#848bb5', low: '#9ba2c6', lowS: '#848bb5', shoe: '#efe9e4', sleeve: 'long', hairStyle: 'long', dots: true, blushA: 0.45},
	reemUni: {leg: 330, torso: 205, sw: 80, hs: 1, skin: '#f6d6bc', skinS: '#e9c2a5', hair: '#16132a', hairHi: '#3b3d6a', top: '#eadbc5', topS: '#d6c3a6', low: '#2c3550', lowS: '#232a42', shoe: '#5a3a2c', long: 'skirt', sleeve: 'long', hairStyle: 'long', inner: '#407c85', blushA: 0.45},
	reem19: {leg: 330, torso: 205, sw: 80, hs: 1, skin: '#f6d6bc', skinS: '#e9c2a5', hair: '#16132a', hairHi: '#3b3d6a', top: '#7b2d3a', topS: '#5e1f2b', low: '#2c3550', lowS: '#232a42', shoe: '#5a3a2c', long: 'skirt', sleeve: 'long', hairStyle: 'long', clip: true, blushA: 0.5},
	brother: {leg: 345, torso: 230, sw: 92, hs: 1.02, skin: '#dcae86', skinS: '#c99772', hair: '#141214', hairHi: '#3a3638', top: '#2e4d40', topS: '#223a30', low: '#3c3f49', lowS: '#30333c', shoe: '#efeae6', sleeve: 'long', hairStyle: 'spiky', blushA: 0},
	haidar: {leg: 345, torso: 232, sw: 94, hs: 1.02, skin: '#d9a982', skinS: '#c4936c', hair: '#18140f', hairHi: '#3a3328', top: '#4b5068', topS: '#3a3e54', low: '#2a2e3a', lowS: '#21242e', shoe: '#5a3a2c', sleeve: 'long', hairStyle: 'short', inner: '#f4f2ee', blushA: 0},
	zaid: {leg: 345, torso: 235, sw: 96, hs: 1.03, skin: '#dcae86', skinS: '#c99772', hair: '#141214', hairHi: '#3a3638', top: '#a9c4dd', topS: '#8fb0d0', low: '#3c3f49', lowS: '#30333c', shoe: '#2b2522', sleeve: 'rolled', hairStyle: 'short', beard: '#7d463b', buttons: true, blushA: 0},
	sara: {leg: 320, torso: 200, sw: 76, hs: 0.98, skin: '#f1c9a8', skinS: '#e2b493', hair: '#4a2f21', hairHi: '#6e4a36', top: '#6e7f50', topS: '#5a6a40', low: '#2a2c33', lowS: '#202228', shoe: '#2a2c33', sleeve: 'long', hairStyle: 'bob', glasses: true, inner: '#f3efe6', blushA: 0.3},
	abu: {leg: 340, torso: 235, sw: 94, hs: 1.03, skin: '#c99a72', skinS: '#b5875f', hair: '#6d6c68', hairHi: '#86857f', top: '#cfcac1', topS: '#b4aea4', low: '#cfcac1', lowS: '#b4aea4', shoe: '#5a3a2c', long: 'robe', sleeve: 'long', hairStyle: 'bald', moustache: '#9c9c98', buttons: true, blushA: 0, lines: true},
	um: {leg: 320, torso: 200, sw: 80, hs: 0.98, skin: '#efc6a6', skinS: '#ddb190', hair: '#2f3553', hairHi: '#454c70', top: '#6a303a', topS: '#54222c', low: '#6a303a', lowS: '#54222c', shoe: '#2a2026', long: 'dress', sleeve: 'long', hairStyle: 'hijab', blushA: 0.15, lines: true},
};

const rad = (d: number) => (d * Math.PI) / 180;

/* one arm: shoulder at (sx,sy). side = -1 (character's right, viewer left) / +1 */
const Arm: React.FC<{sx: number; sy: number; side: number; a: [number, number]; cf: Cfg; len: number; phone?: boolean; item?: React.ReactNode}> = ({sx, sy, side, a, cf, len, phone, item}) => {
	const L1 = len * 0.5, L2 = len * 0.5;
	const a1 = rad(a[0]) * side, a2 = rad(a[0] + a[1]) * side;
	const ex = sx + Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1;
	const hx = ex + Math.sin(a2) * L2, hy = ey + Math.cos(a2) * L2;
	const w = cf.sw * 0.42;
	const upper = cf.sleeve === 'short' ? cf.skin : cf.top;
	const fore = cf.sleeve === 'long' ? cf.top : cf.skin;
	const sh = side > 0 ? cf.topS : cf.top;
	return (<g>
		<line x1={sx} y1={sy} x2={ex} y2={ey} stroke={side > 0 ? (cf.sleeve === 'short' ? cf.skinS : sh) : upper} strokeWidth={w} strokeLinecap="round" />
		{cf.sleeve === 'short' && <circle cx={sx} cy={sy + 6} r={w * 0.62} fill={side > 0 ? cf.topS : cf.top} />}
		{cf.sleeve === 'rolled' && <line x1={ex - Math.sin(a1) * 10} y1={ey - Math.cos(a1) * 10} x2={ex} y2={ey} stroke={cf.topS} strokeWidth={w + 6} strokeLinecap="round" />}
		<line x1={ex} y1={ey} x2={hx} y2={hy} stroke={side > 0 && cf.sleeve === 'long' ? cf.topS : side > 0 ? cf.skinS : fore} strokeWidth={w * 0.92} strokeLinecap="round" />
		{item && <g transform={`translate(${hx},${hy})`}>{item}</g>}
		<circle cx={hx} cy={hy} r={w * 0.5} fill={cf.skin} />
		{phone && <g transform={`translate(${hx},${hy - 18}) rotate(${(a[0] + a[1]) * side * 0.2})`}>
			<rect x={-22} y={-40} width={44} height={78} rx={8} fill="#1d1f2a" />
			<rect x={-18} y={-35} width={36} height={66} rx={5} fill="#8fd0ff" opacity={0.9} />
			<circle cx={hx > sx ? -10 : 10} cy={8} r={w * 0.38} fill={cf.skin} />
		</g>}
	</g>);
};

const Eye: React.FC<{x: number; y: number; side: number; blink: number; look: [number, number]; sparkle: number; brows: number}> = ({x, y, side, blink, look, sparkle, brows}) => {
	const open = 1 - blink;
	return (<g transform={`translate(${x},${y})`}>
		<g transform={`scale(1,${Math.max(0.06, open)})`}>
			<ellipse cx={0} cy={0} rx={17} ry={19} fill="#fff" />
			<ellipse cx={look[0] * 4} cy={1 + look[1] * 3} rx={13} ry={16} fill="#8a5630" />
			<ellipse cx={look[0] * 4} cy={-4 + look[1] * 3} rx={13} ry={9} fill="#5e3618" opacity={0.6} />
			<ellipse cx={look[0] * 4} cy={2 + look[1] * 3} rx={7} ry={9} fill="#1c0f0a" />
			<circle cx={look[0] * 4 - 5} cy={-6 + look[1] * 3} r={5 + sparkle * 2} fill="#fff" />
			<circle cx={look[0] * 4 + 5} cy={7 + look[1] * 3} r={2.4 + sparkle * 1.5} fill="#fff" opacity={0.9} />
			{sparkle > 0 && <path d={`M${look[0] * 4 + 6},-2 l2,-5 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2z`} fill="#fff" opacity={sparkle} />}
		</g>
		{/* upper lash line + outer flick */}
		<path d={`M${-19 * side},${4 - 20 * open} Q0,${-24 * open - 2} ${19 * side},${-12 * open} L${25 * side},${-16 * open - 4} L${20 * side},${-8 * open}`} fill="none" stroke="#1a1016" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
		{/* brow */}
		<path d={`M${-16 * side},${-30 + brows * (side > 0 ? -3 : -3)} Q${0},${-36 - brows * 2} ${16 * side},${-31 + brows * 5}`} transform={`rotate(${brows < 0 ? -10 * side * brows : 0})`} fill="none" stroke="#2b1a14" strokeWidth={3.2} strokeLinecap="round" />
	</g>);
};

export const Person: React.FC<PersonProps> = (p) => {
	const cf = C[p.who];
	const {x = 0, y = 0, s = 1, blink = 0, look = [0, 0], tilt = 0, tears = 0, brows = 0, sparkle = 0, mouth = 'smile', talk = 0} = p;
	const hipY = -cf.leg, shY = hipY - cf.torso, sw = cf.sw;
	const neckH = 36 * cf.hs;
	const faceCY = shY - neckH - 52 * cf.hs;
	const id = p.id;
	const armLen = cf.torso * 1.45;
	const armL = p.armL ?? [8, 0], armR = p.armR ?? [8, 0];
	const kid = cf.long === 'kid';
	// lower body
	const hemY = cf.long === 'dress' || cf.long === 'robe' ? -28 : cf.long === 'skirt' ? hipY + 40 : kid ? hipY + cf.leg * 0.42 : hipY;
	const skirtHem = -40;
	const shade = (d: string, fill: string, fillS: string, key: string) => (<g key={key}>
		<path d={d} fill={fill} />
		<clipPath id={`${id}-${key}`}><path d={d} /></clipPath>
		<rect x={0} y={-2000} width={400} height={4000} fill={fillS} clipPath={`url(#${id}-${key})`} />
	</g>);
	const torsoD = `M${-sw},${shY + 30} Q${-sw},${shY} ${-sw + 30},${shY} L${sw - 30},${shY} Q${sw},${shY} ${sw},${shY + 30} L${sw + (cf.long ? 10 : 0)},${hemY} L${-sw - (cf.long ? 10 : 0)},${hemY} Z`;
	const kidSkirt = `M${-sw + 4},${hipY - 30} L${sw - 4},${hipY - 30} L${sw + 34},${hemY} L${-sw - 34},${hemY} Z`;
	const hairBack = () => {
		const hs = cf.hs;
		if (cf.hairStyle === 'long') return <path d={`M${-92 * hs},${faceCY - 40} Q${-92 * hs},${faceCY - 128 * hs} 0,${faceCY - 128 * hs} Q${92 * hs},${faceCY - 128 * hs} ${92 * hs},${faceCY - 40} L${96 * hs},${hipY + 10} L${-96 * hs},${hipY + 10} Z`} fill={cf.hair} />;
		if (cf.hairStyle === 'bob') return <path d={`M${-86 * hs},${faceCY - 30} Q${-86 * hs},${faceCY - 125 * hs} 0,${faceCY - 125 * hs} Q${86 * hs},${faceCY - 125 * hs} ${86 * hs},${faceCY - 30} L${92 * hs},${faceCY + 75 * hs} L${-92 * hs},${faceCY + 75 * hs} Z`} fill={cf.hair} />;
		if (cf.hairStyle === 'hijab') return <path d={`M${-100 * hs},${faceCY - 20} Q${-100 * hs},${faceCY - 140 * hs} 0,${faceCY - 140 * hs} Q${100 * hs},${faceCY - 140 * hs} ${100 * hs},${faceCY - 20} L${110 * hs},${shY + 90} L${-110 * hs},${shY + 90} Z`} fill={cf.hair} />;
		return null;
	};
	const faceD = (hs: number) => `M${-60 * hs},${faceCY - 58 * hs} L${60 * hs},${faceCY - 58 * hs} L${60 * hs},${faceCY + 18 * hs} Q${58 * hs},${faceCY + 45 * hs} ${22 * hs},${faceCY + 62 * hs} Q0,${faceCY + 70 * hs} ${-22 * hs},${faceCY + 62 * hs} Q${-58 * hs},${faceCY + 45 * hs} ${-60 * hs},${faceCY + 18 * hs} Z`;
	const hs = cf.hs;
	const mo = talk > 0 ? (0.5 + 0.5 * Math.sin(talk * 20)) * 1 : 0;
	const mouthEl = () => {
		const my = faceCY + 38 * hs;
		if (mouth === 'o' || (mouth === 'talk' && mo > 0.15)) return <ellipse cx={0} cy={my} rx={7} ry={mouth === 'o' ? 9 : 3 + mo * 6} fill="#7a2e2e" />;
		if (mouth === 'sad') return <path d={`M-12,${my + 5} Q0,${my - 5} 12,${my + 5}`} fill="none" stroke="#7a3a30" strokeWidth={3.5} strokeLinecap="round" />;
		if (mouth === 'flat') return <path d={`M-10,${my} L10,${my}`} stroke="#7a3a30" strokeWidth={3.5} strokeLinecap="round" />;
		if (mouth === 'grin') return <path d={`M-16,${my - 3} Q0,${my + 16} 16,${my - 3} Z`} fill="#7a2e2e" stroke="#7a2e2e" strokeWidth={2} strokeLinejoin="round" />;
		return <path d={`M-12,${my - 2} Q0,${my + 9} 12,${my - 2}`} fill="none" stroke="#7a3a30" strokeWidth={3.5} strokeLinecap="round" />;
	};
	const armsEl = (<>
		<Arm sx={-sw + 18} sy={shY + 22} side={-1} a={armR} cf={cf} len={armLen} phone={p.phone === 'R'} item={p.itemR} />
		<Arm sx={sw - 18} sy={shY + 22} side={1} a={armL} cf={cf} len={armLen} phone={p.phone === 'L'} item={p.itemL} />
	</>);
	return (<g transform={`translate(${x},${y}) scale(${(p.flip ? -1 : 1) * s},${s})`} opacity={p.opacity ?? 1}>
		<ellipse cx={0} cy={0} rx={sw + 40} ry={16} fill="#000" opacity={0.12} />
		{hairBack()}
		{/* legs */}
		{!p.legsOff && cf.long !== 'robe' && cf.long !== 'dress' && <g>
			<rect x={-sw * 0.62} y={hipY - 10} width={sw * 0.56} height={cf.leg - 6} rx={12} fill={cf.low} />
			<rect x={sw * 0.06} y={hipY - 10} width={sw * 0.56} height={cf.leg - 6} rx={12} fill={cf.lowS} />
			{kid && <><rect x={-sw * 0.6} y={-70} width={sw * 0.5} height={62} rx={10} fill="#fff" /><rect x={sw * 0.1} y={-70} width={sw * 0.5} height={62} rx={10} fill="#f1ece8" /></>}
		</g>}
		{!p.legsOff && <><ellipse cx={-sw * 0.34} cy={-6} rx={sw * 0.42} ry={15} fill={cf.shoe} /><ellipse cx={sw * 0.34} cy={-6} rx={sw * 0.42} ry={15} fill={cf.shoe} /></>}
		{/* skirt / long garment */}
		{cf.long === 'skirt' && shade(`M${-sw + 6},${hipY - 20} L${sw - 6},${hipY - 20} L${sw + 14},${skirtHem} L${-sw - 14},${skirtHem} Z`, cf.low, cf.lowS, 'sk')}
		{kid && shade(kidSkirt, cf.top, cf.topS, 'ks')}
		{/* braids (kid) */}
		{cf.hairStyle === 'braids' && [-1, 1].map((sd) => <g key={sd}>
			{Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={sd * 82 * hs + Math.sin(i * 1.3) * 4} cy={faceCY + 10 + i * 30} rx={15} ry={17} fill={cf.hair} />)}
			<path d={`M${sd * 82 * hs - 16},${faceCY + 225} l16,10 l16,-10 l-4,18 l-12,-6 l-12,6z`} fill="#d8383f" />
			<rect x={sd * 82 * hs - 6} y={faceCY + 228} width={12} height={22} rx={4} fill={cf.hair} />
		</g>)}
		{/* torso */}
		{shade(torsoD, cf.top, cf.topS, 'to')}
		{cf.inner && <rect x={-sw * 0.28} y={shY + 2} width={sw * 0.56} height={(cf.long === 'skirt' ? hipY - 20 : hipY) - shY} fill={cf.inner} />}
		{cf.inner && cf.who !== 'reemUni' && null}
		{p.who === 'reem19' && Array.from({length: 8}).map((_, i) => <line key={'st' + i} x1={-sw + 6} y1={shY + 40 + i * 18} x2={sw - 6} y2={shY + 40 + i * 18} stroke={cf.topS} strokeWidth={2} opacity={0.5} />)}
		{cf.dots && Array.from({length: 30}).map((_, i) => {const r1 = Math.sin(i * 127.1) * 43758.5; const r2 = Math.sin(i * 311.7) * 23421.6; return <circle key={i} cx={-sw + 12 + (r1 - Math.floor(r1)) * (sw * 2 - 24)} cy={shY + 18 + (r2 - Math.floor(r2)) * (cf.torso - 10)} r={3} fill="#fff" opacity={0.8} />;})}
		{cf.buttons && <g><line x1={0} y1={shY + 8} x2={0} y2={cf.long === 'robe' ? shY + 150 : hipY} stroke={cf.topS} strokeWidth={3} />
			{Array.from({length: cf.long === 'robe' ? 4 : 6}).map((_, i) => <circle key={i} cx={0} cy={shY + 26 + i * 34} r={3.5} fill="#f4f6fa" />)}
			{p.who === 'zaid' && <rect x={-sw * 0.62} y={shY + 40} width={28} height={28} fill="none" stroke={cf.topS} strokeWidth={3} />}</g>}
		{p.who === 'um' && <path d={`M${-30},${shY + 90} L0,${shY + 130} L30,${shY + 90}`} fill="none" stroke="#4a1a22" strokeWidth={3} opacity={0} />}
		{/* neck */}
		<rect x={-17 * hs} y={shY - neckH - 4} width={34 * hs} height={neckH + 14} fill={cf.skinS} />
		{p.front}
		{!p.armsFront && armsEl}
		{cf.hairStyle === 'hijab' && <path d={`M${-104 * hs},${faceCY + 10} L${-112 * hs},${shY + 95} Q0,${shY + 120} ${112 * hs},${shY + 95} L${104 * hs},${faceCY + 10} Z`} fill={cf.hair} />}
		{/* head */}
		<g transform={`rotate(${tilt} 0 ${shY - neckH})`}>
			{cf.hairStyle === 'short' || cf.hairStyle === 'bald' || cf.hairStyle === 'spiky' ? <>
				<ellipse cx={-62 * hs} cy={faceCY + 2} rx={11} ry={16} fill={cf.skin} /><ellipse cx={62 * hs} cy={faceCY + 2} rx={11} ry={16} fill={cf.skinS} />
			</> : null}
			<path d={faceD(hs)} fill={cf.skin} />
			<clipPath id={`${id}-face`}><path d={faceD(hs)} /></clipPath>
			<rect x={28 * hs} y={faceCY - 80} width={60} height={160} fill={cf.skinS} opacity={0.55} clipPath={`url(#${id}-face)`} />
			{cf.lines && <g stroke={cf.skinS} strokeWidth={2.5} fill="none"><path d={`M${-40},${faceCY + 22} q6,8 0,14`} /><path d={`M${40},${faceCY + 22} q-6,8 0,14`} /></g>}
			{cf.beard && <path d={`M${-60 * hs},${faceCY - 4} L${-56 * hs},${faceCY + 26 * hs} Q${-40 * hs},${faceCY + 66 * hs} 0,${faceCY + 74 * hs} Q${40 * hs},${faceCY + 66 * hs} ${56 * hs},${faceCY + 26 * hs} L${60 * hs},${faceCY - 4} L${52 * hs},${faceCY + 20} Q${30},${faceCY + 52} 0,${faceCY + 52} Q${-30},${faceCY + 52} ${-52 * hs},${faceCY + 20} Z`} fill={cf.beard} />}
			{cf.beard && <path d={`M-22,${faceCY + 28 * hs} Q0,${faceCY + 18 * hs} 22,${faceCY + 28 * hs} Q0,${faceCY + 34 * hs} -22,${faceCY + 28 * hs}`} fill={cf.beard} />}
			{cf.moustache && <path d={`M-22,${faceCY + 28 * hs} Q0,${faceCY + 16 * hs} 22,${faceCY + 28 * hs} Q0,${faceCY + 36 * hs} -22,${faceCY + 28 * hs}`} fill={cf.moustache} />}
			{/* hair front */}
			{cf.hairStyle === 'long' || cf.hairStyle === 'braids' ? <g>
				<path d={`M${-68 * hs},${faceCY + 10} Q${-74 * hs},${faceCY - 122 * hs} 0,${faceCY - 120 * hs} Q${74 * hs},${faceCY - 122 * hs} ${68 * hs},${faceCY + 10} L${58 * hs},${faceCY - 40 * hs} L${44 * hs},${faceCY - 18 * hs} L${36 * hs},${faceCY - 52 * hs} L${18 * hs},${faceCY - 30 * hs} L${8 * hs},${faceCY - 58 * hs} L${-8 * hs},${faceCY - 26 * hs} L${-20 * hs},${faceCY - 56 * hs} L${-36 * hs},${faceCY - 30 * hs} L${-44 * hs},${faceCY - 54 * hs} L${-58 * hs},${faceCY - 26 * hs} Z`} fill={cf.hair} />
				<ellipse cx={-14 * hs} cy={faceCY - 100 * hs} rx={36 * hs} ry={11 * hs} fill={cf.hairHi} transform={`rotate(-8 ${-14 * hs} ${faceCY - 100 * hs})`} />
			</g> : null}
			{cf.hairStyle === 'short' && <g>
				<path d={`M${-66 * hs},${faceCY - 6} L${-68 * hs},${faceCY - 70 * hs} Q${-64 * hs},${faceCY - 125 * hs} 0,${faceCY - 125 * hs} Q${64 * hs},${faceCY - 125 * hs} ${68 * hs},${faceCY - 70 * hs} L${66 * hs},${faceCY - 6} L${58 * hs},${faceCY - 6} L${56 * hs},${faceCY - 52 * hs} L${-56 * hs},${faceCY - 52 * hs} L${-58 * hs},${faceCY - 6} Z`} fill={cf.hair} />
				<ellipse cx={-16} cy={faceCY - 106 * hs} rx={30} ry={9} fill={cf.hairHi} />
			</g>}
			{cf.hairStyle === 'spiky' && <g>
				<path d={`M${-66 * hs},${faceCY - 6} L${-70 * hs},${faceCY - 80 * hs} L${-60 * hs},${faceCY - 120 * hs} L${-30 * hs},${faceCY - 112 * hs} L${-14 * hs},${faceCY - 142 * hs} L${8 * hs},${faceCY - 116 * hs} L${34 * hs},${faceCY - 150 * hs} L${44 * hs},${faceCY - 114 * hs} L${70 * hs},${faceCY - 124 * hs} L${68 * hs},${faceCY - 70 * hs} L${66 * hs},${faceCY - 6} L${58 * hs},${faceCY - 6} L${56 * hs},${faceCY - 52 * hs} L${-56 * hs},${faceCY - 52 * hs} L${-58 * hs},${faceCY - 6} Z`} fill={cf.hair} />
			</g>}
			{cf.clip && <rect x={34 * hs} y={faceCY - 92 * hs} width={34} height={10} rx={4} fill="#e8c160" transform={`rotate(30 ${50 * hs} ${faceCY - 88 * hs})`} />}
			{cf.hairStyle === 'bob' && <g>
				<path d={`M${-78 * hs},${faceCY + 20} Q${-82 * hs},${faceCY - 120 * hs} 0,${faceCY - 118 * hs} Q${82 * hs},${faceCY - 120 * hs} ${78 * hs},${faceCY + 20} L${62 * hs},${faceCY - 30} Q${0},${faceCY - 70 * hs} ${-62 * hs},${faceCY - 30} Z`} fill={cf.hair} />
				<ellipse cx={-14} cy={faceCY - 98 * hs} rx={32} ry={10} fill={cf.hairHi} />
			</g>}
			{cf.hairStyle === 'bald' && <g>
				<path d={`M${-68 * hs},${faceCY + 6} L${-70 * hs},${faceCY - 70 * hs} Q${-66 * hs},${faceCY - 124 * hs} 0,${faceCY - 124 * hs} Q${66 * hs},${faceCY - 124 * hs} ${70 * hs},${faceCY - 70 * hs} L${68 * hs},${faceCY + 6} L${60 * hs},${faceCY + 6} L${58 * hs},${faceCY - 56 * hs} L${-58 * hs},${faceCY - 56 * hs} L${-60 * hs},${faceCY + 6} Z`} fill={cf.hair} />
				<ellipse cx={0} cy={faceCY - 80 * hs} rx={42} ry={14} fill={cf.skin} />
			</g>}
			{cf.hairStyle === 'hijab' && <path d={`M${-78 * hs},${faceCY + 60} Q${-84 * hs},${faceCY - 122 * hs} 0,${faceCY - 122 * hs} Q${84 * hs},${faceCY - 122 * hs} ${78 * hs},${faceCY + 60} L${62 * hs},${faceCY + 10} L${60 * hs},${faceCY - 56 * hs} Q0,${faceCY - 76 * hs} ${-60 * hs},${faceCY - 56 * hs} L${-62 * hs},${faceCY + 10} Z`} fill={cf.hair} />}
			{cf.hairStyle === 'hijab' && <ellipse cx={-18} cy={faceCY - 98 * hs} rx={30} ry={9} fill={cf.hairHi} />}
			{/* face features */}
			{(cf.blushA ?? 0) > 0 && <><ellipse cx={-38 * hs} cy={faceCY + 18 * hs} rx={14} ry={8} fill="#f08a8a" opacity={cf.blushA! * 0.6} /><ellipse cx={38 * hs} cy={faceCY + 18 * hs} rx={14} ry={8} fill="#f08a8a" opacity={cf.blushA! * 0.6} /></>}
			<Eye x={-26 * hs} y={faceCY - 4 * hs} side={-1} blink={blink} look={look} sparkle={sparkle} brows={brows} />
			<Eye x={26 * hs} y={faceCY - 4 * hs} side={1} blink={blink} look={look} sparkle={sparkle} brows={brows} />
			{cf.glasses && <g fill="none" stroke="#2a201c" strokeWidth={5}><circle cx={-27 * hs} cy={faceCY - 4 * hs} r={24} /><circle cx={27 * hs} cy={faceCY - 4 * hs} r={24} /><path d={`M-4,${faceCY - 6} L4,${faceCY - 6}`} /><path d={`M${-51 * hs},${faceCY - 8} L${-62 * hs},${faceCY - 12}`} /><path d={`M${51 * hs},${faceCY - 8} L${62 * hs},${faceCY - 12}`} /></g>}
			<path d={`M-3,${faceCY + 14 * hs} q4,6 6,4`} fill="none" stroke={cf.skinS} strokeWidth={3} strokeLinecap="round" />
			{mouthEl()}
			{tears > 0 && [-1, 1].map((sd) => {
				const k = tears % 1;
				return <g key={sd} opacity={Math.min(1, tears * 3)}>
					<path d={`M${sd * 30 * hs},${faceCY + 12} q${sd * 3},${20} 0,${30 + k * 28}`} fill="none" stroke="#9fd3f0" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
					<ellipse cx={sd * 30 * hs + sd * 1} cy={faceCY + 46 + k * 30} rx={5} ry={7} fill="#bfe6fb" />
				</g>;
			})}
			{p.overHead}
		</g>
		{p.armsFront && armsEl}
	</g>);
};
