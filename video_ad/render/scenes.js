// Scene timeline. render(t) draws frame at time t (seconds).
const SC = [0, 9, 19, 29, 44, 51, 62, 70, 80, 86, 91];
const DUR = SC[SC.length - 1];
const VO = [ // [start, duration, text]
  [0.6, 6.87, 'Every morning, Ramesh walks to the clinic on his own. At seventy-four, his independence matters, and so does his safety.'],
  [9.5, 8.33, 'Meet WearCare: a smart wristband, paired with an app. It guides and protects him with simple lights and vibrations on his wrist, so he never has to stare at a screen.'],
  [19.5, 6.86, 'He picks a place, and WearCare guides him. One long buzz on the right: turn right. Two short buzzes on the left: turn left.'],
  [29.5, 12.3, 'If he takes a wrong turn, both sides pulse amber until he turns back. If he feels lost, his phone tells him what to do: stay calm, and tap, Take me home. And his daughter Priya can see exactly where he is.'],
  [44.6, 4.14, 'At medicine time, three gentle purple pulses remind him. No loud alarm.'],
  [51.4, 8.76, "If he falls, WearCare senses the impact and starts a countdown. If he's okay, he cancels it. If he can't respond, help is called automatically."],
  [62.4, 5.31, 'Priya and nearby neighbours are alerted with his live location, and an ambulance is just one tap away.'],
  [70.5, 7.78, 'Anyone who stops to help sees what matters: his medical details, a warning that he takes blood thinners, and simple first aid, one step at a time.'],
  [80.5, 3.78, 'Within minutes, help arrives. And no one is left guessing what to do.'],
  [86.6, 2.15, 'WearCare. Care that stays close.'],
];
// caption chunks: split each VO line into sentence-ish chunks timed by length
const CAPS = [];
VO.forEach(([s, d, txt], i) => {
  if (i === 9) return;
  const parts = txt.match(/[^.:!?]+[.:!?]?/g).map((x) => x.trim()).filter(Boolean);
  const merged = []; for (const p of parts) { if (merged.length && (merged[merged.length - 1].length + p.length < 70)) merged[merged.length - 1] += ' ' + p; else merged.push(p); }
  const total = merged.reduce((a, p) => a + p.length, 0); let c = s;
  merged.forEach((p, k) => { const dd = d * p.length / total; CAPS.push([c, c + dd + (k === merged.length - 1 ? 0.5 : 0.05), p]); c += dd; });
});

const IMG = {};
const FILES = ['home', 'home_med', 's_journey_active', 's_journey_L', 's_location_outside', 'location', 'sos_mode_fall', 'sos_view_help', 'sos_incident', 'medical_info', 'fa1', 'fa_keepstill'];
window.loadAll = () => Promise.all(FILES.map((f) => new Promise((res) => { const im = new Image(); im.onload = () => { IMG[f] = im; res(); }; im.onerror = () => res(); im.src = '../assets/' + f + '.png'; })));

const R = CHAR.ramesh;
const PS = 1.25; // person scale
function walker(ctx, camX, wx, ph, opts = {}) { return person(ctx, { x: wx - camX, y: GROUND, s: PS, facing: 1, pose: walkPose(ph), ch: R, ...opts }); }

function insetCard(ctx, x, y, w, h, mode, lt, t, label, sub, alpha = 1, s = 0.56) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  card(ctx, x, y, w, h, { bg: '#111827', r: 32 });
  const st = bandState(mode, lt);
  band(ctx, x + w / 2, y + h / 2 + 30, s, st, t);
  if (label) text(ctx, label, x + 32, y + 52, 26, '#fff', { weight: 700 });
  if (sub) text(ctx, sub, x + 32, y + 86, 21, '#94A3B8', { weight: 600 });
  ctx.restore();
}

