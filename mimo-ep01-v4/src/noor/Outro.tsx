// Closing shot for the full YouTube version, under Naya's channel line: the phone stays dark and still (no call is shown).
import React from 'react';
import {HDEp, Shot, Cam, k, L} from '../hd/Kit';
import {useFonts} from '../lastcall/LastCallEP01';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {NRoom} from './Kit';

export const NR_OUTRO_FRAMES = 255; // 8.5 s
const OUT: Shot[] = [
	{a: 0, b: 8.5, f: (t, lt) => <Cam fx={L(760, 820, k(lt, 0, 8.5))} fy={1150} z={L(1.9, 2.1, k(lt, 0, 8.5))}>
		<NRoom t={t} m="night" place="gp" glow={0} />
		<MoodGrade m="night" a={0.4} />
	</Cam>},
];
export const NROutro: React.FC<{land?: boolean}> = ({land}) => {useFonts(); return <HDEp list={OUT} frames={NR_OUTRO_FRAMES} vig={0.4} land={land} />;};
