// «Hind, Zari and Pari» — full story for YouTube (1920×1080): EP1 up to the short pause after its closing question,
// then EP2 straight on. EP1's last shot and EP2's first shot share the same framing, so the join is seamless.
// Plus the 16:9 cover (text lives only on the cover, never in the video).
import React from 'react';
import {AbsoluteFill, Audio, Img, Series, staticFile, delayRender, continueRender} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Ep, EP1} from './EP01';
import {EP2, HZP2_FRAMES} from './EP02';
import {HZP1_FRAMES} from './EP01';
import {TableShot, EpCtx} from './Scene';
import {SheetClose} from './Insert';
import {LandFrame} from '../zahraa/Common';

export const HZP_CUT1 = 3027; // 100.9 s (EP1 narration ends 100.32)
export const HZPYT_FRAMES = HZP_CUT1 + HZP2_FRAMES;
export const HZPYT: React.FC = () => (<AbsoluteFill style={{background: '#000'}}>
	<Audio src={staticFile('hzp/mixYT.wav')} />
	<Series>
		<Series.Sequence durationInFrames={HZP_CUT1}><Ep land ep={1} list={EP1} frames={HZP1_FRAMES} flash={[61.0, 65.3]} fadeOut={false} /></Series.Sequence>
		<Series.Sequence durationInFrames={HZP2_FRAMES}><Ep land ep={2} list={EP2} frames={HZP2_FRAMES} flash={[]} fadeIn={0} /></Series.Sequence>
	</Series>
</AbsoluteFill>);

const useLatin = () => {
	const [h] = React.useState(() => delayRender('fredoka'));
	React.useEffect(() => {
		Promise.all([['600', 'fonts/fredoka-latin-600-normal.woff2'], ['700', 'fonts/fredoka-latin-700-normal.woff2']].map(([w, src]) => new FontFace('Fredoka', `url(${staticFile(src)})`, {weight: w}).load().then((f) => {document.fonts.add(f);})))
			.then(() => continueRender(h)).catch(() => continueRender(h));
	}, [h]);
};

/** 16:9 cover: the three at the table, Zari wondering over the sheet; the triangle vs. four-sided shape inset */
export const HZPCoverYT: React.FC = () => {
	useLatin();
	const t = 2.0;
	return (<AbsoluteFill style={{background: '#000'}}>
		<LandFrame land><EpCtx.Provider value={1}>
			<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible', filter: 'saturate(1.15) contrast(1.05)'}}>
				<SetDefs />
				<TableShot t={t} lt={t} id="cv" fx={925} fy={1000} z={1.6} desk={{sheet: 1, zPencil: 'table'}}
					zc={{pen: 'R', tipR: [274, 1236], rL: [368, 1276], look: [1, -0.1], turn: 0.42, brows: 0.45, tilt: -5, mouth: 'open'}}
					hc={{rR: [484, 1262], rL: [596, 1262], look: [-1, 0.1], turn: -0.4, mouth: 'smile', tilt: -3}}
					pc={{rR: [792, 1262], rL: [896, 1262], lean: -5, look: [-1, 0.2], turn: -0.5, brows: -0.4, mouth: 'open'}} />
			</svg>
		</EpCtx.Provider></LandFrame>
		<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 46%, rgba(46,26,22,0.55) 62%, rgba(46,26,22,0.88) 100%)'}} />
		{/* inset: the two shapes on the sheet */}
		<div style={{position: 'absolute', right: 190, top: 500, width: 500, height: 330, borderRadius: 26, overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.5)', border: '8px solid #fff4e0', transform: 'rotate(-3deg)'}}>
			<svg width={500} height={330} viewBox="150 700 880 580"><SetDefs /><SheetClose t={0} lt={0} triP={1} quadP={1} hlT={[0.7, 0.7, 0.7]} hlQ={[0.7, 0.7, 0.7, 0.7]} handOn={0} fx={590} fy={990} z={1} /></svg>
		</div>
		<div style={{position: 'absolute', right: 60, top: 70, width: 760, textAlign: 'center', fontFamily: 'Fredoka', color: '#fff8ee'}}>
			<div style={{display: 'inline-block', padding: '6px 30px 8px', borderRadius: 40, background: 'rgba(187,165,220,0.95)', fontWeight: 700, fontSize: 40, color: '#2e2140'}}>Full Story</div>
			<div style={{marginTop: 14, fontWeight: 700, fontSize: 96, lineHeight: 1.0, textShadow: '0 6px 30px rgba(30,10,10,0.8)'}}>A Triangle<br />with <span style={{color: '#f6c06a'}}>4</span> Sides?</div>
			<div style={{marginTop: 18, fontWeight: 600, fontSize: 46, color: '#cfe6e2', textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>Hind, Zari &amp; Pari</div>
		</div>
		<Img src={staticFile('paper.png')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: 'multiply', opacity: 0.22, objectFit: 'cover'}} />
	</AbsoluteFill>);
};
