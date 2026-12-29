import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Cam} from '../lastcall/LastCallEP01';
import {Kitchen, Bedroom, LivingRoom} from '../zahraa/Sets';
import {Classroom, Hallway} from '../zahraa/ZFSets';
import {Yard} from '../hd/Sets';
import {ARoom, Majlis, School, Hall} from '../aseel/ASets';
const S = [(t: number) => <Classroom t={t} />, (t: number) => <Yard t={t} />, (t: number) => <Hallway t={t} />, (t: number) => <Kitchen t={t} m="warm" />, (t: number) => <Bedroom t={t} m="warm" />, (t: number) => <LivingRoom t={t} m="warm" />,
	(t: number) => <ARoom t={t} m="e1" />, (t: number) => <Majlis t={t} m="e1" />, (t: number) => <School t={t} m="e1" />, (t: number) => <Hall t={t} m="e1" />];
export const SWSets: React.FC = () => {const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920"><Cam fx={540} fy={1000} z={0.62}>{S[f % S.length](1)}</Cam></svg></AbsoluteFill>;};