// ── scenes ──────────────────────────────────────────
function s1(ctx, t, lt) {
  const walkStart = 1.2; const d = Math.max(0, lt - walkStart) * 150; const rx = 560 + d; const camX = Math.max(0, rx - 760) + lt * 6;
  const fg = street(ctx, camX, { t, traffic: [{ x: 2100 - lt * 380, kind: 'auto' }, { x: -300 + lt * 300, kind: '#3E78B2' }] });
  // gate of his building
  const gx = 470 - camX; fillRR(ctx, gx - 90, 560, 180, 210, 8, '#8A6E52'); fillRR(ctx, gx - 76, 574, 152, 196, 6, '#5E4A38'); text(ctx, 'Lotus Heights', gx, 548, 22, '#5E4A38', { weight: 700, align: 'center' });
  // neighbour Mrs. Kapoor at her shop, waves as he passes
  const kx = 1500 - camX; const wv = seg(lt, 4.3, 4.8) * (1 - seg(lt, 6.6, 7.1));
  const wpose = mixPose(POSES.stand, POSES.wave, wv); wpose.fa[1] += Math.sin(t * 9) * 0.25 * wv;
  person(ctx, { x: kx, y: GROUND - 6, s: PS * 0.98, facing: -1, pose: wpose, ch: CHAR.kapoor });
  const moving = lt > walkStart; const pose = moving ? walkPose(d * 0.03, clamp((lt - walkStart) * 2)) : POSES.stand;
  person(ctx, { x: rx - camX, y: GROUND, s: PS, facing: 1, pose, ch: R, bandCol: (Math.floor(t * 0.2 * 10) % 25 === 0) ? C.mint : null });
  fg();
  chip(ctx, 'Mrs. Kapoor · neighbour', kx, 420, { alpha: fadeIO(lt, 4.4, 7.2), size: 22, align: 'center' });
  title(ctx, t, 1.2, 8.6, 'Every morning, a walk of his own.', 'Ramesh, 74 · Andheri West, Mumbai');
}

