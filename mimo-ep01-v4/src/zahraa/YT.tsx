import React from 'react';
import {AbsoluteFill, Sequence, Series} from 'remotion';
import {ZahraaEP01, ZE1_FRAMES} from './ZahraaEP01';
import {ZahraaEP02, ZE2_FRAMES} from './ZahraaEP02';

// EP2's 10.27-26.53 s retells EP1 (illness, chores, discovering her mother's effort): cut in the full film.
// Both cuts fall in pauses of the narration.
export const YT_A = 308, YT_B = 796;
export const ZYT_FRAMES = ZE1_FRAMES + YT_A + (ZE2_FRAMES - YT_B);
export const ZahraaYT: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Series>
		<Series.Sequence durationInFrames={ZE1_FRAMES}><ZahraaEP01 land /></Series.Sequence>
		<Series.Sequence durationInFrames={YT_A}><ZahraaEP02 land yt /></Series.Sequence>
		<Series.Sequence durationInFrames={ZE2_FRAMES - YT_B}><Sequence from={-YT_B}><ZahraaEP02 land yt /></Sequence></Series.Sequence>
	</Series>
</AbsoluteFill>);

// vertical version of the same full cut (Instagram)
export const ZahraaV: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Series>
		<Series.Sequence durationInFrames={ZE1_FRAMES}><ZahraaEP01 /></Series.Sequence>
		<Series.Sequence durationInFrames={YT_A}><ZahraaEP02 yt /></Series.Sequence>
		<Series.Sequence durationInFrames={ZE2_FRAMES - YT_B}><Sequence from={-YT_B}><ZahraaEP02 yt /></Sequence></Series.Sequence>
	</Series>
</AbsoluteFill>);
