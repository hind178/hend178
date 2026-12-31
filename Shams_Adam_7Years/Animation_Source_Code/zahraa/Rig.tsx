// «زهراء» — character rig v2 (storybook style after the user's reference sheet): round soft faces, big glossy
// brown eyes, soft brown outline, fuller clothes (A-line dresses, puff sleeves, cardigan, hoodie, dishdasha),
// headband + long hair for little Zahraa, side braid for teen Zahraa. Same API as v1 so all scenes keep working.
import React from 'react';

export type ZWho = 'zKid' | 'zTeen' | 'zAdult' | 'mom' | 'dad' | 'b1' | 'b2' | 'b3' | 'girlB' | 'momB' | 'girlC' | 'momC'
	| 'aseel' | 'suha' | 'aMom' | 'aDad' | 'sDad' | 'granny' | 'bro' | 'st1' | 'st2' | 'st3' | 'aunt' | 'uncle' | 'cousin' | 'suhaC' | 'aseel2' | 'suha2'
	| 'zBride' | 'zfTeen' | 'zfAdult' | 'sisA' | 'sisB'
	| 'hind' | 'zari' | 'pari' | 'hSis' | 'hKid'
	| 'hnd' | 'dmn' | 'cls1' | 'cls2' | 'cls3' | 'cls4' | 'hndW' | 'dmnH' | 'dmnO' | 'hmom' | 'hsis' | 'hbro' | 'dsis' | 'dmnK' | 'han' | 'duaa' | 'duaa2' | 'duaa2k' | 'hdMom' | 'hdDad' | 'hdMomO' | 'hdDadO' | 'teacher' | 'hanA' | 'hanH' | 'duaaH' | 'momV1' | 'momV2' | 'momV3' | 'omar' | 'omarC' | 'buyer' | 'friend'
	| 'noor' | 'noorK' | 'ali' | 'nMom' | 'bro16' | 'bro12' | 'bro10' | 'bro6' | 'gpa' | 'gma'
	| 'hhHind' | 'hhHuda' | 'hhHindK' | 'hhHudaK' | 'hhMom' | 'hhDad' | 'hhProf' | 'hhDoc' | 'hhSt1' | 'hhSt2' | 'hhSt3' | 'hhSt4' | 'hhProc'
	| 'saSh8' | 'saSh10' | 'saSh14' | 'saSh17' | 'saAd11' | 'saAd17' | 'saAd20' | 'saBro' | 'saFia' | 'saSis' | 'saCou'
	| 'swRawan' | 'swSara' | 'swMaryam' | 'swMom' | 'swMomK' | 'swK1' | 'swK2' | 'swK3' | 'swK4' | 'bKid' | 'bGirl' | 'bDad' | 'bUncle' | 'bMom' | 'bMan' | 'bDoc' | 'bGpa' | 'bGma';
export type ZMouth = 'smile' | 'soft' | 'sad' | 'flat' | 'open' | 'talk' | 'frown' | 'grin';

type Cfg = {
	H: number; head: number; shW: number; hipW: number; hemW: number; kid?: boolean;
	skin: string; skinS: string; hair: string; hairS: string;
	hairStyle: 'long' | 'braid' | 'short' | 'none' | 'bun' | 'pony' | 'braids2'; hijab?: [string, string]; band?: string;
	top: string; topS: string; low: string; lowS: string; garment: 'dress' | 'trousers'; hem: number; waist?: number;
	sleeve: 'long' | 'short'; collar?: string; print?: string; shoe: string; sock?: string; cardigan?: [string, string];
	moustache?: string; beard?: string; wavy?: boolean; hairLen?: number; belt?: string; mark?: boolean; eye: number; older?: boolean; hood?: boolean; placket?: boolean; boy?: boolean;
	fringe?: boolean; tiara?: string; clip?: string; flower?: string; tee?: boolean;
	stripe?: string; tie?: string; braidN?: number; fingers?: boolean;
	pinafore?: boolean; bag?: [string, string]; tights?: string; noBag?: boolean;
	real?: boolean; oh?: number; sidePart?: boolean; ear?: string; puff?: boolean; sash?: boolean; tunic?: boolean; wide?: boolean; arm?: number; rib?: boolean; jeans?: boolean; satchel?: [string, string]; crew?: boolean; coat?: number; ponyHi?: boolean; glasses?: string; steth?: boolean; vest?: string; necktie?: string; // «حنين ودعاء» v2 details // tracksuit side stripes, braid tie colour, braid length (segments)
};

