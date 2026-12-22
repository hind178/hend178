// Render the static painted layers once at 2× (3840×2160) into assets/backgrounds/.
const path = require('path');
const { openPage, snapshot, setExtraDefs, ROOT } = require('./engine');
const B = require('./environments/backgrounds');
setExtraDefs(() => B.paintDefs);
(async () => {
  const only = process.argv.slice(2);
  const { browser, page } = await openPage(2, 1920, 1080, true);
  const out = (n, ext = 'jpg') => path.join(ROOT, 'assets', 'backgrounds', `${n}.${ext}`);
  const jobs = {
    village: async () => snapshot(page, B.village(), out('village')),
    street: async () => snapshot(page, B.streetFacade().svg, out('street', 'png'), { transparent: true }),
    kitchen: async () => snapshot(page, B.kitchen(), out('kitchen')),
    kitchen_blur: async () => snapshot(page, `<g filter="url(#blur8)">${B.kitchen()}</g>`, out('kitchen_blur')),
    intro: async () => snapshot(page, B.introTable(), out('intro')),
    paper: async () => snapshot(page, `<rect width="1920" height="1080" filter="url(#paper)"/>`, out('paper', 'png'), { transparent: true }),
  };
  for (const [k, fn] of Object.entries(jobs)) if (!only.length || only.includes(k)) { const t = Date.now(); await fn(); console.log(k, Date.now() - t, 'ms'); }
  await browser.close();
})();
