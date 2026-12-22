// Painted environments (static layers), rendered once at 2× into assets/backgrounds/*.jpg|png.
// World space for every set: 1920 × 1080. Animated elements (smoke, birds, curtain, door, broom,
// tannour glow, table, dough) are drawn per frame in src/scenes/props.js.
const { f, lerp, mkRng, smooth } = require('../lib/util');
const { P } = require('../lib/defs');

const paintDefs = `
  <filter id="paint" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="7" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="2" result="m"/>
    <feColorMatrix in="m" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0 0.32  0 0 0 0.42 -0.1" result="mo"/>
    <feComposite in="mo" in2="d" operator="in" result="mo2"/>
    <feBlend in="mo2" in2="d" mode="multiply"/>
  </filter>
  <filter id="paper" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="9" result="g"/>
    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 -1.6 1.05"/>
  </filter>
  <pattern id="kilim" width="120" height="60" patternUnits="userSpaceOnUse">
    <rect width="120" height="60" fill="#8F3A48"/>
    <path d="M0,30 L30,6 L60,30 L30,54 Z M60,30 L90,6 L120,30 L90,54 Z" fill="#B87048"/>
    <path d="M15,30 L30,18 L45,30 L30,42 Z M75,30 L90,18 L105,30 L90,42 Z" fill="#F5E5CA"/>
    <path d="M26,30 L30,26 L34,30 L30,34 Z M86,30 L90,26 L94,30 L90,34 Z" fill="#25364E"/>
  </pattern>
  <pattern id="woodGrain" width="400" height="60" patternUnits="userSpaceOnUse">
    <rect width="400" height="60" fill="${P.wood}"/>
    <path d="M0,10 C100,6 200,14 400,9 M0,24 C120,28 260,20 400,25 M0,40 C90,36 220,44 400,38 M0,52 C140,55 280,49 400,53" stroke="${P.woodDeep}" stroke-width="2" fill="none" opacity="0.5"/>
    <path d="M0,17 C150,15 250,20 400,16 M0,33 C100,31 300,35 400,32" stroke="${P.woodLight}" stroke-width="1.5" fill="none" opacity="0.5"/>
    <ellipse cx="260" cy="30" rx="14" ry="5" fill="none" stroke="${P.woodDeep}" stroke-width="1.5" opacity="0.6"/>
  </pattern>`;

const g = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

