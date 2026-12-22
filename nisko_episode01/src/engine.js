// Rendering engine: headless Chromium rasterises per-frame SVG (1920×1080); frames stream into FFmpeg.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { defs } = require('./lib/defs');
const ROOT = path.join(__dirname, '..');
const W = 1920, H = 1080;
let extra = () => '';
const setExtraDefs = (fn) => { extra = fn; };

async function openPage(scale = 1, w = W, h = H, transparent = false) {
  const html = `<!doctype html><html><head><meta charset="utf-8">
  <link rel="stylesheet" href="${path.join(ROOT, 'assets/fonts/fonts.css')}">
  <style>html,body{margin:0;background:${transparent ? 'transparent' : '#000'};overflow:hidden} #stage{width:${w}px;height:${h}px}</style></head>
  <body><svg width="0" height="0" style="position:absolute"><defs>${defs()}${extra()}</defs></svg><div id="stage"></div>
  <div style="position:absolute;left:-999px;font-family:Amiri;font-weight:700">حكايات</div><div style="position:absolute;left:-999px;font-family:'Reem Kufi'">حكايات</div></body></html>`;
  const file = path.join(ROOT, 'build', `page_${w}x${h}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.goto('file://' + file);
  await page.evaluate(() => document.fonts.ready);
  return { browser, page };
}
async function setFrame(page, svg) {
  await page.evaluate((s) => new Promise((res) => {
    const st = document.getElementById('stage'); st.innerHTML = s;
    const imgs = [...st.querySelectorAll('image')];
    if (!imgs.length) return res();
    Promise.all(imgs.map((im) => { const i = new Image(); i.src = im.getAttribute('href'); return i.decode().catch(() => {}); })).then(() => requestAnimationFrame(() => res()));
  }), svg);
}
const wrap = (inner, w = W, h = H) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;
async function snapshot(page, inner, out, opts = {}) {
  const w = opts.w || W, h = opts.h || H;
  await setFrame(page, wrap(inner, w, h));
  await page.waitForTimeout(opts.wait || 30);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h }, omitBackground: !!opts.transparent, type: out.endsWith('.jpg') ? 'jpeg' : 'png', ...(out.endsWith('.jpg') ? { quality: 92 } : {}) });
}
module.exports = { openPage, setFrame, snapshot, wrap, setExtraDefs, W, H, ROOT };
