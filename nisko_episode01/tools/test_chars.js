const { openPage, snapshot } = require('../src/engine');
const { mother, neighbor } = require('../src/characters/villager');
(async () => {
  const { browser, page } = await openPage(1);
  const svg = `<rect width="1920" height="1080" fill="#e9d6b4"/>`
    + mother.draw({ x: 520, y: 1040, s: 0.55, smile: 0.35, look: [0.3, 0], armR: { a: 10, e: -10 }, armL: { a: 30, e: -60, hand: 'open' } })
    + neighbor.draw({ x: 1100, y: 1040, s: 0.55, smile: 0.1, worry: 0.6, brow: 0.6, open: 0.5, turn: -0.3, look: [-0.5, 0] })
    + mother.draw({ x: 1640, y: 2400, s: 1.3, smile: 0.2, worry: 0.3, look: [0, -0.4], tears: 0.8 }, { tag: 'm2' }).replace(/momScarfClip|momWrapClip|momTorsoClip|momSkirtClip|motherFaceClip|motherEy/g, (m) => m + '2');
  await snapshot(page, svg, process.argv[2] || 'build/test_chars.png');
  await browser.close();
})();
