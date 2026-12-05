const { openPage, snapshot } = require('../engine');
const { C } = require('../characters/cast');
const P = JSON.parse(process.argv[2]);
(async () => {
  const { browser, page } = await openPage(0.5);
  let s = '<rect width="1080" height="1920" fill="#e9e4d4"/>';
  P.forEach((p, i) => { s += C[p.who || 'hind'].draw({ x: 140 + (i % 4) * 270, y: 900 + Math.floor(i / 4) * 900, s: 0.42, ...p }) + `<text x="${140 + (i % 4) * 270}" y="${940 + Math.floor(i / 4) * 900}" font-size="26" text-anchor="middle">${p.n || i}</text>`; });
  await snapshot(page, s, '/tmp/claude-0/s/763831385716/scratchpad/poses.jpg');
  await browser.close();
})();
