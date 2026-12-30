/* Sets for «سرّ الصورة». All drawn wide (≈ −1600…3300) so both 9:16 and 16:9 cameras stay inside the set. */
import React from 'react';
import {st} from './Kit';

const L = -1700, W = 5200;

/* ================= night living room (doshak, doorway to the hall) ================= */
export const NightRoom: React.FC<{door?: number}> = ({door = 1}) => (<g>
	<rect x={L} y={-400} width={W} height={1800} fill="#2b3350" />
	{Array.from({length: 60}, (_, i) => <rect key={i} x={L + i * 92} y={-400} width={40} height={1795} fill="#313a5a" />)}
	<rect x={L} y={1395} width={W} height={1600} fill="#3a2f3c" />
	<path d={`M${L},1395 L${L + W},1395`} {...st(4)} />
	<rect x={40} y={520} width={330} height={420} rx={10} fill="#16203f" {...st(6)} />
	<circle cx={270} cy={640} r={48} fill="#f3ecd0" opacity={0.95} /><circle cx={292} cy={626} r={44} fill="#16203f" />
	{[[90, 590], [140, 820], [320, 860], [200, 560]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#f3ecd0" />)}
	<path d="M205,520 L205,940 M40,730 L370,730" stroke="#6b5444" strokeWidth={10} />
	<path d="M20,500 Q90,700 30,960 L0,960 L0,500Z M390,500 Q320,700 380,960 L410,960 L410,500Z" fill="#6e2f3c" {...st(3)} />
	<rect x={560} y={600} width={150} height={120} rx={6} fill="#c9a66b" {...st(4)} /><rect x={575} y={615} width={120} height={90} fill="#5e6d8a" />
	{/* cupboard left, tv unit right (extend the room for wide frames) */}
	<rect x={-620} y={760} width={420} height={640} rx={8} fill="#5a4236" {...st(5)} /><path d="M-410,770 L-410,1390" {...st(4)} />
	<rect x={1600} y={1060} width={520} height={340} rx={8} fill="#5a4236" {...st(5)} /><rect x={1660} y={820} width={400} height={240} rx={8} fill="#15171d" {...st(5)} />
	<rect x={1040} y={560} width={300} height={840} fill="#4a3a35" {...st(6)} />
	<rect x={1058} y={576} width={264} height={824} fill="#f0c67c" opacity={door} />
	<rect x={1058} y={576} width={264} height={824} fill="#2a2230" opacity={1 - door} />
	<path d="M1058,1400 L900,1560 L1500,1560 L1322,1400Z" fill="#f0c67c" opacity={0.18 * door} />
</g>);
export const Doshak: React.FC = () => (<g>
	<rect x={120} y={1540} width={720} height={110} rx={26} fill="#9c3a3f" {...st(4)} />
	{Array.from({length: 7}, (_, i) => <path key={i} d={`M${170 + i * 100},1560 l20,30 l-20,30 l-20,-30Z`} fill="#d8a648" opacity={0.8} />)}
	<rect x={120} y={1420} width={150} height={140} rx={30} fill="#3f6f7a" {...st(4)} />
</g>);
export const Blanket: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x},${y})`}>
	<path d="M-190,-150 Q-60,-180 120,-146 Q170,-50 150,0 L-210,0 Q-230,-80 -190,-150Z" fill="#e7c98e" {...st(4)} />
	<path d="M-150,-130 Q-40,-150 90,-125" fill="none" stroke="#c9a66b" strokeWidth={5} />
</g>);

/* ================= street + school ================= */
const House: React.FC<{x: number; w: number; c: string; door?: number; roof: string}> = ({x, w, c, door = 0, roof}) => (<g>
	<rect x={x} y={760} width={w} height={740} fill={c} {...st(5)} />
	<path d={`M${x - 30},770 L${x + w / 2},560 L${x + w + 30},770Z`} fill={roof} {...st(5)} />
	{[0.22, 0.78].map((k) => <g key={k}><rect x={x + w * k - 70} y={880} width={140} height={150} rx={8} fill="#cfe8f5" {...st(4)} /><path d={`M${x + w * k},880 L${x + w * k},1030 M${x + w * k - 70},955 L${x + w * k + 70},955`} stroke="#8a6a52" strokeWidth={6} /></g>)}
	<rect x={x + w / 2 - 85} y={1170} width={170} height={330} fill="#2a1f1a" {...st(5)} />
	<g transform={`translate(${x + w / 2 - 85},1170) scale(${1 - door * 0.85},1)`}><rect x={0} y={0} width={170} height={330} fill="#8a5a3c" {...st(5)} /><circle cx={140} cy={175} r={9} fill="#e3c26b" /></g>
	<rect x={x + w / 2 - 110} y={1495} width={220} height={22} fill="#b8aa98" {...st(3)} />
</g>);
const Tree: React.FC<{x: number; c?: string}> = ({x, c = '#6aa85f'}) => (<g><rect x={x - 14} y={1180} width={28} height={330} fill="#8a5a3c" {...st(4)} /><circle cx={x} cy={1120} r={110} fill={c} {...st(4)} /><circle cx={x - 60} cy={1180} r={70} fill={c} {...st(4)} /></g>);
export const School: React.FC<{x: number}> = ({x}) => (<g>
	<rect x={x} y={700} width={1100} height={800} fill="#f2e3c2" {...st(5)} />
	<rect x={x - 20} y={660} width={1140} height={60} fill="#c4553f" {...st(5)} />
	{[0, 1, 2, 3].map((i) => <rect key={i} x={x + 80 + i * 260} y={800} width={160} height={150} rx={6} fill="#cfe8f5" {...st(4)} />)}
	<rect x={x + 380} y={600} width={340} height={80} rx={10} fill="#2f6b5e" {...st(4)} />
	<text x={x + 550} y={655} textAnchor="middle" fontFamily="Alexandria" fontWeight={700} fontSize={44} fill="#fff">مدرسة</text>
	{/* gate + fence */}
	<rect x={x + 420} y={1150} width={260} height={350} fill="#4d5d6a" {...st(5)} />
	{Array.from({length: 7}, (_, i) => <path key={i} d={`M${x + 440 + i * 36},1150 L${x + 440 + i * 36},1500`} stroke="#8fa0ad" strokeWidth={6} />)}
	{Array.from({length: 22}, (_, i) => <path key={`f${i}`} d={`M${x - 600 + i * 50},1300 L${x - 600 + i * 50},1500`} stroke="#6d7b86" strokeWidth={8} />)}
	<path d={`M${x - 620},1320 L${x + 420},1320`} stroke="#6d7b86" strokeWidth={8} />
</g>);
export const Street: React.FC<{f: number; door1?: number; school?: boolean; season?: 'spring' | 'autumn'}> = ({f, door1 = 0, school, season = 'spring'}) => {
	const leaf = season === 'autumn' ? '#d9934a' : '#6aa85f';
	return (<g>
		<rect x={L} y={-400} width={W + 2000} height={2000} fill={season === 'autumn' ? '#e6dccb' : '#cfe8f6'} />
		<circle cx={2200} cy={300} r={90} fill="#fff0b8" />
		{[[-900, 230], [200, 260], [900, 200], [1700, 320], [2600, 240], [3500, 280]].map(([x, y], i) => <g key={i} transform={`translate(${x + (f * 0.15) % 40},${y})`}><ellipse cx={0} cy={0} rx={110} ry={42} fill="#fff" /><ellipse cx={60} cy={-24} rx={70} ry={40} fill="#fff" /></g>)}
		<House x={-1520} w={560} c="#e2d6bf" roof="#7a5a8a" />
		<House x={-840} w={560} c="#cfe0e8" roof="#b5523f" />
		<House x={-120} w={560} c="#e8cfa9" door={door1} roof="#b5523f" />
		<House x={560} w={560} c="#d9e2c8" roof="#5f7f8f" />
		<House x={1240} w={560} c="#f0d9c9" roof="#8c5a3c" />
		<House x={1920} w={560} c="#dfd3e8" roof="#a0603e" />
		{school ? <School x={3200} /> : <House x={2600} w={560} c="#e6e0c8" roof="#5f7f8f" />}
		{[-960, -260, 480, 1170, 1850, 2550].map((x) => <Tree key={x} x={x} c={leaf} />)}
		<rect x={L} y={1500} width={W + 2000} height={170} fill="#d8cdbd" />
		{Array.from({length: 90}, (_, i) => <path key={i} d={`M${L + i * 90},1500 l0,170`} stroke="#c3b6a3" strokeWidth={4} />)}
		<rect x={L} y={1670} width={W + 2000} height={800} fill="#6f7277" />
		{Array.from({length: 45}, (_, i) => <rect key={i} x={L + i * 170} y={1800} width={90} height={14} fill="#e9e4d8" />)}
		{season === 'autumn' && Array.from({length: 18}, (_, i) => <ellipse key={`l${i}`} cx={-1200 + ((i * 397 + f * 2) % 4600)} cy={(i * 211 + f * 3) % 1500} rx={10} ry={6} fill="#c9773a" transform={`rotate(${f * 4 + i * 40},${-1200 + ((i * 397 + f * 2) % 4600)},${(i * 211 + f * 3) % 1500})`} />)}
	</g>);
};
export const Truck: React.FC<{x: number}> = ({x}) => (<g transform={`translate(${x},0)`}>
	<rect x={0} y={1290} width={560} height={330} rx={10} fill="#e9e4d8" {...st(5)} />
	<path d="M560,1380 L720,1380 L780,1470 L780,1620 L560,1620Z" fill="#3f7fa8" {...st(5)} />
	<rect x={590} y={1400} width={110} height={70} rx={6} fill="#cfe8f5" {...st(4)} />
	{[110, 650].map((cx) => <g key={cx}><circle cx={cx} cy={1630} r={62} fill="#2b2b30" {...st(4)} /><circle cx={cx} cy={1630} r={24} fill="#9aa0a6" /></g>)}
	{[[40, 1180], [170, 1210], [300, 1150]].map(([bx, by], i) => <rect key={i} x={bx} y={by} width={120} height={1290 - by} fill="#c9a06b" {...st(4)} />)}
</g>);
export const Box: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 130}) => (<g><rect x={x - w / 2} y={y - w * 0.8} width={w} height={w * 0.8} fill="#c9a06b" {...st(4)} /><path d={`M${x - w / 2},${y - w * 0.55} L${x + w / 2},${y - w * 0.55}`} stroke="#a37c4c" strokeWidth={8} /></g>);

/* ================= gathering hall (day) ================= */
export const Hall: React.FC<{light?: number}> = ({light = 1}) => (<g>
	<rect x={L} y={-400} width={W} height={1800} fill="#efe1c9" />
	{Array.from({length: 40}, (_, i) => <path key={i} d={`M${L + i * 130},-400 l0,1795`} stroke="#e6d4b8" strokeWidth={30} />)}
	<rect x={L} y={1220} width={W} height={180} fill="#d9c3a0" /><path d={`M${L},1220 L${L + W},1220`} stroke="#b9a07c" strokeWidth={8} />
	<rect x={L} y={1395} width={W} height={1600} fill="#b98a5e" />
	<path d={`M${L},1395 L${L + W},1395`} {...st(4)} />
	{/* carpet */}
	<path d="M-300,1460 L1900,1460 L2100,1800 L-500,1800Z" fill="#9c3a3f" {...st(4)} />
	<path d="M-200,1490 L1800,1490 L1960,1770 L-360,1770Z" fill="none" stroke="#d8a648" strokeWidth={10} />
	{/* windows with curtains */}
	{[-900, 760, 2300].map((x) => <g key={x}><rect x={x} y={460} width={360} height={460} rx={10} fill={light > 0.5 ? '#cfe8f5' : '#26304f'} {...st(6)} /><path d={`M${x + 180},460 L${x + 180},920 M${x},690 L${x + 360},690`} stroke="#8a6a52" strokeWidth={8} />
		<path d={`M${x - 30},440 Q${x + 40},690 ${x - 20},950 L${x - 60},950 L${x - 60},440Z M${x + 390},440 Q${x + 320},690 ${x + 380},950 L${x + 420},950 L${x + 420},440Z`} fill="#4f7a74" {...st(3)} /></g>)}
	{/* framed calligraphy + clock */}
	<rect x={-180} y={520} width={420} height={200} rx={8} fill="#2f4a46" {...st(5)} /><text x={30} y={640} textAnchor="middle" fontFamily="Aref Ruqaa" fontSize={64} fill="#e8c76a">ما شاء الله</text>
	<circle cx={1640} cy={600} r={70} fill="#fff8ea" {...st(5)} /><path d="M1640,600 L1640,555 M1640,600 L1672,612" {...st(5)} />
</g>);
/* sofa: back drawn behind people, front (seat front + arms) after their bodies, before SitLegs */
export const SofaBack: React.FC<{x: number; w: number; c?: string}> = ({x, w, c = '#5a7f8a'}) => (<g>
	<rect x={x} y={1080} width={w} height={300} rx={40} fill={c} {...st(5)} />
	{Array.from({length: Math.round(w / 260)}, (_, i) => <rect key={i} x={x + 30 + i * (w - 60) / Math.round(w / 260)} y={1110} width={(w - 60) / Math.round(w / 260) - 16} height={200} rx={30} fill={shade(c)} {...st(3)} />)}
</g>);
export const SofaFront: React.FC<{x: number; w: number; c?: string}> = ({x, w, c = '#5a7f8a'}) => (<g>
	<rect x={x + 10} y={1320} width={w - 20} height={60} rx={20} fill={shade(c)} {...st(4)} />
	<rect x={x + 10} y={1370} width={w - 20} height={100} rx={16} fill={c} {...st(5)} />
	<rect x={x - 30} y={1200} width={80} height={280} rx={30} fill={c} {...st(5)} /><rect x={x + w - 50} y={1200} width={80} height={280} rx={30} fill={c} {...st(5)} />
</g>);
export const TeaTable: React.FC<{x: number}> = ({x}) => (<g>
	<rect x={x - 200} y={1540} width={400} height={40} rx={10} fill="#8a5a3c" {...st(4)} />
	{[-170, 150].map((dx) => <rect key={dx} x={x + dx} y={1580} width={22} height={120} fill="#7a4e33" {...st(3)} />)}
	<ellipse cx={x} cy={1536} rx={150} ry={22} fill="#d9b25c" {...st(3)} />
	{[-90, -30, 30, 90].map((dx) => <g key={dx}><path d={`M${x + dx - 12},1490 L${x + dx + 12},1490 L${x + dx + 8},1530 L${x + dx - 8},1530Z`} fill="#b5462e" opacity={0.85} {...st(2.5)} /></g>)}
</g>);
const shade = (hex: string) => {
	const n = parseInt(hex.slice(1), 16);
	const f = (v: number) => Math.round(v * 0.86).toString(16).padStart(2, '0');
	return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`;
};

