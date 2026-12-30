/* Re-usable staged pieces shared by the three episodes. */
import React from 'react';
import {Char, blinkAt, Who} from './Rig';
import {st, Screen, lerp, Stand, Sit, SitLegs} from './Kit';
import {NightRoom, Doshak, Blanket, Hall, SofaBack, SofaFront, TeaTable} from './Sets';

/* phone held in front (drawn in the holder's local frame) */
export const PhoneHeld: React.FC<{on: number; tilt?: number; photo?: boolean}> = ({on, tilt = -8, photo = true}) => (
	<g transform={`rotate(${tilt})`}>
		<rect x={-30} y={-56} width={60} height={112} rx={10} fill="#22252c" {...st(3)} />
		<rect x={-25} y={-49} width={50} height={98} rx={5} fill="#0e1015" />
		<rect x={-25} y={-49} width={50} height={98} rx={5} fill="#cfe1f4" opacity={on} />
		{photo && on > 0.5 && <g opacity={on}><rect x={-21} y={-30} width={42} height={48} rx={3} fill="#9cc7a5" /><circle cx={-8} cy={-14} r={7} fill="#d8a47b" /><circle cx={9} cy={-13} r={7} fill="#eec2a0" /><path d="M-8,-21 q-7,-1 -7,6 M-15,-15 q2,-9 13,-7" stroke="#1c1a1d" strokeWidth={5} fill="none" /><rect x={-15} y={-6} width={14} height={18} fill="#1f5f6e" /><rect x={2} y={-6} width={15} height={18} fill="#6b7a3a" /></g>}
	</g>);

/* Shams (14) sitting on the doshak in the night living room, holding the phone. hands: 0 = up at chest, 1 = pressed to lap */
export const SittingShams: React.FC<{f: number; phoneOn: number; ex: string; look: number; head?: 'f' | '3q'; hands?: number; talk?: number; phone?: boolean}> = ({f, phoneOn, ex, look, head = '3q', hands = 0, talk = 0, phone = true}) => {
	const hy = -400 + hands * 70;
	return (<g transform="translate(470,1846)">
		<Char who="shams14" body="3q" head={head} ex={ex} look={look} talk={talk} blink={blinkAt(f, 1)} breath={f} sit
			armL={phone ? {t: [-40, hy + 6]} : {t: [-60, -330]}} armR={phone ? {t: [4, hy]} : {t: [10, -330]}} />
		{phone && <g transform={`translate(-22,${hy - 30 + hands * 18}) rotate(${hands * -60})`}><PhoneHeld on={phoneOn} /></g>}
		<Blanket x={-10} y={-150} />
	</g>);
};
/* brother in the lit doorway */
export const DoorBrother: React.FC<{f: number; ex: string; talk: number; look?: number}> = ({f, ex, talk, look = -0.6}) => (
	<g transform="translate(1190,1400) scale(0.86)">
		<Char who="bro16" body="f" head="3q" ex={ex} talk={talk} look={look} blink={blinkAt(f, 3)} breath={f + 40} armR={{t: [150, -470]}} />
	</g>);
export const Night: React.FC<{door?: number; children?: React.ReactNode}> = ({door = 1, children}) => (<g><NightRoom door={door} /><Doshak />{children}</g>);

/* full-screen phone showing the group photo (Adam 20 with Shams's brother) */
export const PhonePhoto: React.FC<{f: number; z?: number; flash?: number; dark?: number}> = ({f, z = 1, flash = 0, dark = 0}) => {
	const sway = Math.sin(f / 14) * 4;
	return (<Screen>
		<rect x={-1000} y={-1000} width={3080} height={3920} fill="#10131c" />
		<g transform={`translate(540,${980 + sway}) scale(${z}) rotate(${Math.sin(f / 20) * 0.8})`}>
			<rect x={-390} y={-760} width={780} height={1520} rx={70} fill="#22252c" {...st(5)} />
			<clipPath id="scr"><rect x={-350} y={-700} width={700} height={1400} rx={40} /></clipPath>
			<g clipPath="url(#scr)">
				<rect x={-350} y={-700} width={700} height={1400} fill="#0e0f13" />
				<g transform="translate(-350,-460)">
					<rect x={0} y={0} width={700} height={900} fill="#bfe0f2" /><circle cx={560} cy={150} r={60} fill="#fff3c4" />
					<rect x={0} y={640} width={700} height={300} fill="#a9cf8e" />
					{[[90, 560], [620, 600]].map(([x, y], i) => <g key={i}><rect x={x - 12} y={y} width={24} height={110} fill="#8a5a3c" {...st(3)} /><circle cx={x} cy={y - 30} r={80} fill="#5f9e5a" {...st(3)} /></g>)}
					<g transform="translate(240,900) scale(0.62)"><Char who="adam20" body="f" ex="smile" /></g>
					<g transform="translate(460,900) scale(0.62)"><Char who="bro16" body="f" ex="warm" /></g>
				</g>
				<rect x={-350} y={-700} width={700} height={110} fill="#0e0f13" opacity={0.85} />
				<text x={0} y={-630} textAnchor="middle" fontFamily="Alexandria" fontSize={40} fill="#e9eef5">الصور</text>
				<rect x={-350} y={560} width={700} height={140} fill="#0e0f13" opacity={0.85} />
				{[-200, 0, 200].map((x) => <circle key={x} cx={x} cy={630} r={18} fill="none" stroke="#e9eef5" strokeWidth={4} />)}
				<rect x={-350} y={-700} width={700} height={1400} fill="#000" opacity={dark} />
			</g>
			{[-1, 1].map((s) => <g key={s}><ellipse cx={s * 395} cy={420} rx={58} ry={150} fill="#f7d6bd" {...st(4)} /><ellipse cx={s * 360} cy={330} rx={34} ry={60} fill="#f7d6bd" {...st(4)} transform={`rotate(${s * -20},${s * 360},330)`} /></g>)}
		</g>
		<rect x={-1000} y={-1000} width={3080} height={3920} fill="#fffaf0" opacity={flash} />
	</Screen>);
};

/* family gathering: left sofa = Shams's family, right sofa = Adam's family. People: [who, x, opts] */
export type Seat = {who: Who; x: number; s?: number; ex?: string; look?: number; talk?: number; head?: 'f' | '3q'; flip?: boolean; seed?: number; armL?: any; armR?: any; body?: 'f' | '3q'};
export const Gathering: React.FC<{f: number; left: Seat[]; right: Seat[]; floor?: React.ReactNode; light?: number}> = ({f, left, right, floor, light}) => {
	const seat = 1340;
	const all = [...left, ...right];
	return (<g>
		<Hall light={light} />
		<SofaBack x={-420} w={1000} c="#5a7f8a" /><SofaBack x={1020} w={1000} c="#8a6a5a" />
		{all.map((p, i) => <g key={i} transform={p.flip ? `translate(${2 * p.x},0) scale(-1,1)` : undefined}>
			<Sit who={p.who} x={p.x} y={seat} s={p.s ?? 0.9} f={f} seed={p.seed ?? i} ex={p.ex} look={p.flip ? -(p.look ?? 0) : p.look} talk={p.talk} head={p.head} body={p.body} armL={p.armL} armR={p.armR} />
		</g>)}
		<SofaFront x={-420} w={1000} c="#5a7f8a" /><SofaFront x={1020} w={1000} c="#8a6a5a" />
		{all.map((p, i) => <SitLegs key={i} who={p.who} x={p.x} y={seat} s={p.s ?? 0.9} />)}
		<TeaTable x={800} />
		{floor}
	</g>);
};
export {lerp, Stand};
