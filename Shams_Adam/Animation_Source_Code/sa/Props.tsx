import React from 'react';
import {OL} from './Heads';
/* phone held in a hand's local frame (y runs down the forearm, palm centre ≈ (0,14)) */
export const Phone: React.FC<{on?: boolean; screen?: React.ReactNode; w?: number}> = ({on, screen, w = 46}) => {
	const h = w * 1.9;
	return (<g transform={`translate(0,${w * 0.35}) rotate(180)`}>
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#24262d" stroke={OL} strokeWidth={3} />
		<rect x={-w / 2 + 4} y={-h / 2 + 6} width={w - 8} height={h - 12} rx={4} fill={on ? '#dfe9f5' : '#0f1116'} />
		{on && screen}
	</g>);
};
