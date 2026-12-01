import React from 'react';
import {Composition} from 'remotion';
import {Preview} from './Preview';
import {HindSheet} from './hind2/Sheet';

export const Root: React.FC = () => (
	<>
		{/* 10 s preview: narration 63.12–73.12 s (Hind visits Mimo; nibbling close-up) */}
		<Composition id="Preview" component={Preview} durationInFrames={300} fps={30} width={1080} height={1920} />
		<Composition id="HindSheet" component={HindSheet} durationInFrames={1} fps={30} width={3000} height={2000} />
	</>
);
