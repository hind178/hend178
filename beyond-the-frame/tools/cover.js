// Reel cover for "Beyond the Frame": two real frames of the film side by side (Mariam's warm, real
// moment | the influencer alone behind her perfect photo) with the title. Output: out/cover.png (1080x1920)
//   node tools/cover.js
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.json': 'application/json', '.png': 'image/png' };

(async () => {
  const server = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }).listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', (m) => { if (m.type() === 'error') console.error(m.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html`);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const png = await page.evaluate(async () => {
    const load = (src) => new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.src = src; });
    const warm = await load(window.renderAt(61.6)); // the hug: eyes closed, smiling, the cat in her arms
    const cold = await load(window.renderAt(35.6)); // alone behind the perfect photo, refreshing
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    // a slightly tilted, hand-drawn seam between the two lives
    const seam = (y) => W / 2 + (y - H / 2) * 0.06 + Math.sin(y / 90) * 6;
    const half = (img, sx, left) => {
      x.save(); x.beginPath();
      if (left) { x.moveTo(0, 0); for (let y = 0; y <= H; y += 20) x.lineTo(seam(y), y); x.lineTo(0, H); }
      else { x.moveTo(W, 0); for (let y = 0; y <= H; y += 20) x.lineTo(seam(y), y); x.lineTo(W, H); }
      x.closePath(); x.clip();
      x.drawImage(img, sx, 0, W, H, left ? 0 : 0, 0, W, H);
      x.restore();
    };
    half(warm, 230, true);   // shift so her face sits in the left half
    half(cold, -235, false); // and the influencer in the right half
    // the seam: a torn paper edge
    x.save(); x.strokeStyle = '#FBF5EA'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath();
    for (let y = -10; y <= H + 10; y += 20) { const sx = seam(y); y < 0 ? x.moveTo(sx, y) : x.lineTo(sx, y); } x.stroke();
    x.strokeStyle = 'rgba(60,40,30,0.35)'; x.lineWidth = 2; x.stroke(); x.restore();
    // soft dark band for the title (top) and the tags (bottom)
    let g = x.createLinearGradient(0, 160, 0, 760); g.addColorStop(0, 'rgba(18,12,10,0)'); g.addColorStop(0.25, 'rgba(18,12,10,0.62)'); g.addColorStop(0.75, 'rgba(18,12,10,0.55)'); g.addColorStop(1, 'rgba(18,12,10,0)');
    x.fillStyle = g; x.fillRect(0, 160, W, 600);
    g = x.createLinearGradient(0, 1380, 0, 1760); g.addColorStop(0, 'rgba(18,12,10,0)'); g.addColorStop(0.5, 'rgba(18,12,10,0.5)'); g.addColorStop(1, 'rgba(18,12,10,0)');
    x.fillStyle = g; x.fillRect(0, 1380, W, 380);
    // title (inside the 3:4 profile-grid crop: y 240..1680)
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.shadowColor = 'rgba(0,0,0,0.55)'; x.shadowBlur = 18;
    x.direction = 'rtl'; x.fillStyle = '#FFF4E2'; x.font = '700 132px "Noto Naskh Arabic"';
    x.fillText('ما وراء الصورة', W / 2, 470);
    x.direction = 'ltr'; x.fillStyle = '#F2C98A'; x.font = '700 50px "Inter"';
    if (x.letterSpacing !== undefined) x.letterSpacing = '10px';
    x.fillText('BEYOND THE FRAME', W / 2 + 5, 585);
    if (x.letterSpacing !== undefined) x.letterSpacing = '0px';
    // a small leaf flourish
    x.shadowBlur = 0; x.strokeStyle = '#F2C98A'; x.lineWidth = 3; x.beginPath(); x.moveTo(W / 2 - 90, 640); x.quadraticCurveTo(W / 2, 630, W / 2 + 90, 640); x.stroke();
    x.fillStyle = '#F2C98A'; x.beginPath(); x.ellipse(W / 2 + 10, 634, 20, 8, -0.3, 0, Math.PI * 2); x.fill();
    // tags: what is lived | what is posted
    x.shadowBlur = 14; x.direction = 'rtl'; x.font = '700 60px "Noto Naskh Arabic"';
    x.fillStyle = '#FFE3B8'; x.fillText('ما نعيشه', W * 0.25, 1600);
    x.fillStyle = '#D9E2F0'; x.fillText('ما ننشره', W * 0.75, 1600);
    return c.toDataURL('image/png');
  });
  fs.writeFileSync(path.join(ROOT, 'out', 'cover.png'), Buffer.from(png.split(',')[1], 'base64'));
  await browser.close(); server.close();
  console.log('wrote out/cover.png');
})().catch((e) => { console.error(e); process.exit(1); });
