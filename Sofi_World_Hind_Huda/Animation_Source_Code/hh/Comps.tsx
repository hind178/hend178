import React from 'react';
import {Composition} from 'remotion';
import {HHEpisode, HHFullFilm, epFrames, TOTAL, HHEpisode4, ep4Frames} from './Core';
import {HHWorld} from './Story';
import {HHSheet} from './Sheet';
import {HHCover, HHThumb, HHCover4} from './Covers';
const E4 = [1, 2, 3, 4].map((n) => ({n, C: () => <HHEpisode4 W={HHWorld} n={n} />, V: () => <HHCover4 n={n} />}));
const CV = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({n, C: () => <HHCover n={n} />}));
const Ep = (n: number) => () => <HHEpisode W={HHWorld} n={n} />;
const EPS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({n, C: Ep(n)}));
const Full = () => <HHFullFilm W={HHWorld} />;
export const HHComps: React.FC = () => (<>
	{EPS.map(({n, C}) => <Composition key={n} id={`HHEp${n}`} component={C} durationInFrames={epFrames(n)} fps={30} width={1080} height={1920} />)}
	<Composition id="HHFull" component={Full} durationInFrames={Math.round(TOTAL * 30)} fps={30} width={1920} height={1080} />
	<Composition id="HHSheet" component={HHSheet} durationInFrames={1} fps={30} width={3000} height={2000} />
	{CV.map(({n, C}) => <Composition key={'c' + n} id={`HHCover${n}`} component={C} durationInFrames={1} fps={30} width={1080} height={1920} />)}
	{E4.map(({n, C, V}) => <React.Fragment key={'m' + n}><Composition id={`HHM${n}`} component={C} durationInFrames={ep4Frames(n)} fps={30} width={1080} height={1920} /><Composition id={`HHMCover${n}`} component={V} durationInFrames={1} fps={30} width={1080} height={1920} /></React.Fragment>)}
	<Composition id="HHThumb" component={HHThumb} durationInFrames={1} fps={30} width={1280} height={720} />
</>);