export const ZC: Record<ZWho, Cfg> = {
	// «شمس وآدم — سبع سنوات» — same storybook rig as «هند وهدى», colours/hair after the user's reference sheet
	saSh8: {fingers: true, oh: 188, H: 740, head: 160, shW: 58, hipW: 54, hemW: 0, kid: true, skin: '#f6d6bc', skinS: '#e5b797', hair: '#6e3b22', hairS: '#4f2916', hairStyle: 'braids2', braidN: 7, tie: '#e0a93a', wavy: true, top: '#f2a27c', topS: '#de8c66', low: '#4c6c9c', lowS: '#3d5a86', garment: 'trousers', hem: 0, sleeve: 'short', tee: true, crew: true, bag: ['#dca73c', '#c08f2c'], wide: true, jeans: true, shoe: '#f6f4ef', eye: 1.0, real: true},
	saSh10: {fingers: true, oh: 186, H: 800, head: 160, shW: 59, hipW: 55, hemW: 0, kid: true, skin: '#f6d6bc', skinS: '#e5b797', hair: '#6e3b22', hairS: '#4f2916', hairStyle: 'braids2', braidN: 8, tie: '#e0a93a', wavy: true, top: '#ef9a78', topS: '#da8462', low: '#4c6c9c', lowS: '#3d5a86', garment: 'trousers', hem: 0, sleeve: 'short', tee: true, crew: true, bag: ['#dca73c', '#c08f2c'], wide: true, jeans: true, shoe: '#f6f4ef', eye: 1.0, real: true},
	saSh14: {fingers: true, arm: 0.8, oh: 176, H: 900, head: 154, shW: 63, hipW: 60, hemW: 0, skin: '#f6d6bc', skinS: '#e5b797', hair: '#6e3b22', hairS: '#4f2916', hairStyle: 'long', wavy: true, hairLen: 0.72, top: '#3f7d72', topS: '#336a60', low: '#5a7aa8', lowS: '#4a6894', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, rib: true, wide: true, jeans: true, shoe: '#f6f4ef', eye: 0.98, real: true},
	saSh17: {fingers: true, arm: 0.8, oh: 172, H: 950, head: 150, shW: 63, hipW: 62, hemW: 0, skin: '#f6d6bc', skinS: '#e5b797', hair: '#6e3b22', hairS: '#4f2916', hairStyle: 'long', wavy: true, hairLen: 1.15, top: '#a63c4c', topS: '#8e3040', low: '#efe2c6', lowS: '#dccdae', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#b44a5a', placket: true, belt: '#6b3e26', wide: true, ear: '#d9a441', shoe: '#6b3e26', eye: 0.95, real: true},
	saAd11: {fingers: true, oh: 186, H: 790, head: 160, shW: 62, hipW: 56, hemW: 0, kid: true, skin: '#efc6a0', skinS: '#dbab84', hair: '#1f1c22', hairS: '#111013', hairStyle: 'short', wavy: true, top: '#9c3434', topS: '#842a2a', low: '#2f3b5c', lowS: '#25304b', garment: 'trousers', hem: 0, sleeve: 'short', tee: true, crew: true, bag: ['#3a3f4f', '#2e3240'], shoe: '#ecebe7', eye: 0.96, boy: true, real: true},
	saAd17: {fingers: true, oh: 172, H: 1000, head: 152, shW: 84, hipW: 72, hemW: 0, skin: '#efc6a0', skinS: '#dbab84', hair: '#1f1c22', hairS: '#111013', hairStyle: 'short', wavy: true, top: '#f4f1ea', topS: '#e0dbd0', low: '#8b8f97', lowS: '#777b83', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, cardigan: ['#2b3654', '#222b45'], wide: true, shoe: '#f6f4ef', eye: 0.9, boy: true, real: true},
	saAd20: {fingers: true, oh: 170, H: 1030, head: 152, shW: 88, hipW: 74, hemW: 0, skin: '#efc6a0', skinS: '#dbab84', hair: '#1f1c22', hairS: '#111013', hairStyle: 'short', wavy: true, top: '#f1e9d6', topS: '#ddd3bd', low: '#3c3c42', lowS: '#303035', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, cardigan: ['#3d617e', '#335370'], belt: '#3a2a20', wide: true, shoe: '#f6f4ef', eye: 0.88, boy: true, real: true},
	saBro: {fingers: true, oh: 172, H: 1000, head: 156, shW: 96, hipW: 84, hemW: 0, skin: '#eec39e', skinS: '#d9a982', hair: '#5a3a24', hairS: '#422a1a', hairStyle: 'short', top: '#6c7442', topS: '#5a6136', low: '#4a4642', lowS: '#3b3835', garment: 'trousers', hem: 0, sleeve: 'short', tee: true, crew: true, wide: true, shoe: '#efece6', eye: 0.86, boy: true, real: true},
	saFia: {fingers: true, oh: 170, H: 1040, head: 152, shW: 90, hipW: 78, hemW: 0, skin: '#e9bf98', skinS: '#d3a47c', hair: '#4a2e1e', hairS: '#332014', hairStyle: 'short', beard: '#5a3a28', top: '#e8d5af', topS: '#d4bf96', low: '#6c4a30', lowS: '#5a3c26', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#efdfbe', placket: true, belt: '#4a2e1c', shoe: '#5a3620', eye: 0.86, boy: true, real: true},
	saSis: {fingers: true, arm: 0.8, oh: 172, H: 960, head: 150, shW: 64, hipW: 64, hemW: 118, skin: '#f4d2b6', skinS: '#e2b496', hair: '#19171b', hairS: '#0e0d10', hairStyle: 'long', hairLen: 1.3, top: '#b99bc7', topS: '#a486b3', low: '#b99bc7', lowS: '#a486b3', garment: 'dress', hem: 0.05, waist: 0.55, sleeve: 'long', placket: true, shoe: '#efe6d6', eye: 0.94, real: true},
	saCou: {fingers: true, arm: 0.8, oh: 172, H: 935, head: 152, shW: 63, hipW: 62, hemW: 0, skin: '#ecc4a2', skinS: '#d8aa86', hair: '#1d191b', hairS: '#100e0f', hairStyle: 'long', wavy: true, hairLen: 0.42, top: '#f1d77c', topS: '#ddc164', low: '#2f3752', lowS: '#252c43', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f6e092', placket: true, belt: '#3a2a20', wide: true, shoe: '#f6f4ef', eye: 0.94, real: true},
	// «حكاية هند وهدى» remake — after the user's reference sheet: Hind (younger, high ponytail with pink tie, cream cable cardigan, pink shirt, navy wide trousers, white sneakers),
	// Huda (older & taller, long dark-brown braid, olive shirt, long brown coat, dark trousers, brown boots, gold hoop earring)
	hhHind: {fingers: true, arm: 0.8, oh: 172, H: 915, head: 152, shW: 63, hipW: 62, hemW: 0, skin: '#f5d6bd', skinS: '#e4b697', hair: '#5a3420', hairS: '#3e2214', hairStyle: 'long', hairLen: 1.05, top: '#f1a6b2', topS: '#dc8e9b', low: '#26335a', lowS: '#1d2848', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f6b6c0', wide: true, cardigan: ['#efe1c4', '#dccbab'], shoe: '#f7f6f3', eye: 1.0, real: true},
	hhHuda: {fingers: true, arm: 0.8, oh: 172, H: 975, head: 150, shW: 65, hipW: 62, hemW: 0, skin: '#f2d0b4', skinS: '#dfb092', hair: '#3a2216', hairS: '#26150d', hairStyle: 'braid', braidN: 12, tie: '#26150d', top: '#6f7c45', topS: '#5c6838', low: '#2f2a27', lowS: '#24201e', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#7a8850', wide: true, cardigan: ['#8a5530', '#764626'], coat: 1.9, ear: '#d9a441', shoe: '#5a3622', eye: 0.94, real: true},
	hhHindK: {fingers: true, oh: 188, H: 760, head: 160, shW: 58, hipW: 54, hemW: 98, kid: true, skin: '#f5d6bd', skinS: '#e4b697', hair: '#5a3420', hairS: '#3e2214', hairStyle: 'long', clip: '#ec8fa3', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#ec8fa3', '#d47a8e'], tights: '#f8f6f0', shoe: '#1f1b1c', eye: 1.0, real: true},
	hhHudaK: {fingers: true, oh: 188, H: 850, head: 160, shW: 62, hipW: 58, hemW: 102, kid: true, skin: '#f2d0b4', skinS: '#dfb092', hair: '#3a2216', hairS: '#26150d', hairStyle: 'braid', braidN: 9, tie: '#26150d', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#6f7c45', '#5c6838'], tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.98, real: true},
	hhMom: {fingers: true, arm: 0.82, oh: 170, H: 960, head: 150, shW: 72, hipW: 76, hemW: 118, skin: '#f1cfb2', skinS: '#dfb091', hair: '#3a2a20', hairS: '#2a1d16', hairStyle: 'none', hijab: ['#e8c7b4', '#c98f86'], top: '#8a5a48', topS: '#76493a', low: '#8a5a48', lowS: '#76493a', garment: 'dress', hem: 0.02, waist: 0.52, sleeve: 'long', shoe: '#4a3428', eye: 0.92, real: true},
	hhDad: {fingers: true, oh: 170, H: 1030, head: 152, shW: 92, hipW: 80, hemW: 0, skin: '#e6b893', skinS: '#cf9f7a', hair: '#2e2018', hairS: '#1d140f', hairStyle: 'short', beard: '#2e2018', top: '#a06a44', topS: '#8a5a38', low: '#3a3632', lowS: '#2d2a27', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#dfe8f2', crew: true, shoe: '#3a2a20', eye: 0.88, boy: true, real: true},
	hhProf: {fingers: true, oh: 170, H: 1005, head: 152, shW: 92, hipW: 82, hemW: 0, skin: '#e4b591', skinS: '#cd9c77', hair: '#8a8580', hairS: '#6a6560', hairStyle: 'short', moustache: '#5e5752', top: '#f1ece4', topS: '#dcd5ca', low: '#4a3a2e', lowS: '#3a2d24', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#5e4434', '#4e382a'], vest: '#7a3a34', necktie: '#3a4a6a', glasses: '#4a3a30', shoe: '#2c211c', eye: 0.86, older: true, boy: true, real: true},
	hhDoc: {fingers: true, oh: 170, H: 1010, head: 152, shW: 90, hipW: 80, hemW: 0, skin: '#ecc5a4', skinS: '#d6a886', hair: '#1f1a18', hairS: '#120f0e', hairStyle: 'short', top: '#dfe8f2', topS: '#c8d4e2', low: '#3a3f4e', lowS: '#2d3140', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#fbfbfa', '#e6e8ea'], coat: 0.9, necktie: '#2e4a7a', glasses: '#2a2a2e', steth: true, shoe: '#2a2a2e', eye: 0.86, boy: true, real: true},
	hhProc: {fingers: true, oh: 170, H: 1010, head: 152, shW: 90, hipW: 80, hemW: 0, skin: '#dcae86', skinS: '#c59670', hair: '#2a2321', hairS: '#1a1615', hairStyle: 'short', beard: '#2a2321', top: '#5e7a6a', topS: '#4e6658', low: '#3a3a3e', lowS: '#2d2d31', garment: 'trousers', hem: 0, sleeve: 'long', placket: true, shoe: '#2a2321', eye: 0.88, boy: true, real: true},
	hhSt1: {fingers: true, arm: 0.8, oh: 172, H: 985, head: 150, shW: 64, hipW: 62, hemW: 0, skin: '#e8c0a0', skinS: '#d4a782', hair: '#2a1d16', hairS: '#1a110d', hairStyle: 'none', hijab: ['#8a7aa8', '#76689a'], top: '#e9e2d6', topS: '#d6cdbf', low: '#3a4766', lowS: '#2e3a55', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#3a2a22', eye: 0.92, real: true},
	hhSt2: {fingers: true, oh: 172, H: 1020, head: 152, shW: 86, hipW: 76, hemW: 0, skin: '#dcae88', skinS: '#c69872', hair: '#1e1612', hairS: '#120c09', hairStyle: 'short', top: '#4f6f8a', topS: '#425e76', low: '#2f2f33', lowS: '#242427', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, shoe: '#f2f0ec', eye: 0.9, boy: true, real: true},
	hhSt3: {fingers: true, arm: 0.8, oh: 172, H: 980, head: 150, shW: 64, hipW: 62, hemW: 0, skin: '#f1d0b5', skinS: '#dfb091', hair: '#2a1d16', hairS: '#1a110d', hairStyle: 'none', hijab: ['#c98a6a', '#b0765a'], top: '#efe6d6', topS: '#dcd1bf', low: '#5a4a3e', lowS: '#4a3c32', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#5a4234', eye: 0.92, real: true},
	hhSt4: {fingers: true, oh: 172, H: 1015, head: 152, shW: 86, hipW: 76, hemW: 0, skin: '#e6b893', skinS: '#d2a17c', hair: '#3a281c', hairS: '#251911', hairStyle: 'short', top: '#b5654e', topS: '#9e5642', low: '#2a3350', lowS: '#202741', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, shoe: '#2a2321', eye: 0.9, boy: true, real: true},
	// «Sofi World» — after the user's reference sheet (navy pinafore uniforms, burgundy/teal bags; Maryam yellow blouse; mother beige hijab, olive dress)
	swRawan: {fingers: true, oh: 188, H: 800, head: 160, shW: 60, hipW: 56, hemW: 100, kid: true, skin: '#f4d3b6', skinS: '#e2b394', hair: '#4a2c1c', hairS: '#331d11', hairStyle: 'braids2', braidN: 8, tie: '#7a2a34', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#8e2f3c', '#74242f'], tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.98, real: true},
	swSara: {fingers: true, oh: 190, H: 790, head: 160, shW: 59, hipW: 55, hemW: 98, kid: true, skin: '#f3d0b0', skinS: '#e0b08c', hair: '#161314', hairS: '#0b090a', hairStyle: 'long', hairLen: 0.3, sidePart: true, clip: '#a88ad6', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#2e8a88', '#247171'], tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.98, real: true},
	swMaryam: {fingers: true, oh: 186, H: 760, head: 156, shW: 58, hipW: 54, hemW: 0, kid: true, skin: '#f4d3b6', skinS: '#e2b394', hair: '#4e2f1e', hairS: '#352013', hairStyle: 'long', wavy: true, hairLen: 0.62, top: '#f6df8c', topS: '#e3c872', low: '#2f4a86', lowS: '#253c6e', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f6df8c', placket: true, shoe: '#f6f4ef', sock: '#f6f4ef', eye: 0.98, real: true},
	swMom: {fingers: true, arm: 0.82, oh: 170, H: 960, head: 150, shW: 72, hipW: 76, hemW: 118, skin: '#f1cfb2', skinS: '#dfb091', hair: '#3a2a20', hairS: '#2a1d16', hairStyle: 'none', hijab: ['#d9c4a6', '#c4ad8c'], top: '#6b7a46', topS: '#5a683a', low: '#6b7a46', lowS: '#5a683a', garment: 'dress', hem: 0.02, waist: 0.52, sleeve: 'long', puff: true, shoe: '#efe2cc', eye: 0.92, real: true},
	swMomK: {fingers: true, oh: 188, H: 780, head: 158, shW: 58, hipW: 54, hemW: 98, kid: true, skin: '#f1cfb2', skinS: '#dfb091', hair: '#3a2a20', hairS: '#2a1d16', hairStyle: 'braid', braidN: 9, tie: '#b9576f', top: '#f3ede2', topS: '#e0d8ca', low: '#5d6b80', lowS: '#4d5a6c', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#bd5a72', '#a04a60'], sock: '#f3ede2', shoe: '#4a3426', eye: 0.94, real: true},
	swK1: {fingers: true, oh: 188, H: 780, head: 158, shW: 58, hipW: 54, hemW: 98, kid: true, skin: '#eec6a4', skinS: '#dbab86', hair: '#2a1a12', hairS: '#1a100b', hairStyle: 'pony', tie: '#d9586a', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, noBag: true, tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.96, real: true},
	swK2: {fingers: true, oh: 188, H: 770, head: 158, shW: 58, hipW: 54, hemW: 98, kid: true, skin: '#f5d8c0', skinS: '#e5bb9c', hair: '#6a4026', hairS: '#4a2c1a', hairStyle: 'long', hairLen: 0.5, band: '#f2b84a', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, noBag: true, tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.96, real: true},
	swK3: {fingers: true, oh: 188, H: 790, head: 158, shW: 58, hipW: 54, hemW: 98, kid: true, skin: '#e6b893', skinS: '#cf9f7a', hair: '#1e1612', hairS: '#120c09', hairStyle: 'braid', braidN: 8, tie: '#5a8ad0', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, noBag: true, tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.96, real: true},
	swK4: {fingers: true, oh: 188, H: 775, head: 158, shW: 58, hipW: 54, hemW: 98, kid: true, skin: '#f2cfb2', skinS: '#dfb293', hair: '#3b2519', hairS: '#27170f', hairStyle: 'pony', tie: '#8fbf6a', top: '#f7f4ee', topS: '#e4dfd6', low: '#26305c', lowS: '#1d2549', garment: 'dress', hem: 0.16, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, noBag: true, tights: '#f8f6f0', shoe: '#1f1b1c', eye: 0.96, real: true},
	// «البنية اللي لعبت وياها» — after the user's reference sheet
	bKid: {tee: true, fingers: true, oh: 192, H: 620, head: 150, shW: 49, hipW: 45, hemW: 0, kid: true, skin: '#f2cfb2', skinS: '#e0b090', hair: '#4a2c1c', hairS: '#331d11', hairStyle: 'braids2', braidN: 7, tie: '#3a2216', top: '#f4c64e', topS: '#ddae3c', low: '#4f74a8', lowS: '#40618f', garment: 'trousers', hem: 0, sleeve: 'short', crew: true, jeans: true, flower: '#fbfaf4', shoe: '#ec7a64', sock: '#f8f4ec', eye: 0.98, real: true},
	bGirl: {tee: true, fingers: true, oh: 196, H: 605, head: 147, shW: 47, hipW: 43, hemW: 86, kid: true, skin: '#f6d9c4', skinS: '#e6bea2', hair: '#e2bd62', hairS: '#c49d46', hairStyle: 'long', hairLen: 0.72, top: '#c8b4e2', topS: '#b29dd0', low: '#c8b4e2', lowS: '#b29dd0', garment: 'dress', hem: 0.24, waist: 0.5, sleeve: 'short', shoe: '#6a3858', sock: '#fbfaf6', eye: 0.98, real: true},
	bDad: {tee: true, fingers: true, oh: 170, H: 1010, head: 150, shW: 92, hipW: 80, hemW: 0, skin: '#e8bb96', skinS: '#d1a07b', hair: '#4a3224', hairS: '#33221a', hairStyle: 'short', beard: '#4a3224', top: '#a8463a', topS: '#903a30', low: '#3a3a3e', lowS: '#2c2c30', garment: 'trousers', hem: 0, sleeve: 'short', collar: '#b85446', placket: true, belt: '#2a2220', shoe: '#4a3428', eye: 0.88, real: true},
	bUncle: {fingers: true, oh: 170, H: 1005, head: 150, shW: 88, hipW: 78, hemW: 0, skin: '#e2b48e', skinS: '#cc9c76', hair: '#1c1a1c', hairS: '#100e10', hairStyle: 'short', moustache: '#1c1a1c', top: '#4f72a6', topS: '#41608f', low: '#cdb48a', lowS: '#b89e74', garment: 'trousers', hem: 0, sleeve: 'long', belt: '#2a2220', placket: true, collar: '#5a7eb2', shoe: '#7a4e30', eye: 0.88, real: true},
	bMom: {fingers: true, oh: 170, H: 955, head: 148, shW: 76, hipW: 78, hemW: 120, skin: '#efcdb0', skinS: '#dcae8e', hair: '#4a3020', hairS: '#33201a', hairStyle: 'bun', top: '#4f7c7a', topS: '#416967', low: '#4f7c7a', lowS: '#416967', garment: 'dress', hem: 0.02, waist: 0.55, sleeve: 'long', shoe: '#3a2a24', eye: 0.9, real: true},
	bMan: {tee: true, fingers: true, oh: 170, H: 1000, head: 150, shW: 90, hipW: 82, hemW: 0, skin: '#e6b893', skinS: '#cf9f7a', hair: '#9a948e', hairS: '#7e7872', hairStyle: 'short', top: '#a08c74', topS: '#8a7862', low: '#4c4a34', lowS: '#3c3a28', garment: 'trousers', hem: 0, sleeve: 'short', placket: true, collar: '#ab977f', belt: '#2a2220', shoe: '#3a2a20', eye: 0.86, older: true, real: true},
	bDoc: {fingers: true, oh: 170, H: 965, head: 148, shW: 74, hipW: 72, hemW: 0, skin: '#ecc5a4', skinS: '#d8a886', hair: '#2e1e16', hairS: '#1e130e', hairStyle: 'pony', tie: '#1e130e', top: '#b9a3d6', topS: '#a48ec2', low: '#b9a3d6', lowS: '#a48ec2', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#f7f7f5', '#e4e4e1'], shoe: '#f2f2f0', eye: 0.9, real: true},
	bGpa: {fingers: true, oh: 170, H: 985, head: 150, shW: 90, hipW: 84, hemW: 0, skin: '#e0b28e', skinS: '#c99b77', hair: '#d6d2cc', hairS: '#b4afa8', hairStyle: 'short', beard: '#dedad4', top: '#ece2cf', topS: '#d6cab4', low: '#5a4636', lowS: '#47382b', garment: 'trousers', hem: 0, sleeve: 'long', placket: true, belt: '#2a2220', shoe: '#3a2a20', eye: 0.84, older: true, real: true},
	bGma: {fingers: true, oh: 170, H: 930, head: 148, shW: 80, hipW: 84, hemW: 122, skin: '#e9c09f', skinS: '#d5a883', hair: '#b8b2ac', hairS: '#9a948e', hairStyle: 'bun', top: '#7d6a8c', topS: '#6a5878', low: '#7d6a8c', lowS: '#6a5878', garment: 'dress', hem: 0.02, waist: 0.6, sleeve: 'long', shoe: '#3a2a24', eye: 0.86, older: true, real: true},
	// Zahraa — same face at every age: big warm-brown eyes, beauty mark under the left eye, dark-brown hair
	zKid: {H: 760, head: 200, shW: 70, hipW: 64, hemW: 112, kid: true, skin: '#f7dcc6', skinS: '#eabfa2', hair: '#3b2519', hairS: '#27170f', hairStyle: 'long', band: '#e9b949', top: '#e9a59a', topS: '#d48b80', low: '#e9a59a', lowS: '#d48b80', garment: 'dress', hem: 0.27, waist: 0.6, sleeve: 'short', collar: '#fdf6ea', print: '#f6e3c8', shoe: '#7a4a34', sock: '#fbf5ec', mark: true, eye: 1.0},
	zTeen: {H: 905, head: 178, shW: 76, hipW: 70, hemW: 104, skin: '#f7dcc6', skinS: '#eabfa2', hair: '#3b2519', hairS: '#27170f', hairStyle: 'braid', top: '#f0e3cc', topS: '#dccdb2', low: '#4a3d3a', lowS: '#3a2f2d', garment: 'dress', hem: 0.04, waist: 0.56, sleeve: 'long', cardigan: ['#7d7a4c', '#68663e'], shoe: '#3e2c26', mark: true, eye: 0.96},
	zAdult: {H: 975, head: 170, shW: 80, hipW: 76, hemW: 110, skin: '#f5d8c0', skinS: '#e6b998', hair: '#3b2519', hairS: '#27170f', hairStyle: 'long', top: '#a77b58', topS: '#8f6646', low: '#a77b58', lowS: '#8f6646', garment: 'dress', hem: 0.025, sleeve: 'long', shoe: '#4a3428', mark: true, eye: 0.94},
	mom: {H: 965, head: 170, shW: 86, hipW: 86, hemW: 124, skin: '#f3d3b8', skinS: '#e2b394', hair: '#3a2820', hairS: '#24170f', hairStyle: 'bun', top: '#3f6b6e', topS: '#33585a', low: '#3f6b6e', lowS: '#33585a', garment: 'dress', hem: 0.02, waist: 0.6, sleeve: 'long', print: '#e8d3a8', shoe: '#3a2a22', eye: 0.92, older: true},
	dad: {H: 1010, head: 170, shW: 96, hipW: 86, hemW: 112, skin: '#e2b38c', skinS: '#cc9a74', hair: '#2b2421', hairS: '#1b1716', hairStyle: 'short', top: '#eee9e1', topS: '#d8d0c3', low: '#eee9e1', lowS: '#d8d0c3', garment: 'dress', hem: 0.035, sleeve: 'long', shoe: '#3e302a', moustache: '#2b2421', eye: 0.84, older: true, placket: true, boy: true},
	b1: {H: 900, head: 178, shW: 80, hipW: 66, hemW: 0, skin: '#eec4a2', skinS: '#dba985', hair: '#2a1a12', hairS: '#1a100b', hairStyle: 'short', top: '#3f6a9a', topS: '#335780', low: '#2f3c58', lowS: '#253047', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#ecebe8', eye: 0.92, placket: true, boy: true},
	b2: {H: 840, head: 182, shW: 76, hipW: 62, hemW: 0, kid: true, skin: '#f1caa8', skinS: '#ddae8a', hair: '#2e1c13', hairS: '#1c110b', hairStyle: 'short', top: '#a94f3c', topS: '#8e3f30', low: '#2f3f5e', lowS: '#25324b', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#3a3330', eye: 0.96, boy: true},
	b3: {H: 790, head: 188, shW: 72, hipW: 60, hemW: 0, kid: true, skin: '#f3ceae', skinS: '#e0b18e', hair: '#33201a', hairS: '#1f130e', hairStyle: 'short', top: '#6f8f5e', topS: '#5b784c', low: '#5e4a3c', lowS: '#4b3b30', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#4a3a32', eye: 1.0, hood: true, boy: true},
	girlB: {H: 960, head: 168, shW: 80, hipW: 76, hemW: 112, skin: '#eec4a2', skinS: '#d9a982', hair: '#1e1612', hairS: '#120c09', hairStyle: 'none', hijab: ['#3f5578', '#30425e'], top: '#d9a441', topS: '#bf8b2c', low: '#d9a441', lowS: '#bf8b2c', garment: 'dress', hem: 0.025, sleeve: 'long', shoe: '#3a2a22', eye: 0.94},
	momB: {H: 940, head: 170, shW: 86, hipW: 90, hemW: 128, skin: '#e9bf9c', skinS: '#d3a27e', hair: '#1a1210', hairS: '#100a08', hairStyle: 'none', hijab: ['#3a3438', '#2a2529'], top: '#7a3a46', topS: '#622d38', low: '#7a3a46', lowS: '#622d38', garment: 'dress', hem: 0.02, sleeve: 'long', print: '#d9a8a0', shoe: '#2a2026', eye: 0.9, older: true},
	girlC: {H: 950, head: 168, shW: 78, hipW: 74, hemW: 110, skin: '#f5d6bc', skinS: '#e3b796', hair: '#2a1a12', hairS: '#1a100b', hairStyle: 'none', hijab: ['#d5d1c9', '#bbb6ad'], top: '#5d7f74', topS: '#4b695f', low: '#5d7f74', lowS: '#4b695f', garment: 'dress', hem: 0.025, sleeve: 'long', shoe: '#3a2a22', eye: 0.94},
	// ---- «أسيل وسُهى» cast (after the user's reference sheet; all women with uncovered hair) ----
	aseel: {H: 930, head: 178, shW: 76, hipW: 72, hemW: 0, skin: '#f6d9c2', skinS: '#e8bb9c', hair: '#4a2c1c', hairS: '#331d11', hairStyle: 'long', wavy: true, hairLen: 1.35, top: '#f4e8d4', topS: '#e2d2b8', low: '#4f6f98', lowS: '#425e82', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#fbf3e4', cardigan: ['#cf8b86', '#b97570'], shoe: '#f1ebe0', eye: 0.98},
	suha: {H: 935, head: 174, shW: 74, hipW: 70, hemW: 0, skin: '#f0cdb0', skinS: '#ddb08e', hair: '#1d1817', hairS: '#120e0d', hairStyle: 'long', hairLen: 1.6, top: '#b8a2cf', topS: '#a38cbb', low: '#d8c3a2', lowS: '#c4ae8b', garment: 'trousers', hem: 0, sleeve: 'long', placket: true, belt: '#8a6e52', shoe: '#f4f2ee', eye: 0.9},
	aMom: {H: 960, head: 170, shW: 84, hipW: 84, hemW: 122, skin: '#f3d3b8', skinS: '#e2b394', hair: '#4a2e20', hairS: '#311d13', hairStyle: 'bun', top: '#93a682', topS: '#7e916d', low: '#93a682', lowS: '#7e916d', garment: 'dress', hem: 0.025, waist: 0.6, sleeve: 'long', placket: true, shoe: '#d9c2a2', eye: 0.92, older: true},
	aDad: {H: 1010, head: 170, shW: 96, hipW: 84, hemW: 0, skin: '#e6b892', skinS: '#cf9e78', hair: '#2b2421', hairS: '#1b1716', hairStyle: 'short', top: '#f1e6d0', topS: '#ddd0b6', low: '#3b3532', lowS: '#2c2725', garment: 'trousers', hem: 0, sleeve: 'long', beard: '#2f2622', belt: '#4a3428', shoe: '#5a3a26', eye: 0.84, older: true, placket: true, boy: true},
	sDad: {H: 1015, head: 172, shW: 98, hipW: 86, hemW: 0, skin: '#dfae88', skinS: '#c8966f', hair: '#2a2321', hairS: '#1a1615', hairStyle: 'short', top: '#7d5842', topS: '#684834', low: '#34302e', lowS: '#272423', garment: 'trousers', hem: 0, sleeve: 'long', beard: '#2a2220', shoe: '#5a3a26', eye: 0.8, older: true, placket: true, boy: true},
	granny: {H: 890, head: 168, shW: 80, hipW: 84, hemW: 124, skin: '#efcfb4', skinS: '#dbb092', hair: '#b3afab', hairS: '#8f8b87', hairStyle: 'bun', top: '#7c2f3c', topS: '#66262f', low: '#7c2f3c', lowS: '#66262f', garment: 'dress', hem: 0.02, sleeve: 'long', collar: '#9a4a56', shoe: '#3a2a22', eye: 0.86, older: true},
	bro: {H: 870, head: 176, shW: 76, hipW: 64, hemW: 0, skin: '#f3d2b6', skinS: '#e0b394', hair: '#5a3a24', hairS: '#3e2716', hairStyle: 'short', top: '#4f6f9f', topS: '#415c87', low: '#d6c3a2', lowS: '#c2ae8b', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#f1efea', eye: 0.94, placket: true, boy: true},
	st1: {H: 920, head: 172, shW: 74, hipW: 70, hemW: 0, skin: '#ecc6a4', skinS: '#d8a986', hair: '#2e1e16', hairS: '#1d120d', hairStyle: 'braid', top: '#e7dfd0', topS: '#d3c9b8', low: '#3f4f6a', lowS: '#334157', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#2e2a28', eye: 0.92},
	st2: {H: 910, head: 172, shW: 74, hipW: 70, hemW: 0, skin: '#f4d4ba', skinS: '#e2b698', hair: '#6a4630', hairS: '#4c3020', hairStyle: 'long', hairLen: 0.95, top: '#e7dfd0', topS: '#d3c9b8', low: '#3f4f6a', lowS: '#334157', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#2e2a28', eye: 0.94},
	st3: {H: 925, head: 170, shW: 76, hipW: 70, hemW: 0, skin: '#e8bf9c', skinS: '#d2a37e', hair: '#1f1714', hairS: '#130e0c', hairStyle: 'bun', top: '#e7dfd0', topS: '#d3c9b8', low: '#3f4f6a', lowS: '#334157', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#2e2a28', eye: 0.9},
	aunt: {H: 950, head: 170, shW: 84, hipW: 86, hemW: 124, skin: '#eec8a6', skinS: '#d9ab86', hair: '#2a1c16', hairS: '#1a110d', hairStyle: 'bun', top: '#5e6f7c', topS: '#4c5b66', low: '#5e6f7c', lowS: '#4c5b66', garment: 'dress', hem: 0.025, sleeve: 'long', print: '#c9d2d8', shoe: '#2a2026', eye: 0.9, older: true},
	uncle: {H: 1000, head: 170, shW: 94, hipW: 84, hemW: 110, skin: '#dcab86', skinS: '#c5946e', hair: '#3a3330', hairS: '#262120', hairStyle: 'short', top: '#ece6da', topS: '#d6cec0', low: '#ece6da', lowS: '#d6cec0', garment: 'dress', hem: 0.035, sleeve: 'long', beard: '#4a4440', shoe: '#3e302a', eye: 0.82, older: true, placket: true, boy: true},
	cousin: {H: 915, head: 174, shW: 74, hipW: 70, hemW: 0, skin: '#f2d0b4', skinS: '#dfb293', hair: '#3a2418', hairS: '#26160e', hairStyle: 'long', hairLen: 1.1, top: '#c9a35e', topS: '#b28c4a', low: '#5a4a44', lowS: '#483a35', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#3a2a22', eye: 0.94},
	suhaC: {H: 935, head: 174, shW: 74, hipW: 70, hemW: 0, skin: '#f0cdb0', skinS: '#ddb08e', hair: '#1d1817', hairS: '#120e0d', hairStyle: 'long', hairLen: 1.6, top: '#f4e8d4', topS: '#e2d2b8', low: '#4f6f98', lowS: '#425e82', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#fbf3e4', cardigan: ['#cf8b86', '#b97570'], shoe: '#f1ebe0', eye: 0.9},
	aseel2: {H: 950, head: 172, shW: 78, hipW: 74, hemW: 0, skin: '#f4d6be', skinS: '#e6b998', hair: '#46291a', hairS: '#301b10', hairStyle: 'long', wavy: true, hairLen: 1.5, top: '#efe6d8', topS: '#ddd2c0', low: '#3f5a7e', lowS: '#344c6a', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f8f1e6', cardigan: ['#b98580', '#a3716c'], shoe: '#e9e3d8', eye: 0.94},
	suha2: {H: 950, head: 170, shW: 76, hipW: 72, hemW: 0, skin: '#eecaad', skinS: '#dbad8b', hair: '#1d1817', hairS: '#120e0d', hairStyle: 'long', hairLen: 1.4, top: '#9d8cb0', topS: '#8a799d', low: '#cbb89a', lowS: '#b7a485', garment: 'trousers', hem: 0, sleeve: 'long', placket: true, belt: '#7a6048', shoe: '#e8e4de', eye: 0.88},
	momC: {H: 935, head: 170, shW: 86, hipW: 88, hemW: 126, skin: '#eec8a6', skinS: '#d9ab86', hair: '#1a1210', hairS: '#100a08', hairStyle: 'none', hijab: ['#7a6688', '#615070'], top: '#4a4258', topS: '#3a3446', low: '#4a4258', lowS: '#3a3446', garment: 'dress', hem: 0.02, sleeve: 'long', print: '#b9a6c8', shoe: '#2a2026', eye: 0.9, older: true},
	// ---- «زهراء وصديقتها زهراء»: bride Zahraa (same face), the friend (black shoulder hair + fringe, no mark), two sisters ----
	zBride: {H: 975, head: 170, shW: 80, hipW: 76, hemW: 150, skin: '#f5d8c0', skinS: '#e6b998', hair: '#3b2519', hairS: '#27170f', hairStyle: 'long', hairLen: 1.15, top: '#fbf7f0', topS: '#e8dfd1', low: '#fbf7f0', lowS: '#e8dfd1', garment: 'dress', hem: 0.0, waist: 0.5, sleeve: 'long', print: '#efe4d2', shoe: '#efe6d6', mark: true, eye: 0.94, tiara: '#fffaf0'},
	zfTeen: {H: 900, head: 176, shW: 74, hipW: 68, hemW: 0, skin: '#eec29f', skinS: '#d9a682', hair: '#1b1615', hairS: '#0f0b0a', hairStyle: 'long', hairLen: 0.42, fringe: true, top: '#c99a9e', topS: '#b3858a', low: '#d9c7a7', lowS: '#c5b290', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f6ede6', shoe: '#efe9e2', eye: 0.86},
	zfAdult: {H: 965, head: 170, shW: 76, hipW: 72, hemW: 128, skin: '#eec29f', skinS: '#d9a682', hair: '#1b1615', hairS: '#0f0b0a', hairStyle: 'long', hairLen: 0.5, fringe: true, clip: '#e9d6b0', top: '#c9969b', topS: '#b38187', low: '#c9969b', lowS: '#b38187', garment: 'dress', hem: 0.01, waist: 0.52, sleeve: 'long', shoe: '#d8b8a8', eye: 0.86},
	sisA: {H: 820, head: 190, shW: 72, hipW: 64, hemW: 108, kid: true, skin: '#f3d0b2', skinS: '#e0b090', hair: '#5a3a26', hairS: '#3e2718', hairStyle: 'long', wavy: true, hairLen: 1.2, top: '#8fb0c8', topS: '#7896ad', low: '#8fb0c8', lowS: '#7896ad', garment: 'dress', hem: 0.2, waist: 0.6, sleeve: 'long', collar: '#f4f0e8', shoe: '#5a4034', sock: '#f6f2ea', eye: 0.95},
	sisB: {H: 740, head: 196, shW: 68, hipW: 62, hemW: 104, kid: true, skin: '#f3d0b2', skinS: '#e0b090', hair: '#4a2e1e', hairS: '#311d12', hairStyle: 'bun', top: '#f0c66a', topS: '#d9ae52', low: '#f0c66a', lowS: '#d9ae52', garment: 'dress', hem: 0.26, waist: 0.6, sleeve: 'short', print: '#fff3d6', shoe: '#7a5a3a', sock: '#fbf5ec', eye: 1.0},
	/* «Hind, Zari and Pari» — from the supplied character sheet */
	hind: {fingers: true, H: 950, head: 174, shW: 77, hipW: 72, hemW: 0, skin: '#f5d6bd', skinS: '#e6b896', hair: '#4a2c1c', hairS: '#331d11', hairStyle: 'long', wavy: true, hairLen: 1.35, top: '#f3e6d0', topS: '#e0d0b6', low: '#4e6e9f', lowS: '#415d88', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#7e2f37', '#69262e'], shoe: '#f3efe8', eye: 0.98},
	zari: {fingers: true, H: 820, head: 190, shW: 70, hipW: 64, hemW: 0, kid: true, skin: '#f5d4b8', skinS: '#e4b394', hair: '#5a3a26', hairS: '#3e2718', hairStyle: 'braid', braidN: 10, tie: '#a78bd0', top: '#bba5dc', topS: '#a690c8', low: '#bba5dc', lowS: '#a690c8', garment: 'trousers', hem: 0, sleeve: 'long', stripe: '#faf6fd', shoe: '#f4f2ef', sock: '#fbfaf7', eye: 1.0},
	pari: {fingers: true, H: 820, head: 190, shW: 70, hipW: 64, hemW: 0, kid: true, skin: '#f5d4b8', skinS: '#e4b394', hair: '#5a3a26', hairS: '#3e2718', hairStyle: 'braid', braidN: 10, tie: '#86bdb5', band: '#86bdb5', top: '#6f9e98', topS: '#5e8b85', low: '#6f9e98', lowS: '#5e8b85', garment: 'trousers', hem: 0, sleeve: 'long', stripe: '#f6fbfa', shoe: '#f4f2ef', sock: '#fbfaf7', eye: 1.0},
	hSis: {fingers: true, H: 960, head: 172, shW: 78, hipW: 76, hemW: 120, skin: '#f2d0b4', skinS: '#e0b190', hair: '#3f2618', hairS: '#2a1810', hairStyle: 'bun', top: '#8c9a72', topS: '#77845f', low: '#8c9a72', lowS: '#77845f', garment: 'dress', hem: 0.03, waist: 0.55, sleeve: 'long', shoe: '#6a5244', eye: 0.94},
	hKid: {fingers: true, H: 790, head: 192, shW: 68, hipW: 62, hemW: 104, kid: true, skin: '#f5d6bd', skinS: '#e6b896', hair: '#4a2c1c', hairS: '#331d11', hairStyle: 'long', wavy: true, hairLen: 1.05, top: '#f3e6d0', topS: '#e0d0b6', low: '#f3e6d0', lowS: '#e0d0b6', garment: 'dress', hem: 0.2, waist: 0.6, sleeve: 'long', cardigan: ['#9a3d46', '#84333b'], shoe: '#7a4a3a', sock: '#f6f2ea', eye: 1.0},
	/* «حنين ودعاء» — after the user's character sheet (no hijab for the girls or the mother) */
	// «هند وديمَن» — institute students (reference sheet): Hind = long wavy dark-brown hair, sky-blue shirt, wide brown trousers, camel shoulder bag;
	// Deman = black low ponytail, pale-pink sweater, dark jeans, white sneakers, navy backpack. No hijab.
	hnd: {fingers: true, oh: 172, H: 1010, head: 150, shW: 64, hipW: 64, hemW: 0, skin: '#f4d5bc', skinS: '#e3b597', hair: '#3e2619', hairS: '#2a190f', hairStyle: 'long', wavy: true, hairLen: 1.25, top: '#9dbde6', topS: '#83a5d2', low: '#8a4f2a', lowS: '#733f20', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#c4d8f2', waist: 0.6, arm: 0.8, wide: true, satchel: ['#c99a62', '#b0834f'], shoe: '#4a2e20', eye: 0.94, real: true},
	dmn: {fingers: true, oh: 172, H: 1000, head: 150, shW: 63, hipW: 60, hemW: 0, skin: '#f1d0b5', skinS: '#dfb091', hair: '#1d1a1b', hairS: '#0f0d0e', hairStyle: 'pony', tie: '#0f0d0e', top: '#e7aab0', topS: '#d39299', low: '#252d4a', lowS: '#1c2239', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, rib: true, jeans: true, arm: 0.8, bag: ['#2b3456', '#222a47'], shoe: '#f6f5f2', eye: 0.94, real: true},
	hndW: {fingers: true, arm: 0.8, oh: 172, H: 1010, head: 150, shW: 64, hipW: 64, hemW: 0, skin: '#f4d5bc', skinS: '#e3b597', hair: '#3e2619', hairS: '#2a190f', hairStyle: 'long', wavy: true, hairLen: 1.25, top: '#f4ede2', topS: '#e2d8c8', low: '#8a4f2a', lowS: '#733f20', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#b9a689', '#a69276'], collar: '#fbf6ee', shoe: '#4a2e20', eye: 0.94, real: true},
	dmnH: {fingers: true, arm: 0.8, oh: 172, H: 1000, head: 150, shW: 63, hipW: 60, hemW: 0, skin: '#f1d0b5', skinS: '#dfb091', hair: '#1d1a1b', hairS: '#0f0d0e', hairStyle: 'pony', tie: '#0f0d0e', top: '#c9b2d6', topS: '#b49cc2', low: '#4a4f63', lowS: '#3c4052', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, shoe: '#e9e4dc', eye: 0.94, real: true},
	dmnO: {fingers: true, arm: 0.8, oh: 172, H: 1000, head: 150, shW: 63, hipW: 60, hemW: 0, skin: '#f1d0b5', skinS: '#dfb091', hair: '#1d1a1b', hairS: '#0f0d0e', hairStyle: 'pony', tie: '#0f0d0e', top: '#f0e2cf', topS: '#ddcdb6', low: '#252d4a', lowS: '#1c2239', garment: 'trousers', hem: 0, sleeve: 'long', crew: true, rib: true, jeans: true, shoe: '#f6f5f2', eye: 0.94, real: true},
	cls4: {fingers: true, arm: 0.8, oh: 172, H: 975, head: 150, shW: 66, hipW: 64, hemW: 0, skin: '#e2b590', skinS: '#cc9a74', hair: '#24180f', hairS: '#150d08', hairStyle: 'braid', tie: '#150d08', top: '#a9c9b0', topS: '#93b39a', low: '#eae2d2', lowS: '#d6ccb9', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#7a5a48', eye: 0.92, real: true},
	hmom: {fingers: true, arm: 0.82, oh: 170, H: 960, head: 150, shW: 72, hipW: 76, hemW: 118, skin: '#efcdb0', skinS: '#dcae8e', hair: '#3a2a20', hairS: '#2a1d16', hairStyle: 'none', hijab: ['#d9c7b0', '#c6b298'], top: '#6f7f6a', topS: '#5d6c59', low: '#6f7f6a', lowS: '#5d6c59', garment: 'dress', hem: 0.02, waist: 0.55, sleeve: 'long', shoe: '#5a4234', eye: 0.9, older: true, real: true},
	hsis: {fingers: true, oh: 192, H: 760, head: 170, shW: 60, hipW: 56, hemW: 96, kid: true, skin: '#f4d5bc', skinS: '#e3b597', hair: '#4a2c1c', hairS: '#331d11', hairStyle: 'braids2', braidN: 6, tie: '#e2879a', top: '#f2c46a', topS: '#dcae56', low: '#f2c46a', lowS: '#dcae56', garment: 'dress', hem: 0.2, waist: 0.55, sleeve: 'long', shoe: '#7a4a30', sock: '#f8f4ec', eye: 0.98, real: true},
	hbro: {fingers: true, oh: 186, H: 860, head: 166, shW: 66, hipW: 58, hemW: 0, kid: true, skin: '#f4d5bc', skinS: '#e3b597', hair: '#3a2418', hairS: '#26170f', hairStyle: 'short', top: '#6f9fc4', topS: '#5b89ac', low: '#3a3f52', lowS: '#2e3242', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#ecebe8', eye: 0.94, boy: true, real: true},
	dsis: {fingers: true, arm: 0.82, oh: 176, H: 900, head: 156, shW: 64, hipW: 60, hemW: 0, kid: true, skin: '#f1d0b5', skinS: '#dfb091', hair: '#1d1a1b', hairS: '#0f0d0e', hairStyle: 'long', hairLen: 0.7, band: '#8fb6d9', top: '#f3a37f', topS: '#de8d69', low: '#4f5d7a', lowS: '#414d66', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#f1efea', eye: 0.96, real: true},
	cls1: {fingers: true, arm: 0.8, oh: 172, H: 950, head: 150, shW: 72, hipW: 68, hemW: 0, skin: '#ecc7a6', skinS: '#d9aa86', hair: '#5a3a26', hairS: '#3e2718', hairStyle: 'bun', top: '#efe3c8', topS: '#dccfb0', low: '#5f6f5a', lowS: '#4d5c49', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#6a4a36', eye: 0.92, real: true},
	cls2: {fingers: true, arm: 0.8, oh: 172, H: 945, head: 150, shW: 72, hipW: 70, hemW: 112, skin: '#e8bf9c', skinS: '#d4a27e', hair: '#2a1e18', hairS: '#1a120e', hairStyle: 'none', hijab: ['#b7c4d6', '#9fadc2'], top: '#6f8fae', topS: '#5d7b98', low: '#3d4a5e', lowS: '#323d4e', garment: 'dress', hem: 0.02, waist: 0.6, sleeve: 'long', shoe: '#3a3330', eye: 0.9, real: true},
	cls3: {fingers: true, arm: 0.8, oh: 172, H: 960, head: 150, shW: 72, hipW: 68, hemW: 0, skin: '#f2cfb2', skinS: '#dfb293', hair: '#6a4630', hairS: '#4a301f', hairStyle: 'long', hairLen: 0.8, top: '#d9b46a', topS: '#c49e56', low: '#3f3f46', lowS: '#323238', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#efeae2', eye: 0.92, real: true},
	han: {fingers: true, oh: 186, H: 860, head: 162, shW: 68, hipW: 62, hemW: 106, kid: true, skin: '#f3d2b6', skinS: '#e2b394', hair: '#5a3622', hairS: '#3e2414', hairStyle: 'pony', tie: '#3e2414', top: '#f6efe4', topS: '#e3d9ca', low: '#27305a', lowS: '#1d2447', garment: 'dress', hem: 0.13, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#8a6aa8', '#735792'], tights: '#f4efe6', shoe: '#6a4028', eye: 0.94, real: true},
	duaa: {fingers: true, oh: 190, H: 800, head: 162, shW: 66, hipW: 60, hemW: 104, kid: true, skin: '#f6dcc4', skinS: '#e6bfa0', hair: '#e2b75e', hairS: '#c3974a', hairStyle: 'long', hairLen: 0.36, sidePart: true, top: '#f6efe4', topS: '#e3d9ca', low: '#27305a', lowS: '#1d2447', garment: 'dress', hem: 0.13, waist: 0.6, sleeve: 'long', collar: '#ffffff', pinafore: true, bag: ['#6f9a62', '#5b8350'], tights: '#f4efe6', shoe: '#6a4028', eye: 0.94, real: true},
	duaa2: {fingers: true, oh: 180, H: 880, head: 156, shW: 70, hipW: 66, hemW: 0, kid: true, skin: '#f3d3b8', skinS: '#e2b496', hair: '#3a2519', hairS: '#27180f', hairStyle: 'braid', braidN: 11, tie: '#3a2519', top: '#f4ead8', topS: '#e2d6c0', low: '#2f5a5c', lowS: '#264a4c', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#cf8a78', '#b97665'], shoe: '#f1ece2', eye: 0.94, real: true},
	duaa2k: {fingers: true, oh: 196, H: 700, head: 166, shW: 60, hipW: 54, hemW: 98, kid: true, skin: '#f3d3b8', skinS: '#e2b496', hair: '#3a2519', hairS: '#27180f', hairStyle: 'long', hairLen: 0.42, band: '#e2879a', collar: '#f3b6c0', top: '#dc8a98', topS: '#c77584', low: '#dc8a98', lowS: '#c77584', garment: 'dress', hem: 0.2, waist: 0.5, sleeve: 'long', puff: true, shoe: '#7a4a30', sock: '#f8f4ec', eye: 0.98, real: true},
	dmnK: {fingers: true, oh: 196, H: 660, head: 166, shW: 60, hipW: 54, hemW: 98, kid: true, skin: '#f1d0b5', skinS: '#dfb091', hair: '#1d1a1b', hairS: '#0f0d0e', hairStyle: 'long', hairLen: 0.42, band: '#b9a5dc', collar: '#fbf3e6', top: '#f2d27a', topS: '#dcbb62', low: '#f2d27a', lowS: '#dcbb62', garment: 'dress', hem: 0.2, waist: 0.5, sleeve: 'long', puff: true, shoe: '#7a4a30', sock: '#f8f4ec', eye: 0.98, real: true},
	momV1: {fingers: true, H: 960, head: 170, shW: 82, hipW: 82, hemW: 120, skin: '#f2d0b2', skinS: '#e0b190', hair: '#6a3f28', hairS: '#4c2b1a', hairStyle: 'long', wavy: true, hairLen: 0.75, top: '#8a6478', topS: '#755266', low: '#8a6478', lowS: '#755266', garment: 'dress', hem: 0.02, waist: 0.58, sleeve: 'long', shoe: '#7a5a48', eye: 0.94},
	momV2: {fingers: true, H: 960, head: 170, shW: 82, hipW: 82, hemW: 120, skin: '#f2d0b2', skinS: '#e0b190', hair: '#3a2418', hairS: '#26170e', hairStyle: 'long', hairLen: 1.25, top: '#b9714f', topS: '#a05f40', low: '#b9714f', lowS: '#a05f40', garment: 'dress', hem: 0.02, waist: 0.58, sleeve: 'long', shoe: '#6a4a38', eye: 0.94},
	momV3: {fingers: true, H: 960, head: 170, shW: 82, hipW: 82, hemW: 120, skin: '#f2d0b2', skinS: '#e0b190', hair: '#4a2e20', hairS: '#331f14', hairStyle: 'long', hairLen: 0.45, fringe: true, top: '#4f7383', topS: '#41606e', low: '#4f7383', lowS: '#41606e', garment: 'dress', hem: 0.02, waist: 0.58, sleeve: 'long', shoe: '#5a4636', eye: 0.94},
	hdMom: {fingers: true, oh: 170, H: 960, head: 148, shW: 78, hipW: 76, hemW: 118, skin: '#f2d0b2', skinS: '#e0b190', hair: '#7a4527', hairS: '#552e18', hairStyle: 'long', wavy: true, hairLen: 1.0, top: '#7e3f58', topS: '#683149', low: '#7e3f58', lowS: '#683149', garment: 'dress', hem: 0.02, waist: 0.52, sleeve: 'long', puff: true, sash: true, ear: '#d9a441', shoe: '#7a4a30', eye: 0.92, real: true},
	omar: {fingers: true, H: 1000, head: 172, shW: 94, hipW: 82, hemW: 0, skin: '#dcae86', skinS: '#c59670', hair: '#3a281c', hairS: '#251911', hairStyle: 'short', beard: '#3a281c', top: '#f3e7d1', topS: '#dfd0b4', low: '#2a3350', lowS: '#202741', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f8eedd', belt: '#5a3a24', placket: true, shoe: '#4a3022', eye: 0.9},
	omarC: {fingers: true, H: 1000, head: 172, shW: 94, hipW: 82, hemW: 0, skin: '#dcae86', skinS: '#c59670', hair: '#3a281c', hairS: '#251911', hairStyle: 'short', beard: '#3a281c', top: '#f3e7d1', topS: '#dfd0b4', low: '#2a3350', lowS: '#202741', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f8eedd', belt: '#5a3a24', placket: true, cardigan: ['#3f6f6c', '#345c5a'], shoe: '#4a3022', eye: 0.9},
	buyer: {fingers: true, H: 990, head: 170, shW: 92, hipW: 84, hemW: 0, skin: '#e3b693', skinS: '#cc9d79', hair: '#4a4440', hairS: '#33302d', hairStyle: 'short', moustache: '#4a4440', top: '#8a9aa8', topS: '#76868f', low: '#4a4a4e', lowS: '#3a3a3e', garment: 'trousers', hem: 0, sleeve: 'long', belt: '#2a2420', shoe: '#2a2420', eye: 0.9},
	noor: {fingers: true, H: 950, head: 174, shW: 77, hipW: 72, hemW: 0, skin: '#e8bb98', skinS: '#d6a47f', hair: '#3a2418', hairS: '#26170f', hairStyle: 'braid', tie: '#26170f', top: '#f2e9d8', topS: '#e0d4bf', low: '#27304b', lowS: '#1e263d', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#a189b6', '#8b74a0'], shoe: '#f3f0ea', eye: 0.96},
	noorK: {fingers: true, H: 830, head: 190, shW: 70, hipW: 64, hemW: 0, kid: true, skin: '#e8bb98', skinS: '#d6a47f', hair: '#3a2418', hairS: '#26170f', hairStyle: 'braid', tie: '#a189b6', top: '#b9a5cc', topS: '#a590b9', low: '#3a4766', lowS: '#2e3a55', garment: 'trousers', hem: 0, sleeve: 'long', collar: '#f6f0e6', shoe: '#f3f0ea', sock: '#f8f5ef', eye: 1.0},
	ali: {fingers: true, H: 1010, head: 170, shW: 96, hipW: 84, hemW: 0, skin: '#ddae88', skinS: '#c79772', hair: '#221a16', hairS: '#15100d', hairStyle: 'short', beard: '#2a211c', top: '#f1e8d8', topS: '#ddd2bf', low: '#3f3e42', lowS: '#313034', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#52719a', '#445f84'], shoe: '#6e4a32', eye: 0.9, boy: true},
	nMom: {fingers: true, H: 960, head: 170, shW: 84, hipW: 86, hemW: 124, skin: '#e9be9c', skinS: '#d5a580', hair: '#3e2c22', hairS: '#7a6e66', hairStyle: 'bun', top: '#66723f', topS: '#556033', low: '#66723f', lowS: '#556033', garment: 'dress', hem: 0.02, waist: 0.6, sleeve: 'long', print: '#cdb873', shoe: '#4a3428', eye: 0.9, older: true},
	bro16: {fingers: true, H: 925, head: 176, shW: 82, hipW: 70, hemW: 0, skin: '#e6b893', skinS: '#d2a17c', hair: '#2a1c16', hairS: '#1a110d', hairStyle: 'short', top: '#a64b3c', topS: '#8f3f32', low: '#283252', lowS: '#1f2742', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#f3f1ec', eye: 0.94, boy: true},
	bro12: {fingers: true, H: 860, head: 184, shW: 74, hipW: 64, hemW: 0, kid: true, skin: '#e8bb97', skinS: '#d5a47f', hair: '#2a1c16', hairS: '#1a110d', hairStyle: 'short', top: '#4f8580', topS: '#41716c', low: '#cbb38d', lowS: '#b69f7a', garment: 'trousers', hem: 0, sleeve: 'long', shoe: '#2d3b5c', sock: '#f6f3ee', eye: 0.98, boy: true},
	bro10: {fingers: true, H: 780, head: 194, shW: 68, hipW: 60, hemW: 0, kid: true, skin: '#e6b893', skinS: '#d2a17c', hair: '#2a1c16', hairS: '#1a110d', hairStyle: 'short', top: '#c4675a', topS: '#ab574b', low: '#2f3a5c', lowS: '#25304c', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#f3f1ec', sock: '#f6f3ee', eye: 1.02, boy: true},
	bro6: {fingers: true, H: 640, head: 204, shW: 60, hipW: 56, hemW: 0, kid: true, skin: '#e8bb97', skinS: '#d5a47f', hair: '#2a1c16', hairS: '#1a110d', hairStyle: 'short', top: '#6fa39d', topS: '#5c8d87', low: '#d3bd98', lowS: '#bea985', garment: 'trousers', hem: 0, sleeve: 'short', shoe: '#2d3b5c', sock: '#f6f3ee', eye: 1.06, boy: true},
	gpa: {fingers: true, H: 990, head: 170, shW: 94, hipW: 86, hemW: 0, skin: '#dfb18d', skinS: '#c89a76', hair: '#cfcbc5', hairS: '#aaa59f', hairStyle: 'short', beard: '#dedad4', top: '#efe5d2', topS: '#dcd0ba', low: '#4f3c30', lowS: '#3f3026', garment: 'trousers', hem: 0, sleeve: 'long', placket: true, cardigan: ['#93806e', '#7e6c5c'], shoe: '#3a2820', eye: 0.84, older: true, boy: true},
	gma: {fingers: true, H: 900, head: 168, shW: 82, hipW: 86, hemW: 124, skin: '#e9c09f', skinS: '#d5a883', hair: '#aeaaa6', hairS: '#8c8884', hairStyle: 'bun', top: '#8c5872', topS: '#764861', low: '#8c5872', lowS: '#764861', garment: 'dress', hem: 0.02, sleeve: 'long', print: '#d9adc0', shoe: '#5a3a4a', eye: 0.86, older: true},
	friend: {fingers: true, H: 995, head: 170, shW: 94, hipW: 84, hemW: 0, skin: '#d9a882', skinS: '#c2916b', hair: '#2a2321', hairS: '#1a1615', hairStyle: 'short', beard: '#2a2321', top: '#6e5a48', topS: '#5c4a3a', low: '#3d3a36', lowS: '#2f2c29', garment: 'trousers', hem: 0, sleeve: 'long', belt: '#1e1a16', shoe: '#1e1a16', eye: 0.9},
	hdDad: {fingers: true, oh: 170, H: 1010, head: 150, shW: 92, hipW: 80, hemW: 0, skin: '#e8bb96', skinS: '#d1a07b', hair: '#2e2420', hairS: '#1d1715', hairStyle: 'short', beard: '#2e2420', top: '#f3e8d6', topS: '#ddd0ba', low: '#5a3d28', lowS: '#47301f', garment: 'trousers', hem: 0, sleeve: 'long', belt: '#3a2618', placket: true, shoe: '#2c211c', eye: 0.88, real: true},
	hdMomO: {fingers: true, oh: 170, H: 955, head: 148, shW: 78, hipW: 78, hemW: 118, skin: '#efcdb0', skinS: '#dcae8e', hair: '#6f4a36', hairS: '#4f3424', hairStyle: 'long', wavy: true, hairLen: 0.9, top: '#6e4256', topS: '#5a3546', low: '#6e4256', lowS: '#5a3546', garment: 'dress', hem: 0.02, waist: 0.52, sleeve: 'long', puff: true, sash: true, ear: '#d9a441', shoe: '#7a4a30', eye: 0.9, older: true, real: true},
	hdDadO: {fingers: true, oh: 170, H: 1005, head: 150, shW: 92, hipW: 82, hemW: 0, skin: '#e4b591', skinS: '#cd9c77', hair: '#5e5752', hairS: '#45403c', hairStyle: 'short', beard: '#625a55', top: '#ece1cd', topS: '#d6cab2', low: '#5a3d28', lowS: '#47301f', garment: 'trousers', hem: 0, sleeve: 'long', belt: '#3a2618', placket: true, shoe: '#2c211c', eye: 0.86, older: true, real: true},
	teacher: {fingers: true, oh: 170, H: 965, head: 148, shW: 76, hipW: 76, hemW: 110, skin: '#f0cdae', skinS: '#dcae8c', hair: '#2c1e18', hairS: '#1c130f', hairStyle: 'bun', top: '#8f8b8d', topS: '#7a7678', low: '#5a7395', lowS: '#4a6080', garment: 'dress', hem: 0.02, waist: 1.18, sleeve: 'long', tunic: true, ear: '#f4efe6', shoe: '#6e6a66', eye: 0.9, real: true},
	hanA: {fingers: true, oh: 172, H: 950, head: 148, shW: 74, hipW: 68, hemW: 0, skin: '#f3d2b6', skinS: '#e2b394', hair: '#5a3622', hairS: '#3e2414', hairStyle: 'pony', tie: '#3e2414', top: '#f1e6d4', topS: '#ddd0bc', low: '#46434a', lowS: '#38353c', garment: 'trousers', hem: 0, sleeve: 'long', cardigan: ['#7d5a8e', '#684878'], collar: '#f6ecdc', shoe: '#5a4234', eye: 0.92, real: true},
	hanH: {fingers: true, oh: 186, H: 860, head: 162, shW: 68, hipW: 62, hemW: 106, kid: true, skin: '#f3d2b6', skinS: '#e2b394', hair: '#5a3622', hairS: '#3e2414', hairStyle: 'pony', tie: '#3e2414', top: '#efe3d4', topS: '#dccfbe', low: '#8a6aa8', lowS: '#735792', garment: 'dress', hem: 0.13, waist: 0.6, sleeve: 'long', tights: '#efe9e0', shoe: '#6a4028', eye: 0.94, real: true},
	duaaH: {fingers: true, oh: 190, H: 800, head: 162, shW: 66, hipW: 60, hemW: 104, kid: true, skin: '#f6dcc4', skinS: '#e6bfa0', hair: '#e2b75e', hairS: '#c3974a', hairStyle: 'long', hairLen: 0.36, sidePart: true, top: '#f1e5cf', topS: '#ded0b6', low: '#6f9a62', lowS: '#5b8350', garment: 'dress', hem: 0.13, waist: 0.6, sleeve: 'long', tights: '#efe9e0', shoe: '#6a4028', eye: 0.94, real: true},
};

export type ZProps = {
	who: ZWho; id: string; t: number; x?: number; y?: number; s?: number; flip?: boolean; opacity?: number;
	armL?: [number, number]; armR?: [number, number]; // character's left/right: [shoulder°, elbow°]; 0 = hanging, + = outward
	handL?: number; handR?: number;
	itemL?: React.ReactNode; itemR?: React.ReactNode; armsFront?: boolean;
	blink?: number; mouth?: ZMouth; talk?: number; look?: [number, number]; tilt?: number; turn?: number; brows?: number;
	tear?: number; blush?: number; pale?: number; lid?: number;
	walk?: number; walkAmt?: number; walkFree?: boolean; sit?: 'chair' | 'floor'; seatY?: number; sitAmt?: number; lean?: number;
	reachL?: [number, number]; reachR?: [number, number]; // world-space point the hand should reach (two-bone IK)
	tint?: string; tintA?: number; noBlink?: boolean; legsOff?: boolean; front?: React.ReactNode; breathe?: number; seed?: number;
	part?: 'body' | 'arms'; bagOff?: boolean; // draw only the body (no arms) or only the arms — lets a table sit between them
};

const INK = '#5a3b2e';
const rad = (d: number) => (d * Math.PI) / 180;
const mix = (a: string, b: string, k: number) => {
	const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
	const A = p(a), B = p(b);
	return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
/** tapered capsule from p1 (radius r1) to p2 (radius r2) */
export const limb = (x1: number, y1: number, x2: number, y2: number, r1: number, r2: number) => {
	const dx = x2 - x1, dy = y2 - y1, L = Math.max(0.001, Math.hypot(dx, dy));
	const nx = -dy / L, ny = dx / L;
	return `M${x1 + nx * r1},${y1 + ny * r1} L${x2 + nx * r2},${y2 + ny * r2} A${r2},${r2} 0 0 0 ${x2 - nx * r2},${y2 - ny * r2} L${x1 - nx * r1},${y1 - ny * r1} A${r1},${r1} 0 0 0 ${x1 + nx * r1},${y1 + ny * r1} Z`;
};
const autoBlink = (t: number, seed: number) => {
	const period = 3.1 + (seed % 5) * 0.37;
	const ph = ((t + seed * 0.71) % period) / period;
	return ph < 0.045 ? Math.sin((ph / 0.045) * Math.PI) : 0;
};

/* ---------------- arm: sleeve + soft mitten hand ---------------- */
const Arm: React.FC<{sx: number; sy: number; side: number; a: [number, number]; wrist: number; cf: Cfg; skin: string; skinS: string; item?: React.ReactNode}> = ({sx, sy, side, a, wrist, cf, skin, skinS, item}) => {
	const am = cf.arm ?? 1, UA = cf.H * 0.17 * am, FA = cf.H * 0.155 * am, HL = cf.H * 0.072 * (am < 1 ? 0.92 : 1);
	const a1 = rad(a[0]) * side, a2 = rad(a[0] + a[1]) * side, a3 = rad(a[0] + a[1] + wrist) * side;
	const ex = sx + Math.sin(a1) * UA, ey = sy + Math.cos(a1) * UA;
	const wx = ex + Math.sin(a2) * FA, wy = ey + Math.cos(a2) * FA;
	const r0 = cf.shW * 0.27, r1 = cf.shW * 0.215, r2 = cf.shW * 0.17;
	const sleeveC = cf.cardigan ? (side > 0 ? cf.cardigan[1] : cf.cardigan[0]) : side > 0 ? cf.topS : cf.top;
	const hx = wx + Math.sin(a3) * HL * 0.5, hy = wy + Math.cos(a3) * HL * 0.5;
	const handAng = -(a3 * 180) / Math.PI;
	const sk = side > 0 ? skinS : skin;
	const cuff = mix(sleeveC, '#000000', 0.12);
	const a1d = -(a1 * 180) / Math.PI;
	const px = sx + (ex - sx) * 0.3, py = sy + (ey - sy) * 0.3;
	return (<g>
		{cf.sleeve === 'short' ? <>
			<path d={limb(ex, ey, wx, wy, r1 * 0.82, r2 * 0.86)} fill={sk} />
			<path d={limb(sx, sy, ex, ey, r0 * 0.86, r1 * 0.82)} fill={sk} />
			{cf.tee ? (() => {const qx = sx + (ex - sx) * 0.5, qy = sy + (ey - sy) * 0.5; return <><path d={limb(sx, sy, qx, qy, r0 * 1.16, r1 * 1.14)} fill={sleeveC} /><path d={limb(sx + (ex - sx) * 0.43, sy + (ey - sy) * 0.43, qx, qy, r1 * 1.16, r1 * 1.16)} fill={cuff} /></>;})()
				: <ellipse cx={px} cy={py} rx={r0 * 1.25} ry={r0 * (cf.kid && !cf.boy ? 1.25 : 1.05)} fill={sleeveC} transform={`rotate(${a1d} ${px} ${py})`} />}
			{cf.collar && !cf.tee && <path d={`M${px - r0 * 1.1},${py + r0 * 0.9} q${r0 * 1.1},${r0 * 0.45} ${r0 * 2.2},0`} stroke={cf.collar} strokeWidth={4} fill="none" transform={`rotate(${a1d} ${px} ${py})`} />}
		</> : <>
			<path d={limb(sx, sy, ex, ey, r0, r1 * 1.04)} fill={sleeveC} />
			<path d={limb(ex, ey, wx, wy, r1 * 1.02, r2 * 1.18)} fill={sleeveC} />
			{cf.puff && <ellipse cx={ex + (wx - ex) * 0.62} cy={ey + (wy - ey) * 0.62} rx={r1 * 1.25} ry={Math.hypot(wx - ex, wy - ey) * 0.34} fill={sleeveC} transform={`rotate(${-(Math.atan2(wx - ex, wy - ey) * 180) / Math.PI} ${ex + (wx - ex) * 0.62} ${ey + (wy - ey) * 0.62})`} />}
			<path d={limb(ex + (wx - ex) * 0.86, ey + (wy - ey) * 0.86, wx, wy, r2 * 1.24, r2 * 1.26)} fill={cuff} />
			{cf.stripe && [[sx, sy, ex, ey, r0 * 0.72, r1 * 0.74], [ex, ey, wx + (ex - wx) * 0.16, wy + (ey - wy) * 0.16, r1 * 0.74, r2 * 0.86]].map(([x1, y1, x2, y2, o1, o2], i) => {
				const L = Math.max(1, Math.hypot(x2 - x1, y2 - y1)), nx = (side * (y2 - y1)) / L, ny = (-side * (x2 - x1)) / L;
				return <path key={'st' + i} d={`M${x1 + nx * o1},${y1 + ny * o1} L${x2 + nx * o2},${y2 + ny * o2}`} stroke={cf.stripe} strokeWidth={cf.H * 0.009} strokeLinecap="round" opacity={0.95} />;
			})}
		</>}
		{item && <g transform={`translate(${hx},${hy})`}>{item}</g>}
		{cf.fingers ? <g transform={`translate(${hx},${hy}) rotate(${handAng})`}>
			<path d={`M${-HL * 0.32},${-HL * 0.36} L${HL * 0.32},${-HL * 0.36} Q${HL * 0.38},${HL * 0.12} ${HL * 0.3},${HL * 0.2} L${-HL * 0.3},${HL * 0.2} Q${-HL * 0.38},${HL * 0.12} ${-HL * 0.32},${-HL * 0.36} Z`} fill={sk} />
			{[-0.22, -0.075, 0.075, 0.22].map((fx, i) => {const ln = [0.46, 0.56, 0.54, 0.44][i] - (item ? 0.12 : 0); return <path key={'f' + i} d={limb(fx * HL, HL * 0.12, fx * HL * (item ? 0.8 : 1.05), HL * ln, HL * 0.085, HL * 0.072)} fill={sk} />;})}
			{[-0.15, 0, 0.15].map((fx) => <line key={'g' + fx} x1={fx * HL} y1={HL * 0.2} x2={fx * HL} y2={HL * 0.36} stroke={skinS} strokeWidth={1.6} opacity={0.8} />)}
			<path d={limb(-side * HL * 0.26, -HL * 0.12, -side * HL * (item ? 0.3 : 0.46), HL * (item ? 0.28 : 0.2), HL * 0.11, HL * 0.085)} fill={sk} />
		</g> :
		<g transform={`translate(${hx},${hy}) rotate(${handAng})`}>
			<path d={`M${-HL * 0.34},${-HL * 0.34} Q${-HL * 0.42},${HL * 0.36} 0,${HL * 0.56} Q${HL * 0.42},${HL * 0.36} ${HL * 0.34},${-HL * 0.34} Z`} fill={sk} />
			<ellipse cx={-side * HL * 0.3} cy={-HL * 0.06} rx={HL * 0.13} ry={HL * 0.26} fill={sk} transform={`rotate(${side * 28} ${-side * HL * 0.3} ${-HL * 0.06})`} />
			<path d={`M${-HL * 0.12},${HL * 0.2} l0,${HL * 0.2} M${HL * 0.1},${HL * 0.2} l0,${HL * 0.2}`} stroke={skinS} strokeWidth={2} opacity={0.7} strokeLinecap="round" />
		</g>}
	</g>);
};

/* ---------------- big glossy storybook eye ---------------- */
const Eye: React.FC<{x: number; y: number; w: number; side: number; open: number; look: [number, number]; brows: number; happy: boolean; skinS: string; pid: string; boy?: boolean; older?: boolean; real?: boolean}> = ({x, y, w, side, open, look, brows, happy, skinS, pid, boy, older, real}) => {
	const h = w * (boy ? 1.0 : 1.08);
	const o = Math.max(0, Math.min(1, open));
	const top = -h * 0.52 * o, bot = h * 0.46 * Math.max(0.22, o);
	const al = `M${-w * 0.5},${0} C${-w * 0.5},${top * 1.05} ${w * 0.46},${top * 1.12} ${w * 0.52},${top * 0.15} C${w * 0.52},${bot * 0.9} ${-w * 0.42},${bot * 1.05} ${-w * 0.5},${0} Z`;
	const ix = look[0] * side * w * 0.14 + w * 0.01, iy = look[1] * h * 0.12 + h * 0.04;
	const clip = `${pid}-eye${side}`, gid = `${pid}-ir`;
	const ir = h * 0.42;
	return (<g transform={`translate(${x},${y}) scale(${side},1)`}>
		{o > 0.14 ? <>
			<clipPath id={clip}><path d={al} /></clipPath>
			<path d={al} fill="#fffdf9" />
			<g clipPath={`url(#${clip})`}>
				<ellipse cx={ix} cy={iy} rx={ir * 0.92} ry={ir} fill={`url(#${gid})`} />
				<ellipse cx={ix} cy={iy + ir * 0.06} rx={ir * 0.46} ry={ir * 0.52} fill="#24130b" />
				<ellipse cx={ix} cy={iy + ir * 0.55} rx={ir * 0.6} ry={ir * 0.28} fill="#c98a52" opacity={0.45} />
				<ellipse cx={ix - ir * 0.36} cy={iy - ir * 0.4} rx={ir * 0.3} ry={ir * 0.26} fill="#fff" />
				{!real && <circle cx={ix + ir * 0.34} cy={iy + ir * 0.3} r={ir * 0.12} fill="#fff" opacity={0.9} />}
				<path d={`M${-w},${top - h} L${w},${top - h} L${w},${top + h * 0.16} Q0,${top + h * 0.26} ${-w},${top + h * 0.16} Z`} fill="#6a3a24" opacity={0.16} />
			</g>
			<path d={`M${-w * 0.54},${h * 0.02} C${-w * 0.52},${top * 1.08} ${w * 0.44},${top * 1.16} ${w * 0.56},${top * 0.12}`} fill="none" stroke="#2b1710" strokeWidth={w * 0.09} strokeLinecap="round" />
			{!boy && <path d={`M${w * 0.5},${top * 0.3} l${w * 0.14},${-h * 0.14}`} stroke="#2b1710" strokeWidth={w * 0.06} strokeLinecap="round" />}
			<path d={`M${-w * 0.3},${bot * 1.02} Q${w * 0.05},${bot * 1.12} ${w * 0.4},${bot * 0.55}`} fill="none" stroke="#7a4a36" strokeWidth={w * 0.035} strokeLinecap="round" opacity={0.65} />
			{older && <path d={`M${-w * 0.34},${bot * 1.5} Q0,${bot * 1.7} ${w * 0.34},${bot * 1.3}`} stroke={skinS} strokeWidth={w * 0.035} fill="none" opacity={0.8} />}
		</> : <path d={happy ? `M${-w * 0.5},${h * 0.06} Q0,${-h * 0.4} ${w * 0.5},${h * 0.06}` : `M${-w * 0.5},${-h * 0.02} Q0,${h * 0.26} ${w * 0.5},${-h * 0.02}`} fill="none" stroke="#2b1710" strokeWidth={w * 0.085} strokeLinecap="round" />}
		<path d={`M${-w * 0.46},${-h * 0.98 + (brows < 0 ? brows * h * 0.3 : brows * h * 0.24)} Q${w * 0.02},${-h * 1.22 - Math.abs(brows) * h * 0.04} ${w * 0.5},${-h * 1.0 + (brows < 0 ? -brows * h * 0.1 : -brows * h * 0.06)}`} fill="none" stroke="#3d2418" strokeWidth={w * (boy ? 0.11 : 0.075)} strokeLinecap="round" />
	</g>);
};

export const Z: React.FC<ZProps> = (p) => {
	const cf = ZC[p.who];
	const {t, x = 0, y = 0, s = 1, look = [0, 0], tilt = 0, turn = 0, brows = 0, mouth = 'soft', talk = 0, tear = 0, pale = 0, lid = 0, walk = 0, walkAmt = 0, sitAmt = p.sit ? 1 : 0, lean = 0, seed = 1} = p;
	const id = p.id;
	const H = cf.H, hd = cf.head, w = hd * (cf.real ? 0.88 : 0.9);
	const skin = pale ? mix(cf.skin, '#e9e0d8', pale * 0.45) : cf.skin;
	const skinS = pale ? mix(cf.skinS, '#d2c6bd', pale * 0.45) : cf.skinS;
	const br = Math.sin(t * 1.7 + seed) * (p.breathe ?? 1);
	const cfCoat = !!cf.coat && !p.sit; const cfCL = cfCoat ? (cf.coat as number) : 0.25;
	const shoulderY0 = -H + (cf.oh ?? hd) * 1.08; // v2 keeps the v1 shoulder line so arm poses / IK targets still land
	const hipY0 = -H * (cf.kid ? 0.44 : 0.48);
	const seatY = p.seatY ?? (p.sit === 'floor' ? -hd * 0.26 : -H * 0.27);
	const dyS = p.sit ? (seatY - hipY0) * sitAmt : 0;
	// walk phase is locked to how far the character has travelled, so planted feet don't skate
	const gDir = (turn < 0 ? -1 : 1) * (p.flip ? -1 : 1);
	const wph = walkAmt > 0 && !p.walkFree ? (-gDir * (x / s) * Math.PI) / (2 * cf.hipW * 0.55) : walk;
	const bob = walkAmt > 0 ? -Math.abs(Math.sin(wph)) * 9 * walkAmt : 0;
	const up = dyS + bob;
	const shY = shoulderY0 + up - br * 1.2, hipY = hipY0 + up;
	const waistY = shY + (hipY - shY) * (cf.waist ?? 0.72);
	const sw = cf.shW, hw = cf.hipW, hm = cf.hemW || hw;
	const sway = Math.sin(t * 1.3 + seed) * 3 + Math.sin(wph) * 6 * walkAmt;
	const hemY = -H * cf.hem;
	const floorSit = p.sit === 'floor' && sitAmt > 0.5, chairSit = p.sit === 'chair' && sitAmt > 0.5;
	const twoTone = cf.low !== cf.top;
	const shoulders = `M${-sw * 0.55},${shY - 4} Q${-sw - 4},${shY - 2} ${-sw - 2},${shY + sw * 0.5}`;
	const bodice = `${shoulders} L${-sw * 0.8},${waistY} `;
	const skirtStand = `L${-hm + sway},${hemY - 6} Q${-hm * 0.5 + sway},${hemY + 8} 0,${hemY + 6} Q${hm * 0.5 + sway},${hemY + 8} ${hm + sway},${hemY - 6} L${sw * 0.8},${waistY}`;
	const skirtChair = `L${-hm * 1.02},${hipY + hd * 0.3} Q${-hm * 1.08},${hipY + hd * 0.5} ${-hm * 0.98 + sway * 0.3},${hemY} L${hm * 0.98 + sway * 0.3},${hemY} Q${hm * 1.08},${hipY + hd * 0.5} ${hm * 1.02},${hipY + hd * 0.3} L${sw * 0.8},${waistY}`;
	const skirtFloor = `L${-hw * 1.05},${hipY} L${hw * 1.05},${hipY} L${sw * 0.8},${waistY}`;
	const topTrousers = `L${-hw * 0.98},${hipY + hd * 0.12} Q0,${hipY + hd * 0.2} ${hw * 0.98},${hipY + hd * 0.12} L${sw * 0.8},${waistY}`;
	const torsoD = (cf.garment === 'dress' ? bodice + (floorSit ? skirtFloor : chairSit ? skirtChair : skirtStand) : bodice + topTrousers) +
		` L${sw + 2},${shY + sw * 0.5} Q${sw + 4},${shY - 2} ${sw * 0.55},${shY - 4} Z`;
	const skirtOnly = twoTone && cf.garment === 'dress' ? `M${-sw * 0.8},${waistY} ` + (floorSit ? skirtFloor : chairSit ? skirtChair : skirtStand) + ' Z' : null;
	const swing = Math.sin(wph) * 12 * walkAmt;
	const asx = sw * 0.84, asy = shY + sw * 0.32;
	// two-bone IK: returns [shoulder°, elbow°] so the hand centre lands on a world point
	const ik = (side: number, tw: [number, number]): [number, number] => {
		const lx = ((tw[0] - x) / s) * (p.flip ? -1 : 1), ly = (tw[1] - y) / s;
		const dx = (lx - side * asx) * side, dy = ly - asy;
		const am = cf.arm ?? 1, A = H * 0.17 * am, B = H * 0.155 * am + H * 0.072 * (am < 1 ? 0.92 : 1) * 0.5;
		const d = Math.max(Math.abs(A - B) + 1, Math.min(A + B - 0.5, Math.hypot(dx, dy)));
		const phi = Math.atan2(dx, dy);
		const al = Math.acos(Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d))));
		// pick the elbow that hangs lower (gravity), with a slight preference for outward: no elbows thrown over the head
		const sc = (u: number) => Math.cos(u) + 0.35 * Math.sin(u);
		const up = sc(phi - al) >= sc(phi + al) ? phi - al : phi + al;
		const ex = Math.sin(up) * A, ey = Math.cos(up) * A;
		const fo = Math.atan2(dx - ex, dy - ey);
		return [(up * 180) / Math.PI, ((fo - up) * 180) / Math.PI];
	};
	const armL = p.reachL ? ik(1, p.reachL) : p.armL ?? [7 - swing, -8], armR = p.reachR ? ik(-1, p.reachR) : p.armR ?? [7 + swing, -8];
	const armsEl = (<>
		<Arm sx={-asx} sy={asy} side={-1} a={armR} wrist={p.handR ?? 0} cf={cf} skin={skin} skinS={skinS} item={p.itemR} />
		<Arm sx={asx} sy={asy} side={1} a={armL} wrist={p.handL ?? 0} cf={cf} skin={skin} skinS={skinS} item={p.itemL} />
	</>);
	// gait: each foot travels along the walking direction and lifts while it swings forward (no skating)
	const stride = hw * 0.55 * walkAmt;
	const fl = walkAmt > 0 ? Math.max(0, -Math.cos(wph)) * 22 * walkAmt : 0, fr = walkAmt > 0 ? Math.max(0, Math.cos(wph)) * 22 * walkAmt : 0;
	const fsp = cf.wide ? 0.62 : 0.4; const fxL = hw * fsp + gDir * Math.sin(wph) * stride, fxR = -hw * fsp - gDir * Math.sin(wph) * stride;
	const shoe = (cx: number, cy: number, dark?: boolean) => (<g>
		{cf.sock && <rect x={cx - hw * 0.2} y={cy - 34} width={hw * 0.4} height={26} rx={8} fill={cf.sock} />}
		<path d={`M${cx - hw * 0.4},${cy + 2} Q${cx - hw * 0.42},${cy - 22} ${cx},${cy - 22} Q${cx + hw * 0.42},${cy - 22} ${cx + hw * 0.42},${cy + 2} Z`} fill={dark ? mix(cf.shoe, '#000000', 0.15) : cf.shoe} />
		<ellipse cx={cx - hw * 0.1} cy={cy - 15} rx={hw * 0.12} ry={4} fill="#fff" opacity={0.25} />
	</g>);
	const legStripe = (x1: number, y1: number, x2: number, y2: number, o1: number, o2: number, sd: number, k: string) => {
		if (!cf.stripe || cf.garment !== 'trousers') return null;
		const L = Math.max(1, Math.hypot(x2 - x1, y2 - y1)), nx = (sd * (y2 - y1)) / L, ny = (-sd * (x2 - x1)) / L;
		return <path key={k} d={`M${x1 + nx * o1},${y1 + ny * o1} L${x2 + nx * o2},${y2 + ny * o2}`} stroke={cf.stripe} strokeWidth={cf.H * 0.009} strokeLinecap="round" opacity={0.9} />;
	};
	const legs = () => {
		if (p.legsOff) return null;
		if (floorSit) {
			const ly = seatY + hd * 0.02;
			const c = cf.low, cs = cf.lowS;
			const R = cf.garment === 'dress' ? hm * 1.15 : hw * 1.7;
			return (<g>
				<path d={`M${-R},${ly + hd * 0.3} Q${-R * 1.05},${ly - hd * 0.1} ${-hw * 0.7},${ly - hd * 0.12} L${hw * 0.7},${ly - hd * 0.12} Q${R * 1.05},${ly - hd * 0.1} ${R},${ly + hd * 0.3} Q0,${ly + hd * 0.46} ${-R},${ly + hd * 0.3} Z`} fill={c} />
				<path d={`M${-R * 0.5},${ly + hd * 0.05} Q${-R * 0.3},${ly + hd * 0.28} ${-R * 0.4},${ly + hd * 0.38} M${R * 0.45},${ly + hd * 0.04} Q${R * 0.3},${ly + hd * 0.26} ${R * 0.38},${ly + hd * 0.38}`} stroke={cs} strokeWidth={5} fill="none" opacity={0.8} />
				<ellipse cx={R * 0.35} cy={ly + hd * 0.18} rx={R * 0.55} ry={hd * 0.16} fill={cs} opacity={0.35} />
				{shoe(-R * 0.25, ly + hd * 0.44)}{shoe(R * 0.15, ly + hd * 0.45, true)}
			</g>);
		}
		if (chairSit) {
			const ky = hipY + hd * 0.38;
			return (<g>
				{cf.garment === 'trousers' && <><path d={limb(-hw * 0.55, ky, -hw * 0.52, -18, hw * 0.38, hw * 0.3)} fill={cf.low} /><path d={limb(hw * 0.55, ky, hw * 0.52, -18, hw * 0.38, hw * 0.3)} fill={cf.lowS} /><ellipse cx={-hw * 0.5} cy={ky - hd * 0.04} rx={hw * 0.52} ry={hd * 0.3} fill={cf.low} /><ellipse cx={hw * 0.5} cy={ky - hd * 0.04} rx={hw * 0.52} ry={hd * 0.3} fill={cf.lowS} /><path d={`M${-hw * 0.9},${ky + hd * 0.12} Q0,${ky + hd * 0.3} ${hw * 0.9},${ky + hd * 0.12}`} stroke={mix(cf.lowS, '#000000', 0.15)} strokeWidth={4} fill="none" opacity={cf.tee || cf.real ? 0.85 : 0.5} />
				{cf.real && <><ellipse cx={-hw * 0.5} cy={ky + hd * 0.2} rx={hw * 0.4} ry={hd * 0.07} fill="#000" opacity={0.12} /><ellipse cx={hw * 0.5} cy={ky + hd * 0.2} rx={hw * 0.4} ry={hd * 0.07} fill="#000" opacity={0.12} /><ellipse cx={-hw * 0.5} cy={ky - hd * 0.2} rx={hw * 0.3} ry={hd * 0.08} fill="#fff" opacity={0.12} /><ellipse cx={hw * 0.5} cy={ky - hd * 0.2} rx={hw * 0.3} ry={hd * 0.08} fill="#fff" opacity={0.12} /></>}
				<path d={limb(-hw * 0.5, hipY, -hw * 0.55, ky, hw * 0.46, hw * 0.4)} fill={cf.low} /><path d={limb(hw * 0.5, hipY, hw * 0.55, ky, hw * 0.46, hw * 0.4)} fill={cf.lowS} />
					<path d={limb(-hw * 0.55, ky, -hw * 0.52, -18, hw * 0.38, hw * 0.3)} fill={cf.low} /><path d={limb(hw * 0.55, ky, hw * 0.52, -18, hw * 0.38, hw * 0.3)} fill={cf.lowS} />
					{legStripe(-hw * 0.55, ky, -hw * 0.52, -30, hw * 0.3, hw * 0.24, -1, 'ls1')}{legStripe(hw * 0.55, ky, hw * 0.52, -30, hw * 0.3, hw * 0.24, 1, 'ls2')}</>}
				{cf.kid && cf.garment === 'dress' && <><path d={limb(-hw * 0.4, hemY - 10, -hw * 0.45, -16, hw * 0.24, hw * 0.21)} fill={cf.tights ?? skin} /><path d={limb(hw * 0.4, hemY - 10, hw * 0.45, -16, hw * 0.24, hw * 0.21)} fill={cf.tights ? mix(cf.tights, '#000000', 0.06) : skinS} /></>}
				{shoe(-hw * 0.5, -4)}{shoe(hw * 0.5, -4, true)}
			</g>);
		}
		return (<g>
			{cf.garment === 'trousers' && <><path d={limb(-hw * 0.46, hipY, fxR, -22 - fr, hw * (cf.wide ? 0.56 : 0.48), hw * (cf.wide ? 0.8 : 0.34))} fill={cf.low} /><path d={limb(hw * 0.46, hipY, fxL, -22 - fl, hw * (cf.wide ? 0.56 : 0.48), hw * (cf.wide ? 0.8 : 0.34))} fill={cf.lowS} />
				{cf.jeans && <><path d={`M${-hw * 0.9},${hipY + hd * 0.15} L${fxR - hw * 0.28},${-40 - fr} M${hw * 0.9},${hipY + hd * 0.15} L${fxL + hw * 0.28},${-40 - fl}`} stroke="#c9a45a" strokeWidth={2} opacity={0.55} strokeDasharray="6 5" /><path d={`M${fxR - hw * 0.34},${-60 - fr} l${hw * 0.68},0 M${fxL - hw * 0.34},${-60 - fl} l${hw * 0.68},0`} stroke={cf.lowS} strokeWidth={4} opacity={0.8} /></>}
				{cf.wide && <><line x1={-hw * 0.46} y1={hipY + 14} x2={fxR} y2={-30 - fr} stroke={cf.lowS} strokeWidth={3} opacity={0.6} /><line x1={hw * 0.46} y1={hipY + 14} x2={fxL} y2={-30 - fl} stroke={cf.low} strokeWidth={3} opacity={0.35} /></>}
				<line x1={0} y1={hipY + 4} x2={0} y2={hipY + hd * 0.25} stroke={cf.lowS} strokeWidth={3} />
				{legStripe(-hw * 0.46, hipY + 10, fxR, -34 - fr, hw * 0.4, hw * 0.27, -1, 'ls1')}{legStripe(hw * 0.46, hipY + 10, fxL, -34 - fl, hw * 0.4, hw * 0.27, 1, 'ls2')}</>}
			{cf.kid && cf.garment === 'dress' && <><path d={limb(-hw * 0.38, hemY - 10, fxR, -16 - fr, hw * 0.25, hw * 0.21)} fill={cf.tights ?? skin} /><path d={limb(hw * 0.38, hemY - 10, fxL, -16 - fl, hw * 0.25, hw * 0.21)} fill={cf.tights ? mix(cf.tights, '#000000', 0.06) : skinS} /></>}
			{shoe(fxR, -4 - fr)}{shoe(fxL, -4 - fl, true)}
		</g>);
	};
	const hcY = shY - hd * (cf.real ? 0.64 : 0.6);
	const tx = turn * w * 0.12;
	const faceD = `M${-w * 0.5},${-hd * 0.12} C${-w * 0.52},${-hd * 0.66} ${w * 0.52},${-hd * 0.66} ${w * 0.5},${-hd * 0.12} C${w * 0.5},${hd * 0.2} ${w * 0.34},${hd * 0.42} ${tx * 0.3 + w * 0.08},${hd * 0.47} Q${tx * 0.3},${hd * 0.49} ${tx * 0.3 - w * 0.08},${hd * 0.47} C${-w * 0.34},${hd * 0.42} ${-w * 0.5},${hd * 0.2} ${-w * 0.5},${-hd * 0.12} Z`;
	const autoB = p.noBlink ? 0 : autoBlink(t, seed);
	const open = Math.max(0, 1 - Math.max(p.blink ?? 0, autoB) - lid * 0.45);
	const happy = mouth === 'smile' || mouth === 'grin';
	const ew = w * 0.235 * cf.eye;
	const eyeY = hd * 0.06;
	const mo = talk > 0 ? 0.5 + 0.5 * Math.sin(talk * 19) : 0;
	const mY = hd * 0.3;
	const mouthEl = () => {
		const mx = tx * 0.9, mw = w * 0.1;
		if (mouth === 'open' || (mouth === 'talk' && mo > 0.2)) {
			const ry = mouth === 'open' ? mw * 0.7 : mw * (0.25 + mo * 0.4);
			return <g><path d={`M${mx - mw * 0.75},${mY - ry * 0.4} Q${mx},${mY - ry * 0.7} ${mx + mw * 0.75},${mY - ry * 0.4} Q${mx + mw * 0.6},${mY + ry} ${mx},${mY + ry} Q${mx - mw * 0.6},${mY + ry} ${mx - mw * 0.75},${mY - ry * 0.4} Z`} fill="#8e3b38" /><ellipse cx={mx} cy={mY + ry * 0.55} rx={mw * 0.4} ry={ry * 0.35} fill="#e0736c" /></g>;
		}
		if (mouth === 'grin') return <g><path d={`M${mx - mw * 1.1},${mY - 4} Q${mx},${mY + mw * 1.3} ${mx + mw * 1.1},${mY - 4} Z`} fill="#8e3b38" /><path d={`M${mx - mw * 0.9},${mY - 2} Q${mx},${mY + mw * 0.2} ${mx + mw * 0.9},${mY - 2} Z`} fill="#fff" /><ellipse cx={mx} cy={mY + mw * 0.6} rx={mw * 0.45} ry={mw * 0.22} fill="#e0736c" /></g>;
		if (mouth === 'smile') return <path d={`M${mx - mw},${mY - 3} Q${mx},${mY + mw * 0.85} ${mx + mw},${mY - 3}`} fill="none" stroke="#8e4038" strokeWidth={3.4} strokeLinecap="round" />;
		if (mouth === 'soft') return <path d={`M${mx - mw * 0.6},${mY} Q${mx},${mY + mw * 0.35} ${mx + mw * 0.6},${mY}`} fill="none" stroke="#8e4038" strokeWidth={3.2} strokeLinecap="round" />;
		if (mouth === 'sad') return <path d={`M${mx - mw * 0.65},${mY + 5} Q${mx},${mY - mw * 0.35} ${mx + mw * 0.65},${mY + 5}`} fill="none" stroke="#8e4038" strokeWidth={3.2} strokeLinecap="round" />;
		if (mouth === 'frown') return <path d={`M${mx - mw * 0.7},${mY + 4} Q${mx - mw * 0.1},${mY - 3} ${mx + mw * 0.7},${mY + 2}`} fill="none" stroke="#8e4038" strokeWidth={3.4} strokeLinecap="round" />;
		return <path d={`M${mx - mw * 0.45},${mY + 1} Q${mx},${mY + 3} ${mx + mw * 0.45},${mY + 1}`} stroke="#8e4038" strokeWidth={3.2} strokeLinecap="round" fill="none" />;
	};
	const hairSw = Math.sin(t * 1.4 + seed) * 4 + Math.sin(wph) * 6 * walkAmt;
	const hairBack = () => {
		if (cf.hijab) return <path d={`M${-w * 0.68},${-hd * 0.1} C${-w * 0.74},${-hd * 0.86} ${w * 0.74},${-hd * 0.86} ${w * 0.68},${-hd * 0.1} C${w * 0.76},${hd * 0.5} ${sw * 1.05},${hd * 0.8} ${sw * 1.12},${hd * 1.2} Q0,${hd * 1.4} ${-sw * 1.12},${hd * 1.2} C${-sw * 1.05},${hd * 0.8} ${-w * 0.76},${hd * 0.5} ${-w * 0.68},${-hd * 0.1} Z`} fill={cf.hijab[1]} />;
		if (cf.hairStyle === 'long') {
			const hl = cf.hairLen ?? 1, yb = hd * (0.18 + 1.0 * hl), wv = cf.wavy ? 1 : 0, ww = w * (0.66 + 0.1 * wv);
			return (<g>
				<path d={`M${-w * 0.6},${-hd * 0.14} C${-w * 0.7},${-hd * 0.82} ${w * 0.7},${-hd * 0.82} ${w * 0.6},${-hd * 0.14} C${ww},${hd * 0.4} ${ww + w * 0.04 + hairSw},${yb * 0.72} ${ww + hairSw},${yb} Q${w * 0.4},${yb + hd * 0.06} ${w * 0.22},${yb - hd * 0.08} L${-w * 0.22},${yb - hd * 0.08} Q${-w * 0.4},${yb + hd * 0.06} ${-ww + hairSw},${yb} C${-ww - w * 0.04 + hairSw},${yb * 0.72} ${-ww},${hd * 0.4} ${-w * 0.6},${-hd * 0.14} Z`} fill={cf.hairS} />
				{wv > 0 && [-1, 1].map((sd) => [0.35, 0.55, 0.75, 0.93].map((f, i) => <circle key={sd + '' + i} cx={sd * (ww - w * 0.06) + hairSw * f + sd * Math.sin(i * 2.1) * w * 0.03} cy={yb * f} r={w * 0.075} fill={cf.hairS} />))}
				{wv > 0 && [-0.5, -0.2, 0.2, 0.5].map((f, i) => <circle key={'b' + i} cx={w * f + hairSw} cy={yb - hd * 0.04} r={w * 0.1} fill={cf.hairS} />)}
			</g>);
		}
		if (cf.hairStyle === 'bun') return (<g><circle cx={w * 0.36} cy={-hd * 0.6} r={hd * 0.2} fill={cf.hairS} /><path d={`M${-w * 0.58},${-hd * 0.12} C${-w * 0.68},${-hd * 0.8} ${w * 0.68},${-hd * 0.8} ${w * 0.58},${-hd * 0.12} L${w * 0.54},${hd * 0.2} L${-w * 0.54},${hd * 0.2} Z`} fill={cf.hairS} /></g>);
		if (cf.hairStyle === 'braid' || cf.hairStyle === 'pony' || cf.hairStyle === 'braids2') return <path d={`M${-w * 0.58},${-hd * 0.12} C${-w * 0.68},${-hd * 0.8} ${w * 0.68},${-hd * 0.8} ${w * 0.58},${-hd * 0.12} L${w * 0.56},${hd * 0.36} L${-w * 0.56},${hd * 0.36} Z`} fill={cf.hairS} />;
		return null;
	};
	const hairFront = () => {
		if (cf.hijab) return (<g>
			<path d={`M${-w * 0.7},${hd * 0.44} C${-w * 0.8},${-hd * 0.84} ${w * 0.8},${-hd * 0.84} ${w * 0.7},${hd * 0.44} L${w * 0.53},${hd * 0.2} C${w * 0.58},${-hd * 0.28} ${w * 0.36},${-hd * 0.54} ${tx * 0.4},${-hd * 0.55} C${-w * 0.36},${-hd * 0.54} ${-w * 0.58},${-hd * 0.28} ${-w * 0.53},${hd * 0.2} Z`} fill={cf.hijab[0]} />
			<path d={`M${-w * 0.53},${hd * 0.2} C${-w * 0.58},${-hd * 0.28} ${-w * 0.36},${-hd * 0.54} ${tx * 0.4},${-hd * 0.55} C${w * 0.36},${-hd * 0.54} ${w * 0.58},${-hd * 0.28} ${w * 0.53},${hd * 0.2}`} stroke={cf.hijab[1]} strokeWidth={5} fill="none" opacity={0.7} />
			<path d={`M${-w * 0.25},${-hd * 0.68} Q${w * 0.08},${-hd * 0.75} ${w * 0.42},${-hd * 0.58}`} stroke="#fff" strokeWidth={6} opacity={0.25} fill="none" strokeLinecap="round" />
		</g>);
		if (cf.hairStyle === 'long' || cf.hairStyle === 'braid' || cf.hairStyle === 'bun' || cf.hairStyle === 'pony' || cf.hairStyle === 'braids2') return (<g>
			<path d={`M${-w * 0.56},${hd * 0.06} C${-w * 0.66},${-hd * 0.74} ${w * 0.66},${-hd * 0.74} ${w * 0.56},${hd * 0.06} C${w * 0.52},${-hd * 0.18} ${w * 0.42},${-hd * 0.3} ${w * 0.26},${-hd * 0.34} Q${w * 0.02 + tx},${-hd * 0.36} ${-w * 0.08 + tx},${-hd * 0.5} Q${-w * 0.2 + tx},${-hd * 0.3} ${-w * 0.44},${-hd * 0.24} C${-w * 0.52},${-hd * 0.14} ${-w * 0.55},${-hd * 0.02} ${-w * 0.56},${hd * 0.06} Z`} fill={cf.hair} />
			<path d={`M${-w * 0.56},${-hd * 0.02} Q${-w * 0.66 + hairSw * 0.3},${hd * 0.38} ${-w * 0.58 + hairSw * 0.5},${hd * (cf.hairStyle === 'long' ? 0.9 * Math.min(1.25, cf.hairLen ?? 1) : cf.hairStyle === 'bun' ? 0.4 : 0.46)} L${-w * 0.46},${hd * 0.1} Z`} fill={cf.hair} />
			<path d={`M${w * 0.56},${-hd * 0.02} Q${w * 0.66 + hairSw * 0.3},${hd * 0.38} ${w * 0.58 + hairSw * 0.5},${hd * (cf.hairStyle === 'long' ? 0.9 * Math.min(1.25, cf.hairLen ?? 1) : cf.hairStyle === 'bun' ? 0.4 : 0.46)} L${w * 0.46},${hd * 0.1} Z`} fill={cf.hair} />
			<path d={`M${-w * 0.34},${-hd * 0.44} Q${-w * 0.02},${-hd * 0.54} ${w * 0.28},${-hd * 0.44}`} stroke="#8a5a40" strokeWidth={7} opacity={0.35} fill="none" strokeLinecap="round" />
			{cf.wavy && [-1, 1].map((sd) => <path key={'wv' + sd} d={`M${sd * w * 0.56},${hd * 0.1} q${sd * w * 0.08},${hd * 0.12} 0,${hd * 0.24} q${-sd * w * 0.08},${hd * 0.12} 0,${hd * 0.24}`} stroke={cf.hairS} strokeWidth={4} fill="none" opacity={0.7} />)}
			{cf.hairStyle === 'bun' && <><circle cx={w * 0.36} cy={-hd * 0.62} r={hd * 0.17} fill={cf.hair} /><path d={`M${w * 0.26},${-hd * 0.66} q${hd * 0.1},${-hd * 0.1} ${hd * 0.22},0`} stroke={cf.hairS} strokeWidth={4} fill="none" /><path d={`M${-w * 0.2},${-hd * 0.55} Q${-w * 0.35},${-hd * 0.35} ${-w * 0.48},${-hd * 0.1}`} stroke="#9a8a80" strokeWidth={4} fill="none" opacity={0.6} /></>}
			{cf.band && <path d={`M${-w * 0.6},${-hd * 0.16} C${-w * 0.56},${-hd * 0.66} ${w * 0.56},${-hd * 0.66} ${w * 0.6},${-hd * 0.16}`} stroke={cf.band} strokeWidth={hd * 0.07} fill="none" strokeLinecap="round" />}
			{cf.band && <path d={`M${-w * 0.5},${-hd * 0.36} C${-w * 0.4},${-hd * 0.56} ${w * 0.3},${-hd * 0.6} ${w * 0.5},${-hd * 0.36}`} stroke="#fff" strokeWidth={hd * 0.015} fill="none" opacity={0.5} />}
			{cf.clip && !cf.sidePart && cf.hairStyle === 'long' && <g transform={`translate(${w * 0.36},${-hd * 0.38}) rotate(-28)`}><rect x={-hd * 0.1} y={-hd * 0.045} width={hd * 0.2} height={hd * 0.09} rx={hd * 0.045} fill={cf.clip} stroke="#6f5a9a" strokeWidth={2.5} /><rect x={-hd * 0.06} y={-hd * 0.022} width={hd * 0.08} height={hd * 0.02} rx={hd * 0.01} fill="#fff" opacity={0.55} /></g>}
				{cf.fringe && <path d={`M${-w * 0.58},${-hd * 0.02} C${-w * 0.68},${-hd * 0.78} ${w * 0.68},${-hd * 0.78} ${w * 0.58},${-hd * 0.02} L${w * 0.52},${-hd * 0.2} Q${w * 0.4},${-hd * 0.27} ${w * 0.26},${-hd * 0.25} Q${w * 0.13 + tx * 0.5},${-hd * 0.3} ${tx * 0.5},${-hd * 0.26} Q${-w * 0.13 + tx * 0.5},${-hd * 0.3} ${-w * 0.26},${-hd * 0.25} Q${-w * 0.4},${-hd * 0.27} ${-w * 0.52},${-hd * 0.2} Z`} fill={cf.hair} />}
				{cf.fringe && <path d={`M${-w * 0.3},${-hd * 0.5} Q${0},${-hd * 0.58} ${w * 0.3},${-hd * 0.5}`} stroke="#ffffff" strokeWidth={5} opacity={0.13} fill="none" strokeLinecap="round" />}
				{cf.clip && <g transform={`translate(${w * 0.44},${-hd * 0.3}) rotate(-35)`}><rect x={-hd * 0.09} y={-hd * 0.025} width={hd * 0.18} height={hd * 0.05} rx={hd * 0.02} fill={cf.clip} /><circle cx={hd * 0.07} cy={0} r={hd * 0.02} fill="#fff" opacity={0.7} /></g>}
				{cf.tiara && <g>
					{Array.from({length: 13}).map((_, i) => {const a = rad(200 + i * 11.7); return <circle key={'tp' + i} cx={Math.cos(a) * w * 0.55} cy={-hd * 0.17 + Math.sin(a) * hd * 0.42} r={hd * (i % 2 ? 0.017 : 0.024)} fill={cf.tiara} stroke="#d8cbb4" strokeWidth={1.2} />;})}
					{[[-0.47, -0.3, 1], [-0.36, -0.42, 0.75], [0.47, -0.3, 0.8]].map(([fx, fy, sc], i) => <g key={'tf' + i} transform={`translate(${w * fx},${hd * fy}) scale(${sc})`}>
						{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={Math.cos(rad(a)) * hd * 0.04} cy={Math.sin(rad(a)) * hd * 0.04} rx={hd * 0.035} ry={hd * 0.028} transform={`rotate(${a} ${Math.cos(rad(a)) * hd * 0.04} ${Math.sin(rad(a)) * hd * 0.04})`} fill={i === 1 ? '#f2c9c6' : '#fffaf2'} />)}
						<circle r={hd * 0.022} fill="#e8c27a" /></g>)}
				</g>}
		</g>);
		if (cf.hairStyle === 'short') return (<g>
			<path d={`M${-w * 0.54},${-hd * 0.02} C${-w * 0.64},${-hd * 0.78} ${w * 0.64},${-hd * 0.78} ${w * 0.54},${-hd * 0.02} L${w * 0.5},${-hd * 0.22} Q${w * 0.36},${-hd * 0.3} ${w * 0.22},${-hd * 0.26} Q${w * 0.08 + tx},${-hd * 0.38} ${-w * 0.08 + tx},${-hd * 0.28} Q${-w * 0.24},${-hd * 0.38} ${-w * 0.4},${-hd * 0.26} Q${-w * 0.48},${-hd * 0.26} ${-w * 0.5},${-hd * 0.2} Z`} fill={cf.hair} />
			<path d={`M${-w * 0.28},${-hd * 0.46} Q${0},${-hd * 0.54} ${w * 0.26},${-hd * 0.45}`} stroke="#ffffff" strokeWidth={5} opacity={0.14} fill="none" strokeLinecap="round" />
		</g>);
		return null;
	};
	const bN = cf.braidN ?? 7;
	const braidAt = (sd: number, n: number, k: string) => (<g key={k}>
		{Array.from({length: n}).map((_, i) => {const bx = sd * (w * 0.47 + i * 1.5) + hairSw * (i / n), by = hcY + hd * 0.34 + i * hd * 0.13; return <ellipse key={i} cx={bx} cy={by} rx={hd * 0.085 * (1 - i * (0.3 / n))} ry={hd * 0.085} fill={i % 2 ? cf.hairS : cf.hair} transform={`rotate(${(i % 2 ? 20 : -20) * sd} ${bx} ${by})`} />;})}
		<rect x={sd * (w * 0.47 + (n - 1) * 1.5) - 10 + hairSw} y={hcY + hd * (0.34 + (n - 1) * 0.13 + 0.06)} width={20} height={9} rx={4} fill={cf.tie ?? '#c9a06a'} />
		<path d={`M${sd * (w * 0.47 + (n - 1) * 1.5) + hairSw},${hcY + hd * (0.34 + (n - 1) * 0.13 + 0.1)} l-8,${hd * 0.13} q8,5 16,0 Z`} fill={cf.hair} />
	</g>);
	const ponyHigh = () => {
		// high ponytail: gathered at the upper back of the head with a scrunchie, soft layered locks falling behind the left shoulder
		const tx = -w * 0.42, ty = hcY - hd * 0.5, L = hd * 1.32, sx = hairSw * 0.9;
		const lock = (dx: number, len: number, wd: number, c: string, ph: number, k: string) => {
			const s2 = sx * (1 + ph * 0.3);
			const P = [[tx + dx, ty], [tx + dx - hd * 0.36, ty + hd * 0.18], [tx + dx - hd * 0.34 + s2 * 0.5, ty + len * 0.62], [tx + dx - hd * 0.14 + s2, ty + len]];
			const a = wd, b = wd * 0.55;
			const d = `M${P[0][0] - a * 0.6},${P[0][1]} C${P[1][0] - a},${P[1][1]} ${P[2][0] - b},${P[2][1]} ${P[3][0]},${P[3][1]} C${P[2][0] + b * 1.2},${P[2][1] - len * 0.05} ${P[1][0] + a * 1.1},${P[1][1] + hd * 0.05} ${P[0][0] + a * 0.7},${P[0][1]} Z`;
			return <path key={k} d={d} fill={c} />;
		};
		return (<g>
			{lock(hd * 0.1, L * 0.92, hd * 0.12, cf.hairS, 1, 'l0')}
			{lock(0, L, hd * 0.15, cf.hair, 0, 'l1')}
			{lock(-hd * 0.06, L * 0.84, hd * 0.09, mix(cf.hair, cf.hairS, 0.45), 0.6, 'l2')}
			<path d={`M${tx - hd * 0.05},${ty + hd * 0.1} C${tx - hd * 0.33},${ty + hd * 0.3} ${tx - hd * 0.3 + sx * 0.5},${ty + L * 0.6} ${tx - hd * 0.16 + sx},${ty + L * 0.9}`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.13} strokeLinecap="round" />
			<path d={`M${tx + hd * 0.02},${ty + hd * 0.14} C${tx - hd * 0.24},${ty + hd * 0.4} ${tx - hd * 0.22 + sx * 0.5},${ty + L * 0.62} ${tx - hd * 0.1 + sx},${ty + L * 0.8}`} stroke={cf.hairS} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
			<ellipse cx={tx + hd * 0.04} cy={ty - hd * 0.01} rx={hd * 0.15} ry={hd * 0.11} fill={cf.hair} transform={`rotate(-35 ${tx + hd * 0.04} ${ty})`} />
			<ellipse cx={tx} cy={ty + hd * 0.04} rx={hd * 0.1} ry={hd * 0.065} fill={cf.tie ?? cf.hairS} transform={`rotate(-35 ${tx} ${ty + hd * 0.04})`} />
			<ellipse cx={tx - hd * 0.02} cy={ty + hd * 0.03} rx={hd * 0.05} ry={hd * 0.025} fill="#ffffff" opacity={0.35} transform={`rotate(-35 ${tx} ${ty + hd * 0.04})`} />
		</g>);
	};
	const pony = cf.hairStyle === 'pony' && cf.ponyHi ? ponyHigh() : cf.hairStyle === 'pony' ? (() => {
		const x0 = cf.ponyHi ? -w * 0.66 : -w * 0.44, y0 = cf.ponyHi ? hcY - hd * 0.42 : hcY + hd * 0.3, L = cf.ponyHi ? hd * 1.6 : hd * 1.05, sx = hairSw * 0.8 + (cf.ponyHi ? -hd * 0.22 : 0);
		const d = `M${x0 - hd * 0.1},${y0} C${x0 - hd * 0.24},${y0 + L * 0.3} ${x0 - hd * 0.2 + sx * 0.5},${y0 + L * 0.7} ${x0 - hd * 0.06 + sx},${y0 + L} Q${x0 + hd * 0.02 + sx},${y0 + L * 0.9} ${x0 + hd * 0.08 + sx * 0.6},${y0 + L * 0.55} C${x0 + hd * 0.13},${y0 + L * 0.3} ${x0 + hd * 0.1},${y0 + L * 0.1} ${x0 + hd * 0.08},${y0} Z`;
		return (<g transform={cf.ponyHi ? `translate(${x0} ${y0}) scale(1.55 1) translate(${-x0} ${-y0})` : undefined}><path d={d} fill={cf.hair} />
			<path d={`M${x0 - hd * 0.02},${y0 + hd * 0.08} C${x0 - hd * 0.12},${y0 + L * 0.4} ${x0 - hd * 0.06 + sx * 0.6},${y0 + L * 0.7} ${x0 - hd * 0.04 + sx},${y0 + L * 0.92}`} stroke={cf.hairS} strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
			<path d={`M${x0 + hd * 0.04},${y0 + hd * 0.12} C${x0 + hd * 0.04},${y0 + L * 0.35} ${x0 + sx * 0.4},${y0 + L * 0.6} ${x0 + hd * 0.02 + sx * 0.7},${y0 + L * 0.78}`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.12} strokeLinecap="round" />
			<rect x={x0 - hd * 0.09} y={y0 - hd * 0.02} width={hd * 0.17} height={hd * 0.07} rx={hd * 0.03} fill={cf.tie ?? cf.hairS} /></g>);
	})() : null;
	const braid = cf.hairStyle === 'braids2' ? <g>{braidAt(-1, cf.braidN ?? 8, 'bl')}{braidAt(1, cf.braidN ?? 8, 'br')}</g> : cf.hairStyle === 'pony' ? pony : cf.hairStyle === 'braid' ? (<g>
		{Array.from({length: bN}).map((_, i) => {const bx = -w * 0.42 - i * 2 + hairSw * (i / bN), by = hcY + hd * 0.42 + i * hd * 0.16; return <ellipse key={i} cx={bx} cy={by} rx={hd * 0.1 * (1 - i * (0.28 / bN))} ry={hd * 0.1} fill={i % 2 ? cf.hairS : cf.hair} transform={`rotate(${i % 2 ? 20 : -20} ${bx} ${by})`} />;})}
		<rect x={-w * 0.42 - (bN - 1) * 2 - 13 + hairSw} y={hcY + hd * (0.42 + (bN - 1) * 0.16 + 0.08)} width={24} height={11} rx={5} fill={cf.tie ?? '#c9a06a'} />
		<path d={`M${-w * 0.42 - (bN - 1) * 2 + hairSw},${hcY + hd * (0.42 + (bN - 1) * 0.16 + 0.14)} l-9,${hd * 0.17} q9,6 18,0 Z`} fill={cf.hair} />
	</g>) : null;
	const tintA = p.tintA ?? 0;
	const printEl = cf.print && Array.from({length: 22}).map((_, i) => {
		const r1 = Math.sin(i * 91.7) * 4375.5, r2 = Math.sin(i * 47.3) * 2342.1; const fx = r1 - Math.floor(r1), fy = r2 - Math.floor(r2);
		const yy = shY + 50 + fy * Math.max(40, (floorSit ? hipY : hemY) - shY - 80);
		const spread = yy < waistY ? sw * 0.7 : (floorSit ? hw : hm * 0.8);
		const xx = -spread + fx * spread * 2;
		return <g key={i} transform={`translate(${xx},${yy})`} opacity={0.8}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(rad(a)) * 4.5} cy={Math.sin(rad(a)) * 4.5} r={3.2} fill={cf.print} />)}<circle r={2.4} fill={mix(cf.print!, '#b07040', 0.4)} /></g>;
	});
	const fig = p.part === 'arms' ? <g>{armsEl}</g> : (<g>
		<g transform={`translate(0,${hcY}) rotate(${tilt} 0 ${hd * 0.5})`}>{hairBack()}</g>
		{cf.hood && <path d={`M${-sw * 0.8},${shY + 6} Q${-sw * 0.9},${shY - hd * 0.36} 0,${shY - hd * 0.3} Q${sw * 0.9},${shY - hd * 0.36} ${sw * 0.8},${shY + 6} Z`} fill={cf.topS} />}
		{cf.bag && !p.bagOff && !p.sit && <g><rect x={-sw * 1.42} y={shY + 10} width={sw * 2.84} height={(hipY - shY) * 0.86} rx={sw * 0.45} fill={cf.bag[1]} /><rect x={-sw * 1.42} y={shY + 10} width={sw * 2.84} height={(hipY - shY) * 0.32} rx={sw * 0.45} fill={cf.bag[0]} /><rect x={-sw * 1.42} y={shY + (hipY - shY) * 0.5} width={sw * 0.3} height={(hipY - shY) * 0.3} rx={10} fill={cf.bag[0]} /><rect x={sw * 1.12} y={shY + (hipY - shY) * 0.5} width={sw * 0.3} height={(hipY - shY) * 0.3} rx={10} fill={cf.bag[0]} /></g>}
		{legs()}
		<path d={torsoD} fill={cf.top} />
		{skirtOnly && <path d={skirtOnly} fill={cf.low} />}
		{skirtOnly && !floorSit && <path d={`M${-sw * 0.3},${waistY + 20} Q${-sw * 0.36},${(waistY + hemY) / 2} ${-sw * 0.5},${hemY - 10} M${sw * 0.32},${waistY + 20} Q${sw * 0.4},${(waistY + hemY) / 2} ${sw * 0.55},${hemY - 10}`} stroke={cf.lowS} strokeWidth={4} fill="none" opacity={0.8} />}
		{cf.garment === 'dress' && !floorSit && !skirtOnly && <path d={`M${-hm * 0.35},${waistY + 30} Q${-hm * 0.42},${(waistY + hemY) / 2} ${-hm * 0.55},${hemY - 6} M${hm * 0.3},${waistY + 30} Q${hm * 0.38},${(waistY + hemY) / 2} ${hm * 0.5},${hemY - 6}`} stroke={cf.topS} strokeWidth={4} fill="none" opacity={0.55} />}
		{cf.waist && !cf.cardigan && !cf.tunic && <path d={`M${-sw * 0.8},${waistY} Q0,${waistY + 8} ${sw * 0.8},${waistY}`} stroke={cf.topS} strokeWidth={cf.sash ? hd * 0.09 : 5} fill="none" />}
			{cf.tunic && !floorSit && <path d={`M${-sw * 0.86},${waistY} Q0,${waistY + 10} ${sw * 0.86},${waistY} M${-sw * 0.84},${waistY} l2,${-hd * 0.45} M${sw * 0.84},${waistY} l-2,${-hd * 0.45} M${-w * 0.14},${shY - 2} l${w * 0.14},${hd * 0.22} l${w * 0.14},${-hd * 0.22}`} stroke={cf.topS} strokeWidth={4} fill="none" strokeLinecap="round" />}
		{printEl}
		{cf.flower && <g transform={`translate(${sw * 0.02},${shY + hd * 0.46})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={Math.cos(rad(a - 90)) * hd * 0.06} cy={Math.sin(rad(a - 90)) * hd * 0.06} rx={hd * 0.05} ry={hd * 0.04} transform={`rotate(${a} ${Math.cos(rad(a - 90)) * hd * 0.06} ${Math.sin(rad(a - 90)) * hd * 0.06})`} fill={cf.flower} />)}<circle r={hd * 0.035} fill="#f0a640" /></g>}
		{cf.belt && cf.garment === 'trousers' && <><rect x={-hw * 0.98} y={hipY - 6} width={hw * 1.96} height={14} rx={5} fill={cf.belt} /><rect x={-10} y={hipY - 8} width={20} height={18} rx={3} fill="#cfb27a" /></>}
		{cf.placket && <><line x1={0} y1={shY + 4} x2={0} y2={shY + hd * 0.6} stroke={cf.topS} strokeWidth={4} />{[0.2, 0.4].map((f) => <circle key={f} cx={0} cy={shY + hd * f} r={3.5} fill={cf.topS} />)}</>}
		{cf.hood && <><rect x={-sw * 0.5} y={hipY - hd * 0.45} width={sw} height={hd * 0.3} rx={14} fill={cf.topS} opacity={0.8} /><line x1={-8} y1={shY + 6} x2={-10} y2={shY + hd * 0.4} stroke="#e9e4d8" strokeWidth={4} /><line x1={8} y1={shY + 6} x2={10} y2={shY + hd * 0.4} stroke="#e9e4d8" strokeWidth={4} /></>}
		{cf.cardigan && cfCoat && <g opacity={0.35}><path d={`M${-sw * 0.3},${hipY} L${-sw * 0.36},${hipY + hd * cfCL}`} stroke={cf.cardigan[1]} strokeWidth={3} /></g>}
		{cf.cardigan && <><path d={`M${-sw * 0.55},${shY - 4} Q${-sw - 6},${shY - 2} ${-sw - 4},${shY + sw * 0.5} L${cfCoat ? -hw * 1.22 : -sw * 0.92},${hipY + hd * cfCL} L${cfCoat ? -sw * 0.3 : -sw * 0.24},${hipY + hd * cfCL} L${-sw * 0.16},${shY + 8} Z`} fill={cf.cardigan[0]} />
			<path d={`M${sw * 0.55},${shY - 4} Q${sw + 6},${shY - 2} ${sw + 4},${shY + sw * 0.5} L${cfCoat ? hw * 1.22 : sw * 0.92},${hipY + hd * cfCL} L${cfCoat ? sw * 0.3 : sw * 0.24},${hipY + hd * cfCL} L${sw * 0.16},${shY + 8} Z`} fill={cf.cardigan[1]} />
			<rect x={-sw * 0.8} y={hipY - hd * 0.05} width={sw * 0.42} height={hd * 0.18} rx={6} fill={cf.cardigan[1]} opacity={0.7} /></>}
		{!cf.hijab && <path d={limb(0, hcY + hd * 0.3, 0, shY + 6, w * 0.15, w * 0.17)} fill={skinS} />}
		{cf.collar && <><path d={`M${-w * 0.36},${shY - 3} Q${-w * 0.2},${shY + hd * 0.2} ${-2},${shY + 4} Q${-w * 0.1},${shY - 4} ${-w * 0.36},${shY - 3} Z`} fill={cf.collar} /><path d={`M${w * 0.36},${shY - 3} Q${w * 0.2},${shY + hd * 0.2} ${2},${shY + 4} Q${w * 0.1},${shY - 4} ${w * 0.36},${shY - 3} Z`} fill={cf.collar} /></>}
		{cf.pinafore && <g>
			<path d={`M${-sw * 0.5},${shY + hd * 0.28} L${sw * 0.5},${shY + hd * 0.28} L${sw * 0.8},${waistY + 2} Q0,${waistY + 8} ${-sw * 0.8},${waistY + 2} Z`} fill={cf.low} />
			<path d={`M${-sw * 0.5},${shY + hd * 0.3} L${-sw * 0.62},${shY - 2} M${sw * 0.5},${shY + hd * 0.3} L${sw * 0.62},${shY - 2}`} stroke={cf.low} strokeWidth={sw * 0.2} strokeLinecap="round" />
			<rect x={-sw * 0.82} y={waistY - 4} width={sw * 1.64} height={hd * 0.08} rx={4} fill={cf.lowS} />
			{[-1, 1].map((sd) => <circle key={sd} cx={sd * sw * 0.42} cy={shY + hd * 0.34} r={3.5} fill={cf.lowS} />)}
		</g>}
		{cf.bag && !p.bagOff && !p.sit && <path d={`M${-sw * 0.6},${shY - 2} Q${-sw * 0.78},${shY + hd * 0.35} ${-sw * 0.86},${shY + hd * 0.85} M${sw * 0.6},${shY - 2} Q${sw * 0.78},${shY + hd * 0.35} ${sw * 0.86},${shY + hd * 0.85}`} stroke={cf.bag[0]} strokeWidth={sw * 0.16} fill="none" strokeLinecap="round" />}
		{cf.wide && !p.sit && !cf.cardigan && <g>{/* high-waisted, tucked-in trousers */}
			<path d={`M${-sw * 0.9},${waistY} L${sw * 0.9},${waistY} L${hw * 1.08},${hipY + hd * 0.32} L${-hw * 1.08},${hipY + hd * 0.32} Z`} fill={cf.low} />
			<path d={`M${sw * 0.2},${waistY} L${hw * 1.02},${hipY + 6} L${sw * 0.9},${waistY} Z`} fill={cf.lowS} opacity={0.5} />
			<rect x={-sw * 0.92} y={waistY - hd * 0.03} width={sw * 1.84} height={hd * 0.1} rx={3} fill={cf.lowS} />
			<circle cx={0} cy={waistY + hd * 0.02} r={hd * 0.022} fill="#3a2414" />
			<path d={`M${-sw * 0.45},${waistY + hd * 0.07} L${-hw * 0.55},${hipY + 6} M${sw * 0.45},${waistY + hd * 0.07} L${hw * 0.55},${hipY + 6} M0,${waistY + hd * 0.07} L0,${hipY + hd * 0.3}`} stroke={cf.lowS} strokeWidth={3} />
			<path d={`M${-sw * 0.8},${waistY + hd * 0.1} q${sw * 0.25},${hd * 0.2} ${sw * 0.12},${hd * 0.42} M${sw * 0.8},${waistY + hd * 0.1} q${-sw * 0.25},${hd * 0.2} ${-sw * 0.12},${hd * 0.42}`} stroke={cf.lowS} strokeWidth={3} fill="none" /></g>}
		{cf.wide && <g>{/* shirt: pointed collar + button placket */}
			<path d={`M${-w * 0.3},${shY - 4} L${-w * 0.04},${shY + hd * 0.2} L${-w * 0.02},${shY + hd * 0.04} Z`} fill={cf.collar ?? cf.top} stroke={cf.topS} strokeWidth={2} />
			<path d={`M${w * 0.3},${shY - 4} L${w * 0.04},${shY + hd * 0.2} L${w * 0.02},${shY + hd * 0.04} Z`} fill={cf.collar ?? cf.top} stroke={cf.topS} strokeWidth={2} />
			<line x1={0} y1={shY + hd * 0.2} x2={0} y2={(p.sit ? hipY : waistY) - 4} stroke={cf.topS} strokeWidth={3} />
			{[0.36, 0.62, 0.88].map((f) => <circle key={f} cx={0} cy={shY + (waistY - shY) * f} r={3.4} fill="#eef3fb" />)}</g>}
		{cf.rib && !p.sit && <g>{/* loose sweater: ribbed hem */}
			<rect x={-hw * 1.04} y={hipY - hd * 0.02} width={hw * 2.08} height={hd * 0.12} rx={hd * 0.04} fill={cf.topS} />
			{Array.from({length: 11}).map((_, i) => <line key={i} x1={-hw + i * hw * 0.2} y1={hipY} x2={-hw + i * hw * 0.2} y2={hipY + hd * 0.08} stroke={cf.top} strokeWidth={2} opacity={0.6} />)}</g>}
		{cf.satchel && !p.bagOff && !p.sit && <g><path d={`M${-sw * 0.6},${shY - 2} L${-sw * 1.32},${hipY - hd * 0.14}`} stroke={cf.satchel[1]} strokeWidth={hd * 0.065} strokeLinecap="round" /><rect x={-sw * 1.95} y={hipY - hd * 0.16} width={sw * 1.05} height={hd * 0.66} rx={hd * 0.08} fill={cf.satchel[0]} /><path d={`M${-sw * 1.95},${hipY - hd * 0.04} Q${-sw * 1.42},${hipY + hd * 0.1} ${-sw * 0.9},${hipY - hd * 0.04} L${-sw * 0.9},${hipY - hd * 0.16} L${-sw * 1.95},${hipY - hd * 0.16} Z`} fill={cf.satchel[1]} /></g>}
		{cf.vest && <path d={`M${-sw * 0.5},${shY + 6} L${-sw * 0.14},${shY + hd * 0.5} L${sw * 0.14},${shY + hd * 0.5} L${sw * 0.5},${shY + 6} L${sw * 0.62},${hipY - 4} L${-sw * 0.62},${hipY - 4} Z`} fill={cf.vest} />}
		{cf.necktie && <><path d={`M${-w * 0.2},${shY - 4} L0,${shY + hd * 0.14} L${w * 0.2},${shY - 4}`} fill={cf.top} stroke={cf.topS} strokeWidth={2} /><path d={`M-7,${shY + hd * 0.1} L7,${shY + hd * 0.1} L11,${shY + hd * 0.85} L0,${shY + hd * 0.98} L-11,${shY + hd * 0.85} Z`} fill={cf.necktie} /></>}
		{cf.steth && <g fill="none" strokeLinecap="round"><path d={`M${-sw * 0.42},${shY - 2} C${-sw * 0.5},${shY + hd * 0.5} ${-sw * 0.3},${shY + hd * 0.95} ${-sw * 0.05},${shY + hd * 1.02}`} stroke="#2c2c30" strokeWidth={6} /><path d={`M${sw * 0.42},${shY - 2} C${sw * 0.5},${shY + hd * 0.4} ${sw * 0.46},${shY + hd * 0.7} ${sw * 0.4},${shY + hd * 0.85}`} stroke="#2c2c30" strokeWidth={6} /><circle cx={sw * 0.4} cy={shY + hd * 0.92} r={hd * 0.07} fill="#c9cdd2" stroke="#7a7f86" strokeWidth={3} /></g>}
		{cf.crew && <path d={`M${-w * 0.26},${shY - 1} Q0,${shY + hd * 0.12} ${w * 0.26},${shY - 1}`} stroke={cf.topS} strokeWidth={6} fill="none" />}
		{cf.placket && !cf.hijab && <path d={`M${-w * 0.22},${shY - 2} Q0,${shY + 24} ${w * 0.22},${shY - 2}`} stroke={cf.topS} strokeWidth={5} fill="none" />}
		{cf.hijab && <path d={`M${-w * 0.68},${hcY + hd * 0.2} Q${-sw * 1.16},${shY + hd * 0.2} ${-sw * 1.06},${shY + hd * 0.64} Q0,${shY + hd * 0.98 + br} ${sw * 1.06},${shY + hd * 0.64} Q${sw * 1.16},${shY + hd * 0.2} ${w * 0.68},${hcY + hd * 0.2} Q0,${hcY + hd * 0.74} ${-w * 0.68},${hcY + hd * 0.2} Z`} fill={cf.hijab[0]} />}
		{cf.hijab && <path d={`M${-sw * 0.52},${shY + hd * 0.34} Q0,${shY + hd * 0.64} ${sw * 0.56},${shY + hd * 0.3} M${-sw * 0.3},${shY + hd * 0.5} Q${sw * 0.1},${shY + hd * 0.74} ${sw * 0.4},${shY + hd * 0.52}`} stroke={cf.hijab[1]} strokeWidth={4} fill="none" opacity={0.55} />}
		{p.front}
		{!p.armsFront && p.part !== 'body' && armsEl}
		<g transform={`translate(0,${hcY}) rotate(${tilt} 0 ${hd * 0.5})`}>
			{!cf.hijab && <><ellipse cx={-w * 0.5} cy={hd * 0.06} rx={w * 0.075} ry={hd * 0.1} fill={skin} /><ellipse cx={w * 0.5} cy={hd * 0.06} rx={w * 0.075} ry={hd * 0.1} fill={skinS} /></>}
			<path d={faceD} fill={skin} />
			<clipPath id={`${id}-fc`}><path d={faceD} /></clipPath>
			<g clipPath={`url(#${id}-fc)`}>
				<ellipse cx={w * 0.62} cy={hd * 0.05} rx={w * 0.3} ry={hd * 0.7} fill={skinS} opacity={0.4} />
				<ellipse cx={0} cy={-hd * 0.2} rx={w * 0.7} ry={hd * 0.14} fill={skinS} opacity={cf.hijab ? 0.15 : 0.3} />
			</g>
			<ellipse cx={-w * 0.28 + tx} cy={hd * 0.21} rx={w * 0.1} ry={hd * 0.055} fill="#f0918a" opacity={(cf.kid ? 0.45 : 0.32) + (p.blush ?? 0) * 0.3} />
			<ellipse cx={w * 0.28 + tx} cy={hd * 0.21} rx={w * 0.1} ry={hd * 0.055} fill="#f0918a" opacity={(cf.kid ? 0.45 : 0.32) + (p.blush ?? 0) * 0.3} />
			<Eye x={-w * 0.215 + tx} y={eyeY} w={ew} side={-1} open={open} look={look} brows={brows} happy={happy} skinS={skinS} pid={id} boy={cf.boy} older={cf.older} real={cf.real} />
			<Eye x={w * 0.215 + tx} y={eyeY} w={ew} side={1} open={open} look={look} brows={brows} happy={happy} skinS={skinS} pid={id} boy={cf.boy} older={cf.older} real={cf.real} />
			{cf.glasses && <g fill="none" stroke={cf.glasses} strokeWidth={hd * 0.022}><rect x={-w * 0.215 + tx - ew * 0.62} y={eyeY - ew * 0.5} width={ew * 1.24} height={ew * 0.95} rx={ew * 0.22} /><rect x={w * 0.215 + tx - ew * 0.62} y={eyeY - ew * 0.5} width={ew * 1.24} height={ew * 0.95} rx={ew * 0.22} /><path d={`M${-w * 0.215 + tx + ew * 0.62},${eyeY - ew * 0.15} Q${tx},${eyeY - ew * 0.32} ${w * 0.215 + tx - ew * 0.62},${eyeY - ew * 0.15}`} /></g>}
			{cf.mark && <circle cx={-w * 0.33 + tx} cy={hd * 0.19} r={2.8} fill="#6a3f2c" />}
			<path d={`M${tx * 1.1 - 3},${hd * 0.19} q${3},${hd * 0.03} ${6},0`} fill="none" stroke={mix(skinS, '#8a4a38', 0.4)} strokeWidth={3} strokeLinecap="round" />
			{cf.beard && <><path d={`M${-w * 0.49},${hd * 0.06} C${-w * 0.47},${hd * 0.34} ${-w * 0.26},${hd * 0.52} ${tx * 0.3},${hd * 0.53} C${w * 0.26},${hd * 0.52} ${w * 0.47},${hd * 0.34} ${w * 0.49},${hd * 0.06} L${w * 0.45},${hd * 0.07} Q${w * 0.4},${hd * 0.3} ${tx + w * 0.2},${hd * 0.36} Q${tx},${hd * 0.28} ${tx - w * 0.2},${hd * 0.36} Q${-w * 0.4},${hd * 0.3} ${-w * 0.45},${hd * 0.07} Z`} fill={cf.beard} opacity={0.92} />
				<ellipse cx={tx * 0.9} cy={hd * 0.315} rx={w * 0.1} ry={hd * 0.04} fill={skin} opacity={0.95} />
				<path d={`M${tx - w * 0.17},${hd * 0.265} Q${tx - w * 0.06},${hd * 0.2} ${tx},${hd * 0.24} Q${tx + w * 0.06},${hd * 0.2} ${tx + w * 0.17},${hd * 0.265} Q${tx},${hd * 0.29} ${tx - w * 0.17},${hd * 0.265} Z`} fill={cf.beard} /></>}
			{cf.moustache && <path d={`M${tx - w * 0.16},${hd * 0.265} Q${tx - w * 0.06},${hd * 0.2} ${tx},${hd * 0.24} Q${tx + w * 0.06},${hd * 0.2} ${tx + w * 0.16},${hd * 0.265} Q${tx},${hd * 0.29} ${tx - w * 0.16},${hd * 0.265} Z`} fill={cf.moustache} />}
			{mouthEl()}
			{tear > 0 && <><path d={`M${-w * 0.25 + tx},${hd * 0.16} q-3,${hd * 0.1 * tear} 1,${hd * 0.2 * tear}`} stroke="#bfe0f2" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} /><circle cx={-w * 0.25 + tx} cy={hd * (0.17 + 0.2 * tear)} r={4} fill="#d9eef8" opacity={0.9 * tear} /></>}
			{hairFront()}
			{cf.sidePart && <path d={`M${-w * 0.58},${hd * 0.02} C${-w * 0.66},${-hd * 0.62} ${-w * 0.1},${-hd * 0.78} ${w * 0.4},${-hd * 0.56} C${w * 0.56},${-hd * 0.44} ${w * 0.6},${-hd * 0.2} ${w * 0.58},${hd * 0.04} C${w * 0.5},${-hd * 0.16} ${w * 0.36},${-hd * 0.3} ${w * 0.12 + tx * 0.5},${-hd * 0.33} C${-w * 0.12 + tx * 0.5},${-hd * 0.36} ${-w * 0.36},${-hd * 0.3} ${-w * 0.5},${-hd * 0.12} Z`} fill={cf.hair} />}
			{cf.sidePart && <path d={`M${-w * 0.3},${-hd * 0.55} Q${w * 0.1},${-hd * 0.66} ${w * 0.38},${-hd * 0.48}`} stroke="#ffffff" strokeWidth={5} opacity={0.22} fill="none" strokeLinecap="round" />}
			{cf.clip && cf.sidePart && <g transform={`translate(${w * 0.4},${-hd * 0.36}) rotate(-30)`}><rect x={-hd * 0.11} y={-hd * 0.05} width={hd * 0.22} height={hd * 0.1} rx={hd * 0.05} fill={cf.clip} stroke="#6f5a9a" strokeWidth={2.5} /><rect x={-hd * 0.07} y={-hd * 0.026} width={hd * 0.09} height={hd * 0.022} rx={hd * 0.011} fill="#fff" opacity={0.55} /></g>}
			{cf.ear && [-1, 1].map((sd) => <g key={'er' + sd}><circle cx={sd * w * 0.5} cy={hd * 0.17} r={hd * 0.022} fill={cf.ear} /><ellipse cx={sd * w * 0.5} cy={hd * 0.235} rx={hd * 0.022} ry={hd * 0.04} fill={cf.ear} /></g>)}
		</g>
		{braid}
		{p.armsFront && p.part !== 'body' && armsEl}
	</g>);
	const ow = 2.4 / Math.max(0.5, s);
	return (<g transform={`translate(${x},${y}) rotate(${lean} 0 0) scale(${(p.flip ? -1 : 1) * s},${s})`} opacity={p.opacity ?? 1}>
		{p.part !== 'arms' && <ellipse cx={0} cy={2} rx={(floorSit ? hm * 1.5 : hw * 1.4)} ry={14} fill="#2a1a10" opacity={0.14} />}
		<defs><g id={`${id}-fig`}>{fig}</g>
			<mask id={`${id}-m`} style={{maskType: 'alpha'}}><use href={`#${id}-fig`} /></mask>
			<linearGradient id={`${id}-sh`} x1="0" y1="0" x2="1" y2="0"><stop offset="0.5" stopColor="#5a3040" stopOpacity="0" /><stop offset="1" stopColor="#5a3040" stopOpacity="0.22" /></linearGradient>
			<linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3dc" stopOpacity="0.35" /><stop offset="0.12" stopColor="#fff3dc" stopOpacity="0" /></linearGradient>
			<radialGradient id={`${id}-ir`} cx="50%" cy="65%" r="60%"><stop offset="0" stopColor="#b57a44" /><stop offset="0.6" stopColor="#7a4624" /><stop offset="1" stopColor="#3e2012" /></radialGradient>
			<filter id={`${id}-ol`} x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius={ow} result="d" /><feFlood floodColor={INK} floodOpacity={0.85} /><feComposite in2="d" operator="in" result="o" /><feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
		</defs>
		<g filter={`url(#${id}-ol)`}><use href={`#${id}-fig`} /></g>
		<g mask={`url(#${id}-m)`}>
			<rect x={-sw * 2.8} y={-H - hd} width={sw * 5.6} height={H + hd + 20} fill={`url(#${id}-sh)`} />
			<rect x={-sw * 2.8} y={-H - hd} width={sw * 5.6} height={H + hd + 20} fill={`url(#${id}-rim)`} />
			{tintA > 0 && <rect x={-sw * 3} y={-H - hd} width={sw * 6} height={H + hd + 20} fill={p.tint ?? '#3a4a70'} opacity={tintA} style={{mixBlendMode: 'multiply'}} />}
		</g>
	</g>);
};
