// node render.js out_video.mp4 → renders all frames (30 fps) and writes sfx.json beside it
const { chromium } = require(process.env.PW || 'playwright-core');
const path = require('path'); const fs = require('fs'); const { spawn } = require('child_process');
const FPS = 30;
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--allow-file-access-from-files'] });
  const page = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage();
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.goto('file://' + path.join(__dirname, 'index.html')); await page.waitForFunction(() => window.ready);
  const dur = await page.evaluate(() => window.DUR); const n = Math.round(dur * FPS);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const sfx = [];
  for (let i = 0; i < n; i++) {
    const [data, f] = await page.evaluate((t) => { window.__sfx = { v: 0, b: 0, bc: null }; render(t); const d = document.getElementById('c').toDataURL('image/jpeg', 0.94); return [d.slice(d.indexOf(',') + 1), window.__sfx]; }, i / FPS);
    sfx.push(f);
    if (!ff.stdin.write(Buffer.from(data, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log(`frame ${i}/${n}`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close();
  fs.writeFileSync(out.replace(/\.mp4$/, '.sfx.json'), JSON.stringify({ fps: FPS, frames: sfx }));
  console.log('done', out);
})();