/* ================= Shams's room (light: day / evening / night / autumn / sunset) ================= */
export type Light = 'day' | 'evening' | 'night' | 'autumn' | 'sunset';
const SKY: Record<Light, [string, string]> = {day: ['#bfe0f2', '#e6f3fa'], evening: ['#f2b27a', '#f7d9a8'], night: ['#16203f', '#2a3560'], autumn: ['#d9cdb4', '#efe6d2'], sunset: ['#e98a6a', '#f6c98e']};
export const Room: React.FC<{light: Light; wall?: string}> = ({light, wall = '#e8d5e0'}) => {
	const [a, b] = SKY[light];
	const dark = light === 'night';
	return (<g>
		<rect x={L} y={-400} width={W} height={1800} fill={dark ? '#3a3552' : wall} />
		{Array.from({length: 70}, (_, i) => <circle key={i} cx={L + (i % 14) * 380 + ((i / 14 | 0) % 2) * 190} cy={-200 + (i / 14 | 0) * 300} r={8} fill={dark ? '#47406a' : '#dcc3d2'} />)}
		<rect x={L} y={1395} width={W} height={1600} fill={dark ? '#3a2f3c' : '#c9a27c'} />
		<path d={`M${L},1395 L${L + W},1395`} {...st(4)} />
		{/* window */}
		<defs><linearGradient id={`sky${light}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
		<rect x={700} y={420} width={460} height={540} rx={12} fill={`url(#sky${light})`} {...st(7)} />
		{light === 'night' && <><circle cx={1060} cy={540} r={40} fill="#f3ecd0" /><circle cx={1078} cy={528} r={36} fill={a} /></>}
		{light === 'sunset' && <circle cx={930} cy={860} r={80} fill="#ffd68a" opacity={0.9} />}
		<path d="M930,420 L930,960 M700,690 L1160,690" stroke="#8a6a52" strokeWidth={10} />
		<path d="M680,400 Q760,690 690,980 L640,980 L640,400Z M1180,400 Q1100,690 1170,980 L1220,980 L1220,400Z" fill="#c26b86" {...st(3)} />
		{/* shelf + poster + desk */}
		<rect x={-380} y={560} width={300} height={380} rx={10} fill="#fff6ea" {...st(5)} /><circle cx={-230} cy={700} r={70} fill="#f2c230" /><path d="M-330,880 L-130,880" stroke="#c26b86" strokeWidth={14} />
		<rect x={1480} y={1080} width={520} height={40} rx={8} fill="#a0734e" {...st(4)} /><rect x={1500} y={1120} width={30} height={280} fill="#8a5a3c" {...st(3)} /><rect x={1950} y={1120} width={30} height={280} fill="#8a5a3c" {...st(3)} />
		<rect x={1560} y={1000} width={150} height={80} rx={4} fill="#5e8fb8" {...st(3)} /><rect x={1760} y={1030} width={160} height={50} rx={4} fill="#efe3cc" {...st(3)} />
		{/* bed (behind) */}
		<rect x={-120} y={1020} width={90} height={430} rx={20} fill="#8a5a3c" {...st(5)} />
		<rect x={-80} y={1210} width={720} height={170} rx={30} fill="#f6efe6" {...st(4)} />
		<rect x={-60} y={1160} width={210} height={110} rx={40} fill="#fff" {...st(4)} />
		{dark && <rect x={L} y={-400} width={W} height={3400} fill="#0b1030" opacity={0.2} />}
		{light === 'sunset' && <rect x={L} y={-400} width={W} height={3400} fill="#f08a4b" opacity={0.08} />}
	</g>);
};
export const BedFront: React.FC = () => (<g>
	<rect x={-90} y={1330} width={760} height={150} rx={24} fill="#c26b86" {...st(5)} />
	<path d="M-60,1380 Q290,1350 640,1380" fill="none" stroke="#a5566f" strokeWidth={8} />
</g>);

/* ================= apartment building (cousin, old neighbours) ================= */
export const Building: React.FC<{f: number}> = ({f}) => (<g>
	<rect x={L} y={-400} width={W} height={2000} fill="#cfe8f6" />
	{[[-500, 200], [1400, 260], [2600, 180]].map(([x, y], i) => <g key={i} transform={`translate(${x + (f * 0.15) % 40},${y})`}><ellipse cx={0} cy={0} rx={110} ry={42} fill="#fff" /><ellipse cx={60} cy={-24} rx={70} ry={40} fill="#fff" /></g>)}
	<rect x={-300} y={-100} width={1700} height={1600} fill="#e3cdb0" {...st(6)} />
	{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => {
		const x = -200 + c * 540, y = 0 + r * 380;
		return <g key={`${r}${c}`}><rect x={x} y={y} width={420} height={250} rx={8} fill="#a9cfe4" {...st(4)} /><path d={`M${x + 210},${y} L${x + 210},${y + 250}`} stroke="#8a6a52" strokeWidth={6} />
			{r > 0 && <><rect x={x - 20} y={y + 250} width={460} height={24} fill="#b98a5e" {...st(4)} />{Array.from({length: 10}, (_, i) => <path key={i} d={`M${x - 10 + i * 46},${y + 160} L${x - 10 + i * 46},${y + 250}`} stroke="#6b5444" strokeWidth={6} />)}<path d={`M${x - 20},${y + 160} L${x + 440},${y + 160}`} stroke="#6b5444" strokeWidth={8} /></>}
		</g>;
	}))}
	<rect x={480} y={1220} width={260} height={280} fill="#5a4236" {...st(5)} />
	<rect x={L} y={1500} width={W} height={170} fill="#d8cdbd" />
	<rect x={L} y={1670} width={W} height={800} fill="#6f7277" />
	<Tree x={-700} /><Tree x={1800} /><Tree x={2500} />
</g>);
/* balcony railing to draw over a person standing on a balcony (row r, column c of the building) */
export const Rail: React.FC<{r: number; c: number}> = ({r, c}) => {
	const x = -200 + c * 540, y = r * 380;
	return (<g><rect x={x - 20} y={y + 250} width={460} height={24} fill="#b98a5e" {...st(4)} />{Array.from({length: 10}, (_, i) => <path key={i} d={`M${x - 10 + i * 46},${y + 160} L${x - 10 + i * 46},${y + 250}`} stroke="#6b5444" strokeWidth={6} />)}<path d={`M${x - 20},${y + 160} L${x + 440},${y + 160}`} stroke="#6b5444" strokeWidth={8} /><rect x={x - 20} y={y + 160} width={460} height={90} fill="#e3cdb0" opacity={0.25} /></g>);
};
