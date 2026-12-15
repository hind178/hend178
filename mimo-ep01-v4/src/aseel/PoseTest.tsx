import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z} from '../zahraa/Rig';
import {BookC} from './ASets';
const P: [string, any][] = [
	['floor lap', {sit: 'floor', armL: [-4, -16], armR: [-4, -16], armsFront: true}],
	['floor book', {sit: 'floor', armL: [0, -150], armR: [0, -150], armsFront: true, itemL: <g transform="translate(-10,0)"><BookC w={110} h={80} /></g>}],
	['chair book', {sit: 'chair', armL: [0, -150], armR: [0, -150], armsFront: true, itemL: <g transform="translate(-10,0)"><BookC w={110} h={80} /></g>}],
	['chair lap', {sit: 'chair', armL: [-4, -20], armR: [-4, -20], armsFront: true}],
	['hug book', {armL: [0, -150], armR: [0, -150], armsFront: true, itemL: <g transform="translate(-10,10)"><BookC w={80} h={110} /></g>}],
	['stack', {armL: [15, -100], armR: [15, -100], armsFront: true}],
	['phone', {armR: [10, -125], armsFront: true}],
	['cup', {sit: 'floor', armR: [0, -140], armL: [-4, -16], armsFront: true}],
];
export const APoseTest: React.FC = () => (<AbsoluteFill style={{background: '#efe4d2'}}><svg width={2400} height={1200} viewBox="0 0 2400 1200">
	{P.map(([n, p], i) => <g key={n}><rect x={i * 300} y={1080} width={300} height={4} fill="#999" /><Z id={'p' + i} who="aseel" t={1} x={150 + i * 300} y={1080} s={0.85} {...p} /><text x={150 + i * 300} y={1140} textAnchor="middle" fontSize={26}>{n}</text></g>)}
</svg></AbsoluteFill>);
