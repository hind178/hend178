import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Vig, Paper} from '../zahraa/Common';
import {TableShot, ZW, PW, HX} from './Scene';
export const HZPTest: React.FC<{v?: number}> = ({v = 0}) => {
	const t = useCurrentFrame() / 30;
	const cams = [[540, 930, 1.12], [262, 960, 2.3], [540, 900, 2.1], [818, 960, 2.3], [262, 1160, 2.6]];
	const [fx, fy, z] = cams[v];
	return (<AbsoluteFill style={{background: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
		<SetDefs />
		<TableShot t={t} lt={t} id="ts" fx={fx} fy={fy} z={z} zc={ZW(t)} hc={HX(t)} pc={PW(t)} desk={{sheet: 1}} />
		<Vig a={0.4} />
	</svg><Paper a={0.34} /></AbsoluteFill>);
};
