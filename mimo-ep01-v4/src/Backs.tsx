import React from 'react';
// @ts-ignore
import {hairDefs, strand} from './hindC/hairAdult.js';

// Back-of-head views for over-the-shoulder shots, drawn in the same technique (gradients, soft shading, fine lines).
// Local coords: head centre (0,0), shoulders below; ~ 760 wide at scale 1.
const BackDefs: React.FC<{id: string}> = ({id}) => (
	<defs>
		<radialGradient id={`${id}hij`} cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.5" stopColor="#f1e6d2" /><stop offset="1" stopColor="#cdbb9a" /></radialGradient>
		<linearGradient id={`${id}card`} x1="0" x2="1"><stop offset="0" stopColor="#3f0d17" /><stop offset="0.35" stopColor="#7b2232" /><stop offset="0.7" stopColor="#9c3c4d" /><stop offset="1" stopColor="#5a1622" /></linearGradient>
		<linearGradient id={`${id}hair`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a6740" /><stop offset="0.5" stopColor="#6b4329" /><stop offset="1" stopColor="#3f2416" /></linearGradient>
		<linearGradient id={`${id}dhair`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5d473a" /><stop offset="0.5" stopColor="#33241c" /><stop offset="1" stopColor="#1c120c" /></linearGradient>
		<linearGradient id={`${id}vest`} x1="0" x2="1"><stop offset="0" stopColor="#6e1f24" /><stop offset="0.5" stopColor="#9b3138" /><stop offset="1" stopColor="#6e1f24" /></linearGradient>
		<linearGradient id={`${id}brown`} x1="0" x2="1"><stop offset="0" stopColor="#352216" /><stop offset="0.45" stopColor="#6b4a33" /><stop offset="1" stopColor="#4e3423" /></linearGradient>
		<filter id={`${id}b6`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" /></filter>
	</defs>
);

const shoulders = 'M-380,700 C-378,470 -300,330 -170,290 L170,290 C300,330 378,470 380,700 Z';

/* adult Hind from behind: cream hijab dome, wrap falling over the shoulders, burgundy cardigan */
/** «Mimo» YouTube cut: Hind from behind without hijab — long wavy brown hair over the cardigan */
export const HIND_BACK_HAIR = true;
export const HindBack: React.FC<{x: number; y: number; s: number; tilt?: number; t?: number}> = ({x, y, s, tilt = 0, t = 0}) => HIND_BACK_HAIR ? (
	<g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt + Math.sin(t * 1.3) * 0.6})`}>
		<BackDefs id="hb" />
		<defs><linearGradient id="hbhair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a4c30" /><stop offset="0.5" stopColor="#4a2c1c" /><stop offset="1" stopColor="#2a170d" /></linearGradient></defs>
		<path d={shoulders} fill="url(#hbcard)" stroke="#2c0810" strokeWidth={2} />
		<path d="M-330,520 C-300,600 -290,660 -290,700 M330,520 C300,600 290,660 290,700" stroke="#3f0d17" strokeWidth={22} opacity={0.4} filter="url(#hbb6)" fill="none" />
		{[-200, -120, 120, 200].map((cx) => <path key={cx} d={`M${cx},330 c 10,20 10,40 0,60 c -10,20 -10,40 0,60 c 10,20 10,40 0,60 c -10,20 -10,40 0,60 c 10,20 10,40 0,60`} stroke="#5a1622" strokeWidth={3} fill="none" opacity={0.6} />)}
		<g transform="translate(-500,-330)" dangerouslySetInnerHTML={{__html: hairDefs() + `<path d="M500,118 C404,116 342,188 338,300 C332,450 334,650 350,870 C420,900 580,900 650,870 C666,650 668,450 662,300 C658,188 596,116 500,118 Z" fill="url(#hAd)" stroke="#1f1008" stroke-width="1.8"/>` + [
			strand([[440,140],[372,320],[340,520],[334,720],[350,900]], 96, 110, {amp: 16, freq: 2.2, ph: 0.4 + t * 0.6, fill: 'url(#hAd)'}),
			strand([[560,140],[628,320],[660,520],[666,720],[650,900]], 96, 110, {amp: 16, freq: 2.2, ph: 2.4 + t * 0.6, fill: 'url(#hAd)'}),
			strand([[470,130],[420,320],[404,540],[410,740],[420,940]], 96, 116, {amp: 18, freq: 2.0, ph: 1.2 + t * 0.6, fill: 'url(#hA)'}),
			strand([[530,130],[580,320],[596,540],[590,740],[580,940]], 96, 116, {amp: 18, freq: 2.0, ph: 3.6 + t * 0.6, fill: 'url(#hA)'}),
			strand([[506,124],[500,320],[498,560],[504,780],[498,960]], 90, 110, {amp: 16, freq: 2.1, ph: 5.0 + t * 0.6, fill: 'url(#hAl)'}),
			`<path d="M500,124 C420,122 366,180 360,260 C400,300 600,300 640,260 C634,180 580,122 500,124 Z" fill="url(#hAs)"/>`,
			`<path d="M540,120 C536,180 530,230 524,300" stroke="#1f1008" stroke-width="2" fill="none" opacity="0.6"/>`,
		].join('')}} />
	</g>
) : (

	<g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt + Math.sin(t * 1.3) * 0.6})`}>
		<BackDefs id="hb" />
		<path d={shoulders} fill="url(#hbcard)" stroke="#2c0810" strokeWidth={2} />
		<path d="M-330,520 C-300,600 -290,660 -290,700 M330,520 C300,600 290,660 290,700" stroke="#3f0d17" strokeWidth={22} opacity={0.4} filter="url(#hbb6)" fill="none" />
		{[-200, -120, 120, 200].map((cx) => <path key={cx} d={`M${cx},330 c 10,20 10,40 0,60 c -10,20 -10,40 0,60 c 10,20 10,40 0,60 c -10,20 -10,40 0,60 c 10,20 10,40 0,60`} stroke="#5a1622" strokeWidth={3} fill="none" opacity={0.6} />)}
		<path d="M0,-210 C-118,-212 -190,-130 -192,-10 C-194,90 -176,180 -150,250 C-220,290 -260,330 -270,380 C-180,420 -80,430 0,428 C80,430 180,420 270,380 C260,330 220,290 150,250 C176,180 194,90 192,-10 C190,-130 118,-212 0,-210 Z"
			fill="url(#hbhij)" stroke="#9a8564" strokeWidth={2.4} />
		<path d="M-150,-120 C-176,-30 -170,80 -140,200 M-70,-190 C-100,-80 -100,60 -70,220 M60,-196 C40,-90 46,60 80,230 M140,-130 C160,-40 160,90 130,210" stroke="#d6c7aa" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
		<path d="M-240,370 C-140,404 140,404 240,370" stroke="#d6c7aa" strokeWidth={6} fill="none" opacity={0.8} />
		<path d="M150,250 C190,330 210,430 216,560 L262,556 C262,440 246,330 200,262 Z" fill="url(#hbhij)" stroke="#9a8564" strokeWidth={2} />
		{Array.from({length: 8}, (_, i) => <path key={i} d={`M${218 + i * 6},${558 - i * 0.5} l 0.5,16`} stroke="#9a8564" strokeWidth={2} />)}
	</g>
);