function s2(ctx, t, lt) {
  street(ctx, 900, { t }); ctx.fillStyle = 'rgba(241,245,249,0.86)'; ctx.fillRect(0, 0, W, H);
  const slide = ease(seg(lt, 5.6, 6.6)); const bx = lerp(820, 560, slide), by = 600;
  // close-up forearm (vertical): sleeve at the bottom, back of the hand at the top, fading out
  ctx.save(); ctx.translate(bx, 0);
  ctx.beginPath(); ctx.moveTo(-200, 1100); ctx.bezierCurveTo(-215, 800, -190, 520, -175, 360); ctx.bezierCurveTo(-200, 220, -215, 90, -190, -20);
  ctx.lineTo(190, -20); ctx.bezierCurveTo(215, 90, 200, 220, 175, 360); ctx.bezierCurveTo(190, 520, 215, 800, 200, 1100); ctx.closePath();
  const ag = ctx.createLinearGradient(-200, 0, 200, 0); ag.addColorStop(0, R.skinD); ag.addColorStop(0.35, R.skin); ag.addColorStop(0.8, R.skin); ag.addColorStop(1, R.skinD); ctx.fillStyle = ag; ctx.fill();
  ctx.globalAlpha = 0.25; line(ctx, -60, 300, -90, 40, 10, R.skinD); line(ctx, 10, 300, 0, 30, 10, R.skinD); line(ctx, 80, 300, 100, 40, 10, R.skinD); ctx.globalAlpha = 1; // tendons
  fillRR(ctx, -235, 920, 470, 220, 36, R.shirt); line(ctx, -230, 936, 230, 936, 12, R.shirtD); circle(ctx, 150, 990, 8, '#f2f6fa');
  const fade = ctx.createLinearGradient(0, 0, 0, 300); fade.addColorStop(0, 'rgba(241,245,249,1)'); fade.addColorStop(1, 'rgba(241,245,249,0)'); ctx.fillStyle = fade; ctx.fillRect(-260, -30, 520, 330);
  ctx.restore();
  const s = 0.92; const k2 = lt;
  let st = {};
  if (lt > 1.6 && lt < 3.2) st = { l: C.blue, r: C.blue };
  if (lt >= 3.2 && lt < 4.0) st = { buzz: Math.floor(lt * 6) % 2 };
  if (lt >= 4.0 && lt < 4.8) st = { sos: lt < 4.6 ? 1 : 0, l: C.red, r: C.red };
  if (lt >= 4.8 && lt < 5.4) st = bandState('left', (lt - 4.8));
  if (lt >= 5.4 && lt < 6.0) st = bandState('right', (lt - 5.4));
  if (lt >= 7.2) st = { l: C.mint, r: C.mint, ...(Math.floor((lt - 7.2) / 0.5) % 4 === 0 ? {} : {}) };
  ctx.save(); rr(ctx, bx - 520, by - 160, 1040, 320, 0); ctx.clip();
  band(ctx, bx, by, s, st, t); ctx.restore();
  // strap edges wrap shading
  ctx.save(); const sg = ctx.createLinearGradient(bx - 440, 0, bx + 440, 0); sg.addColorStop(0, 'rgba(241,245,249,1)'); sg.addColorStop(0.2, 'rgba(241,245,249,0)'); sg.addColorStop(0.8, 'rgba(241,245,249,0)'); sg.addColorStop(1, 'rgba(241,245,249,1)');
  ctx.fillStyle = sg; ctx.fillRect(bx - 440, by - 80, 880, 160); ctx.restore();
  // callouts
  const co = (a, b, px, py, lx, ly, s1, s2, right) => {
    const k = fadeIO(lt, a, b, 0.3) * (1 - slide); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; line(ctx, px, py, lx, ly, 3, C.navy); circle(ctx, px, py, 8, C.navy);
    const w = chip(ctx, s1, lx + (right ? 12 : -12), ly - 26, { align: right ? 'left' : 'right', size: 26 });
    if (s2) text(ctx, s2, lx + (right ? 24 : -24), ly + 52, 21, C.slate, { weight: 600, align: right ? 'left' : 'right' });
    ctx.restore();
  };
  co(1.4, 3.4, bx + 22 * s, by - 73 * s, bx + 380, by - 250, 'Two colour LEDs', 'blue · amber · purple · red', true);
  co(3.0, 4.2, bx - 128 * s, by - 55 * s, bx - 380, by - 250, 'Buzzer', 'for urgent alerts only', false);
  co(3.8, 5.0, bx + 112 * s, by + 4 * s, bx + 400, by + 40, 'SOS button', 'hold 3 s for help', true);
  co(4.6, 6.0, bx - 225 * s, by, bx - 400, by + 160, 'Left motor', 'thumb side', false);
  co(5.2, 6.0, bx + 225 * s, by, bx + 400, by + 200, 'Right motor', 'little-finger side', true);
  // phone + BLE link
  const pk = easeOut(seg(lt, 6.0, 6.9));
  if (pk > 0) {
    const px = lerp(1900, 1240, pk);
    phone(ctx, IMG.home, px, 130, 800);
    for (let i = 0; i < 6; i++) { const ph = ((t * 0.9 + i / 6) % 1); const xx = lerp(bx + 160, px - 30, ph); ctx.save(); ctx.globalAlpha = pk * Math.sin(ph * Math.PI); circle(ctx, xx, by - 40 - Math.sin(ph * Math.PI) * 120, 9, C.blue); ctx.restore(); }
    chip(ctx, 'Connected · Bluetooth LE', px - 40, 820, { dot: C.mint, size: 24, align: 'right', alpha: seg(lt, 6.8, 7.2) });
  }
  title(ctx, t, 9.3, 18.7, 'Meet WearCare', 'A wristband + app that speaks through touch and light');
}

function s3(ctx, t, lt) {
  const d = lt * 150; const rx = 2400 + d; const camX = rx - 960;
  const fg = street(ctx, camX, { t, traffic: [{ x: 2200 - lt * 500, kind: '#E0A43A' }] });
  const left = lt >= 5.2;
  const mode = left ? 'left' : 'right'; const ml = left ? lt - 5.4 : lt - 1.0;
  const st = ml > 0 ? bandState(mode, ml) : {};
  walker(ctx, camX, rx, d * 0.03, { bandCol: st.l || st.r || null });
  fg();
  // turn sign above head
  const sk = fadeIO(lt, 0.6, 9.8) * (1 + Math.sin(t * 6) * 0.04);
  arrowSign(ctx, 960, 330, sk, left ? -1 : 1);
  chip(ctx, left ? 'Turn left onto JP Road' : 'Turn right in 50 m', 960, 400, { align: 'center', size: 24, alpha: fadeIO(lt, 0.8, 9.8) });
  insetCard(ctx, 60, 560, 560, 330, ml > 0 ? mode : 'none', Math.max(0, ml), t, left ? 'Left motor · 2 short pulses' : 'Right motor · 1 long pulse', left ? '200 ms × 2 · left LED blue' : '600 ms · right LED blue', fadeIO(lt, 0.4, 10));
  phone(ctx, left ? IMG.s_journey_L : IMG.s_journey_active, 1440, 150, 780, { alpha: easeOut(seg(lt, 0.3, 0.9)) });
  title(ctx, t, 19.3, 28.8, 'Turn-by-turn, on the wrist', 'No map to read: the phone stays in his pocket');
}

