// «Hind, Zari and Pari» — the shots away from the table: arrival at the door, the twins' greeting, Hind's memory.
import React from 'react';
import {Z} from '../zahraa/Rig';
import {Cam} from '../lastcall/LastCallEP01';
import {MoodGrade} from '../zahraa/ZahraaEP01';
import {WindowRoom} from '../zahraa/Sets';
import {Grade, k, L} from '../zahraa/Common';
import {Room, SEAT} from './Set';
import {EpCtx, speaking} from './Scene';

const Tote: React.FC = () => (<g><path d="M-10,-10 Q0,-70 10,-10" stroke="#6a4a3a" strokeWidth={6} fill="none" /><path d="M-48,-6 L48,-6 L40,90 L-40,90 Z" fill="#c9a06a" /><rect x={-48} y={-6} width={96} height={14} fill="#b48a56" /></g>);
const NoteBook: React.FC<{c: string}> = ({c}) => (<g transform="rotate(-8)"><rect x={-44} y={-58} width={88} height={116} rx={6} fill={c} /><rect x={-36} y={-50} width={30} height={100} fill="#fbf7ee" opacity={0.3} /></g>);

/** Hind arrives after work; her older sister opens the door */
export const Arrive: React.FC<{t: number; lt: number; id: string}> = ({t, lt, id}) => {
	const open = k(lt, 0.1, 0.9), step = k(lt, 1.0, 2.6), wave = k(lt, 0.8, 1.3);
	const hx = L(-470, -380, step);
	return (<Cam fx={L(-300, -270, k(lt, 0, 3.7))} fy={L(1010, 990, k(lt, 0, 3.7))} z={L(1.22, 1.3, k(lt, 0, 3.7))}>
		<Room t={t} lamp={0.8} />
		{/* the open doorway: evening outside, porch light */}
		<g opacity={open}>
			<rect x={-600} y={580} width={320} height={860} fill="#33416a" />
			<rect x={-600} y={1150} width={320} height={290} fill="#4a4a5a" />
			<circle cx={-440} cy={640} r={120} fill="#ffe0a0" opacity={0.25} filter="url(#soft)" />
			<path d={`M-600,580 L${L(-600, -560, open)},560 L${L(-600, -560, open)},1460 L-600,1440 Z`} fill="#8f6440" />
		</g>
		<Z id={id + 'h'} who="hind" t={t} x={hx} y={1446} s={0.98} walk={lt * 6} walkAmt={step > 0 && step < 1 ? 1 : 0} reachR={[hx - 70, 1080]} itemR={<Tote />}
			armL={[L(8, 20, wave), L(-8, -30, wave)]} look={[1, 0]} turn={0.35} mouth={lt > 1.1 ? 'smile' : 'soft'} seed={7} opacity={open > 0.2 ? 1 : 0} />
		<Z id={id + 's'} who="hSis" t={t} x={-110} y={1446} armR={[L(8, 30, k(lt, 1.2, 1.8)), L(-10, -36, k(lt, 1.2, 1.8))]} armL={[L(8, 30, k(lt, 1.2, 1.8)), L(-10, -36, k(lt, 1.2, 1.8))]} look={[-1, 0]} turn={-0.4} mouth="smile" seed={9} />
		<MoodGrade m="warm" a={0.8} />
	</Cam>);
};

/** the twins run in to greet her, notebooks in hand (test tomorrow) */
export const Greet: React.FC<{t: number; lt: number; id: string}> = ({t, lt, id}) => {
	const run = k(lt, 0, 1.8);
	const zx = L(480, -160, run), px = L(620, 10, k(lt, 0.15, 2.0));
	const moving = (x: number) => (x > 0 && x < 1 ? 1 : 0);
	const ep = React.useContext(EpCtx);
	return (<Cam fx={L(-60, -120, k(lt, 0, 5.5))} fy={L(1020, 1060, k(lt, 0, 5.5))} z={L(1.12, 1.2, k(lt, 0, 5.5))}>
		<Room t={t} />
		<Z id={id + 'h'} who="hind" t={t} x={-360} y={1446} reachL={lt > 2.2 ? [L(-300, -228, k(lt, 2.2, 2.8)), L(1080, 1000, k(lt, 2.2, 2.8))] : [-300, 1080]} armR={[10, -12]}
			look={[1, 0.3]} turn={0.3} mouth={lt > 1.4 ? 'grin' : 'smile'} seed={7} />
		<Z id={id + 'z'} who="zari" t={t} x={zx} y={1446} walk={lt * 9} walkAmt={moving(run)} itemL={<NoteBook c="#a78bd0" />} armL={[24, -70]} armR={[10, -10]}
			look={[-1, 0]} turn={-0.4} mouth={lt > 1.6 ? 'grin' : 'smile'} seed={2} />
		<Z id={id + 'p'} who="pari" t={t} x={px} y={1446} walk={lt * 9 + 1} walkAmt={moving(k(lt, 0.15, 2.0))} itemL={<NoteBook c="#6f9e98" />} armL={[24, -70]} armR={[L(10, 150, k(lt, 2.4, 2.9) * (1 - k(lt, 3.6, 4.1))), -10]}
			look={[-1, 0]} turn={-0.4} mouth="smile" seed={4} />
		<MoodGrade m="warm" a={0.8} />
	</Cam>);
};

/** Hind as a little girl, wondering the very same thing (memory) */
export const Memory: React.FC<{t: number; lt: number; id: string}> = ({t, lt, id}) => (<Cam fx={L(600, 560, k(lt, 0, 4))} fy={L(1150, 1100, k(lt, 0, 4))} z={L(1.25, 1.38, k(lt, 0, 4))}>
	<WindowRoom t={t} m="mem" />
	<Z id={id + 'k'} who="hKid" t={t} x={470} y={1450} sit="floor" reachL={[L(540, 520, k(lt, 0.6, 1.4)), L(1150, 1010, k(lt, 0.6, 1.4))]} armR={[-20, -110]}
		look={[0.5, -0.9]} turn={0.3} tilt={L(0, 7, k(lt, 0.6, 1.6))} mouth="soft" brows={0.3} seed={7} />
	<MoodGrade m="mem" a={0.9} /><Grade c="#fff3d6" a={0.1} mode="screen" />
</Cam>);
export {SEAT, speaking};