/* young Hind from behind: centre part, two braids with red bows, red vest */
export const ChildBack: React.FC<{x: number; y: number; s: number; t?: number}> = ({x, y, s, t = 0}) => {
	const braid = (k: number) => Array.from({length: 9}, (_, i) => {
		const bx = k * (120 - i * 4) + Math.sin(t * 1.5 + i * 0.4) * 2, by = 120 + i * 34;
		return <ellipse key={i} cx={bx} cy={by} rx={26 - i * 1.2} ry={24} transform={`rotate(${i % 2 ? 22 : -22} ${bx} ${by})`} fill="url(#cbhair)" stroke="#3f2416" strokeWidth={1.6} />;
	});
	return (
		<g transform={`translate(${x},${y}) scale(${s})`}>
			<BackDefs id="cb" />
			<path d={shoulders} fill="#f4ead8" stroke="#a28f6c" strokeWidth={2} />
			<path d="M-380,700 C-378,470 -300,330 -170,290 L-60,300 L-80,700 Z M380,700 C378,470 300,330 170,290 L60,300 L80,700 Z" fill="url(#cbvest)" stroke="#4e1418" strokeWidth={2} />
			<path d="M0,-200 C-110,-200 -170,-120 -170,-10 C-170,80 -150,140 -110,180 L110,180 C150,140 170,80 170,-10 C170,-120 110,-200 0,-200 Z" fill="url(#cbhair)" stroke="#3f2416" strokeWidth={2} />
			<path d="M0,-198 L0,170" stroke="#3f2416" strokeWidth={3} />
			{[-120, -70, -30, 30, 70, 120].map((dx) => <path key={dx} d={`M${dx * 0.2},-190 C${dx * 0.7},-120 ${dx},-40 ${dx * 0.9},120`} stroke={dx < 0 ? '#9a6740' : '#4a2c1a'} strokeWidth={3} fill="none" opacity={0.6} />)}
			{braid(-1)}{braid(1)}
			{[-1, 1].map((k) => (
				<g key={k} transform={`translate(${k * 92},${430})`}>
					<path d="M0,0 C-34,-26 -50,-8 -44,10 C-36,26 -12,12 0,0 Z" fill="#c8323a" stroke="#7c1a1f" strokeWidth={1.6} />
					<path d="M0,0 C34,-26 50,-8 44,10 C36,26 12,12 0,0 Z" fill="#c8323a" stroke="#7c1a1f" strokeWidth={1.6} />
					<circle r={9} fill="#d8434b" stroke="#7c1a1f" strokeWidth={1.4} />
				</g>
			))}
		</g>
	);
};

/* father from behind: short curly hair, neck, brown cardigan */
export const DadBack: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<BackDefs id="db" />
		<path d={shoulders} fill="url(#dbbrown)" stroke="#24160c" strokeWidth={2} />
		<path d="M-70,140 L-74,300 L74,300 L70,140 Z" fill="#e3a989" stroke="#b9735f" strokeWidth={1.6} />
		<path d="M-74,286 C-30,300 30,300 74,286 L80,320 L-80,320 Z" fill="#f4ecdc" stroke="#9a8564" strokeWidth={1.6} />
		<path d="M0,-190 C-120,-190 -176,-110 -170,0 C-166,80 -140,140 -90,170 C-40,186 40,186 90,170 C140,140 166,80 170,0 C176,-110 120,-190 0,-190 Z" fill="url(#dbdhair)" stroke="#1c120c" strokeWidth={2} />
		{Array.from({length: 26}, (_, i) => {const a = (i * 2.39) % (Math.PI * 2), r = 40 + (i * 37) % 120; return <path key={i} d={`M${Math.cos(a) * r - 8},${Math.sin(a) * r * 0.9} c 3,-9 13,-9 16,0`} stroke={i % 2 ? '#5d473a' : '#1c120c'} strokeWidth={2.6} fill="none" />;})}
		<path d="M-150,-40 c 4,-10 10,-14 16,-14 M120,-90 c 6,-4 14,-4 20,0" stroke="#8d8279" strokeWidth={2.4} fill="none" opacity={0.7} />
	</g>
);