/* ------------------------------------------------------------ shared pieces */
function stoneHouse(x, y, w, h, seed, opt = {}) {
  // x,y = bottom-left of front face
  const r = mkRng(seed);
  const tones = ['#d8c19c', '#cfb38a', '#dcc8a6', '#c8a97e', '#e0ceaa'];
  const c = opt.color || tones[Math.floor(r() * tones.length)];
  const side = Math.max(16, w * 0.28), depth = side * 0.5;
  let s = '';
  // side face (to the left, receding)
  s += `<path d="M${x},${y} L${x - side},${y - depth} L${x - side},${y - h - depth} L${x},${y - h} Z" fill="${shade(c, -0.22)}"/>`;
  // front
  s += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/>`;
  // stone courses
  let st = '';
  for (let yy = y - h + 10; yy < y; yy += 12 + r() * 4) {
    let xx = x + r() * 10;
    while (xx < x + w - 6) { const sw = 14 + r() * 22; st += `<rect x="${f(xx)}" y="${f(yy)}" width="${f(Math.min(sw, x + w - xx - 2))}" height="${f(9 + r() * 3)}" rx="3" fill="${shade(c, (r() - 0.5) * 0.16)}" stroke="${shade(c, -0.28)}" stroke-width="0.7" opacity="0.9"/>`; xx += sw + 2; }
  }
  s += st;
  // roof slab + protruding beams
  s += `<path d="M${x - side - 4},${y - h - depth - 2} L${x - 4},${y - h - 2} L${x + w + 6},${y - h - 2} L${x + w + 6},${y - h - 10} L${x - 4},${y - h - 10} L${x - side - 4},${y - h - depth - 10} Z" fill="#8a6a4a"/>`;
  s += `<path d="M${x - side - 4},${y - h - depth - 10} L${x - 4},${y - h - 10} L${x + w + 6},${y - h - 10} L${x + w - side + 6},${y - h - depth - 10} Z" fill="#a8885e"/>`;
  for (let bx = x + 8; bx < x + w; bx += 22) s += `<rect x="${bx}" y="${y - h - 1}" width="6" height="7" fill="#5a3a20"/>`;
  // windows & door
  const nWin = Math.max(1, Math.floor(w / 70));
  for (let i = 0; i < nWin; i++) {
    const wx = x + (w / (nWin + 1)) * (i + 1) - 9, wy = y - h + h * 0.28;
    s += `<rect x="${f(wx - 3)}" y="${f(wy - 3)}" width="24" height="${f(h * 0.22 + 6)}" fill="#6a4628"/><rect x="${f(wx)}" y="${f(wy)}" width="18" height="${f(h * 0.22)}" fill="#2a2018"/>`;
  }
  if (opt.door !== false && w > 60) {
    const dx = x + w * (0.15 + r() * 0.5), dh = Math.min(h * 0.45, 44);
    s += `<path d="M${f(dx)},${y} L${f(dx)},${f(y - dh + 8)} Q${f(dx + 13)},${f(y - dh - 4)} ${f(dx + 26)},${f(y - dh + 8)} L${f(dx + 26)},${y} Z" fill="#5c3a22" stroke="#3a2412" stroke-width="1.4"/>`;
  }
  // soft light on front, shadow under roof
  s += `<rect x="${x}" y="${y - h}" width="${w}" height="8" fill="#000" opacity="0.18"/>`;
  return s;
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g2 = (n >> 8) & 255, b = n & 255;
  const t = k < 0 ? 0 : 255, a = Math.abs(k);
  r = Math.round(r + (t - r) * a); g2 = Math.round(g2 + (t - g2) * a); b = Math.round(b + (t - b) * a);
  return '#' + ((1 << 24) + (r << 16) + (g2 << 8) + b).toString(16).slice(1);
}
function poplar(x, y, h, c = '#4f6a44') {
  return `<path d="M${x},${y} C${x - h * 0.13},${y - h * 0.3} ${x - h * 0.1},${y - h * 0.8} ${x},${y - h} C${x + h * 0.1},${y - h * 0.8} ${x + h * 0.13},${y - h * 0.3} ${x},${y} Z" fill="${c}"/><path d="M${x},${y} C${x + h * 0.08},${y - h * 0.3} ${x + h * 0.06},${y - h * 0.75} ${x},${y - h}" fill="${shade(c, -0.25)}" opacity="0.6"/><rect x="${x - 2}" y="${y - 6}" width="4" height="10" fill="#4a3020"/>`;
}
function roundTree(x, y, r, c = '#5d7a48') {
  return `<rect x="${x - 4}" y="${y - r * 0.6}" width="8" height="${r * 0.7}" fill="#5a3a22"/>
    <circle cx="${x}" cy="${y - r}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.5}" cy="${y - r * 0.8}" r="${r * 0.7}" fill="${shade(c, -0.1)}"/><circle cx="${x + r * 0.4}" cy="${y - r * 1.3}" r="${r * 0.6}" fill="${shade(c, 0.12)}"/>`;
}

/* ------------------------------------------------------------ VILLAGE (wide) */
function village() {
  const r = mkRng(21);
  let s = `<defs>${g('vSky', '#9ec2d6', '#f7e2bf')}${g('vM1', '#8297ad', '#b3bfc6')}${g('vM2', '#5f7b70', '#89a088')}${g('vHill', '#86a062', '#a8a066')}${g('vGround', '#b79b6e', '#8d7350')}</defs>`;
  s += `<rect width="1920" height="1080" fill="url(#vSky)"/>`;
  s += `<circle cx="1520" cy="170" r="200" fill="#fff2cf" opacity="0.4" filter="url(#blur30)"/><circle cx="1520" cy="170" r="46" fill="#fff8e4" opacity="0.95" filter="url(#blur4)"/>`;
  for (let i = 0; i < 6; i++) { const cx = 100 + r() * 1700, cy = 70 + r() * 160; s += `<g opacity="0.8" filter="url(#blur8)"><ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(90 + r() * 90)}" ry="${f(16 + r() * 10)}" fill="#fffaf0"/><ellipse cx="${f(cx + 50)}" cy="${f(cy - 14)}" rx="${f(60 + r() * 40)}" ry="18" fill="#fffaf0"/></g>`; }
  // Zagros-like ranges: far snowy peaks, mid blue-green, near green hills
  const peaks = (pts) => 'M' + pts.map((p) => p.join(',')).join(' L') + ' Z';
  const far = [[-50, 1080], [-50, 420], [120, 330], [260, 380], [420, 250], [560, 340], [700, 300], [860, 380], [1000, 270], [1180, 220], [1320, 330], [1460, 290], [1620, 360], [1780, 280], [1970, 350], [1970, 1080]];
  s += `<path d="${peaks(far)}" fill="url(#vM1)"/>`;
  [[420, 250], [1000, 270], [1180, 220], [1780, 280]].forEach(([x, y]) => { s += `<path d="M${x - 70},${y + 60} L${x},${y} L${x + 80},${y + 64} L${x + 50},${y + 52} L${x + 20},${y + 70} L${x - 20},${y + 50} Z" fill="#f4f6f4" opacity="0.85"/>`; });
  const mid = [[-50, 1080], [-50, 520], [200, 440], [380, 500], [600, 420], [820, 490], [1040, 430], [1300, 470], [1560, 410], [1760, 470], [1970, 440], [1970, 1080]];
  s += `<path d="${peaks(mid)}" fill="url(#vM2)" filter="url(#blur1)"/>`;
  s += `<rect width="1920" height="1080" fill="#e8eef0" opacity="0.12"/>`;
  // the village hill: rises to the right
  const hill = `M-50,1080 L-50,700 C200,660 420,640 640,600 C860,560 1060,500 1260,470 C1460,450 1700,480 1970,520 L1970,1080 Z`;
  s += `<path d="${hill}" fill="url(#vHill)"/>`;
  const hillY = (x) => { const k = (x + 50) / 2020; return 700 - 240 * Math.sin(Math.min(1, k * 1.45) * Math.PI / 2) + Math.max(0, k - 0.69) * 160; };
  // orchards & fields texture
  for (let i = 0; i < 70; i++) { const x = r() * 1920, y = hillY(x) + 20 + r() * 260; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(40 + r() * 80)}" ry="${f(8 + r() * 10)}" fill="${['#94ac6a', '#7d9858', '#a8a86c'][Math.floor(r() * 3)]}" opacity="0.5"/>`; }
  // houses on contour rows following the slope, back (top) to front
  const rows = 6;
  for (let ri = 0; ri < rows; ri++) {
    const k = 0.5 + ri * 0.1, items = [];
    let x = 420 + ri * -40 + r() * 60;
    while (x < 1880) {
      const y = hillY(x) + 18 + ri * 44 + r() * 8;
      const w = (54 + r() * 50) * k, h = (40 + r() * 22) * k;
      const hx = x; if (!(ri >= 4 && x > 800 && x < 1150) && r() < 0.86) items.push(() => { const x = hx; let o = ''; if (r() < 0.3) o += poplar(x - 8, y, (60 + r() * 50) * k); o += stoneHouse(x, y, w, h, Math.floor(r() * 1e6)); if (r() < 0.35) o += roundTree(x + w + 12 * k, y + 4, 16 * k, ['#5d7a48', '#6b8550', '#56703f'][Math.floor(r() * 3)]); return o; });
      x += w + (14 + r() * 50) * k;
    }
    items.forEach((fn) => { s += fn(); });
  }
  // left side: orchard trees instead of houses
  for (let i = 0; i < 26; i++) { const x = r() * 520, y = hillY(x) + 40 + r() * 220; s += r() < 0.4 ? poplar(x, y, 70 + r() * 80, '#4f6a44') : roundTree(x, y, 18 + r() * 20, ['#5d7a48', '#6b8550', '#4f6a3e'][Math.floor(r() * 3)]); }
  // the street climbing into the village
  s += `<path d="M700,1080 C760,1000 860,940 900,880 C920,850 960,840 1000,880 C1040,940 1160,1000 1240,1080 Z" fill="url(#vGround)"/>`;
  for (let i = 0; i < 160; i++) { const t = r(), y = 880 + t * 200, half = lerp(40, 270, t), x = 970 + (r() - 0.5) * 2 * half; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(4 + t * 10)}" ry="${f(2 + t * 5)}" fill="#7d6444" opacity="0.5"/>`; }
  // our house (right of the street) and a neighbour house on the left
  s += stoneHouse(1240, 990, 300, 190, 77, { color: '#dcc6a0' });
  s += `<rect x="1330" y="855" width="70" height="66" fill="#6a4628"/><rect x="1336" y="861" width="58" height="54" fill="#f0c070" opacity="0.65"/>`;
  s += stoneHouse(430, 1000, 280, 170, 91);
  s += roundTree(1650, 1010, 70, '#5a7646') + roundTree(240, 1040, 80, '#58733f') + poplar(1780, 1060, 260, '#4c6640');
  s += `<rect width="1920" height="1080" fill="#ffd9a0" opacity="0.1"/>`;
  return `<g filter="url(#paint)">${s}</g>`;
}

