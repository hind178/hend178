import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SetDefs} from '../zahraa/Sets';
import {Z} from '../zahraa/Rig';
import {useFonts} from '../lastcall/LastCallEP01';
import {Office, Flat, Room, StreetSet, Cell, PhoneClose, CallClose, DeskTop, HandOver, ChatClose, Car, OfficeChair, OfficeDesk, Phone, FLOOR, Tone} from './Kit';
const P: React.FC<{i: number}> = ({i}) => {
	const t = 2;
	switch (i) {
		case 0: return <g><Office t={t} /><Z id="a" who="omar" t={t} x={330} y={FLOOR + 30} s={0.95} look={[0.3, 0]} mouth="smile" seed={1} /><Z id="b" who="omarC" t={t} x={800} y={FLOOR + 30} s={0.95} look={[-0.3, 0]} turn={-0.3} mouth="soft" brows={-0.5} seed={2} /></g>;
		case 1: return <PhoneClose t={t} lt={1} sc={{bal: '$160,000', trend: 1}} />;
		case 2: return <g><Flat t={t} /><Z id="c" who="omar" t={t} x={540} y={FLOOR + 30} s={0.95} mouth="flat" seed={1} /></g>;
		case 3: return <g><StreetSet t={t} /><g transform="translate(700,1480)"><Car /></g><Z id="d" who="omar" t={t} x={260} y={FLOOR + 40} s={0.95} mouth="flat" brows={-0.6} seed={1} /><Z id="e" who="buyer" t={t} x={520} y={FLOOR + 40} s={0.93} turn={-0.4} seed={3} /></g>;
		case 4: return <DeskTop t={t} lt={1} phone={1} reach={[330, 1260]} hold={null} />;
		case 5: return <HandOver t={t} lt={1} p={0.55} />;
		case 6: return <CallClose t={t} lt={1} n={3} />;
		case 7: return <g><Office t={t} desk={false} /><OfficeChair x={540} /><Z id="f" who="omarC" t={t} x={540} y={FLOOR} s={0.95} sit="chair" seatY={-250} mouth="soft" seed={1} armL={[14, -30]} armR={[30, -70]} itemR={<Phone />} look={[-0.3, 0.6]} /><OfficeDesk /></g>;
		default: return <g><Cell t={t} /><Z id="g" who="omar" t={t} x={480} y={FLOOR} s={0.95} sit="chair" seatY={-270} mouth="flat" brows={-0.5} look={[0, 0.5]} seed={1} /><Tone v={1} /></g>;
	}
};
export const OmSheet: React.FC<{i?: number}> = ({i = 0}) => {useFonts(); return (<AbsoluteFill style={{background: '#000'}}>
	<svg width={1080} height={1920} viewBox="0 0 1080 1920"><SetDefs /><P i={i} /></svg></AbsoluteFill>);};
