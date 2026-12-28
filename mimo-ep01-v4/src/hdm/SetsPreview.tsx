import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SetDefs, Kitchen, Bedroom, LivingRoom} from '../zahraa/Sets';
import {Classroom, Hallway} from '../zahraa/ZFSets';
import {Yard} from '../hd/Sets';
import {NRoom, CafeSet} from '../noor/Kit';
import {Office} from '../omar/Kit';
import {ARoom} from '../aseel/ASets';
export const HDMSets: React.FC = () => {
	const f = Math.floor(useCurrentFrame() / 30);
	const L = [<Classroom t={1} />, <Hallway t={1} />, <Yard t={1} />, <NRoom t={1} m="day" />, <CafeSet t={1} />, <Office t={1} />, <Kitchen t={1} m="warm" />, <Bedroom t={1} m="warm" />, <LivingRoom t={1} m="warm" />, <ARoom t={1} m="day" />];
	return <AbsoluteFill style={{background: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920"><SetDefs />{L[f % L.length]}</svg></AbsoluteFill>;
};
