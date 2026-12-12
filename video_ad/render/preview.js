// node preview.js out.jpg t1 t2 ... → renders frames and tiles them (needs ffmpeg)
const { chromium } = require(process.env.PW || 'playwright-core');
const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--allow-file-access-from-files'] });
  const page = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage();
  page.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); }); page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.goto('file://' + path.join(__dirname, 'index.html')); await page.waitForFunction(() => window.ready);
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'wcprev')); const files = [];
  for (const [i, t] of ts.entries()) { await page.evaluate((t) => render(t), parseFloat(t)); const f = `${dir}/${String(i).padStart(3, '0')}.jpg`; await page.locator('#c').screenshot({ path: f, type: 'jpeg', quality: 80 }); files.push(f); }
  await b.close();
  const cols = Math.min(3, files.length), rows = Math.ceil(files.length / cols);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-pattern_type', 'glob', '-i', `${dir}/*.jpg`, '-vf', `scale=640:-1,tile=${cols}x${rows}:padding=4`, '-frames:v', '1', out]);
  console.log('wrote', out);
})();
