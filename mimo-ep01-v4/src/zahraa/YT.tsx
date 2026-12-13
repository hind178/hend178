import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {ZahraaEP01, ZE1_FRAMES} from './ZahraaEP01';
import {ZahraaEP02, ZE2_FRAMES} from './ZahraaEP02';

export const ZYT_FRAMES = ZE1_FRAMES + ZE2_FRAMES;
export const ZahraaYT: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Series>
		<Series.Sequence durationInFrames={ZE1_FRAMES}><ZahraaEP01 land /></Series.Sequence>
		<Series.Sequence durationInFrames={ZE2_FRAMES}><ZahraaEP02 land /></Series.Sequence>
	</Series>
</AbsoluteFill>);
