import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {SetDefs, LivingRoom, Bedroom, WindowRoom, Kitchen, PlateCtx} from '../zahraa/Sets';
import {HHDefs, OldStreet, OldSchool, Room, Door} from '../hh/Sets';
import {Z} from '../zahraa/Rig';
const P: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => <g transform={`translate(${(i % 3) * 1080},${Math.floor(i / 3) * 1920})`}><svg width={1080} height={1920} viewBox="-700 -300 2480 2200" overflow="hidden">{children}</svg></g>;
export const SA7Sets: React.FC = () => <AbsoluteFill style={{background: '#000'}}><svg width={3240} height={3840}><SetDefs /><HHDefs /><PlateCtx.Provider value={true}>
	<P i={0}><LivingRoom t={0} m="warm" /><Z who="saSh17" id="a" t={0} x={540} y={1450} /></P>
	<P i={1}><Bedroom t={0} m="night" lamp={1} /><Z who="saSh14" id="b" t={0} x={540} y={1450} /></P>
	<P i={2}><WindowRoom t={0} m="mem" /><Z who="saSh17" id="c" t={0} x={540} y={1450} /></P>
	<P i={3}><OldStreet t={0} /><Z who="saSh8" id="d" t={0} x={540} y={1450} /></P>
	<P i={4}><OldSchool t={0} /><Z who="saAd11" id="e" t={0} x={540} y={1450} /></P>
	<P i={5}><Kitchen t={0} m="warm" /><Door x={900} /><Z who="saBro" id="f" t={0} x={540} y={1450} /></P>
</PlateCtx.Provider></svg></AbsoluteFill>;
export const SA7SetsComps = () => <Composition id="SA7Sets" component={SA7Sets} durationInFrames={30} fps={30} width={3240} height={3840} />;
