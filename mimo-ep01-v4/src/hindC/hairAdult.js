// Adult Hind without hijab: long wavy brown hair, side part. Same head space as parts.js
// (face oval x 413..587, top y 200, chin 408). Colours follow the «Hind, Zari and Pari» Hind.
import {HIND} from './parts.js';
const {C} = HIND;
export const HAIR_A = {base: '#4a2c1c', light: '#7a4c30', dark: '#2a170d', line: '#24130a'};
export const hairDefs = () => `<defs>
  <linearGradient id="hA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${HAIR_A.light}"/><stop offset="0.45" stop-color="${HAIR_A.base}"/><stop offset="1" stop-color="${HAIR_A.dark}"/></linearGradient>
  <linearGradient id="hAv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HAIR_A.base}"/><stop offset="1" stop-color="${HAIR_A.dark}"/></linearGradient>
  <linearGradient id="hNeck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.skinShade}"/><stop offset="0.5" stop-color="${C.skin}"/><stop offset="1" stop-color="${C.skinShade}"/></linearGradient>
</defs>`;
const st = (d, w, o, col = HAIR_A.dark) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
// behind the body: long wavy mass reaching mid-back, seen beside the shoulders and arms
const BACK = `M500,122 C412,118 360,176 354,276 C348,370 336,470 326,570 C316,668 320,770 340,850 C352,876 372,888 392,880 C404,896 428,900 446,884 L556,884 C572,900 596,896 608,880 C628,888 648,876 660,850 C680,770 684,668 674,570 C664,470 652,370 646,276 C640,176 588,118 500,122 Z`;
export const hairBackA = () => `
  <path d="${BACK}" transform="translate(0,8)" fill="#3a2518" opacity="0.3" filter="url(#blur8)"/>
  <path d="${BACK}" fill="url(#hAv)" stroke="${HAIR_A.line}" stroke-width="2"/>
  ${st('M352,420 C340,560 334,700 352,840', 3, 0.5)}${st('M648,420 C660,560 666,700 648,840', 3, 0.5)}
  ${st('M370,460 C362,600 360,720 376,860', 6, 0.25, HAIR_A.light)}${st('M630,460 C638,600 640,720 624,860', 6, 0.25, HAIR_A.light)}`;
// neck + ears (ears mostly hidden under the locks) + a cream blouse collar where the scarf used to sit
export const neckA = () => `
  <path d="M464,388 L462,480 L538,480 L536,388 Z" fill="url(#hNeck)" stroke="${C.skinLine}" stroke-width="1.2"/>
  <path d="M472,404 C490,424 510,424 528,404" stroke="${C.skinShade}" stroke-width="10" fill="none" opacity="0.6" filter="url(#blur4)"/>
  <path d="M440,462 C466,456 484,470 500,496 C516,470 534,456 560,462 L572,488 C544,490 522,502 500,530 C478,502 456,490 428,488 Z" fill="#fbf5ea" stroke="#c4b08f" stroke-width="1.6"/>
  ${[404, 596].map((x, i) => `<g transform="${i ? 'translate(1000,0) scale(-1,1)' : ''}"><path d="M412,286 C396,278 386,294 390,316 C394,338 402,348 416,350" fill="${C.skin}" stroke="${C.skinLine}" stroke-width="1.4"/></g>`).join('')}`;
// over the face: crown with a side part and sweeping fringe, plus two locks falling over the shoulders
const CAP = `M386,332 C374,250 396,164 452,130 C482,114 524,112 556,124 C614,146 636,218 620,300 C618,314 614,324 606,330 L588,328 C586,292 580,258 566,234 C560,206 530,196 496,198 C478,200 466,206 458,214 C446,230 430,252 420,282 C416,298 414,314 414,328 L394,332 Z`;
const LOCK_L = `M386,300 C372,370 378,440 366,520 C358,580 360,640 382,700 C392,712 404,708 408,696 C404,650 414,600 422,548 C430,490 424,430 420,370 C418,340 416,316 414,296 Z`;
const LOCK_R = `M614,300 C628,370 622,440 634,520 C642,580 640,640 618,700 C608,712 596,708 592,696 C596,650 586,600 578,548 C570,490 576,430 580,370 C582,340 584,316 586,296 Z`;
export const hairFrontA = () => `
  <path d="${LOCK_L}" fill="url(#hA)" stroke="${HAIR_A.line}" stroke-width="1.8"/>
  <path d="${LOCK_R}" fill="url(#hA)" stroke="${HAIR_A.line}" stroke-width="1.8"/>
  ${st('M398,330 C392,430 390,560 388,690', 2.2, 0.55)}${st('M602,330 C608,430 610,560 612,690', 2.2, 0.55)}
  ${st('M408,360 C404,460 400,580 398,680', 5, 0.3, HAIR_A.light)}${st('M592,360 C596,460 600,580 602,680', 5, 0.3, HAIR_A.light)}
  <path d="${CAP}" fill="url(#hA)" stroke="${HAIR_A.line}" stroke-width="2"/>
  ${st('M458,214 C470,180 500,150 540,140', 2.4, 0.55)}${st('M450,226 C430,200 420,170 432,150', 2, 0.45)}
  ${st('M520,150 C570,160 604,210 606,280', 6, 0.35, HAIR_A.light)}${st('M470,150 C430,170 404,220 400,290', 5, 0.3, HAIR_A.light)}`;
