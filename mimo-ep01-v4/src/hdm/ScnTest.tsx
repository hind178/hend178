import React from 'react';
import {HDEp} from './Kit';
import type {Shot} from './Kit';
import * as S from './Scenes';
import {Z} from '../zahraa/Rig';
const n = (i: number, f: Shot['f']): Shot => ({a: i * 2, b: i * 2 + 2, f});
const L: Shot[] = [
	n(0, (t, lt) => <S.ClassDuo t={t} lt={lt} id="a" h={{pose: 'gesture', talk: true}} d={{pose: 'laugh', mouth: 'grin'}} />),
	n(1, (t, lt) => <S.DeskSolo t={t} lt={lt} id="b" who="hnd" c={{pose: 'write'}} />),
	n(2, (t, lt) => <S.CorridorWalk t={t} lt={lt} id="c" p={lt / 2} />),
	n(3, (t, lt) => <S.CorridorTalk t={t} lt={lt} id="d" h={{talk: true}} />),
	n(4, (t, lt) => <S.YardLook t={t} lt={lt} id="e" />),
	n(5, (t, lt) => <S.PairClose t={t} lt={lt} id="f" />),
	n(6, (t, lt) => <S.HomeStudy t={t} lt={lt} id="g" mom={1} think={0} />),
	n(7, (t, lt) => <S.Siblings t={t} lt={lt} id="h" think={1} />),
	n(8, (t, lt) => <S.Work t={t} lt={lt} id="i" />),
	n(9, (t, lt) => <S.DemanHome t={t} lt={lt} id="j" />),
	n(10, (t, lt) => <S.Cafe t={t} lt={lt} id="k" h={{pose: 'cup'}} d={{talk: true, pose: 'gesture'}} />),
	n(11, (t, lt) => <S.Graduated t={t} lt={lt} id="l" />),
	n(12, (t, lt) => <S.PhoneNote t={t} lt={lt} id="m" />),
	n(13, (t, lt) => <S.Calendar t={t} lt={lt} id="o" ticks={lt / 2} />),
	n(14, (t, lt) => <S.HomeStudy t={t} lt={lt} id="p" night think={1} c={{pose: 'chin', look: [0.4, -0.2]}} />),
	n(15, (t, lt) => <S.Siblings t={t} lt={lt} id="q" who="dmn" />),
	n(16, (t) => <svg><rect width={1080} height={1920} fill="#ddd" /><Z who="hnd" id="zz1" t={t} x={300} y={1440} sit="chair" /><Z who="hnd" id="zz2" t={t} x={700} y={1440} sit="chair" sitAmt={1} seatY={-262} /></svg>),
];
export const HDMScn: React.FC<{land?: boolean}> = ({land}) => <HDEp list={L} frames={32 * 30 + 60} land={land} />;
