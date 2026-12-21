// Bakes the watercolour set plates once (see Sets.tsx → Plate). Rendered with progress/bake_plates.mjs.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Classroom, Hallway, BrideRoom, WeddingHall} from './ZFSets';
import {Room as HZPRoom} from '../hzp/Set';
import {SetDefs, LivingRoom, Kitchen, Bedroom, BedFront, WindowRoom, PlateCtx, PLATE, Mood} from './Sets';

export const ZPlate: React.FC<{name: string}> = ({name}) => {
	const [set, m, v] = name.split('_') as [string, Mood, string?];
	const zf: Record<string, React.ReactNode> = {zf_class: <Classroom t={0} />, zf_hall: <Hallway t={0} />, zf_bride: <BrideRoom t={0} />, zf_wed: <WeddingHall t={0} />, hzp_room: <HZPRoom t={0} />};
	const el = zf[name] ? zf[name] : set === 'living' ? <LivingRoom t={0} m={m} /> : set === 'kitchen' ? <Kitchen t={0} m={m} /> : set === 'bedroom' ? <Bedroom t={0} m={m} /> : set === 'window' ? <WindowRoom t={0} m={m} />
		: <BedFront m={m} empty={v?.[0] === '1'} folded={v?.[1] === '1'} />;
	return (<AbsoluteFill style={{background: 'transparent'}}>
		<svg width={PLATE.w * PLATE.sc} height={PLATE.h * PLATE.sc} viewBox={`${PLATE.x} ${PLATE.y} ${PLATE.w} ${PLATE.h}`} style={{position: 'absolute'}}>
			<SetDefs /><PlateCtx.Provider value={true}>{el}</PlateCtx.Provider>
		</svg>
	</AbsoluteFill>);
};
