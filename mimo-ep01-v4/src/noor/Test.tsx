import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Z} from '../zahraa/Rig';
import {NRoom, FY, FLOOR} from './Kit';
export const NTest: React.FC = () => (<AbsoluteFill style={{background: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920"><SetDefs />
	<NRoom t={1} m="day" />
	<Z id="x1" who="noor" t={1} x={200} y={FY} s={0.95} />
	<Z id="x2" who="noor" t={1} x={500} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} />
	<Z id="x3" who="omar" t={1} x={850} y={FLOOR} s={0.95} sit="chair" seatY={-262} sitAmt={1} />
</svg></AbsoluteFill>);
