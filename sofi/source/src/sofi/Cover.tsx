// «Sofi World» covers — drawn with the same rigs and sets as the films (no ending revealed).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cam} from '../lastcall/LastCallEP01';
import {Z, ZC} from '../zahraa/Rig';
import {SetDefs} from '../zahraa/Sets';
import {Grade, Vig, Paper} from '../zahraa/Common';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {Note, PencilCase} from './Props';
import {Court, RX, SX, lapR} from './StoryA';
import {Living, SOFA_X, lapOf, MOM_SEAT} from './StoryB';
import {useSWFonts} from './Ep';

const Title: React.FC<{t: string; sub: string}> = ({t, sub}) => (<AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 250, direction: 'rtl'}}>
	<div style={{fontFamily: 'Alexandria', fontWeight: 900, fontSize: 150, color: '#fff8ec', textShadow: '0 6px 0 #6b3a2a, 0 10px 30px rgba(0,0,0,0.45)', lineHeight: 1.1}}>{t}</div>
	<div style={{marginTop: 26, fontFamily: 'Alexandria', fontWeight: 600, fontSize: 46, color: '#fff', background: 'rgba(40,24,20,0.55)', padding: '10px 34px', borderRadius: 40}}>{sub}</div>
</AbsoluteFill>);
const Brand: React.FC = () => (<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120}}>
	<div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: '#fff', textShadow: '0 4px 14px rgba(0,0,0,0.5)'}}>Sofi World</div>
	<div style={{fontFamily: 'Alexandria', fontWeight: 500, fontSize: 34, color: '#fff', opacity: 0.9, direction: 'rtl'}}>قصة خيالية • رسوم متحركة</div>
</AbsoluteFill>);

export const SWCoverA: React.FC = () => {
	useSWFonts(); const t = 3;
	return (<AbsoluteFill style={{background: '#000'}}>
		<svg viewBox="0 0 1080 1920" width={1080} height={1920}><SetDefs />
			<Cam fx={RX + 110} fy={790} z={1.85}>
				<Court t={t} id="ca" kids={0.4} />
				<g opacity={0.92}><Z who="swSara" id="cas" t={t} x={SX + 160} y={1450} sit="chair" seatY={-214} {...lapR('swSara', SX + 160)} look={[-0.8, 0.1]} turn={-0.4} mouth="smile" lid={0.1} seed={5} bagOff /></g>
				<Grade c="#e9d9bf" a={0.18} />
				<Z who="swRawan" id="car" t={t} x={RX} y={1450} sit="chair" seatY={-214} reachR={lapR('swRawan', RX).reachR} armL={[24, -122]}
					itemL={<g transform="rotate(-6) scale(0.33)"><Note open={1} /></g>} look={[0.15, -0.05]} turn={0.15} brows={-0.7} mouth="open" lid={-0.25} tilt={-4} seed={1} />
				<MoodGrade m="warm" a={0.9} />
			</Cam>
			<Vig />
		</svg>
		<Paper /><Title t="الورقة الغامضة" sub="منو كتب الورقة… وليش؟" /><Brand />
	</AbsoluteFill>);
};
export const SWCoverB: React.FC = () => {
	useSWFonts(); const t = 3;
	return (<AbsoluteFill style={{background: '#000'}}>
		<svg viewBox="0 0 1080 1920" width={1080} height={1920}><SetDefs />
			<Cam fx={790} fy={720} z={1.8}>
				<Living t={t} />
				<Z who="swMom" id="cbm" t={t} x={SOFA_X} y={1450} sit="chair" seatY={MOM_SEAT} {...lapOf('swMom', SOFA_X, MOM_SEAT)} look={[0.8, 0.2]} turn={0.35} mouth="smile" lid={0.15} seed={7} />
				<Grade c="#e9d9bf" a={0.16} />
				<Z who="swMaryam" id="cby" t={t} x={930} y={1450} turn={-0.2} look={[-0.2, 0.45]} brows={-0.45} mouth="soft" tear={0.6} lid={0.12} armsFront reachL={[985, 1000]} reachR={[880, 1005]}
					itemR={<g transform="translate(50,0) scale(0.32)"><PencilCase /></g>} seed={2} />
				<MoodGrade m="warm" a={0.9} />
			</Cam>
			<Vig />
		</svg>
		<Paper /><Title t="أغلى هدية" sub="مقلمة قماش… بس مو أي مقلمة" /><Brand />
	</AbsoluteFill>);
};
