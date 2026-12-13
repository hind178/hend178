// YouTube thumbnail for the «الاتصال الأخير» film (1920×1080 still).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {rnd} from '../kit';
import {Person} from './Person';
import {useFonts} from './LastCallEP01';

export const LastCallThumb: React.FC = () => {
	useFonts();
	return (<AbsoluteFill style={{background: '#0d1128'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
			<defs>
				<radialGradient id="th_glow" cx="30%" cy="55%" r="55%"><stop offset="0" stopColor="#5a6fc0" stopOpacity="0.55" /><stop offset="1" stopColor="#0d1128" stopOpacity="0" /></radialGradient>
				<radialGradient id="th_phone" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#cfe6ff" stopOpacity="0.7" /><stop offset="1" stopColor="#cfe6ff" stopOpacity="0" /></radialGradient>
				<linearGradient id="th_win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2350" /><stop offset="1" stopColor="#2c3a78" /></linearGradient>
			</defs>
			<rect width={1920} height={1080} fill="#0d1128" />
			{/* rainy window behind her */}
			<rect x={60} y={40} width={900} height={760} fill="url(#th_win)" /><rect x={60} y={40} width={900} height={760} fill="none" stroke="#3a3260" strokeWidth={22} />
			<line x1={510} y1={40} x2={510} y2={800} stroke="#3a3260" strokeWidth={16} /><line x1={60} y1={420} x2={960} y2={420} stroke="#3a3260" strokeWidth={16} />
			{Array.from({length: 120}).map((_, i) => {const x = 60 + rnd(i, 1) * 900, y = 40 + rnd(i, 2) * 760; return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 26 + rnd(i, 3) * 20} stroke="#b9c8ff" strokeWidth={2.5} opacity={0.45} />;})}
			<path d="M40,30 Q120,420 70,820 L0,820 L0,30Z M980,30 Q900,420 950,820 L1020,820 L1020,30Z" fill="#6c5aa0" opacity={0.9} />
			<rect width={1920} height={1080} fill="url(#th_glow)" />
			{/* Reem, close-up, crying, phone lit in her hand */}
			<g transform="translate(-190,-1040)"><Person id="th" who="reem18" x={700} y={2900} s={2.3} armL={[14, -112]} phone="L" look={[0.3, 0.6]} blink={0} brows={-1} mouth="sad" tears={1.6} tilt={-4} /></g>
			<ellipse cx={560} cy={880} rx={260} ry={220} fill="url(#th_phone)" />
			{/* incoming/outgoing call card */}
			<g transform="translate(1000,690) rotate(-4)">
				<rect x={-10} y={-10} width={420} height={170} rx={34} fill="#000" opacity={0.35} />
				<rect x={0} y={0} width={400} height={150} rx={30} fill="#f4f6fb" />
				<circle cx={330} cy={75} r={46} fill="#a9c4dd" /><circle cx={330} cy={62} r={18} fill="#fff" /><path d="M298,110 Q302,84 330,84 Q358,84 362,110Z" fill="#fff" />
				<text x={260} y={68} textAnchor="end" fontFamily="Tajawal" fontWeight={700} fontSize={48} fill="#1b2340">زيد</text>
				<text x={260} y={112} textAnchor="end" fontFamily="Tajawal" fontWeight={400} fontSize={30} fill="#5b6480">جاري الاتصال</text>
				<circle cx={70} cy={75} r={40} fill="#2fbf62" /><path d="M54,62 q4,-8 10,-4 l6,8 q2,4 -2,7 q4,8 12,12 q3,-4 7,-2 l8,6 q4,6 -4,10 q-16,4 -32,-12 q-16,-16 -12,-32z" fill="#fff" transform="translate(-4,-2)" />
			</g>
		</svg>
		{/* text block, right side */}
		<div dir="rtl" style={{position: 'absolute', right: 70, top: 70, width: 900, textAlign: 'right'}}>
			<div style={{display: 'inline-block', background: '#e23b4e', color: '#fff', fontFamily: 'Tajawal', fontWeight: 700, fontSize: 52, padding: '6px 30px 12px', borderRadius: 18, transform: 'rotate(2deg)'}}>قصة حقيقية</div>
			<div style={{fontFamily: 'Tajawal', fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: '#fff', marginTop: 34, textShadow: '0 8px 0 #000, 0 0 40px rgba(0,0,0,0.6)', WebkitTextStroke: '3px #000'}}>اتصلت بيه</div>
			<div style={{fontFamily: 'Tajawal', fontWeight: 700, fontSize: 150, lineHeight: 1.1, color: '#ffd23f', textShadow: '0 8px 0 #000, 0 0 40px rgba(0,0,0,0.6)', WebkitTextStroke: '3px #000'}}>بعد ٦ سنين…</div>
		</div>
		<div dir="rtl" style={{position: 'absolute', right: 70, bottom: 60, fontFamily: 'Aref Ruqaa', fontWeight: 700, fontSize: 64, color: '#d9cdf0', textShadow: '0 4px 20px #000'}}>الاتصال الأخير</div>
	</AbsoluteFill>);
};