function s4(ctx, t, lt) {
  if (lt < 11) {
    // lane: walk in, wrong-direction alert, stop, turn, then lost/confused + phone
    const stopAt = 3.0; const v = 150; let d;
    if (lt < stopAt) d = v * lt - (lt > 1.5 ? 0.5 * (v / 1.5) * (lt - 1.5) ** 2 : 0); else d = v * stopAt - 0.5 * (v / 1.5) * 2.25;
    const backD = lt > 4.0 && lt < 5.4 ? (lt - 4.0) * 120 : lt >= 5.4 ? 168 : 0;
    const rx = 4000 + d - backD; const camX = 4000 - 700;
    const fg = street(ctx, camX, { lane: true, t });
    const wrong = lt >= 1.5 && lt < 4.3; const st = wrong ? bandState('wrong', lt - 1.5) : lt >= 4.3 && lt < 6 ? bandState('straight', 0) : {};
    const facing = lt > 3.6 && lt < 6.0 ? -1 : 1;
    let pose;
    if (lt < stopAt) pose = walkPose(d * 0.03, 1 - seg(lt, 2.2, 3.0));
    else if (lt < 4.0) pose = POSES.stand; else if (lt < 5.4) pose = walkPose(backD * 0.03, 1);
    else if (lt < 6.0) pose = POSES.stand;
    else if (lt < 7.3) pose = mixPose(POSES.stand, POSES.confused, seg(lt, 6.0, 6.5));
    else pose = mixPose(POSES.confused, POSES.phoneLook, seg(lt, 7.3, 7.8));
    person(ctx, { x: rx - camX, y: GROUND, s: PS, facing, pose, ch: R, bandCol: st.l || st.r || null, worried: lt > 1.6 && (lt < 4.3 || lt > 6.0), phone: lt > 7.5 });
    fg();
    if (wrong) uturn(ctx, rx - camX + 10, 330, 1 + Math.sin(t * 10) * 0.06, C.amber);
    chip(ctx, 'Off route · unfamiliar lane', rx - camX, 410, { align: 'center', size: 22, bg: '#FEF3C7', col: '#92400E', alpha: fadeIO(lt, 1.6, 4.3) });
    chip(ctx, 'Back on route ✓', rx - camX, 410, { align: 'center', size: 22, dot: C.mint, alpha: fadeIO(lt, 4.4, 5.9) });
    insetCard(ctx, 60, 560, 560, 330, wrong ? 'wrong' : lt < 6 ? 'straight' : 'none', Math.max(0, lt - 1.5), t, 'Both motors + amber LEDs', 'pulse until he turns around', fadeIO(lt, 1.0, 6.0));
    title(ctx, t, 29.3, 35.0, 'Wrong turn? Turn back.', 'Both sides pulse amber; normal turns pause until he’s back on track');
    // lost: phone guidance
    const pk = easeOut(seg(lt, 6.3, 7.0)) * (1 - seg(lt, 10.6, 11));
    if (pk > 0) {
      const px = 1420, py = 140, ph = 800; phone(ctx, IMG.s_location_outside, px, py, ph, { alpha: pk, scale: lerp(0.9, 1, pk) });
      phoneMark(ctx, px, py, ph, 40, 553, 310, 60, seg(lt, 7.2, 7.6) * (1 - seg(lt, 8.4, 8.7)), C.amber);
      phoneMark(ctx, px, py, ph, 49, 636, 290, 51, seg(lt, 8.5, 8.9));
      tap(ctx, px + 194 * (ph - 52) / 844, py + 52 + 661 * (ph - 52) / 844, seg(lt, 9.1, 9.7));
      chip(ctx, 'Guiding him home →', px - 40, py + 600, { align: 'right', size: 24, dot: C.blue, alpha: seg(lt, 9.4, 9.8) });
    }
    title(ctx, t, 35.3, 40.0, 'Feeling lost? Clear next steps.', 'Stay calm · one big button: Take me home');
  } else {
    // daughter at office sees the live location
    const k = lt - 11;
    office(ctx);
    fillRR(ctx, 470, 840, 170, 20, 6, '#475569'); line(ctx, 555, 860, 555, 990, 14, '#475569'); // chair
    const pp = mixPose(POSES.sitBench, { ...POSES.sitBench, fa: [1.35, 1.45], ba: [1.2, 1.55], head: 0.45, lean: 0.08 }, 1);
    person(ctx, { x: 560, y: 940, s: PS, facing: 1, pose: pp, ch: CHAR.priya, phone: true });
    const px = 1180, py = 140, ph = 800; phone(ctx, IMG.location, px, py, ph, { alpha: easeOut(seg(k, 0, 0.5)) });
    // notification banner on her phone
    const nk = easeOut(seg(k, 0.5, 0.9));
    if (nk > 0) { ctx.save(); ctx.globalAlpha = nk * (1 - seg(k, 3.0, 3.4)); card(ctx, px - 30, py + 10 + (1 - nk) * -40, 430, 112, { r: 26 });
      fillRR(ctx, px - 6, py + 36 + (1 - nk) * -40, 54, 54, 14, '#FEF3C7'); text(ctx, '!', px + 21, py + 76 + (1 - nk) * -40, 34, '#B45309', { weight: 900, align: 'center' });
      text(ctx, 'Safe-zone alert', px + 66, py + 56 + (1 - nk) * -40, 25, C.navy, { weight: 800 }); text(ctx, 'Ramesh is 1.3 km from home', px + 66, py + 90 + (1 - nk) * -40, 21, C.slate, { weight: 600 }); ctx.restore(); }
    chip(ctx, 'Priya · his daughter', 560, 470, { align: 'center', size: 24, alpha: fadeIO(k, 0.3, 4) });
    title(ctx, t, 40.2, 43.8, 'His family can see him', 'Live location and safe-zone alerts on the caregiver app', { y: 110 });
  }
}

