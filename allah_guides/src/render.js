// Renderer:  node src/render.js <ep1|ep2> stills <t...>        -> build/<ep>/stills/*.jpg
//            node src/render.js <ep1|ep2> shots [scale] [workers] -> build/<ep>/video_silent.mp4 (per-shot resume)
const fs = require('fs'), path = require('path');
const { spawn, execFileSync } = require('child_process');
const { openPage, setFrame, wrap, ROOT } = require('./engine');
const [, , ep, mode, ...args] = process.argv;
const TL = require('./' + ep);
const FPS = 30;
const OUT = path.join(ROOT, 'build', ep);

async function stills(times) {
  const dir = path.join(OUT, 'stills'); fs.mkdirSync(dir, { recursive: true });
  const { browser, page } = await openPage(0.5);
  for (const t of times) {
    const t0 = Date.now();
    await setFrame(page, wrap(TL.frame(+t)));
    await page.waitForTimeout(60);
    await page.screenshot({ path: path.join(dir, `t${(+t).toFixed(2).padStart(6, '0')}.jpg`), type: 'jpeg', quality: 85 });
    process.stdout.write(`${t}(${Date.now() - t0}ms) `);
  }
  await browser.close(); console.log();
}
async function segment(idx, f0, f1, scale, outFile) {
  const { browser, page } = await openPage(scale);
  const W = Math.round(1080 * scale), H = Math.round(1920 * scale);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-vf', `scale=${W}:${H}`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', '-r', String(FPS), outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let fr = f0; fr < f1; fr++) {
    await setFrame(page, wrap(TL.frame(fr / FPS)));
    const buf = await page.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if ((fr - f0) % 60 === 0) console.log(`[w${idx}] f${fr} ${fr - f0}/${f1 - f0} ${((Date.now() - t0) / Math.max(1, fr - f0)).toFixed(0)}ms/f`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
}
async function shotsMode(scale = 1, workers = 4) {
  const dir = path.join(OUT, 'shots'); fs.mkdirSync(dir, { recursive: true });
  const total = Math.round(TL.DUR * FPS);
  const jobs = TL.shots.map((s, i) => ({ i, f0: Math.round(s.a * FPS), f1: Math.min(total, i === TL.shots.length - 1 ? total : Math.round(TL.shots[i + 1].a * FPS)) })).filter((j) => j.f1 > j.f0);
  const file = (j) => path.join(dir, `${String(j.i).padStart(2, '0')}.mp4`);
  const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null;
  if (only) only.forEach((i) => { const j = jobs.find((x) => x.i === i); if (j && fs.existsSync(file(j))) fs.unlinkSync(file(j)); });
  const queue = jobs.filter((j) => !fs.existsSync(file(j))).sort((a, b) => (b.f1 - b.f0) - (a.f1 - a.f0));
  console.log(`${jobs.length - queue.length} shots cached, ${queue.length} to render`);
  await Promise.all(Array.from({ length: workers }, async (_, w) => {
    while (queue.length) {
      const j = queue.shift();
      const tmp = file(j) + '.part.mp4';
      await segment(w, j.f0, j.f1, scale, tmp);
      fs.renameSync(tmp, file(j));
      console.log(`shot ${j.i} done`);
    }
  }));
  fs.writeFileSync(path.join(dir, 'list.txt'), jobs.map((j) => `file '${file(j)}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-c', 'copy', path.join(OUT, 'video_silent.mp4')]);
  console.log('assembled', path.join(OUT, 'video_silent.mp4'));
}
(async () => {
  if (mode === 'stills') await stills(args);
  else if (mode === 'shots') await shotsMode(+(args[0] || 1), +(args[1] || 4));
})();
