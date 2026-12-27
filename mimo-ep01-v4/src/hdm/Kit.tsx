// «هند وديمَن» — shared props: student chair, Deman's navy backpack, Hind's camel satchel, episode shell.
import React from 'react';
export {HDEp, k, L, Cam, cl, lp2} from '../hd/Kit';
export type {Shot} from '../hd/Kit';

/** plain institute chair, side-on; seat top at y-262 (matches the rig's default seatY) */
export const StudentChair: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#5f7f8f'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
	<rect x={-92} y={-520} width={184} height={150} rx={22} fill={c} /><rect x={-80} y={-508} width={160} height={30} rx={12} fill="#ffffff" opacity={0.12} />
	<rect x={-14} y={-380} width={28} height={124} fill="#8d969c" />
	<rect x={-104} y={-276} width={208} height={30} rx={12} fill={c} /><rect x={-104} y={-276} width={208} height={9} rx={5} fill="#ffffff" opacity={0.14} />
	<path d="M-84,-248 L-96,0 M84,-248 L96,0 M-60,-248 L-52,-20 M60,-248 L52,-20" stroke="#8d969c" strokeWidth={12} strokeLinecap="round" />
</g>);

/** Deman's navy backpack, origin = bottom centre */
export const Backpack: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s})`}>
	<path d="M-40,-196 Q0,-250 40,-196" stroke="#1c2239" strokeWidth={12} fill="none" />
	<path d="M-78,0 L-84,-150 Q-84,-200 -34,-204 L34,-204 Q84,-200 84,-150 L78,0 Z" fill="#2b3456" />
	<path d="M-84,-150 Q-84,-200 -34,-204 L34,-204 Q84,-200 84,-150 L84,-128 L-84,-128 Z" fill="#222a47" />
	<rect x={-56} y={-104} width={112} height={78} rx={14} fill="#222a47" /><line x1={-44} y1={-86} x2={44} y2={-86} stroke="#3a4570" strokeWidth={4} />
	<rect x={-6} y={-138} width={12} height={22} rx={4} fill="#c9ccd8" />
</g>);

/** Hind's camel shoulder bag, origin = bottom centre */
export const Satchel: React.FC<{s?: number; strap?: boolean}> = ({s = 1, strap = true}) => (<g transform={`scale(${s})`}>
	{strap && <path d="M-60,-96 Q0,-230 60,-96" stroke="#b0834f" strokeWidth={10} fill="none" />}
	<rect x={-76} y={-104} width={152} height={104} rx={16} fill="#c99a62" />
	<path d="M-76,-74 Q0,-30 76,-74 L76,-104 L-76,-104 Z" fill="#b0834f" /><circle cx={0} cy={-50} r={6} fill="#8a6238" />
</g>);

/** notebook lying on a desk (origin = desk-top centre) */
export const DeskBook: React.FC<{x?: number; c?: string; open?: boolean}> = ({x = 0, c = '#7f9cc0', open = true}) => (<g transform={`translate(${x},-4)`}>
	{open ? <><path d="M-80,0 L-74,-14 L0,-10 L74,-14 L80,0 Z" fill="#f7f3ea" /><line x1={0} y1={-10} x2={0} y2={0} stroke="#c9c0ae" strokeWidth={3} /></>
		: <rect x={-62} y={-14} width={124} height={14} rx={3} fill={c} />}
</g>);
