// «حكاية هند وهدى» remake — character helpers + reusable staging (seated at a desk, dizzy sway, memory frames, grades)
import React from 'react';
import {Z, ZWho, ZC} from '../zahraa/Rig';
import {k, L, Grade} from '../zahraa/Common';
import {F, ExamDesk} from './Sets';
import {talkOf, useO} from './Core';

export type Who = 'hind' | 'huda' | 'doc' | 'prof' | 'proc' | 'mom' | 'dad' | 'hindK' | 'hudaK' | ZWho;
const MAP: Record<string, ZWho> = {hind: 'hhHind', huda: 'hhHuda', doc: 'hhDoc', prof: 'hhProf', proc: 'hhProc', mom: 'hhMom', dad: 'hhDad', hindK: 'hhHindK', hudaK: 'hhHudaK'};
export const zw = (w: Who): ZWho => (MAP[w] ?? w) as ZWho;
export type ZP = Partial<React.ComponentProps<typeof Z>>;
/** Hind looks unwell from the evening before the exam until she is resting at home */
export const sick = (t: number) => (t > 23 && t < 556 ? (t < 44 ? 0.55 : 0.85) : 0);
/** a character; lip-sync, blinking, breathing come automatically; Hind is pale while she is ill */
export const Ch: React.FC<{w: Who; t: number; id: string; x: number; y?: number; s?: number} & ZP> = ({w, t, id, x, y = F, s = 1, ...p}) => {
	const tk = talkOf(w, t);
	const auto: ZP = tk > 0 ? {mouth: 'talk', talk: tk} : {};
	const pale = w === 'hind' ? sick(t) : 0;
	return <Z who={zw(w)} id={id} t={t} x={x} y={y} s={s} pale={pale} breathe={0.6} seed={id.length * 7 + x} {...auto} {...p} {...(tk > 0 ? {mouth: 'talk' as const, talk: tk} : {})} />;
};
/** world y of a character's eye line */
export const eyeY = (w: Who, s = 1, y = F) => y - (ZC[zw(w)].H - 95) * s;
export const CU = (w: Who, x: number, s = 1, y = F, z = 2.5) => ({fx: x, fy: eyeY(w, s, y) + 150, z});
export const MS = (w: Who, x: number, s = 1, y = F, z = 1.55) => ({fx: x, fy: eyeY(w, s, y) + 380, z});
export const WS = (x: number, fy = 980, z = 1) => ({fx: x, fy, z});
/** a gentle dizzy sway (degrees) */
export const sway = (t: number, a = 1) => Math.sin(t * 2.1) * 4 * a + Math.sin(t * 3.7) * 1.5 * a;
/** hand-to-forehead arm pose */
export const FOREHEAD_R: [number, number] = [-28, -148];
export const FOREHEAD_L: [number, number] = [-28, -148];
/** a school chair seen from the front, drawn behind a seated character: backrest behind the back, seat edge and legs beside hers */
export const FrontChair: React.FC<{w: Who | ZWho; x: number; y?: number; s?: number; c?: string}> = ({w, x, y = F, s = 1, c = '#3d6f9a'}) => {
	const H = (ZC as Record<string, {H: number}>)[zw(w as Who)]?.H ?? 950, sh = H * 0.27;
	return (<g transform={`translate(${x},${y}) scale(${s})`}>
		<rect x={-175} y={-sh - 400} width={350} height={300} rx={26} fill={c} /><rect x={-175} y={-sh - 400} width={350} height={24} rx={12} fill="#ffffff" opacity={0.18} />
		<rect x={-120} y={-sh - 100} width={16} height={100} fill="#5d5d64" /><rect x={104} y={-sh - 100} width={16} height={100} fill="#5d5d64" />
		<rect x={-170} y={-sh - 8} width={340} height={34} rx={12} fill={c} />
		<rect x={-105} y={-sh + 24} width={16} height={sh - 24} fill="#5d5d64" /><rect x={89} y={-sh + 24} width={16} height={sh - 24} fill="#5d5d64" />
	</g>);
};
/** seated behind a front-facing desk. Arms are drawn BEHIND the desk: by default they rest down (hands in her lap, hidden by the desk);
 *  a raised pose (hand to chin / forehead) shows only above the desk top, like an elbow resting on it. Natural, never stretched. */
export const DeskSeat: React.FC<{w: Who; t: number; id: string; x: number; s?: number; c?: ZP; items?: React.ReactNode; dw?: number; armsUp?: boolean; chair?: boolean}> = ({w, t, id, x, s = 1, c = {}, items, dw = 560, chair}) => (<g>
	{chair && <FrontChair w={w} x={x} s={s} />}
	<Ch w={w} t={t} id={id} x={x} s={s} sit="chair" part="body" {...c} />
	<Ch w={w} t={t} id={id + 'a'} x={x} s={s} sit="chair" part="arms" armL={[5, -14]} armR={[5, -14]} {...c} />
	<ExamDesk x={x} w={dw} s={s} items={items} />
</g>);
/** memory tint: warm sepia with soft white edge */
export const Memory: React.FC<{a?: number; c?: string}> = ({a = 1, c = '#d9b48a'}) => <><Grade c={c} a={0.55 * a} mode="color" /><Grade c="#fff3e0" a={0.18 * a} mode="screen" /></>;
export const Cold: React.FC<{a?: number}> = ({a = 1}) => <><Grade c="#7f8da0" a={0.6 * a} mode="color" /><Grade c="#2a3448" a={0.15 * a} /></>;
export const Warm: React.FC<{a?: number}> = ({a = 0.5}) => <Grade c="#ffd9a0" a={0.25 * a} mode="soft-light" />;
/** soft white frame edge used on memory shots */
export const MemEdge: React.FC<{a?: number}> = ({a = 1}) => {const o = useO(); const W = o === 'l' ? 1920 : 1080, H = o === 'l' ? 1080 : 1920; return <g opacity={a}><defs><radialGradient id="hhMem" cx="50%" cy="50%" r="70%"><stop offset="0.6" stopColor="#fff8ec" stopOpacity="0" /><stop offset="1" stopColor="#fff8ec" stopOpacity="0.9" /></radialGradient></defs><rect x={0} y={0} width={W} height={H} fill="url(#hhMem)" /></g>;};
/** dizziness: double-image ghost of the scene + light blur (wrap a scene) */
export const Dizzy: React.FC<{t: number; a: number; children: React.ReactNode}> = ({t, a, children}) => a <= 0 ? <>{children}</> : (<g>
	<g>{children}</g>
	<g opacity={0.32 * a} transform={`translate(${Math.sin(t * 2.4) * 26 * a},${Math.cos(t * 1.9) * 12 * a})`} filter="url(#soft6)">{children}</g>
</g>);
export const sc = (t: number, a: number, b: number) => k(t, a, b);
export {k, L};
