const { openPage, snapshot } = require('../src/engine');
const kid = require('../src/characters/kid');
(async () => {
  const { browser, page } = await openPage(1);
  let svg = `<rect width="1920" height="1080" fill="#e9d6b4"/>`;
  const names = Object.keys(kid.STYLES);
  names.forEach((n, i) => { svg += kid.draw({ x: 140 + i * 230, y: 520, s: 1.3, smile: [0.5, 0.2, 0.6, 0, 0.3, 0.5, 0.2, 0.4][i], open: i == 3 ? 0.8 : 0, cry: i == 5 ? 1 : 0, tears: i == 5 ? 1 : 0, look: [i % 3 - 1, 0], armR: [20 + i * 10, -20], armL: [10, 0], worry: i == 5 ? 1 : 0 }, n, 'a' + i); });
  svg += kid.draw({ x: 400, y: 1040, s: 1.4, grip: true, armL: [160, 10], armR: [160, 10], worry: 1, open: 0.4, look: [0, -1] }, 'nisko', 'g');
  svg += kid.draw({ x: 800, y: 1040, s: 1.4, sit: true, smile: 0.6, look: [1, -0.3], blink: 1 }, 'nisko', 'h');
  svg += kid.draw({ x: 1200, y: 1040, s: 1.4, walk: 1, walkAmp: 1, smile: 0.4 }, 'k2', 'w');
  await snapshot(page, svg, process.argv[2]);
  await browser.close();
})();
