// node render.js out.mp4 [t1 t2 ...]  (with times → writes preview jpgs instead)
const { chromium } = require(process.env.PW || 'playwright-core');
const path = require('path'); const fs = require('fs'); const { spawn } = require('child_process');
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--allow-file-access-from-files'] });
  const page = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto('file://' + path.join(__dirname, 'compose.html')); await page.waitForFunction(() => window.ready);
  const grab = (t) => page.evaluate(async (t) => { await render(t); const d = document.getElementById('c').toDataURL('image/jpeg', 0.92); return d.slice(d.indexOf(',') + 1); }, t);
  if (ts.length) { for (const [i, t] of ts.entries()) fs.writeFileSync(out.replace(/\.\w+$/, `_${i}.jpg`), Buffer.from(await grab(+t), 'base64')); await b.close(); return; }
  const dur = await page.evaluate(() => DUR); const n = Math.round(dur * 30);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { const buf = Buffer.from(await grab(i / 30), 'base64'); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 600 === 0) console.log('frame', i, '/', n); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); console.log('done', out);
})();
