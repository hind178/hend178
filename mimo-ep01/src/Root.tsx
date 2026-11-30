import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Film} from './Scenes';

const fontHandle = typeof window !== 'undefined' ? delayRender('fonts') : null;
if (typeof window !== 'undefined') {
	Promise.all([
		new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-arabic-wght-normal.woff2')})`, {weight: '100 900', unicodeRange: 'U+0600-06FF'}).load(),
		new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-latin-wght-normal.woff2')})`, {weight: '100 900', unicodeRange: 'U+0000-00FF'}).load(),
	]).then((fs) => {fs.forEach((f) => document.fonts.add(f)); continueRender(fontHandle!);});
}

export const Root: React.FC = () => (
	// 97.567 s narration × 30 fps = 2927.0 frames -> 2928 so the picture never ends before the audio
	<Composition id="MimoEP01" component={Film} durationInFrames={2928} fps={30} width={1080} height={1920} />
);