/* ------------------------------------------------------------ STREET facade (PNG with window hole) */
const WIN = { x: 1110, y: 300, w: 400, h: 400 }; // window opening in the facade
function streetFacade() {
  const r = mkRng(33);
  let s = `<defs>${g('sSky', '#b4cfdc', '#f4e0bd')}${g('sCob', '#a88a62', '#7c6444')}</defs>`;
  s += `<rect width="1920" height="1080" fill="url(#sSky)"/>`;
  s += `<path d="M-20,520 L200,330 L380,450 L560,300 L760,470 L900,420 L900,1080 L-20,1080 Z" fill="#8ea2a8" filter="url(#blur2)"/>`;
  s += `<path d="M-20,600 C200,520 500,560 900,520 L900,1080 L-20,1080 Z" fill="#7d9468"/>`;
  // receding houses on the left of the street
  s += stoneHouse(40, 760, 220, 200, 5) + stoneHouse(300, 700, 160, 150, 6) + stoneHouse(500, 650, 120, 110, 8) + stoneHouse(660, 620, 90, 80, 12);
  s += poplar(270, 720, 220) + roundTree(470, 660, 40) + poplar(640, 630, 150, '#56704a');
  // cobbled street
  s += `<path d="M-20,1080 L-20,820 C300,760 600,680 900,600 L900,1080 Z" fill="url(#sCob)"/>`;
  for (let i = 0; i < 420; i++) { const x = r() * 900, yMin = lerp(820, 600, x / 900), y = yMin + r() * (1080 - yMin), k = (y - 600) / 480; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(5 + k * 16)}" ry="${f(3 + k * 8)}" fill="${['#8c7250', '#9c8260', '#6e573a'][Math.floor(r() * 3)]}" stroke="#5a4630" stroke-width="0.8" opacity="0.85"/>`; }
  // facade of the mother's house (right 60%)
  const fx = 880;
  let wall = `<rect x="${fx}" y="0" width="${1920 - fx}" height="1080" fill="#d9c29c"/>`;
  for (let yy = 0; yy < 1080; yy += 48 + r() * 10) {
    let xx = fx - r() * 40;
    while (xx < 1920) { const sw = 70 + r() * 90; wall += `<rect x="${f(xx)}" y="${f(yy)}" width="${f(sw)}" height="${f(44 + r() * 8)}" rx="8" fill="${shade('#d6bd94', (r() - 0.5) * 0.2)}" stroke="#a8906a" stroke-width="2"/>`; xx += sw + 4; }
  }
  s += wall;
  s += `<rect x="${fx}" y="0" width="40" height="1080" fill="#000" opacity="0.15"/>`;
  s += `<rect x="${fx}" y="980" width="${1920 - fx}" height="100" fill="#7c6444"/>`;
  // window: stone lintel, wooden frame, open shutters, sill with flowers
  const { x, y, w, h } = WIN;
  s += `<rect x="${x - 50}" y="${y - 60}" width="${w + 100}" height="48" rx="6" fill="#c9ad82" stroke="#93795a" stroke-width="3"/>`;
  s += `<rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${h + 44}" fill="#7a4e2c" stroke="#4a2c14" stroke-width="4"/>`;
  s += `<rect x="${x - 190}" y="${y - 10}" width="160" height="${h + 20}" fill="#6f8a7a" stroke="#3f5246" stroke-width="4"/>${[0, 1, 2, 3].map((i) => `<rect x="${x - 176}" y="${y + 10 + i * (h / 4)}" width="132" height="${h / 4 - 22}" fill="none" stroke="#4f6658" stroke-width="3"/>`).join('')}`;
  s += `<rect x="${x + w + 30}" y="${y - 10}" width="160" height="${h + 20}" fill="#6f8a7a" stroke="#3f5246" stroke-width="4"/>${[0, 1, 2, 3].map((i) => `<rect x="${x + w + 44}" y="${y + 10 + i * (h / 4)}" width="132" height="${h / 4 - 22}" fill="none" stroke="#4f6658" stroke-width="3"/>`).join('')}`;
  s += `<rect x="${x - 60}" y="${y + h + 14}" width="${w + 120}" height="36" rx="4" fill="#c4a67a" stroke="#8a7050" stroke-width="3"/>`;
  // pot of red geraniums on the sill (drawn outside the window mask)
  let pot = '';
  pot += `<path d="M${x + w - 120},${y + h + 14} L${x + w - 110},${y + h - 40} L${x + w - 30},${y + h - 40} L${x + w - 20},${y + h + 14} Z" fill="#B87048" stroke="#7a4426" stroke-width="3"/>`;
  for (let i = 0; i < 14; i++) { const cx = x + w - 120 + r() * 100, cy = y + h - 60 - r() * 50; pot += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(10 + r() * 8)}" fill="${r() < 0.55 ? '#5c7a44' : '#c8434a'}"/>`; }
  // vine down the wall
  let vine = ''; for (let i = 0; i < 40; i++) { const vy = r() * 1000, vx = 1720 + Math.sin(vy / 80) * 40 + r() * 30; vine += `<ellipse cx="${f(vx)}" cy="${f(vy)}" rx="16" ry="9" transform="rotate(${f(r() * 180)} ${f(vx)} ${f(vy)})" fill="${r() < 0.5 ? '#56763f' : '#6b8a4c'}"/>`; }
  s += `<path d="M1740,0 C1700,200 1780,400 1730,600 C1700,800 1760,900 1740,1080" stroke="#5a3e24" stroke-width="6" fill="none"/>${vine}`;
  const hole = `M${x},${y} h${w} v${h} h${-w} Z`;
  return { svg: `<mask id="winMask"><rect width="1920" height="1080" fill="#fff"/><path d="${hole}" fill="#000"/></mask><g mask="url(#winMask)"><g filter="url(#paint)">${s}</g></g><g filter="url(#paint)">${pot}</g>`, WIN };
}

