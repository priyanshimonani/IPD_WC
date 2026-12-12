// Records the senior app and the caregiver app side by side (two browser contexts, same timeline).
// node record.js <outDir>   → senior.webm, caretaker.webm, events.json
const { chromium } = require(process.env.PW || 'playwright-core');
const fs = require('fs'); const path = require('path');
const BASE = process.env.BASE || 'http://localhost:8082';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });

// visible tap marker, since recorded video has no cursor
const TAP_JS = `addEventListener('pointerdown', (e) => {
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;left:'+(e.clientX-22)+'px;top:'+(e.clientY-22)+'px;width:44px;height:44px;border-radius:50%;background:rgba(37,99,235,.35);border:3px solid #fff;box-shadow:0 0 0 2px rgba(37,99,235,.6);transition:transform .45s ease-out,opacity .45s ease-out';
  document.documentElement.appendChild(d);
  requestAnimationFrame(() => { d.style.transform = 'scale(1.8)'; d.style.opacity = '0'; });
  setTimeout(() => d.remove(), 600);
}, true);`;

(async () => {
  const browsers = [];
  const mk = async (name, x) => {
    const b = await chromium.launch({ executablePath: process.env.CHROME, headless: false, args: [`--window-position=${x},40`, '--window-size=420,960'] }); browsers.push(b);
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: false });
    await ctx.addInitScript(TAP_JS);
    const page = await ctx.newPage(); page.setDefaultTimeout(8000);
    // screencast: the browser pushes a JPEG whenever the screen changes
    const dir = path.join(out, name); fs.mkdirSync(dir, { recursive: true });
    const frames = []; const cdp = await ctx.newCDPSession(page);
    cdp.on('Page.screencastFrame', async (f) => {
      const file = String(frames.length).padStart(5, '0') + '.jpg';
      frames.push({ t: Date.now(), file }); fs.writeFileSync(path.join(dir, file), Buffer.from(f.data, 'base64'));
      try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
    });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 780, maxHeight: 1688, everyNthFrame: 1 });
    return { ctx, page, frames, cdp };
  };
  const S = await mk('senior', 40); const Cg = await mk('caretaker', 520);
  const T0 = Date.now(); const events = [];
  const log = (side, text) => { events.push({ t: (Date.now() - T0) / 1000, side, text }); console.log(((Date.now() - T0) / 1000).toFixed(1), side, text); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const tap = async (page, loc, label) => { try { await loc.scrollIntoViewIfNeeded(); await loc.click(); } catch (e) { console.log('FAIL', label, e.message.split('\n')[0]); } };
  const sp = S.page, cp = Cg.page;
  await Promise.all([sp.goto(BASE + '/welcome', { waitUntil: 'networkidle' }), cp.goto(BASE + '/welcome', { waitUntil: 'networkidle' })]);
  await wait(800);

  // ── 1. sign-in: the person signs in by hand in each window; the wait is cut out later ──
  log('senior', 'The senior opens WearCare and picks the Senior role');
  await tap(sp, sp.getByText('Continue', { exact: true }).first(), 'welcome'); await wait(700);
  await tap(sp, sp.getByText(/Senior Citizen/).first(), 'role senior'); await wait(400);
  await tap(sp, sp.getByText('Continue', { exact: true }).last(), 'role continue'); await wait(900);
  log('caretaker', 'The caregiver picks the Caretaker role');
  await tap(cp, cp.getByText('Continue', { exact: true }).first(), 'welcome'); await wait(700);
  await tap(cp, cp.getByText(/^Caretaker/).first(), 'role caretaker'); await wait(400);
  await tap(cp, cp.getByText('Continue', { exact: true }).last(), 'role continue'); await wait(900);
  log('both', 'Both sign in with their own accounts');
  events.push({ t: (Date.now() - T0) / 1000, side: 'cutStart' });
  console.log('>>> WAITING: sign in to the SENIOR account in the LEFT window and the CARETAKER account in the RIGHT window');
  const okURL = (re) => (u) => re.test(u.pathname);
  await Promise.all([sp.waitForURL(okURL(/^\/(home|dashboard)/), { timeout: 600000 }), cp.waitForURL(okURL(/^\/(home|dashboard)/), { timeout: 600000 })]);
  console.log('signed in:', new URL(sp.url()).pathname, new URL(cp.url()).pathname);
  await wait(1500);
  events.push({ t: (Date.now() - T0) / 1000 - 1.2, side: 'cutEnd' });
  log('caretaker', 'Caregiver dashboard: status, battery, current activity'); await wait(1400);
  await cp.mouse.wheel(0, 500); await wait(1500); await cp.mouse.wheel(0, -500); await wait(500);

  // ── 2. senior home + medicine ──
  log('senior', 'Senior home: big buttons, next medicine, floating SOS'); await wait(1600);
  await sp.mouse.wheel(0, 420); await wait(900);
  log('senior', 'One tap: Mark as Taken');
  await tap(sp, sp.getByText('Mark as Taken').first(), 'mark taken'); await wait(1500);
  await sp.mouse.wheel(0, -800); await wait(500);

  // ── 3. journey ──
  log('senior', 'Journey: pick a saved place and tap "Take me"');
  await tap(sp, sp.getByRole('tab', { name: /Journey/ }), 'journey tab'); await wait(1300);
  await tap(sp, sp.getByText('Take me').first(), 'take me'); await wait(1600);
  log('senior', 'One big arrow at a time; the wristband buzzes right');
  await wait(1500);
  await sp.mouse.wheel(0, 700); await wait(600);
  await tap(sp, sp.getByText(/Left$/).last(), 'left'); await sp.mouse.wheel(0, -900); await wait(1600);
  log('senior', 'Left turn: the band pulses twice on the left');
  await wait(1000); await sp.mouse.wheel(0, 700); await wait(400);
  await tap(sp, sp.getByText(/Arrive$/).last(), 'arrive'); await sp.mouse.wheel(0, -900); await wait(400);
  log('senior', 'Arrived, and the caregiver is told the senior got there safely'); await wait(2200);
  await tap(sp, sp.getByText('Finish Journey').first(), 'finish'); await wait(700);

  // ── 4. lost / outside home area ──
  log('senior', 'Where am I: safe inside the home area');
  await tap(sp, sp.getByRole('tab', { name: /Location/ }), 'location tab'); await wait(2200);
  await sp.mouse.wheel(0, 500); await wait(500);
  await tap(sp, sp.getByText(/Demo: step outside/).first(), 'step outside'); await sp.mouse.wheel(0, -900); await wait(700);
  log('senior', 'Outside the home area: calm "What to do now" + Take me home'); await wait(2600);
  log('caretaker', 'Caregiver sees the live location and safe zones');
  await tap(cp, cp.getByRole('tab', { name: /Location/ }), 'c location'); await wait(2800);
  await cp.mouse.wheel(0, 450); await wait(1200); await cp.mouse.wheel(0, -450); await wait(400);
  log('caretaker', 'Alerts: missed medicine, low watch battery');
  await tap(cp, cp.getByRole('tab', { name: /Alerts/ }), 'c alerts'); await wait(2400);
  log('caretaker', 'Medication schedule managed by the caregiver');
  await tap(cp, cp.getByRole('tab', { name: /Dashboard/ }), 'c dash'); await wait(800);
  await cp.mouse.wheel(0, 400); await wait(500);
  await tap(cp, cp.getByText('Medications').first(), 'c meds'); await wait(2600);

  // ── 5. fall → SOS ──
  log('senior', 'A fall: the watch asks "Did you fall?" with a countdown');
  await tap(sp, sp.getByRole('tab', { name: /Home/ }), 'home tab'); await wait(700);
  await sp.mouse.wheel(0, 1600); await wait(500);
  await tap(sp, sp.getByText('Demo: simulate a fall').first(), 'sim fall'); await wait(3600);
  log('senior', 'No answer, so help is called: family alerted, location shared');
  await tap(sp, sp.getByText('HELP NOW').first(), 'help now'); await wait(3800);
  await sp.mouse.wheel(0, 500); await wait(1400);
  log('caretaker', 'SOS arrives on the caregiver phone');
  await tap(cp, cp.getByRole('tab', { name: /Alerts/ }), 'c alerts2'); await wait(2400);
  log('caretaker', 'SOS incident: live map pin, ambulance, neighbour, one-tap call');
  await cp.goto(BASE + '/sos-incident', { waitUntil: 'networkidle' }); await wait(2600);
  await cp.mouse.wheel(0, 420); await wait(1800); await cp.mouse.wheel(0, 420); await wait(1400); await cp.mouse.wheel(0, -840);

  // ── 6. bystander ──
  log('senior', 'Anyone nearby: medical info, then step-by-step first aid');
  await tap(sp, sp.getByText(/My medical info/i).first(), 'medical'); await wait(2800);
  await sp.goto(BASE + '/first-aid', { waitUntil: 'networkidle' }); await wait(1600);
  await tap(sp, sp.getByText('Yes', { exact: true }).first(), 'fa yes'); await wait(1300);
  await tap(sp, sp.getByText('Yes', { exact: true }).first(), 'fa yes2'); await wait(1300);
  await tap(sp, sp.getByText('No', { exact: true }).first(), 'fa no'); await wait(1300);
  await tap(sp, sp.getByText('Yes', { exact: true }).first(), 'fa yes3'); await wait(2200);
  log('both', 'End'); await wait(600);

  for (const X of [S, Cg]) { try { await X.cdp.send('Page.stopScreencast'); } catch (e) {} }
  const rel = (fr) => fr.map((f) => ({ t: (f.t - T0) / 1000, file: f.file }));
  fs.writeFileSync(path.join(out, 'events.json'), JSON.stringify({ end: (Date.now() - T0) / 1000, events, senior: rel(S.frames), caretaker: rel(Cg.frames) }, null, 1));
  for (const b of browsers) await b.close();
  console.log('saved');
})();
