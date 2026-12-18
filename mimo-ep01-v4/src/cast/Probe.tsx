import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Z, ZWho} from '../zahraa/Rig';
const W: ZWho[] = ['zKid','zTeen','zAdult','zBride','zfTeen','zfAdult','mom','dad','aseel','suha','aseel2','suha2','aMom','granny','sisA','sisB','cousin','suhaC','aunt','bro'];
export const CastProbe: React.FC = () => (<AbsoluteFill style={{background:'#f4ead8'}}><svg width={2400} height={1400}>
{W.map((w,i)=><g key={w}><Z id={'p'+i} who={w} t={1} x={120+(i%10)*230} y={i<10?650:1330} s={0.75} mouth="smile" /><text x={120+(i%10)*230} y={i<10?690:1370} fontSize={28} textAnchor="middle">{w}</text></g>)}
</svg></AbsoluteFill>);
