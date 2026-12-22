// Character + environment reference sheets -> deliverables/
const path = require('path'), fs = require('fs');
const { openPage, setFrame, wrap, setExtraDefs, ROOT } = require('../src/engine');
setExtraDefs(() => require('../src/environments/backgrounds').paintDefs);
const K = require('../src/scenes/kit');
const { mother, neighbor } = require('../src/characters/villager');
const kid = require('../src/characters/kid');
const PR = require('../src/scenes/props');
const OUT = path.join(ROOT, 'deliverables'); fs.mkdirSync(OUT, { recursive: true });
const paper = `<rect width="1920" height="1080" fill="#F5E5CA"/>`;
const sw = (x, y, c, n) => `<rect x="${x}" y="${y}" width="70" height="40" rx="6" fill="${c}" stroke="#5a3a20"/>${K.text(n, x + 35, y + 64, 18, { fill: '#5a3a20' })}`;
const sheets = {
  characters_women: () => {
    let s = paper + K.text('أم نيسكو والجارة — مرجع الشخصيات', 960, 80, 52, { fill: '#8F3A48' });
    [[-0.45, 0], [0, 0.6], [0.5, 0]].forEach(([turn, sm], i) => { s += mother.draw({ x: 260 + i * 260, y: 980, s: 0.42, turn, smile: sm, look: [turn, 0] }); });
    [[-0.45, 0], [0, 0.3], [0.5, 0]].forEach(([turn, sm], i) => { s += neighbor.draw({ x: 1140 + i * 260, y: 980, s: 0.42, turn, smile: sm, look: [turn, 0], worry: i === 2 ? 0.8 : 0, brow: i === 2 ? 0.8 : 0 }); });
    s += K.text('أم نيسكو (٣٥ سنة) — وشاح كريمي، ثوب عنابي بتطريز ذهبي، مريلة كريمية', 520, 160, 24, { fill: '#5a3a20' });
    s += K.text('الجارة (٤٥ سنة) — وجه مستدير، ثوب أخضر داكن، وشاح بني (متوترة، ليست ساحرة)', 1400, 160, 24, { fill: '#5a3a20' });
    return s;
  },
  characters_kids: () => {
    let s = paper + K.text('نيسكو والأطفال السحريون', 960, 80, 52, { fill: '#8F3A48' });
    const st = ['nisko', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'];
    st.forEach((k, i) => { s += kid.draw({ x: 180 + i * 225, y: 700, s: k === 'nisko' ? 0.9 : 1.2, smile: 0.6 }, k, 'R' + i); s += K.text(k === 'nisko' ? 'نيسكو' : k, 180 + i * 225, 760, 26, { fill: '#5a3a20' }); });
    s += K.text('نيسكو: أصغر الجميع (بحجم حبة العدس ٥–٧ ملم) — قميص كريمي، صدرية عنابية، سروال بني، حافي القدمين، عينان بنيتان كبيرتان، شعر قصير داكن', 960, 860, 26, { fill: '#5a3a20' });
    s += K.text('مقياس الطاولة: كرة العجين قطرها ≈ ١٫٥ سم — الطفل السحري أصغر منها بقليل، ونيسكو نصف حجمهم', 960, 910, 24, { fill: '#5a3a20' });
    return s;
  },
  palette: () => {
    let s = paper + K.text('لوحة الألوان', 960, 120, 56, { fill: '#8F3A48' });
    [['#F5E5CA', 'cream'], ['#B87048', 'terracotta'], ['#48664A', 'forest'], ['#D9B66B', 'gold'], ['#8F3A48', 'burgundy'], ['#79543A', 'brown'], ['#25364E', 'midnight']].forEach(([c, n], i) => {
      s += `<rect x="${200 + i * 230}" y="300" width="190" height="300" rx="16" fill="${c}" stroke="#5a3a20" stroke-width="3"/>` + K.text(n, 295 + i * 230, 660, 30, { fill: '#5a3a20' }) + K.text(c, 295 + i * 230, 700, 24, { fill: '#5a3a20' });
    });
    return s;
  },
};
(async () => {
  const { browser, page } = await openPage(1);
  for (const [n, fn] of Object.entries(sheets)) { await setFrame(page, wrap(fn())); await page.screenshot({ path: path.join(OUT, `ref_${n}.png`) }); }
  for (const b of ['village.jpg', 'kitchen.jpg', 'intro.jpg']) {
    await setFrame(page, wrap(K.bg(b) + (b === 'kitchen.jpg' ? PR.broom(1330, 860, -8, 0.95) + PR.table(0, { balls: PR.BALLS.map((x) => ({ ...x })), jug: false }) : '')));
    await page.screenshot({ path: path.join(OUT, `env_${b.replace('.jpg', '')}.png`) });
  }
  await browser.close(); console.log('refs done');
})();
