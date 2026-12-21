// «Hind, Zari and Pari» — named poses shared by both episodes (all hand targets are world points on the table).
import {CS, ZBOOK, PBOOK, HBOOK, SHEET1, lp2} from './Scene';
import {SEAT, TB} from './Set';
import {k, L} from '../zahraa/Common';
type V2 = [number, number];
export const ZBOOK2: V2 = [SEAT.z, TB + 70]; // = ZBOOK_NEAR
const sw = (lt: number, a: number) => Math.sin(lt * a);

/* Zari */
export const zWrite = (lt: number, a = 1, book: V2 = ZBOOK): CS => ({pen: 'R', tipR: [book[0] - 40, book[1] + 4], write: a, rL: [book[0] + 62, book[1] + 6], look: [0.25, 0.9], turn: 0.25, tilt: 4, mouth: 'flat'});
export const zHold = (book: V2 = ZBOOK): CS => ({pen: 'R', tipR: [book[0] - 40, book[1] + 2], rL: [book[0] + 62, book[1] + 6], turn: 0.3});
export const zRest = (lt = 0, tap = 0): CS => ({rR: [ZBOOK[0] - 30 + sw(lt, 7) * 5 * tap, ZBOOK[1] + 6 - Math.max(0, sw(lt, 7)) * 6 * tap], rL: [ZBOOK[0] + 58, ZBOOK[1] + 8], turn: 0.3});
export const zHover = (lt: number, h = 1): CS => ({pen: 'R', tipR: [SHEET1[0] - 24 + sw(lt, 1.3) * 6, SHEET1[1] - 4 - 26 * h + sw(lt, 1.9) * 4], rL: [SHEET1[0] + 70, SHEET1[1] + 10], turn: 0.3});
/* Pari */
export const pWrite = (lt: number, a = 1): CS => ({pen: 'R', tipR: [PBOOK[0] - 40, PBOOK[1] + 4], write: a, rL: [PBOOK[0] + 64, PBOOK[1] + 6], look: [-0.25, 0.9], turn: -0.2, tilt: -3, mouth: 'flat'});
export const pRest = (): CS => ({rR: [PBOOK[0] - 50, PBOOK[1] + 8], rL: [PBOOK[0] + 54, PBOOK[1] + 8], turn: -0.3});
export const pHold = (): CS => ({pen: 'R', tipR: [PBOOK[0] - 40, PBOOK[1] + 2], rL: [PBOOK[0] + 60, PBOOK[1] + 6], turn: -0.3});
/* Hind */
export const hWrite = (lt: number, a = 0.3): CS => ({pen: 'R', tipR: [HBOOK[0] - 30, HBOOK[1] + 8], write: a, rL: [HBOOK[0] + 74, HBOOK[1] + 10], look: [0, 0.9], mouth: 'soft'});
export const hRest = (): CS => ({rR: [HBOOK[0] - 56, HBOOK[1] + 10], rL: [HBOOK[0] + 56, HBOOK[1] + 10]});
/** open-palm explaining gesture with her left hand (screen-right), pen-less */
export const hTalk = (lt: number, a = 1): CS => ({rR: [HBOOK[0] - 56, HBOOK[1] + 10], rL: [L(HBOOK[0] + 56, HBOOK[0] + 84 + sw(lt, 1.4) * 16, a), L(HBOOK[1] + 10, HBOOK[1] - 46 + sw(lt, 2.1) * 12, a)]});
/** pointing at Pari's book (left hand), pen in right hand */
export const hPointP = (lt: number, a = 1): CS => ({pen: 'R', tipR: [HBOOK[0] - 30, HBOOK[1] + 8], rL: lp2([HBOOK[0] + 74, HBOOK[1] + 10], [PBOOK[0] - 78 + sw(lt, 3) * 8, PBOOK[1] - 2], a)});
/** pointing at Zari's book (right hand) */
export const hPointZ = (lt: number, a = 1, book: V2 = ZBOOK): CS => ({rR: lp2([HBOOK[0] - 64, HBOOK[1] + 14], [book[0] + 46 + sw(lt, 3) * 6, book[1] - 2], a), rL: [HBOOK[0] + 64, HBOOK[1] + 14]});
export {k, L, lp2};
