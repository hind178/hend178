// «البنية اللي لعبت وياها» — shared pieces
import React from 'react';
import {Z, ZProps} from '../zahraa/Rig';
import {Bundle} from '../hd/Kit';

/** mother standing with the swaddled baby in the crook of her arms: body, baby, then arms on top (hands touch the bundle) */
export const MomBaby: React.FC<{id: string; t: number; x: number; y: number; s?: number} & Partial<ZProps>> = ({id, t, x, y, s = 1, ...rest}) => {
	const by = y - 618 * s + Math.sin(t * 1.4) * 2 * s;
	return (<g>
		<Z id={id} who="bMom" t={t} x={x} y={y} s={s} part="body" look={[0.15, 0.7]} tilt={4} mouth="smile" seed={4} {...rest} />
		<g transform={`translate(${x + 4 * s},${by}) rotate(-10) scale(${0.72 * s})`}><Bundle t={t} /></g>
		<Z id={id + 'a'} who="bMom" t={t} x={x} y={y} s={s} part="arms" armR={[16, -104]} armL={[10, -86]} seed={4} {...rest} />
	</g>);
};

/** hands resting on the knees of a chair-seated rig (world coords for reachL / reachR) */
import {ZC, ZWho} from '../zahraa/Rig';
export const lap = (who: ZWho, x: number, y: number, s: number, seatY: number, spread = 1) => {
	const c = ZC[who], hw = c.hipW, hd = c.head;
	const ky = y + (seatY + hd * 0.22) * s;
	return {reachL: [x + hw * 0.55 * spread * s, ky] as [number, number], reachR: [x - hw * 0.55 * spread * s, ky] as [number, number]};
};
