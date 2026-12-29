import React from 'react';
import {CastBanner} from './cast/CastBanner';
import {CastCover} from './cast/CastCover';
import {CastProbe} from './cast/Probe';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Episode} from './Episode';
import {Episode4} from './Episode4';
import {H34Test} from './H34Test';
import {Preview5} from './Preview5';
import {Episode5} from './Episode5';
import {Episode02, EP02_FRAMES} from './Episode02';
import {Episode03, EP03_FRAMES} from './Episode03';
import {StoryReel, REEL_FRAMES, StoryReelShort, SHORT_FRAMES} from './StoryReel';
import {Preview} from './Preview';
import {HindSheet} from './hind2/Sheet';
import {Lineup} from './Lineup';
import {CastTest} from './lastcall/CastTest';
import {LastCallEP01, LC1_FRAMES} from './lastcall/LastCallEP01';
import {LastCallEP02, LC2_FRAMES} from './lastcall/LastCallEP02';
import {LastCallEP03, LC3_FRAMES} from './lastcall/LastCallEP03';
import {LastCallFilm, FILM_FRAMES} from './lastcall/LastCallFilm';
import {LastCallThumb} from './lastcall/LastCallThumb';
import {ZModelSheet} from './zahraa/ModelSheet';
import {HDSheet} from './hd/Sheet';
import {HDCmp} from './hd/Cmp';
import {HDMomOpts} from './hd/MomOpts';
import {HDPlate} from './hd/Plate';
import {HDEP01, HDYT1, HD1_FRAMES} from './hd/EP1';
import {HDEP02, HDYT2, HD2_FRAMES} from './hd/EP2';
import {HDThumb} from './hd/Thumb';
import {OmSheet} from './omar/Sheet';
import {NoorSheet} from './noor/Sheet';
import {HDMSheet} from './hdm/Sheet';
import {BNTSheet} from './bnt/Sheet';
import {SWSheet} from './sofi/Sheet';
import {SWSets} from './sofi/SetsView';
import {SWStoryA, SWA_FRAMES} from './sofi/StoryA';
import {SWStoryB, SWB_FRAMES} from './sofi/StoryB';
import {SWCoverA, SWCoverB} from './sofi/Cover';
import {BNTSit} from './bnt/SitTest';
import {EP1Test, BNT_TEST_FRAMES, BNTEP1, BNT_EP1_FRAMES} from './bnt/EP1';
import {BNTEP2, BNT_EP2_FRAMES} from './bnt/EP2';
import {BNTCover} from './bnt/Covers';
import {HDMSets} from './hdm/SetsPreview';
import {HDMScn} from './hdm/ScnTest';
import {HDMEp, FR as HDM_FR} from './hdm/Eps';
import {HDMYT, YT_FRAMES as HDM_YTF} from './hdm/YT';
import {HDMCover, HDMThumb, HDMCover2} from './hdm/Covers';
import {HDMM, HDMYT2, MFRAMES, YT2_FRAMES} from './hdm/Merge';
import {NTest} from './noor/Test';
import {NREP01, NR1_FRAMES} from './noor/EP1';
import {NREP02, NR2_FRAMES} from './noor/EP2';
import {NREP03, NR3_FRAMES} from './noor/EP3';
import {NROutro, NR_OUTRO_FRAMES} from './noor/Outro';
import {NRCover, NRThumb} from './noor/Covers';
import {OMEP01, OM1_FRAMES, OMYT1, OMYT1_FRAMES} from './omar/EP1';
import {OMHook, HOOK_FRAMES} from './omar/Hook';
import {OMThumb} from './omar/Thumb';
import {OMEP02, OM2_FRAMES, OMYT2} from './omar/EP2';
import {AModelSheet} from './aseel/ModelSheet';
import {APlate} from './aseel/APlate';
import {APoseTest} from './aseel/PoseTest';
import {AseelEP01, AE1_FRAMES} from './aseel/AseelEP01';
import {AseelEP02, AE2_FRAMES} from './aseel/AseelEP02';
import {AseelEP03, AE3_FRAMES} from './aseel/AseelEP03';
import {AseelEP04, AE4_FRAMES} from './aseel/AseelEP04';
import {AYT1, AYT2, AYT3, AYT4, AThumb} from './aseel/AYT';
import {ZCover} from './zahraa/Cover';
import {ZThumb} from './zahraa/Thumb';
import {HHDance, HH_FRAMES} from './hh/HHDance';
import {ZahraaYT, ZahraaV, ZYT_FRAMES} from './zahraa/YT';
import {ZPlate} from './zahraa/Plates';
import {ZFCover1, ZFCover2, ZFCoverYT} from './zahraa/ZFCover';
import {HZPTest} from './hzp/Test';
import {HZPEP01, HZP1_FRAMES} from './hzp/EP01';
import {HZPEP02, HZP2_FRAMES} from './hzp/EP02';
import {HairTest} from './hindC/HairTest';
import {MimoYTTest, MimoCoverYT, MimoLand} from './MimoYT';
import {HZPYT, HZPYT_FRAMES, HZPCoverYT} from './hzp/YT';
import {ZFriendEP01, ZFriendEP02, ZFriendYT, ZF1_FRAMES, ZF2_FRAMES, ZFYT_FRAMES} from './zahraa/ZFriend';
import {ZahraaEP01, ZE1_FRAMES} from './zahraa/ZahraaEP01';
import {ZahraaEP02, ZE2_FRAMES} from './zahraa/ZahraaEP02';

