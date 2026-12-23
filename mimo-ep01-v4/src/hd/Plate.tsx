import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs, PlateCtx, PLATE} from '../zahraa/Sets';
import {HDSetFor} from './Sets';
export const HDPlate: React.FC<{name: string}> = ({name}) => (<AbsoluteFill style={{background: 'transparent'}}>
	<svg width={PLATE.w * PLATE.sc} height={PLATE.h * PLATE.sc} viewBox={`${PLATE.x} ${PLATE.y} ${PLATE.w} ${PLATE.h}`} style={{position: 'absolute'}}>
		<SetDefs /><PlateCtx.Provider value={true}><HDSetFor name={name} /></PlateCtx.Provider>
	</svg>
</AbsoluteFill>);
