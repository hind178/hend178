import React from 'react';
// @ts-ignore
import {HIND} from './parts.js';
// @ts-ignore
import {familyDefs, neck, ears, beard, maleFace, motherFace, hairFront, bust} from './family.js';
// @ts-ignore
import {hairDefs, hairBackA, hairFrontA, neckA} from './hairAdult.js';

const MIRROR = 'translate(1000,0) scale(-1,1)';
const prefixIds = (html: string, p: string) => html.replace(/id="([^"]+)"/g, `id="${p}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`);

export type CharCfg = {key: string; hairStyle?: string; mother?: boolean; swap?: Record<string, string>; head: 'hijabMirror' | 'hijab' | 'male' | 'hair'; hem: number; pockets: boolean; floral?: boolean; shoeBrown?: boolean; young?: boolean; beanie?: string};

export type Pose = {
	t: number; p?: number; walk?: number; look?: number; smile?: number; wave?: number;
	armL?: [number, number]; armR?: [number, number]; // [upper, forearm] screen degrees, overrides walking swing
	gx?: number; gy?: number; browIn?: number; browUp?: number; mouthO?: number; headTilt?: number;
	turn?: number; // -1..1: body turns toward viewer-left (-) or viewer-right (+)
};

const blinkAt = (t: number, k: number) => {
	const ph = (t + 0.7 + k) % 3.4;
	return ph < 0.06 ? 1 - ph / 0.06 : ph < 0.14 ? (ph - 0.06) / 0.08 : 1;
};

export function makeCharacter(cfg: CharCfg) {
	const pf = cfg.key + '_';
	const sw = (h: string) => {
		let o = h;
		for (const [a, b] of Object.entries(cfg.swap || {})) o = o.split(a).join(b);
		if (cfg.shoeBrown) o = o.replace('stop-color="#ffffff"/><stop offset="0.7"', 'stop-color="#9a6a48"/><stop offset="0.7"');
		return prefixIds(o, pf);
	};
	const hair = cfg.head === 'hair';
	const DEFS = sw(HIND.defs() + familyDefs() + (hair ? hairDefs() : ''));
	const LEG_L = sw(HIND.trousers('L')), LEG_R = sw(HIND.trousers('R'));
	const SHOE_L = sw(HIND.sneakers('L')), SHOE_R = sw(HIND.sneakers('R')), SHADOW = sw(HIND.sneakers('shadow'));
	const TORSO = sw(HIND.blouseStrip(cfg.hem) + HIND.cardigan(cfg.hem, cfg.pockets));
	const AL_U = sw(HIND.armUpper('aL')), AL_L = sw(HIND.armLower('aL')), AR_U = sw(HIND.armUpper('aR')), AR_L = sw(HIND.armLower('aR'));
	const WATCH = sw(HIND.watch());
	const floral = cfg.floral ? `<clipPath id="flr"><path d="${HIND.HIJAB_HEAD} ${HIND.FACE_HOLE}" clip-rule="evenodd"/></clipPath><rect x="300" y="100" width="400" height="520" fill="url(#fFloral)" clip-path="url(#flr)" opacity="0.8"/>` : '';
	const HIJAB = hair ? sw(hairFrontA(cfg.hairStyle)) : cfg.head === 'male' ? '' : sw(HIND.hijabFront() + floral + HIND.hijabWrap());
	const TAIL = hair || cfg.head === 'male' ? '' : sw(HIND.hijabTail() + (cfg.head === 'hijabMirror' ? HIND.tailBorder() : ''));
	const BACK = hair ? sw(hairBackA(cfg.hairStyle)) : cfg.head === 'male' ? '' : sw(HIND.hijabBack());
	const CAP = hair || cfg.head === 'male' ? '' : sw(HIND.underCap());
	const MALE_PRE = hair ? sw(neckA()) : cfg.head === 'male' ? sw(neck(40) + `<path d="M458,452 L500,500 L542,452 L558,474 L500,522 L442,474 Z" fill="#f4ecdc" stroke="#9a8564" stroke-width="1.6"/>` + ears()) : '';
	const BEANIE = cfg.beanie ? `<path d="M398,262 C392,170 446,126 500,126 C554,126 608,170 602,262 C570,246 530,240 500,240 C470,240 430,246 398,262 Z" fill="${cfg.beanie}" stroke="#1e2a1a" stroke-width="1.8"/><path d="M394,266 C430,244 570,244 606,266 L606,236 C570,216 430,216 394,236 Z" fill="${cfg.beanie}" stroke="#1e2a1a" stroke-width="1.6" opacity="0.92"/>${[420, 450, 480, 510, 540, 570].map((x) => `<path d="M${x},232 L${x},258" stroke="#1e2a1a" stroke-width="1.4" opacity="0.4"/>`).join('')}<circle cx="500" cy="122" r="22" fill="#f1ead8" stroke="#8a8270" stroke-width="1.4"/>` : '';
	const MALE_POST = cfg.head === 'male' ? sw((cfg.young ? hairFront('brother') : beard() + hairFront('father')) + BEANIE) : '';
	const hm = cfg.head === 'hijabMirror' ? MIRROR : undefined;
	const S = (html: string, transform?: string) => <g transform={transform} dangerouslySetInnerHTML={{__html: html}} />;
	const seed = cfg.key.length * 0.37;

	const Char: React.FC<{x: number; y: number; scale: number; pose: Pose; only?: 'armL'}> = ({x, y, scale, pose, only}) => {
		const {t, p = 0, walk = 0, look = 0, smile = 0, wave = 0} = pose;
		const s = Math.sin(p), c = Math.cos(p);
		const liftL = Math.max(0, s) * walk, liftR = Math.max(0, -s) * walk;
		const fwdL = 34 * c * walk, fwdR = -34 * c * walk;
		const bob = -7 * Math.abs(s) * walk, sway = 5 * s * walk, lean = 0.8 * s * walk;
		const breathe = 1 + 0.005 * Math.sin(t * 2 * Math.PI * 0.3 + seed);
		const [luA, lfA] = pose.armL ?? [-3 * s * walk + 1.5, 0];
		const [ruA, rfA] = pose.armR ?? [(3 * s * walk - 1.5) * (1 - wave) - 42 * wave, -102 * wave + 12 * wave * Math.sin(t * 2 * Math.PI * 1.6)];
		const head = (pose.headTilt ?? 0) + 3.5 * look + 0.8 * Math.sin(t * 2 * Math.PI * 0.21 + seed) - 1.2 * s * walk;
		const tn = pose.turn ?? 0;
		const P = {gx: (pose.gx ?? 3.5 * look) + 4 * tn, gy: pose.gy ?? -4 * look, open: blinkAt(t, seed), browUp: (pose.browUp ?? 0) + 3 * look, smile, browIn: pose.browIn ?? 0, mouthO: pose.mouthO ?? 0};
		const face = sw(cfg.head === 'male' ? maleFace(P) : cfg.mother ? motherFace(P) : HIND.face(P));
		const tailSwing = 1.6 * s * walk + 0.6 * Math.sin(t * 2 * Math.PI * 0.4 + seed);
		if (only === 'armL') return (
			<g transform={`translate(${x},${y}) scale(${scale}) translate(-500,-1860)`}>
				{S(DEFS)}
				<g transform={`translate(${sway},${bob})`}><g transform={`rotate(${lean} 500 950) translate(0,950) scale(1,${breathe}) translate(0,-950)`}>
					<g transform={`rotate(${luA} 338 505)`}><g transform={`rotate(${lfA} 320 760)`}>{S(AL_L)}</g>{S(AL_U)}</g>
				</g></g>
			</g>
		);
		return (
			<g transform={`translate(${x},${y}) scale(${scale * (1 - 0.12 * Math.abs(tn))},${scale}) translate(-500,-1860)`}>
				{S(DEFS)}
				{S(SHADOW)}
				{S(SHOE_L, `translate(0,${fwdL - 10 * liftL}) translate(452,1830) scale(${1 + fwdL / 500}) translate(-452,-1830)`)}
				{S(SHOE_R, `translate(0,${fwdR - 10 * liftR}) translate(548,1830) scale(${1 + fwdR / 500}) translate(-548,-1830)`)}
				<g transform={`translate(${sway},${bob})`}>
					{S(LEG_L, `translate(452,950) scale(${1 + fwdL / 1600},${(870 + fwdL - 10 * liftL - bob) / 870}) translate(-452,-950)`)}
					{S(LEG_R, `translate(548,950) scale(${1 + fwdR / 1600},${(870 + fwdR - 10 * liftR - bob) / 870}) translate(-548,-950)`)}
					<g transform={`rotate(${lean} 500 950) translate(0,950) scale(1,${breathe}) translate(0,-950)`}>
						{S(BACK)}
						{S(TORSO)}
						<g transform={`rotate(${luA} 338 505)`}><g transform={`rotate(${lfA} 320 760)`}>{S(AL_L)}</g>{S(AL_U)}</g>
						<g transform={`rotate(${ruA} 662 505)`}><g transform={`rotate(${rfA} 680 760)`}>{S(AR_L, MIRROR)}{S(WATCH)}</g>{S(AR_U, MIRROR)}</g>
						<g transform={`translate(${14 * tn},0) rotate(${head + 2 * tn} 500 470) translate(0,${-3 * look})`}>
							{S(MALE_PRE)}
							{S(face)}
							{S(MALE_POST)}
							{S(CAP)}
							{S(HIJAB, hm)}
						</g>
						{TAIL && <g transform={`rotate(${tailSwing} ${hm ? 390 : 610} 470)`}>{S(TAIL, hm)}</g>}
					</g>
				</g>
			</g>
		);
	};
	return Char;
}

/* the family */
export const AdultHindHijab = makeCharacter({key: 'hind', head: 'hijabMirror', hem: 990, pockets: false});
export const AdultHind = makeCharacter({key: 'hindh', head: 'hair', hem: 990, pockets: false, hairStyle: 'side'});
export const HindHairWaves = makeCharacter({key: 'hindw', head: 'hair', hem: 990, pockets: false, hairStyle: 'waves'});
export const HindHairPony = makeCharacter({key: 'hindp', head: 'hair', hem: 990, pockets: false, hairStyle: 'pony'});
export const Mother = makeCharacter({
	key: 'mom', head: 'hijab', hem: 1300, pockets: false, floral: true, shoeBrown: true, mother: true,
	swap: {
		// warmer, deeper skin; darker eyes; deeper lips; darker brows
		'#f7d5c3': '#ecc2a4', '#fde8dc': '#f6d8c2', '#eab49d': '#d9a081', '#d89780': '#c58464',
		'#b9834d': '#7a4a2a', '#5a3017': '#3a1d0e', '#d98680': '#b9645e', '#bf6a68': '#9c4b48', '#4b2c1d': '#2e1a10',
		'#f4ecdc': '#f1dcd4', '#fffcf5': '#fcefea', '#e4d7bf': '#e2bdb2', '#c4b08f': '#bd8b7e', '#9a8564': '#8f5f55',
		'#7b2232': '#5d3f5c', '#9c3c4d': '#7d5a7b', '#5a1622': '#45293f', '#3f0d17': '#2f1a2b', '#2c0810': '#21111f',
		'#4e6e9f': '#4a4140', '#7593c2': '#6a605d', '#37527c': '#352e2d', '#253c5e': '#241f1e', '#1c2c47': '#181414',
		'#fbfaf7': '#7a4a2c', '#dfd9ce': '#5a341e', '#948a7b': '#3a2010',
	},
});
export const Father = makeCharacter({
	key: 'dad', head: 'male', hem: 1060, pockets: true, shoeBrown: true,
	swap: {
		'#7b2232': '#6b4a33', '#9c3c4d': '#8a6447', '#5a1622': '#4e3423', '#3f0d17': '#352216', '#2c0810': '#24160c',
		'#4e6e9f': '#5a4a3e', '#7593c2': '#7a6a5c', '#37527c': '#44372d', '#253c5e': '#2e241d', '#1c2c47': '#1e1712',
		'#fbfaf7': '#6a3f24', '#dfd9ce': '#4a2a16', '#948a7b': '#2e180a',
	},
});

/* Hind's brother Yasser, grown up: same family head code, clean-shaven, his childhood curls, blue-grey */
export const Yasser = makeCharacter({
	key: 'yas', head: 'male', young: true, hem: 1040, pockets: true,
	swap: {
		'#7b2232': '#3e5266', '#9c3c4d': '#566e86', '#5a1622': '#2e3e4e', '#3f0d17': '#222e3a', '#2c0810': '#18212a',
		'#4e6e9f': '#3c3a38', '#7593c2': '#5a5753', '#37527c': '#2c2a28', '#253c5e': '#1f1e1c', '#1c2c47': '#151413',
		'#fbfaf7': '#e9eef3', '#dfd9ce': '#c3ccd6', '#948a7b': '#7d8fa2',
	},
});
/* the neighbours' little boy (drawn small), green winter coat and knitted hat */
export const NeighbourBoy = makeCharacter({
	key: 'nb', head: 'male', young: true, hem: 1100, pockets: true, beanie: '#c0453a',
	swap: {
		'#7b2232': '#3f6a3a', '#9c3c4d': '#5a8a52', '#5a1622': '#2f5029', '#3f0d17': '#22391e', '#2c0810': '#1a2a16',
		'#4e6e9f': '#4a4a6a', '#7593c2': '#6a6a8a', '#37527c': '#38385a', '#253c5e': '#2a2a44', '#1c2c47': '#1c1c30',
		'#fbfaf7': '#f2e6c8', '#dfd9ce': '#d6c49e', '#948a7b': '#9a8a62',
	},
});

/* an elderly man (story reel): the father's code, grey beard and hair, olive cardigan */
export const Grandpa = makeCharacter({
	key: 'gp', head: 'male', hem: 1080, pockets: true, shoeBrown: true,
	swap: {
		'#4a362b': '#cfc9c0', '#2a1c15': '#9c968d', '#2c1e17': '#b4ada4', '#1c120c': '#6e6860', '#6e5a4e': '#8a847c', '#8a7a6e': '#a8a298',
		'#33241c': '#bdb6ac', '#5d473a': '#e0dad2', '#8d8279': '#f0ece6',
		'#7b2232': '#6a6a44', '#9c3c4d': '#87875c', '#5a1622': '#4e4e32', '#3f0d17': '#383824', '#2c0810': '#26261a',
		'#4e6e9f': '#5a4e44', '#7593c2': '#7a6e62', '#37527c': '#463c34', '#253c5e': '#30281f', '#1c2c47': '#201a14',
		'#fbfaf7': '#efe6d2', '#dfd9ce': '#d4c6a8', '#948a7b': '#8a7a5a',
	},
});
/* a friend (story reel): same family code, rose hijab, teal cardigan */
export const Friend = makeCharacter({
	key: 'fr', head: 'hijab', hem: 1000, pockets: false,
	swap: {
		'#f4ecdc': '#ecc9c6', '#fffcf5': '#f8e2e0', '#e4d7bf': '#d9aeaa', '#c4b08f': '#bb8a86', '#9a8564': '#8a5c58',
		'#7b2232': '#2f6e6a', '#9c3c4d': '#4a8f8a', '#5a1622': '#22524e', '#3f0d17': '#173b38', '#2c0810': '#0f2826',
		'#b9834d': '#4a2c1c', '#5a3017': '#2a170d',
	},
});

/* kids' busts (young Hind, sister, brother) — head space, x=centre, y=chin line */
const kidCache: Record<string, string> = {};
export const Bust: React.FC<{who: 'hind' | 'sister' | 'brother'; x: number; y: number; scale: number; t: number; gx?: number; gy?: number; smile?: number; browUp?: number; browIn?: number; mouthO?: number; tilt?: number}> = (pr) => {
	const pf = `k${pr.who}_`;
	if (!kidCache[pr.who]) kidCache[pr.who] = prefixIds(HIND.defs() + familyDefs(), pf);
	const P = {gx: pr.gx ?? 0, gy: pr.gy ?? 0, open: blinkAt(pr.t, pr.who.length), smile: pr.smile ?? 0.3, browUp: pr.browUp ?? 0, browIn: pr.browIn ?? 0, mouthO: pr.mouthO ?? 0};
	const html = kidCache[pr.who] + prefixIds(bust(pr.who, P), pf);
	const br = 1 + 0.006 * Math.sin(pr.t * 2 * Math.PI * 0.35 + pr.who.length);
	return <g transform={`translate(${pr.x},${pr.y}) scale(${pr.scale}) rotate(${pr.tilt ?? 0} 0 -40) scale(1,${br}) translate(-500,-415)`} dangerouslySetInnerHTML={{__html: html}} />;
};