const fontHandle = typeof window !== 'undefined' ? delayRender('fonts') : null;
if (typeof window !== 'undefined') {
	Promise.all([
		new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-arabic-wght-normal.woff2')})`, {weight: '100 900', unicodeRange: 'U+0600-06FF'}).load(),
		new FontFace('Alexandria', `url(${staticFile('fonts/alexandria-latin-wght-normal.woff2')})`, {weight: '100 900', unicodeRange: 'U+0000-00FF'}).load(),
	]).then((fs) => {fs.forEach((f) => document.fonts.add(f)); continueRender(fontHandle!);});
}

export const Root: React.FC = () => (
	<>
		{/* 10 s preview: narration 63.12–73.12 s (Hind visits Mimo; nibbling close-up) */}
		<Composition id="Preview" component={Preview} durationInFrames={300} fps={30} width={1080} height={1920} />
		<Composition id="HindSheet" component={HindSheet} durationInFrames={1} fps={30} width={3000} height={2000} />
		<Composition id="Lineup" component={Lineup} durationInFrames={1} fps={30} width={2400} height={1500} />
		{/* full episode: 97.567 s narration -> 2928 frames */}
		<Composition id="MimoEP01" component={Episode} durationInFrames={2928} fps={30} width={1080} height={1920} />
		<Composition id="MimoEP01v4" component={Episode4} durationInFrames={2928} fps={30} width={1080} height={1920} />
		<Composition id="H34Test" component={H34Test} durationInFrames={1} fps={30} width={2400} height={1400} />
		<Composition id="Preview5" component={Preview5} durationInFrames={450} fps={30} width={1080} height={1920} />
		<Composition id="MimoEP01v5" component={Episode5} durationInFrames={2928} fps={30} width={1080} height={1920} />
		{/* Episode 02: 122.279 s narration */}
		<Composition id="MimoEP02" component={Episode02} durationInFrames={EP02_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="StoryReelShort" component={StoryReelShort} durationInFrames={SHORT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="StoryReel" component={StoryReel} durationInFrames={REEL_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="StoryReelInk" component={StoryReel} defaultProps={{look: 'ink' as const}} durationInFrames={REEL_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="StoryReelPaper" component={StoryReel} defaultProps={{look: 'paper' as const}} durationInFrames={REEL_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="StoryReelDream" component={StoryReel} defaultProps={{look: 'dream' as const}} durationInFrames={REEL_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="MimoEP03" component={Episode03} durationInFrames={EP03_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="LCCast" component={CastTest} durationInFrames={1} fps={30} width={2000} height={1250} />
		<Composition id="LastCallEP01" component={LastCallEP01} durationInFrames={LC1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="LastCallEP02" component={LastCallEP02} durationInFrames={LC2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="LastCallEP03" component={LastCallEP03} durationInFrames={LC3_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="LastCallFilm" component={LastCallFilm} durationInFrames={FILM_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="LastCallThumb" component={LastCallThumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="ZahraaEP01" component={ZahraaEP01} durationInFrames={ZE1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ZahraaEP02" component={ZahraaEP02} durationInFrames={ZE2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="HZPEP01" component={HZPEP01} durationInFrames={HZP1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="HZPEP02" component={HZPEP02} durationInFrames={HZP2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="HZPYT" component={HZPYT} durationInFrames={HZPYT_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="HZPCoverYT" component={HZPCoverYT} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="HairTest" component={HairTest} durationInFrames={1} fps={30} width={2400} height={1500} />
		<Composition id="MimoLand" component={MimoLand} durationInFrames={2928 + 3669 + 2951} fps={30} width={1920} height={1080} />
			<Composition id="MimoYTTest" component={MimoYTTest} durationInFrames={2928 + 3669 + 2951} fps={30} width={1920} height={1080} />
		<Composition id="MimoCoverYT" component={MimoCoverYT as any} durationInFrames={2928} fps={30} width={1920} height={1080} />
		<Composition id="HZPTest" component={HZPTest} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{v: 0}} />
		<Composition id="ZFriendEP01" component={ZFriendEP01} durationInFrames={ZF1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ZFriendYT" component={ZFriendYT} durationInFrames={ZFYT_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="ZFriendEP02" component={ZFriendEP02} durationInFrames={ZF2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ZFCover1" component={ZFCover1} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="ZFCover2" component={ZFCover2} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="ZFCoverYT" component={ZFCoverYT} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="ZPlate" component={ZPlate as any} durationInFrames={1} fps={30} width={4312} height={3080} defaultProps={{name: "living_warm"}} />
		<Composition id="ZCover1" component={ZCover as any} durationInFrames={3000} fps={30} width={1080} height={1920} defaultProps={{ep: 1, frame: 1890, z: 1.25, oy: 120, hook: "ليش تتمنى ترجع لأصعب أيام حياتها؟"}} />
		<Composition id="ZCover2" component={ZCover as any} durationInFrames={3000} fps={30} width={1080} height={1920} defaultProps={{ep: 2, frame: 2650, hook: "أكبر أمنية بحياتها… حضن أمها"}} />
		<Composition id="ZahraaYT" component={ZahraaYT} durationInFrames={ZYT_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="ZThumb" component={ZThumb} durationInFrames={3000} fps={30} width={1920} height={1080} />
		<Composition id="ZahraaV" component={ZahraaV} durationInFrames={ZYT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AseelEP01" component={AseelEP01} durationInFrames={AE1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="APoseTest" component={APoseTest} durationInFrames={1} fps={30} width={2400} height={1200} />
		<Composition id="AseelEP02" component={AseelEP02} durationInFrames={AE2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AseelEP03" component={AseelEP03} durationInFrames={AE3_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AseelEP04" component={AseelEP04} durationInFrames={AE4_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AseelYT1" component={AYT1} durationInFrames={AE1_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="AseelYT2" component={AYT2} durationInFrames={AE2_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="AseelYT3" component={AYT3} durationInFrames={AE3_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="AseelYT4" component={AYT4} durationInFrames={AE4_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="AseelThumb" component={AThumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="HHDance" component={HHDance} durationInFrames={HH_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="APlate" component={APlate as any} durationInFrames={1} fps={30} width={4312} height={3080} defaultProps={{name: "aroom_e1"}} />
		<Composition id="AModelSheet" component={AModelSheet} durationInFrames={30} fps={30} width={2400} height={1700} />
		<Composition id="HDEP01" component={HDEP01} durationInFrames={HD1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="HDEP02" component={HDEP02} durationInFrames={HD2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="HDYT1" component={HDYT1} durationInFrames={HD1_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="HDYT2" component={HDYT2} durationInFrames={HD2_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="OMEP01" component={OMEP01} durationInFrames={OM1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="OMEP02" component={OMEP02} durationInFrames={OM2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="OMYT1" component={OMYT1} durationInFrames={OMYT1_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="OMYT2" component={OMYT2} durationInFrames={OM2_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="OMHook" component={OMHook} durationInFrames={HOOK_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ep: 1}} />
		<Composition id="OMThumb" component={OMThumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="NREP01" component={NREP01} durationInFrames={NR1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="NTest" component={NTest} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="NREP02" component={NREP02} durationInFrames={NR2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="NREP03" component={NREP03} durationInFrames={NR3_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="NRL1" component={NREP01} defaultProps={{land: true, frames: 3428}} durationInFrames={3428} fps={30} width={1920} height={1080} />
		<Composition id="NRL2" component={NREP02} defaultProps={{land: true, frames: 3489}} durationInFrames={3489} fps={30} width={1920} height={1080} />
		<Composition id="NRL3" component={NREP03} defaultProps={{land: true}} durationInFrames={NR3_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="NRLOut" component={NROutro} defaultProps={{land: true}} durationInFrames={NR_OUTRO_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="NRCover1" component={NRCover} defaultProps={{img: 'ep1', title: ['كانت تنتظر', 'اتصال أمها'], ep: 1, s: 1.45, tx: 230, ty: 60}} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="NRCover2" component={NRCover} defaultProps={{img: 'ep2c', title: ['رفضت علي…', 'وبعدين؟'], ep: 2, s: 1.08, tx: -40, ty: 40}} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="NRCover3" component={NRCover} defaultProps={{img: 'ep3', title: ['المكالمة اللي', 'ما إجت'], ep: 3, s: 1.08, tx: 0, ty: 50}} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="NRThumb" component={NRThumb} durationInFrames={1} fps={30} width={1280} height={720} />
		<Composition id="HDM1" component={HDMEp} defaultProps={{ep: 1}} durationInFrames={HDM_FR[1]} fps={30} width={1080} height={1920} />
		<Composition id="HDM2" component={HDMEp} defaultProps={{ep: 2}} durationInFrames={HDM_FR[2]} fps={30} width={1080} height={1920} />
		<Composition id="HDM3" component={HDMEp} defaultProps={{ep: 3}} durationInFrames={HDM_FR[3]} fps={30} width={1080} height={1920} />
		<Composition id="HDM4" component={HDMEp} defaultProps={{ep: 4}} durationInFrames={HDM_FR[4]} fps={30} width={1080} height={1920} />
		<Composition id="HDM5" component={HDMEp} defaultProps={{ep: 5}} durationInFrames={HDM_FR[5]} fps={30} width={1080} height={1920} />
		<Composition id="HDM6" component={HDMEp} defaultProps={{ep: 6}} durationInFrames={HDM_FR[6]} fps={30} width={1080} height={1920} />
		<Composition id="HDMCover" component={HDMCover} defaultProps={{ep: 1}} durationInFrames={2000} fps={30} width={1080} height={1920} />
		<Composition id="HDMThumb" component={HDMThumb} durationInFrames={2000} fps={30} width={1280} height={720} />
		<Composition id="HDMM1" component={HDMM} defaultProps={{m: 1}} durationInFrames={MFRAMES(1)} fps={30} width={1080} height={1920} />
		<Composition id="HDMM2" component={HDMM} defaultProps={{m: 2}} durationInFrames={MFRAMES(2)} fps={30} width={1080} height={1920} />
		<Composition id="HDMM3" component={HDMM} defaultProps={{m: 3}} durationInFrames={MFRAMES(3)} fps={30} width={1080} height={1920} />
		<Composition id="HDMCover2" component={HDMCover2} defaultProps={{m: 1}} durationInFrames={4100} fps={30} width={1080} height={1920} />
		<Composition id="HDMYT2" component={HDMYT2} durationInFrames={YT2_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="HDMYT" component={HDMYT} durationInFrames={HDM_YTF} fps={30} width={1920} height={1080} />
		<Composition id="HDML1" component={HDMEp} defaultProps={{ep: 1, land: true}} durationInFrames={HDM_FR[1]} fps={30} width={1920} height={1080} />
		<Composition id="HDML2" component={HDMEp} defaultProps={{ep: 2, land: true}} durationInFrames={HDM_FR[2]} fps={30} width={1920} height={1080} />
		<Composition id="HDML3" component={HDMEp} defaultProps={{ep: 3, land: true}} durationInFrames={HDM_FR[3]} fps={30} width={1920} height={1080} />
		<Composition id="HDML4" component={HDMEp} defaultProps={{ep: 4, land: true}} durationInFrames={HDM_FR[4]} fps={30} width={1920} height={1080} />
		<Composition id="HDML5" component={HDMEp} defaultProps={{ep: 5, land: true}} durationInFrames={HDM_FR[5]} fps={30} width={1920} height={1080} />
		<Composition id="HDML6" component={HDMEp} defaultProps={{ep: 6, land: true}} durationInFrames={HDM_FR[6]} fps={30} width={1920} height={1080} />
		<Composition id="HDMScn" component={HDMScn} durationInFrames={1020} fps={30} width={1080} height={1920} />
		<Composition id="HDMScnL" component={HDMScn} defaultProps={{land: true}} durationInFrames={1020} fps={30} width={1920} height={1080} />
		<Composition id="HDMSets" component={HDMSets} durationInFrames={300} fps={30} width={1080} height={1920} />
		<Composition id="BNTCover1" component={BNTCover} defaultProps={{ep: 1 as const}} durationInFrames={BNT_EP1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="BNTCover2" component={BNTCover} defaultProps={{ep: 2 as const}} durationInFrames={BNT_EP2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="BNTEP2" component={BNTEP2} durationInFrames={BNT_EP2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="BNTEP1" component={BNTEP1} durationInFrames={BNT_EP1_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="BNTTest" component={EP1Test} durationInFrames={BNT_TEST_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="BNTSit" component={BNTSit} durationInFrames={1} fps={30} width={2400} height={1400} />
		<Composition id="SWStoryA" component={SWStoryA} durationInFrames={SWA_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="SWStoryB" component={SWStoryB} durationInFrames={SWB_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="SWCoverA" component={SWCoverA} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="SWCoverB" component={SWCoverB} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="SWSets" component={SWSets} durationInFrames={10} fps={30} width={1080} height={1920} />
		<Composition id="SWSheet" component={SWSheet} durationInFrames={1} fps={30} width={2400} height={1400} />
		<Composition id="BNTSheet" component={BNTSheet} durationInFrames={1} fps={30} width={2400} height={1400} />
		<Composition id="HDMSheet" component={HDMSheet} durationInFrames={1} fps={30} width={2400} height={1400} />
		<Composition id="NoorSheet" component={NoorSheet} durationInFrames={1} fps={30} width={2400} height={1500} />
		<Composition id="OmSheet" component={OmSheet} durationInFrames={10} fps={30} width={1080} height={1920} defaultProps={{i: 0}} />
		<Composition id="HDThumb" component={HDThumb} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="HDPlate" component={HDPlate as any} durationInFrames={1} fps={30} width={4312} height={3080} defaultProps={{name: "yard"}} />
		<Composition id="HDMomOpts" component={HDMomOpts} durationInFrames={1} fps={30} width={2000} height={1200} />
		<Composition id="HDCmp" component={HDCmp} durationInFrames={1} fps={30} width={2400} height={1100} />
		<Composition id="HDSheet" component={HDSheet} durationInFrames={1} fps={30} width={2400} height={1500} />
		<Composition id="ZModelSheet" component={ZModelSheet} durationInFrames={1} fps={30} width={2400} height={1600} />
		<Composition id="CastCover" component={CastCover} durationInFrames={1} fps={30} width={1080} height={1920} />
		<Composition id="CastBanner" component={CastBanner} durationInFrames={1} fps={30} width={1920} height={1080} />
		<Composition id="CastProbe" component={CastProbe} durationInFrames={1} fps={30} width={2400} height={1400} />
	</>
);
