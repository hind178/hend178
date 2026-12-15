// Bakes «أسيل وسُهى» set plates (progress/bake_plates.mjs with COMP=APlate DIR=aplates).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs, PlateCtx, PLATE} from '../zahraa/Sets';
import {ASetFor} from './ASets';

export const APlate: React.FC<{name: string}> = ({name}) => (<AbsoluteFill style={{background: 'transparent'}}>
	<svg width={PLATE.w * PLATE.sc} height={PLATE.h * PLATE.sc} viewBox={`${PLATE.x} ${PLATE.y} ${PLATE.w} ${PLATE.h}`} style={{position: 'absolute'}}>
		<SetDefs /><PlateCtx.Provider value={true}><ASetFor name={name} /></PlateCtx.Provider>
	</svg>
</AbsoluteFill>);
