const { openPage, snapshot } = require('../engine');
const { C } = require('../characters/cast');
(async () => {
  const { browser, page } = await openPage(1);
  const order = ['father', 'mother', 'hind', 'brother', 'sister', 'uncle1', 'aunt1', 'cousinA', 'cousinB', 'uncle2', 'aunt2', 'cousinC', 'owner', 'villagerA', 'villagerB'];
  let s = '<rect width="1080" height="1920" fill="#e9e4d4"/>';
  order.forEach((k, i) => { s += C[k].draw({ x: 40 + i * 72, y: 520, s: 0.24, blink: 0, smile: 0.4 }); });
  ['hind', 'father', 'mother', 'owner', 'uncle1', 'aunt1', 'uncle2', 'aunt2', 'cousinB', 'brother', 'cousinA', 'villagerB'].forEach((k, i) => { s += C[k].draw({ x: 140 + (i % 4) * 270, y: 1640 + Math.floor(i / 4) * 470 - 0, s: 0.5, smile: 0.4, look: [0.2, 0] }).replace(/<g id/, `<g clip-path="url(#cl${i})"><g id`) + '</g>'; s = `<clipPath id="cl${i}"><rect x="${(i % 4) * 270}" y="${560 + Math.floor(i / 4) * 450}" width="270" height="450"/></clipPath>` + s; });
  await snapshot(page, s, process.argv[2] || '/tmp/claude-0/s/763831385716/scratchpad/lineup.png');
  await browser.close();
})();