function s5(ctx, t, lt) {
  park(ctx, 200);
  ctx.save(); ctx.translate(720, 960); ctx.scale(1.25, 1.25); benchDraw(ctx, 0, 0); ctx.restore();
  person(ctx, { x: 700, y: 960, s: PS, facing: 1, pose: POSES.sitBench, ch: R, bandCol: bandState('med', Math.max(0, lt - 1.0)).l || null });
  chip(ctx, '8:00 AM · medicine time', 1010, 470, { align: 'center', size: 26, dot: C.purple, alpha: fadeIO(lt, 0.5, 6.8) });
  insetCard(ctx, 60, 140, 560, 330, lt > 1.0 ? 'med' : 'none', Math.max(0, lt - 1.0), t, 'Purple · 3 gentle pulses', 'buzzer stays off: no startle', fadeIO(lt, 0.4, 7.0));
  const px = 1440, py = 140, ph = 800; phone(ctx, IMG.home_med || IMG.home, px, py, ph, { alpha: easeOut(seg(lt, 0.8, 1.4)) });
  phoneMark(ctx, px, py, ph, 24, 204, 342, 300, seg(lt, 2.2, 2.6) * (1 - seg(lt, 3.8, 4.1)), C.purple);
  tap(ctx, px + 160 * (ph - 52) / 844, py + 52 + 452 * (ph - 52) / 844, seg(lt, 4.6, 5.2));
  chip(ctx, 'Marked as taken ✓', px - 40, py + 420, { align: 'right', size: 24, dot: C.mint, alpha: seg(lt, 5.0, 5.4) });
  title(ctx, t, 44.3, 50.8, 'Silent medicine reminders', 'Lisinopril 10 mg · Mark as taken in one tap', { x: 680, y: 140, size: 54 });
}

