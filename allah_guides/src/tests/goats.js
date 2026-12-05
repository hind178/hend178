const { openPage, snapshot } = require('../engine');
const G = require('../characters/goat');
(async () => {
  const { browser, page } = await openPage(1);
  let s = '<rect width="1080" height="1920" fill="#dfe8cf"/>';
  s += G.draw('g1', { x: 330, y: 600, s: 0.8, breathe: 1 });
  s += G.draw('g2', { x: 780, y: 600, s: 0.8, breathe: 2, dir: -1, head: 10 });
  for (let i = 0; i < 4; i++) s += G.draw(i % 2 ? 'g2' : 'g1', { x: 150 + i * 260, y: 1000, s: 0.4, walk: i * 1.57, walkAmp: 1, breathe: i });
  s += G.draw('g1', { x: 330, y: 1500, s: 0.8, dirt: 1, struggle: 1, breathe: 3, head: 20, mouth: 0.6 });
  s += G.draw('g2', { x: 800, y: 1500, s: 0.8, dirt: 0.7, breathe: 1.3, blink: 1 });
  s += G.draw('g1', { x: 400, y: 1900, s: 1.6, dirt: 0.4, breathe: 3 });
  await snapshot(page, s, '/tmp/claude-0/s/763831385716/scratchpad/goats.png');
  await browser.close();
})();