/* ------------------------------------------------------------ KITCHEN */
// layout constants shared with props.js
const K = {
  floorY: 860, door: { x: 60, y: 250, w: 220, h: 610 }, win: { x: 380, y: 210, w: 300, h: 300 },
  shelf: { x: 760, y: 330, w: 420 }, tannour: { x: 1620, y: 860, r: 190 }, broom: { x: 1330, y: 860 },
  table: { x0: 560, x1: 1360, yBack: 500, yFront: 572, legY: 930 },
};
function kitchen() {
  const r = mkRng(44);
  let s = `<defs>${g('kWall', '#e8d3ad', '#d2b688')}${g('kFloor', '#a48058', '#7a5c3c')}${g('kBeam', '#6a4528', '#4a2e18')}
    <radialGradient id="kSun" cx="0.3" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff0c8" stop-opacity="0.65"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect width="1920" height="1080" fill="url(#kWall)"/>`;
  // plaster texture + lower stone wainscot
  for (let i = 0; i < 90; i++) s += `<ellipse cx="${f(r() * 1920)}" cy="${f(r() * 760)}" rx="${f(30 + r() * 90)}" ry="${f(14 + r() * 40)}" fill="${r() < 0.5 ? '#c9a878' : '#f2e0bf'}" opacity="0.22"/>`;
  let st = ''; for (let yy = 690; yy < 860; yy += 34) { let xx = -r() * 40; while (xx < 1920) { const sw = 50 + r() * 60; st += `<rect x="${f(xx)}" y="${yy}" width="${f(sw)}" height="31" rx="7" fill="${shade('#c4a57a', (r() - 0.5) * 0.18)}" stroke="#94785a" stroke-width="1.6"/>`; xx += sw + 3; } }
  s += st + `<rect x="0" y="684" width="1920" height="8" fill="#8a6a4a"/>`;
  // ceiling beams
  s += `<rect x="0" y="0" width="1920" height="70" fill="url(#kBeam)"/>`;
  for (let bx = 40; bx < 1920; bx += 240) s += `<rect x="${bx}" y="0" width="56" height="110" fill="url(#kBeam)"/><rect x="${bx}" y="104" width="56" height="8" fill="#000" opacity="0.25"/>`;
  // floor + kilim carpet
  s += `<rect x="0" y="${K.floorY}" width="1920" height="${1080 - K.floorY}" fill="url(#kFloor)"/>`;
  for (let i = 0; i < 14; i++) s += `<path d="M0,${K.floorY + 8 + i * 16} L1920,${K.floorY + 8 + i * 16}" stroke="#5e4428" stroke-width="1" opacity="0.4"/>`;
  s += `<path d="M260,1080 L420,${K.floorY + 40} L1500,${K.floorY + 40} L1660,1080 Z" fill="url(#kilim)" stroke="#5a2230" stroke-width="6"/>`;
  s += `<path d="M300,1070 L440,${K.floorY + 52} L1480,${K.floorY + 52} L1620,1070" fill="none" stroke="#F5E5CA" stroke-width="5" stroke-dasharray="10 8" opacity="0.8"/>`;
  // window (opening; sky + mountains beyond), wooden frame
  const { win } = K;
  s += `<rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" fill="#bcd6e0"/>`;
  s += `<path d="M${win.x},${win.y + 190} L${win.x + 80},${win.y + 120} L${win.x + 160},${win.y + 170} L${win.x + 240},${win.y + 100} L${win.x + win.w},${win.y + 160} L${win.x + win.w},${win.y + win.h} L${win.x},${win.y + win.h} Z" fill="#8aa3a0"/>`;
  s += `<path d="M${win.x},${win.y + 240} C${win.x + 100},${win.y + 215} ${win.x + 200},${win.y + 230} ${win.x + win.w},${win.y + 210} L${win.x + win.w},${win.y + win.h} L${win.x},${win.y + win.h} Z" fill="#7d9468"/>`;
  s += stoneHouse(win.x + 40, win.y + 280, 70, 40, 3) + stoneHouse(win.x + 170, win.y + 270, 60, 34, 4) + poplar(win.x + 140, win.y + 285, 70);
  s += `<rect x="${win.x - 18}" y="${win.y - 18}" width="${win.w + 36}" height="${win.h + 36}" fill="none" stroke="#6a4226" stroke-width="22"/><path d="M${win.x + win.w / 2},${win.y} V${win.y + win.h} M${win.x},${win.y + win.h / 2} H${win.x + win.w}" stroke="#6a4226" stroke-width="10"/>`;
  s += `<rect x="${win.x - 40}" y="${win.y + win.h + 14}" width="${win.w + 80}" height="22" fill="#8a5a36" stroke="#4a2c14" stroke-width="2"/>`;
  // door (frame + dark doorway; leaf drawn per frame)
  const { door } = K;
  s += `<path d="M${door.x - 20},${door.y + door.h} L${door.x - 20},${door.y + 80} Q${door.x + door.w / 2},${door.y - 60} ${door.x + door.w + 20},${door.y + 80} L${door.x + door.w + 20},${door.y + door.h} Z" fill="#7a5232" stroke="#4a2c14" stroke-width="4"/>`;
  s += `<path d="M${door.x},${door.y + door.h} L${door.x},${door.y + 90} Q${door.x + door.w / 2},${door.y - 36} ${door.x + door.w},${door.y + 90} L${door.x + door.w},${door.y + door.h} Z" fill="#2a1a10"/>`;
  // shelf with copper pots, jugs, pottery
  const { shelf } = K;
  s += `<rect x="${shelf.x}" y="${shelf.y}" width="${shelf.w}" height="18" fill="#6e4628" stroke="#3e2412" stroke-width="2"/><path d="M${shelf.x + 30},${shelf.y + 18} l20,40 M${shelf.x + shelf.w - 30},${shelf.y + 18} l-20,40" stroke="#5a3820" stroke-width="8"/>`;
  s += `<rect x="${shelf.x}" y="${shelf.y - 150}" width="${shelf.w}" height="14" fill="#6e4628" stroke="#3e2412" stroke-width="2"/>`;
  const copper = (cx, by, w, h) => `<path d="M${cx - w / 2},${by - h * 0.15} C${cx - w / 2},${by - h} ${cx + w / 2},${by - h} ${cx + w / 2},${by - h * 0.15} Q${cx},${by + 6} ${cx - w / 2},${by - h * 0.15} Z" fill="#b8693a" stroke="#6e3818" stroke-width="2.5"/><ellipse cx="${cx}" cy="${by - h * 0.86}" rx="${w * 0.46}" ry="${h * 0.12}" fill="#8a4824"/><path d="M${cx - w * 0.3},${by - h * 0.7} C${cx - w * 0.32},${by - h * 0.4} ${cx - w * 0.25},${by - h * 0.25} ${cx - w * 0.18},${by - h * 0.2}" stroke="#f0b080" stroke-width="5" fill="none" opacity="0.7"/>`;
  const jug = (cx, by, w, h, c) => `<path d="M${cx - w * 0.2},${by - h} L${cx + w * 0.2},${by - h} C${cx + w * 0.2},${by - h * 0.8} ${cx + w / 2},${by - h * 0.6} ${cx + w / 2},${by - h * 0.3} C${cx + w / 2},${by} ${cx - w / 2},${by} ${cx - w / 2},${by - h * 0.3} C${cx - w / 2},${by - h * 0.6} ${cx - w * 0.2},${by - h * 0.8} ${cx - w * 0.2},${by - h} Z" fill="${c}" stroke="${shade(c, -0.4)}" stroke-width="2.5"/><path d="M${cx - w * 0.36},${by - h * 0.45} l${w * 0.72},0" stroke="#F5E5CA" stroke-width="3" opacity="0.7"/>`;
  s += copper(shelf.x + 70, shelf.y, 90, 80) + jug(shelf.x + 170, shelf.y, 60, 110, '#B87048') + copper(shelf.x + 260, shelf.y, 70, 64) + jug(shelf.x + 350, shelf.y, 50, 90, '#9a5a3a');
  s += jug(shelf.x + 60, shelf.y - 150, 44, 80, '#c28050') + copper(shelf.x + 150, shelf.y - 150, 60, 50) + `<rect x="${shelf.x + 210}" y="${shelf.y - 230}" width="120" height="80" rx="6" fill="#d9c094" stroke="#8a7050" stroke-width="2"/>` + jug(shelf.x + 380, shelf.y - 150, 40, 70, '#7a4a30');
  // hanging copper pans & dried herbs
  s += `<path d="M${shelf.x + 450},120 l0,120" stroke="#3a2412" stroke-width="3"/><circle cx="${shelf.x + 450}" cy="290" r="50" fill="#b8693a" stroke="#6e3818" stroke-width="3"/><circle cx="${shelf.x + 450}" cy="290" r="34" fill="#9a5430"/>`;
  for (let i = 0; i < 3; i++) s += `<path d="M${330 + i * 0},${130} l0,${40}" stroke="#3a2412" stroke-width="2"/>`;
  // wall details: string of dried red peppers, round copper tray, woven wall plate, niche with oil lamp
  let chili = `<path d="M1300,120 C1296,220 1304,320 1300,420" stroke="#6a4a2a" stroke-width="3" fill="none"/>`;
  for (let i = 0; i < 16; i++) { const yy = 140 + i * 17, xx = 1300 + (i % 2 ? 10 : -10); chili += `<path d="M1300,${yy} C${xx},${yy + 6} ${xx + (i % 2 ? 6 : -6)},${yy + 22} ${xx + (i % 2 ? 2 : -2)},${yy + 30}" stroke="#b8342a" stroke-width="9" fill="none" stroke-linecap="round"/>`; }
  s += chili;
  s += `<circle cx="1480" cy="300" r="86" fill="#c8843e" stroke="#7a4a1e" stroke-width="5"/><circle cx="1480" cy="300" r="66" fill="none" stroke="#e8b070" stroke-width="3" stroke-dasharray="8 6"/><circle cx="1480" cy="300" r="30" fill="none" stroke="#7a4a1e" stroke-width="3"/>`;
  s += `<circle cx="1180" cy="520" r="62" fill="#d9b66b" stroke="#8a6a32" stroke-width="4"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="1180" cy="520" r="${12 + i * 10}" fill="none" stroke="${i % 2 ? '#8F3A48' : '#8a6a32'}" stroke-width="4"/>`).join('')}`;
  s += `<path d="M880,640 L880,520 Q940,470 1000,520 L1000,640 Z" fill="#b89a70" stroke="#8a6a4a" stroke-width="4"/><path d="M920,640 l0,-30 l40,0 l0,30 Z" fill="#9a5a30"/><path d="M940,606 c-6,-10 0,-20 4,-26 c2,8 6,14 0,26 Z" fill="#ffcf60"/>
    <circle cx="942" cy="596" r="26" fill="#ffd27a" opacity="0.35" filter="url(#blur8)"/>`;
  // tannour: clay dome oven in the corner
  const { tannour: T } = K;
  s += `<ellipse cx="${T.x}" cy="${T.y + 4}" rx="${T.r + 30}" ry="34" fill="#3a2412" opacity="0.35" filter="url(#blur8)"/>`;
  s += `<path d="M${T.x - T.r},${T.y} C${T.x - T.r},${T.y - T.r * 1.5} ${T.x + T.r},${T.y - T.r * 1.5} ${T.x + T.r},${T.y} Z" fill="#b5805a" stroke="#6e4428" stroke-width="4"/>`;
  s += `<path d="M${T.x - T.r + 30},${T.y - 20} C${T.x - T.r + 20},${T.y - T.r * 1.1} ${T.x},${T.y - T.r * 1.25} ${T.x + 40},${T.y - T.r * 1.1}" stroke="#d9a47a" stroke-width="16" fill="none" opacity="0.5" filter="url(#blur4)"/>`;
  for (let i = 0; i < 40; i++) { const a = r() * Math.PI, rr = r() * T.r * 0.95; s += `<ellipse cx="${f(T.x + Math.cos(a) * rr)}" cy="${f(T.y - Math.sin(a) * rr * 1.1)}" rx="${f(6 + r() * 10)}" ry="${f(3 + r() * 5)}" fill="#8e5e3c" opacity="0.4"/>`; }
  s += `<ellipse cx="${T.x}" cy="${T.y - T.r * 1.08}" rx="62" ry="18" fill="#2a1408" stroke="#6e4428" stroke-width="5"/>`;
  s += `<path d="M${T.x - 60},${T.y} L${T.x - 60},${T.y - 70} Q${T.x},${T.y - 110} ${T.x + 60},${T.y - 70} L${T.x + 60},${T.y} Z" fill="#2a1408" stroke="#6e4428" stroke-width="4"/>`;
  // soot on wall above
  s += `<ellipse cx="${T.x}" cy="${T.y - T.r * 1.9}" rx="120" ry="160" fill="#3a2a1a" opacity="0.18" filter="url(#blur30)"/>`;
  // woven basket + water jar on floor, stool
  s += `<path d="M1440,${K.floorY + 20} C1440,${K.floorY - 60} 1540,${K.floorY - 60} 1540,${K.floorY + 20} Z" fill="#c49a5a" stroke="#7a5a2a" stroke-width="3"/>${[0, 1, 2, 3].map((i) => `<path d="M1444,${K.floorY - 4 - i * 14} L1536,${K.floorY - 4 - i * 14}" stroke="#8a6a32" stroke-width="2.5"/>`).join('')}`;
  s += `<path d="M330,${K.floorY + 10} C300,${K.floorY - 60} 320,${K.floorY - 130} 360,${K.floorY - 150} L380,${K.floorY - 150} C420,${K.floorY - 130} 440,${K.floorY - 60} 410,${K.floorY + 10} Z" fill="#a8603a" stroke="#6a3a1e" stroke-width="3"/>`;
  // warm window light on the wall
  s += `<path d="M${win.x},${win.y} L${win.x + win.w},${win.y} L${win.x + win.w + 700},${K.floorY + 120} L${win.x + 120},${K.floorY + 120} Z" fill="url(#kSun)" opacity="0.55"/>`;
  s += `<rect width="1920" height="1080" fill="#ffcf90" opacity="0.07"/>`;
  return `<g filter="url(#paint)">${s}</g>`;
}

/* ------------------------------------------------------------ INTRO: grandmother's table */
function introTable() {
  const r = mkRng(55);
  let s = `<defs>${g('iWall', '#3a2418', '#20140c')}${g('iTab', '#6e4426', '#3e2412')}</defs>`;
  s += `<rect width="1920" height="1080" fill="url(#iWall)"/>`;
  s += `<circle cx="1500" cy="420" r="520" fill="url(#lanternGlow)" opacity="0.55"/>`;
  s += `<path d="M0,640 L1920,600 L1920,1080 L0,1080 Z" fill="url(#iTab)"/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M0,${660 + i * 28} C600,${650 + i * 28} 1300,${640 + i * 27} 1920,${630 + i * 28}" stroke="#2a180c" stroke-width="2" fill="none" opacity="0.45"/>`;
  // embroidered cloth under the book
  s += `<path d="M420,1080 L560,700 L1360,690 L1500,1080 Z" fill="#8F3A48" opacity="0.9"/><path d="M450,1080 L580,712 L1340,702 L1470,1080" fill="none" stroke="#D9B66B" stroke-width="6" stroke-dasharray="14 10"/>`;
  // lantern (static body; flame animated per frame)
  const lx = 1500, ly = 640;
  s += `<ellipse cx="${lx}" cy="${ly + 6}" rx="120" ry="22" fill="#000" opacity="0.4" filter="url(#blur8)"/>`;
  s += `<rect x="${lx - 70}" y="${ly - 24}" width="140" height="26" rx="6" fill="#8a6a3a" stroke="#3e2a12" stroke-width="3"/>`;
  s += `<path d="M${lx - 56},${ly - 24} L${lx - 50},${ly - 230} L${lx + 50},${ly - 230} L${lx + 56},${ly - 24} Z" fill="#ffd690" opacity="0.28" stroke="#7a5a2a" stroke-width="4"/>`;
  s += `<path d="M${lx - 58},${ly - 230} L${lx + 58},${ly - 230} L${lx + 30},${ly - 290} L${lx - 30},${ly - 290} Z" fill="#8a6a3a" stroke="#3e2a12" stroke-width="3"/><path d="M${lx - 24},${ly - 290} C${lx - 24},${ly - 340} ${lx + 24},${ly - 340} ${lx + 24},${ly - 290}" stroke="#5a4020" stroke-width="7" fill="none"/>`;
  s += `<path d="M${lx - 50},${ly - 24} L${lx - 50},${ly - 230} M${lx + 50},${ly - 24} L${lx + 50},${ly - 230}" stroke="#5a4020" stroke-width="7"/>`;
  // prayer beads & a small tea glass for warmth
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; s += `<circle cx="${f(360 + Math.cos(a) * 60)}" cy="${f(860 + Math.sin(a) * 22)}" r="7" fill="#8a3a2a" stroke="#4a1a10" stroke-width="1.5"/>`; }
  s += `<path d="M300,760 L312,690 L352,690 L364,760 Z" fill="#c98a3a" opacity="0.7" stroke="#e8d0a0" stroke-width="2"/><ellipse cx="332" cy="764" rx="44" ry="10" fill="#d9b66b"/>`;
  return `<g filter="url(#paint)">${s}</g>`;
}

module.exports = { paintDefs, village, streetFacade, kitchen, introTable, stoneHouse, poplar, roundTree, shade, K, WIN };
