// Rendering engine (from the MIMO series pipeline): headless Chromium rasterises per-frame SVG; frames stream into FFmpeg.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { defs } = require('./lib/defs');
const { defs2 } = require('./lib/defs2');
const ROOT = path.join(__dirname, '..');
const W = 1080, H = 1920;
let EXTRA = () => require('./world/nature').natureDefs() + require('./scenes/kit').sceneDefs;
const setExtraDefs = (fn) => { EXTRA = fn; };

async function openPage(scale = 1, dims = {}) {
  const W = dims.w || 1080, H = dims.h || 1920, BG = dims.bg || '#000';
  const LD = path.join(ROOT, 'build', 'layers');
  const pre = fs.existsSync(LD) ? fs.readdirSync(LD).filter((n) => n.endsWith('.png')).map((n) => `<img class="pre" src="file://${path.join(LD, n)}" style="position:absolute;left:-99999px;width:8px;height:8px">`).join('') : '';
  const html = `<!doctype html><html><head><meta charset="utf-8">
  <link rel="stylesheet" href="${path.join(ROOT, 'assets/fonts/fonts.css')}">
  <style>html,body{margin:0;background:${BG};overflow:hidden} #stage{width:${W}px;height:${H}px}</style></head>
  <body><svg width="0" height="0" style="position:absolute"><defs>${defs()}${defs2()}${EXTRA()}</defs></svg><div id="stage"></div>${pre}
  <div style="position:absolute;left:-999px;font-family:Amiri;font-weight:700">هند</div><div style="position:absolute;left:-999px;font-family:'Reem Kufi'">هند</div></body></html>`;
  const file = path.join(ROOT, 'build', `page_${process.pid}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
  await page.goto('file://' + file);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.querySelectorAll('img.pre')].map((im) => im.decode().catch(() => null))));
  return { browser, page };
}
async function setFrame(page, svg) {
  await page.evaluate((s) => { document.getElementById('stage').innerHTML = s; }, svg);
}
const wrap = (inner, w = W, h = H) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;
async function snapshot(page, inner, out, opts = {}) {
  await setFrame(page, wrap(inner, opts.w || W, opts.h || H));
  await page.waitForTimeout(opts.wait || 30);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: opts.w || W, height: opts.h || H }, omitBackground: !!opts.transparent, type: out.endsWith('.jpg') ? 'jpeg' : 'png', ...(out.endsWith('.jpg') ? { quality: 90 } : {}) });
}
module.exports = { openPage, setFrame, snapshot, wrap, setExtraDefs, W, H, ROOT };
