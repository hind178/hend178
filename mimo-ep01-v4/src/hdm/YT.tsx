// Full YouTube cut (1920×1080): the six episodes re-framed for 16:9 (landscape-aware cameras), played back to back.
// Each episode is cut before its closing call (EP1 and EP5 also lose their transition question); one call stays at the very end.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {HDMEp, FR} from './Eps';
export const YT_CUT = [0, 53.75, 57.1, 60.45, 51.4, 43.8, FR[6] / 30];
const LEN = YT_CUT.map((s) => Math.round(s * 30));
export const YT_STARTS = LEN.map((_, i) => LEN.slice(1, i).reduce((a, b) => a + b, 0));
export const YT_FRAMES = LEN.slice(1).reduce((a, b) => a + b, 0);
const Dip: React.FC<{len: number}> = ({len}) => {const f = useCurrentFrame(); const o = Math.max(0, (f - (len - 18)) / 18); return <AbsoluteFill style={{background: '#000', opacity: Math.min(1, o)}} />;};
export const HDMYT: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	{[1, 2, 3, 4, 5, 6].map((ep) => (<Sequence key={ep} from={YT_STARTS[ep]} durationInFrames={LEN[ep]}>
		<HDMEp ep={ep} land noOutro={ep < 6} />
		{ep < 6 && <Dip len={LEN[ep]} />}
	</Sequence>))}
</AbsoluteFill>);
