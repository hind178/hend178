// «البنية اللي لعبت وياها» — cast check sheet against the user's reference
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
import {MomBaby} from './Kit';
const F = 1250;
const row: [ZWho, number][] = [['bKid', 150], ['bGirl', 420], ['bDad', 760], ['bUncle', 1060], ['bMom', 1370], ['bMan', 1680], ['bDoc', 1980], ['bGpa', 2200]];
export const BNTSheet: React.FC = () => (<AbsoluteFill style={{background: '#fbf7f0'}}><svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{position: 'absolute'}}>
	{row.map(([w, x], i) => w === 'bMom'
		? <MomBaby key={w} id={w} t={0.4} x={x} y={F} s={0.95} />
		: <Z key={w} id={w} who={w} t={0.4} x={x} y={F} s={0.95} breathe={0} seed={i} mouth={w === 'bGirl' ? 'flat' : 'soft'} />)}
	{(['grin', 'open', 'sad', 'soft'] as const).map((m, i) => <Z key={m} id={'k' + i} who="bKid" t={0.4} x={140 + i * 170} y={1900} s={0.5} mouth={m} breathe={0} seed={1} />)}
</svg></AbsoluteFill>);