function s6(ctx, t, lt) {
  const v = 150; const tripAt = 1.5; const d = Math.min(lt, tripAt + 0.35) * v; const rx = 7000 + d; const camX = 7000 - 600;
  const shake = lt > 2.45 && lt < 3.0 ? Math.sin(lt * 90) * 10 * (1 - seg(lt, 2.45, 3.0)) : 0;
  ctx.save(); ctx.translate(shake, 0);
  const fg = street(ctx, camX, { t, traffic: [{ x: -400 + lt * 260, kind: '#9CA3AF' }] });
  // crack / raised tile
  fillRR(ctx, 7000 + tripAt * v + 70 - camX, GROUND - 8, 70, 12, 3, '#A8A091');
  let pose; if (lt < tripAt) pose = walkPose(d * 0.03); else if (lt < 2.0) pose = mixPose(walkPose(d * 0.03), POSES.trip, ease(seg(lt, tripAt, 2.0))); else pose = mixPose(POSES.trip, POSES.fallen, ease(seg(lt, 2.0, 2.55)));
  const mode = lt >= 9.0 ? 'sos' : lt >= 4.0 ? 'fall' : 'none'; const st = bandState(mode, lt >= 9 ? lt - 9 : lt - 4);
  person(ctx, { x: rx - camX + (lt > 2 ? 40 * seg(lt, 2, 2.55) : 0), y: GROUND, s: PS, facing: 1, pose, ch: R, bandCol: st.l || null, worried: lt > 2 });
  fg(); ctx.restore();
  // impact ring
  const ik = seg(lt, 2.45, 3.1); if (ik > 0 && ik < 1) { ctx.save(); ctx.globalAlpha = 1 - ik; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(rx - camX + 60, GROUND - 40, 40 + ik * 160, 0, 6.3); ctx.stroke(); ctx.restore(); }
  // sensor card
  const sk = fadeIO(lt, 2.9, 11, 0.4);
  if (sk > 0) {
    ctx.save(); ctx.globalAlpha = sk; card(ctx, 60, 120, 560, 290, { r: 28 });
    text(ctx, 'MPU6050 motion sensor', 92, 170, 26, C.navy, { weight: 800 });
    // spike graph
    ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = 92 + i * 4; const s = i > 58 && i < 66 ? (i % 2 ? -60 : 40) : Math.sin(i * 0.7) * 5; i ? ctx.lineTo(x, 225 + s) : ctx.moveTo(x, 225 + s); } ctx.lineWidth = 3; ctx.strokeStyle = C.red; ctx.stroke();
    [['Impact > 2.5 g', 3.1], ['Posture changed > 45°', 3.5], ['Still for 2 s', 3.9]].forEach(([s, a], i) => { const k = seg(lt, a, a + 0.3); if (k > 0) { ctx.save(); ctx.globalAlpha = k; circle(ctx, 104, 300 + i * 36, 12, C.mint); text(ctx, '✓', 104, 307 + i * 36, 16, '#fff', { weight: 900, align: 'center' }); text(ctx, s, 128, 308 + i * 36, 22, C.navy, { weight: 700 }); ctx.restore(); } });
    ctx.restore();
  }
  // band card with countdown ring
  const bk = fadeIO(lt, 3.8, 11, 0.4);
  if (bk > 0) {
    insetCard(ctx, 60, 430, 560, 360, mode, lt >= 9 ? lt - 9 : lt - 4, t, lt >= 9 ? 'SOS mode' : 'Fall countdown · 10 s', lt >= 9 ? 'red flash · buzzer · both motors' : 'hold SOS 3 s to cancel a false alarm', bk);
    if (lt < 9) { ctx.save(); ctx.globalAlpha = bk; const k = seg(lt, 4.0, 9.0); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(560, 488, 34, 0, 6.3); ctx.stroke();
      ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(560, 488, 34, -Math.PI / 2, -Math.PI / 2 + (1 - k) * Math.PI * 2); ctx.stroke(); ctx.restore(); }
  }
  const pk = easeOut(seg(lt, 4.3, 4.9)); if (pk > 0) phone(ctx, IMG.sos_mode_fall, 1440, 140, 800, { alpha: pk * (1 - seg(lt, 10.6, 11)), scale: lerp(0.92, 1, pk) });
  if (lt >= 9) { const f = 0.5 + 0.5 * Math.sin((lt - 9) * 12); ctx.save(); const vg = ctx.createRadialGradient(W / 2, H / 2, 400, W / 2, H / 2, 1100); vg.addColorStop(0, 'rgba(239,68,68,0)'); vg.addColorStop(1, `rgba(239,68,68,${0.35 * f})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    chip(ctx, 'SOS activated', 1030, 170, { align: 'center', size: 40, bg: C.red, col: '#fff', alpha: seg(lt, 9.0, 9.3) }); }
  title(ctx, t, 51.3, 59.0, 'A fall? WearCare notices.', 'Countdown first, so false alarms can be cancelled', { x: 680, y: 130, size: 54 });
}

function s7(ctx, t, lt) {
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0F172A'); g.addColorStop(1, '#1E293B'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(148,163,184,0.08)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const bx = 330, by = 560;
  for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.5; ctx.strokeStyle = C.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(bx, by, 120 + ph * 420, 0, 6.3); ctx.stroke(); ctx.restore(); }
  band(ctx, bx, by, 0.42, bandState('sos', lt), t);
  const ph1 = easeOut(seg(lt, 0.3, 0.9)), ph2 = easeOut(seg(lt, 1.2, 1.8));
  phone(ctx, IMG.sos_view_help, 760, 190, 760, { alpha: ph1, rot: -0.03 });
  phone(ctx, IMG.sos_incident, 1300, 190, 760, { alpha: ph2, rot: 0.03 });
  chip(ctx, 'Ramesh’s phone', 760 + 175, 110, { align: 'center', size: 24, alpha: ph1 });
  chip(ctx, 'Priya’s phone', 1300 + 175, 110, { align: 'center', size: 24, alpha: ph2 });
  for (const [x2, a] of [[750, 0.3], [1290, 1.2]]) { const k = seg(lt, a, a + 0.6); for (let i = 0; i < 10; i++) { const ph = (t * 0.8 + i / 10) % 1; if (ph > k) continue; ctx.save(); ctx.globalAlpha = 0.8 * Math.sin(ph * Math.PI); circle(ctx, lerp(bx + 140, x2, ph), lerp(by - 30, 560, ph) - Math.sin(ph * Math.PI) * 140, 7, '#FCA5A5'); ctx.restore(); } }
  chip(ctx, 'Neighbour Mrs. Kapoor · 1 min away', 90, 790, { size: 24, dot: C.mint, alpha: seg(lt, 2.6, 3.0) });
  chip(ctx, 'Ambulance 108 · one tap', 90, 870, { size: 24, dot: C.red, alpha: seg(lt, 3.4, 3.8) });
  title(ctx, t, 62.2, 69.8, 'Family & neighbours alerted', 'Live GPS location shared instantly', { col: '#fff', sub: '#94A3B8', y: 190, x: 90, size: 44 });
}

function s8(ctx, t, lt) {
  const camX = 6400 + 200; const fg = street(ctx, camX, { t });
  const rX = 7000 + 1.85 * 150 + 40 - camX; // where he fell
  person(ctx, { x: rX, y: GROUND, s: PS, facing: 1, pose: POSES.fallen, ch: R, bandCol: bandState('sos', lt).l || null, worried: true });
  // passer-by runs in from the right and kneels
  const hx = lerp(2100, rX + 250, ease(seg(lt, 0, 1.9)));
  const hp = lt < 1.9 ? walkPose(lt * 9, 1, 1) : mixPose(walkPose(1.9 * 9, 1, 1), POSES.kneel, ease(seg(lt, 1.9, 2.4)));
  person(ctx, { x: hx, y: GROUND + 4, s: PS, facing: -1, pose: hp, ch: CHAR.helper, phone: lt > 2.6 });
  fg();
  chip(ctx, 'A passer-by stops to help', hx, 380, { align: 'center', size: 22, alpha: fadeIO(lt, 2.3, 5.0) });
  const px = 1440, py = 140, ph = 800; const a = easeOut(seg(lt, 0.6, 1.2));
  const img = lt < 5.4 ? IMG.medical_info : lt < 7.6 ? IMG.fa1 : IMG.fa_keepstill;
  phone(ctx, img, px, py, ph, { alpha: a });
  phoneMark(ctx, px, py, ph, 23, 266, 358, 75, seg(lt, 2.6, 3.0) * (1 - seg(lt, 5.0, 5.3)), C.red);
  chip(ctx, 'Bystander screen · anyone can read it', px - 40, py + 90, { align: 'right', size: 22, alpha: a * fadeIO(lt, 0.8, 5.2) });
  title(ctx, t, 70.3, 79.8, 'Anyone nearby can help', 'Medical info, warnings, and step-by-step first aid');
}

function s9(ctx, t, lt) {
  const camX = 6400 + 200; const amb = lerp(2500, 1720, easeOut(seg(lt, 0.2, 2.4)));
  const fg = street(ctx, camX, { t, traffic: [{ x: amb, kind: 'ambulance', dy: -40 }] });
  const rX = 7000 + 1.85 * 150 + 40 - camX;
  person(ctx, { x: rX, y: GROUND, s: PS, facing: 1, pose: mixPose(POSES.fallen, POSES.sitUp, ease(seg(lt, 0.3, 1.6))), ch: R, bandCol: null, worried: lt < 1.6 });
  person(ctx, { x: rX + 250, y: GROUND + 4, s: PS, facing: -1, pose: POSES.kneel, ch: CHAR.helper });
  const kx = lerp(-200, rX - 210, ease(seg(lt, 0, 2.0)));
  person(ctx, { x: kx, y: GROUND - 4, s: PS * 0.98, facing: 1, pose: lt < 2.0 ? walkPose(lt * 7, 1, 0.4) : mixPose(POSES.stand, { ...POSES.stand, fa: [1.2, 0.3], lean: 0.25, head: 0.3 }, seg(lt, 2.0, 2.5)), ch: CHAR.kapoor });
  fg();
  chip(ctx, 'Priya · on the way', 1480, 190, { size: 26, dot: C.mint, alpha: fadeIO(lt, 1.2, 6) });
  chip(ctx, 'Everyone kept informed', 1480, 270, { size: 22, alpha: fadeIO(lt, 3.0, 6) });
  title(ctx, t, 80.3, 85.8, 'Help arrives. No guessing.', 'The right people, the right steps, in minutes');
}

function s10(ctx, t, lt) {
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(lt, 0.1, 0.9));
  ctx.save(); ctx.globalAlpha = k; band(ctx, W / 2, 400 - (1 - k) * 30, 0.62, { l: C.mint, r: C.mint }, t); ctx.restore();
  text(ctx, 'WearCare', W / 2, 660, 96, C.navy, { weight: 800, align: 'center', alpha: seg(lt, 0.4, 1.0) });
  text(ctx, 'Care that stays close.', W / 2, 730, 40, C.slate, { weight: 600, align: 'center', alpha: seg(lt, 0.8, 1.4) });
  const items = [['Guidance', C.blue], ['Safety', C.red], ['Family connection', C.mint]];
  let x = W / 2 - 330; items.forEach(([s, c], i) => { const w = chip(ctx, s, x, 800, { size: 24, dot: c, alpha: seg(lt, 1.3 + i * 0.2, 1.7 + i * 0.2) }); x += w + 24; });
}

const SCENES = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
window.render = (t) => {
  const ctx = document.getElementById('c').getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; noShadow(ctx); ctx.clearRect(0, 0, W, H);
  let i = SC.findIndex((s, k) => t >= s && t < SC[k + 1]); if (i < 0) i = SCENES.length - 1;
  ctx.save(); SCENES[i](ctx, t, t - SC[i]); ctx.restore();
  if (i < 9) tag(ctx);
  for (const [a, b, s] of CAPS) if (t >= a - 0.3 && t <= b + 0.3) caption(ctx, s, t, a, b);
  // dip-to-white between scenes
  let dip = 0; for (let k = 1; k < SC.length - 1; k++) dip = Math.max(dip, 1 - Math.abs(t - SC[k]) / 0.22);
  dip = Math.max(dip, 1 - t / 0.6, seg(t, DUR - 0.6, DUR));
  if (dip > 0) { ctx.fillStyle = `rgba(248,250,252,${clamp(dip)})`; ctx.fillRect(0, 0, W, H); }
};
window.DUR = DUR;
