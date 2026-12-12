// WearCare ad — drawing library (canvas 2D, 1920x1080). Everything is a pure function of time.
const W = 1920, H = 1080;
const FF = '"SF Pro Display","SF Pro Text",-apple-system,"Helvetica Neue",Arial,sans-serif';
const C = {
  bg: '#F8FAFC', navy: '#0F172A', slate: '#64748B', blue: '#2563EB', mint: '#10B981',
  purple: '#8B5CF6', amber: '#F59E0B', red: '#EF4444', white: '#FFFFFF',
};

// ── math ─────────────────────────────────────────────
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOut = (k) => 1 - Math.pow(1 - k, 3);
const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const fadeIO = (t, a, b, f = 0.35) => Math.min(seg(t, a, a + f), 1 - seg(t, b - f, b));
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// ── primitives ───────────────────────────────────────
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function fillRR(ctx, x, y, w, h, r, fill) { rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
function circle(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
function line(ctx, x1, y1, x2, y2, w, col) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function text(ctx, s, x, y, size, col, { weight = 700, align = 'left', base = 'alphabetic', alpha = 1, ls = 0 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${weight} ${size}px ${FF}`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = base;
  if (ls) ctx.letterSpacing = ls + 'px';
  ctx.fillText(s, x, y); ctx.restore();
}
function wrap(ctx, s, maxW, size, weight = 600) {
  ctx.font = `${weight} ${size}px ${FF}`; const words = s.split(' '); const lines = []; let cur = '';
  for (const w of words) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > maxW && cur) { lines.push(cur); cur = w; } else cur = n; }
  if (cur) lines.push(cur); return lines;
}
function shadow(ctx, blur = 30, y = 12, col = 'rgba(15,23,42,0.25)') { ctx.shadowColor = col; ctx.shadowBlur = blur; ctx.shadowOffsetY = y; ctx.shadowOffsetX = 0; }
function noShadow(ctx) { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }

// ── people ───────────────────────────────────────────
// Angles: 0 = straight down, positive = forward (toward facing). shin = thigh - knee; forearm = upper + elbow.
const POSES = {
  stand: { hx: 0, hy: -146, lean: 0.06, head: 0.04, fl: [0.03, 0.04], bl: [-0.03, 0.04], fa: [0.08, 0.15], ba: [-0.06, 0.12] },
  sitBench: { hx: 0, hy: -78, lean: -0.04, head: 0.05, fl: [1.5, 1.52], bl: [1.45, 1.4], fa: [0.55, 0.75], ba: [0.45, 0.8] },
  fallen: { hx: 0, hy: -22, lean: -0.75, head: 0.15, fl: [1.42, 0.25], bl: [1.52, 0.75], fa: [0.7, 0.9], ba: [-0.7, -0.15] },
  sitUp: { hx: 0, hy: -24, lean: -0.25, head: 0.1, fl: [1.3, 1.0], bl: [1.5, 0.35], fa: [0.9, 0.6], ba: [-0.35, 0.1] },
  trip: { hx: 25, hy: -120, lean: 0.9, head: 0.3, fl: [0.8, 0.5], bl: [-0.6, 0.6], fa: [2.0, 0.2], ba: [1.6, 0.3] },
  kneel: { hx: 0, hy: -86, lean: 0.38, head: 0.25, fl: [1.45, 1.45], bl: [-0.05, 1.55], fa: [1.25, 0.25], ba: [0.95, 0.45] },
  confused: { hx: 0, hy: -146, lean: 0.04, head: -0.12, fl: [0.03, 0.04], bl: [-0.03, 0.04], fa: [2.85, 2.35], ba: [-0.06, 0.12] },
  phoneLook: { hx: 0, hy: -146, lean: 0.1, head: 0.42, fl: [0.03, 0.04], bl: [-0.03, 0.04], fa: [0.55, 1.55], ba: [0.35, 1.7] },
  wave: { hx: 0, hy: -146, lean: 0.03, head: 0.0, fl: [0.03, 0.04], bl: [-0.03, 0.04], fa: [2.6, 0.6], ba: [-0.06, 0.12] },
};
function walkPose(ph, amp = 1, run = 0) {
  const s = Math.sin(ph), a = 0.42 + run * 0.25;
  const kneeF = 0.12 + Math.max(0, Math.sin(ph + 1.9)) * (0.75 + run * 0.6);
  const kneeB = 0.12 + Math.max(0, Math.sin(ph + Math.PI + 1.9)) * (0.75 + run * 0.6);
  return {
    hx: 0, hy: -146 + Math.abs(Math.cos(ph)) * 5 * amp, lean: 0.1 + run * 0.2, head: 0.02,
    fl: [s * a * amp, kneeF * amp + 0.04], bl: [-s * a * amp, kneeB * amp + 0.04],
    fa: [-s * (0.38 + run * 0.4) * amp + run * 0.3, 0.2 + run * 1.1], ba: [s * (0.38 + run * 0.4) * amp + run * 0.3, 0.2 + run * 1.1],
  };
}
function mixPose(a, b, k) {
  const m = (x, y) => lerp(x, y, k); const mp = (x, y) => [m(x[0], y[0]), m(x[1], y[1])];
  return { hx: m(a.hx, b.hx), hy: m(a.hy, b.hy), lean: m(a.lean, b.lean), head: m(a.head, b.head), fl: mp(a.fl, b.fl), bl: mp(a.bl, b.bl), fa: mp(a.fa, b.fa), ba: mp(a.ba, b.ba) };
}
const CHAR = {
  ramesh: { skin: '#C98E6B', skinD: '#B47A58', shirt: '#86B7DD', shirtD: '#6D9FC7', pants: '#5B6577', pantsD: '#4C5566', shoe: '#5B3A29', hair: 'white', glasses: true, mustache: true, band: true },
  priya: { skin: '#B97C5A', skinD: '#A56A4A', shirt: '#C2335B', shirtD: '#A82A4E', pants: '#E9DCC8', pantsD: '#D8C9B2', shoe: '#7A4A3A', hair: 'bun', kurta: true },
  kapoor: { skin: '#D19A78', skinD: '#BC8665', shirt: '#7E3A8C', shirtD: '#6B2F78', pants: '#7E3A8C', pantsD: '#6B2F78', shoe: '#6B4A3A', hair: 'greyBun', saree: true },
  helper: { skin: '#A86F4E', skinD: '#935E40', shirt: '#2F9E6F', shirtD: '#278760', pants: '#3D5A80', pantsD: '#324B6B', shoe: '#EDEDED', hair: 'short' },
};
function limb(ctx, x, y, a1, l1, a2, l2, w, col) {
  const x1 = x + Math.sin(a1) * l1, y1 = y + Math.cos(a1) * l1;
  const x2 = x1 + Math.sin(a2) * l2, y2 = y1 + Math.cos(a2) * l2;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  return [x1, y1, x2, y2];
}
// opts: x,y feet ground, s scale, facing ±1, pose, ch (CHAR), bandCol (LED glow color or null), bodyRot
function person(ctx, o) {
  const ch = o.ch, P = o.pose;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale((o.facing || 1) * o.s, o.s);
  if (o.rot) ctx.rotate(o.rot);
  // ground shadow
  ctx.save(); ctx.globalAlpha = 0.18; ctx.beginPath(); ctx.ellipse(P.hx * 0.5, 2, 70, 9, 0, 0, Math.PI * 2); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore();
  const hx = P.hx, hy = P.hy;
  const sx = hx + Math.sin(P.lean) * 112, sy = hy - Math.cos(P.lean) * 112;
  const legW = 25, armW = 17;
  const foot = (pts, col, col2) => { const [kx, ky, fx, fy] = pts; ctx.save(); ctx.translate(fx, fy); fillRR(ctx, -8, -8, 34, 15, 7, col); ctx.restore(); };
  const sleeveArm = (a, col, colSk) => {
    const p = limb(ctx, sx, sy + 6, a[0], 58, a[0] + a[1], 0, armW + 5, col); // upper arm (sleeve)
    const q = limb(ctx, p[0], p[1], a[0] + a[1], 54, 0, 0, armW, colSk);
    circle(ctx, q[0], q[1], 10, colSk);
    return q;
  };
  // back limbs
  const bLeg = limb(ctx, hx, hy, P.bl[0], 72, P.bl[0] - P.bl[1], 70, legW, ch.pantsD); foot(bLeg, ch.shoe);
  sleeveArm(P.ba, ch.shirtD, ch.skinD);
  // saree/kurta skirt behind torso
  if (ch.saree || ch.kurta) {
    ctx.save(); ctx.beginPath();
    const len = ch.saree ? 135 : 70; const sw = ch.saree ? 44 : 34;
    const st = P.hy > -100 ? 0.6 : 1;
    ctx.moveTo(hx - 28, hy - 10); ctx.lineTo(hx + 28, hy - 10);
    ctx.lineTo(hx + sw + Math.sin(P.fl[0]) * 30, hy + len * st); ctx.lineTo(hx - sw + Math.sin(P.bl[0]) * 30, hy + len * st); ctx.closePath();
    ctx.fillStyle = ch.saree ? ch.shirt : ch.shirt; ctx.fill(); ctx.restore();
  }
  // front leg
  const fLeg = limb(ctx, hx, hy, P.fl[0], 72, P.fl[0] - P.fl[1], 70, legW, ch.pants); foot(fLeg, ch.shoe);
  if (ch.saree) { // saree drape over front leg
    ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); const st = P.hy > -100 ? 0.55 : 1;
    ctx.moveTo(hx - 30, hy - 10); ctx.lineTo(hx + 30, hy - 10); ctx.lineTo(hx + 40 + Math.sin(P.fl[0]) * 40, hy + 135 * st); ctx.lineTo(hx - 34, hy + 135 * st); ctx.closePath();
    ctx.fillStyle = ch.shirt; ctx.fill(); ctx.strokeStyle = '#E8B84A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx - 34, hy + 128 * st); ctx.lineTo(hx + 40 + Math.sin(P.fl[0]) * 40, hy + 128 * st); ctx.stroke(); ctx.restore();
  }
  // torso
  line(ctx, hx, hy - 8, sx, sy + 14, 58, ch.shirt);
  if (!ch.saree && !ch.kurta) line(ctx, hx - 1, hy - 4, hx + 1, hy - 4, 58, ch.pants); // belt line hint
  if (ch.mustache) { // shirt pocket + buttons
    ctx.save(); ctx.translate((hx + sx) / 2, (hy + sy) / 2); ctx.rotate(P.lean);
    fillRR(ctx, 4, -30, 16, 14, 3, ch.shirtD); for (let i = 0; i < 4; i++) circle(ctx, -2, -40 + i * 24, 2.4, '#f2f6fa'); ctx.restore();
  }
  if (ch.saree) { ctx.save(); ctx.translate((hx + sx) / 2, (hy + sy) / 2); ctx.rotate(P.lean); ctx.beginPath(); ctx.moveTo(-26, -50); ctx.lineTo(24, 40); ctx.lineWidth = 16; ctx.strokeStyle = '#E8B84A'; ctx.globalAlpha = 0.85; ctx.stroke(); ctx.restore(); }
  // head
  const ha = P.lean + P.head; const nx = sx + Math.sin(P.lean) * 6, ny = sy - 4;
  line(ctx, sx, sy, nx + Math.sin(ha) * 18, ny - Math.cos(ha) * 18, 18, ch.skinD);
  const cx = nx + Math.sin(ha) * 42, cy = ny - Math.cos(ha) * 42;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ha);
  if (ch.hair === 'bun' || ch.hair === 'greyBun') { circle(ctx, -24, -14, 15, ch.hair === 'bun' ? '#1E1A1A' : '#8E8A88'); }
  // face
  ctx.beginPath(); ctx.ellipse(0, 0, 27, 30, 0, 0, Math.PI * 2); ctx.fillStyle = ch.skin; ctx.fill();
  ctx.beginPath(); ctx.ellipse(-14, 4, 7, 9, 0, 0, Math.PI * 2); ctx.fillStyle = ch.skinD; ctx.fill(); // ear
  // hair
  if (ch.hair === 'white') {
    ctx.beginPath(); ctx.ellipse(-8, -6, 23, 26, -0.2, Math.PI * 0.55, Math.PI * 1.5); ctx.lineWidth = 9; ctx.strokeStyle = '#F2F2F0'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(2, -22, 18, 9, 0, Math.PI, Math.PI * 2); ctx.fillStyle = '#EDEDEA'; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
  } else if (ch.hair === 'short') {
    ctx.beginPath(); ctx.ellipse(-2, -14, 28, 20, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.fillStyle = '#1C1714'; ctx.fill();
  } else {
    ctx.beginPath(); ctx.ellipse(-3, -12, 29, 22, 0, Math.PI * 0.85, Math.PI * 2.05); ctx.fillStyle = ch.hair === 'bun' ? '#1E1A1A' : '#8E8A88'; ctx.fill();
  }
  circle(ctx, 14, -2, 3.2, '#2A1F1A'); // eye
  if (ch.glasses) { ctx.beginPath(); ctx.arc(14, -2, 8.5, 0, Math.PI * 2); ctx.lineWidth = 2.5; ctx.strokeStyle = '#3B3B3B'; ctx.stroke(); line(ctx, 5.5, -3, -10, -1, 2.5, '#3B3B3B'); }
  ctx.beginPath(); ctx.moveTo(25, -2); ctx.quadraticCurveTo(33, 8, 24, 10); ctx.fillStyle = ch.skinD; ctx.fill(); // nose
  if (ch.mustache) { ctx.beginPath(); ctx.ellipse(18, 15, 10, 4.5, -0.15, 0, Math.PI * 2); ctx.fillStyle = '#F1F1EE'; ctx.fill(); }
  ctx.beginPath(); ctx.arc(15, 18 + (o.worried ? 6 : 0), 6, o.worried ? Math.PI * 1.15 : 0.15, o.worried ? Math.PI * 1.85 : Math.PI * 0.75); ctx.lineWidth = 2.5; ctx.strokeStyle = '#6B3A2A'; ctx.stroke();
  if (ch.hair === 'bun' || ch.hair === 'greyBun') circle(ctx, 9, 7, 2, '#C2335B'); // bindi-ish blush dot
  ctx.restore();
  // front arm
  const hand = sleeveArm(P.fa, ch.shirt, ch.skin);
  // wrist band on front arm
  if (ch.band) {
    const a = P.fa[0] + P.fa[1]; const bx = hand[0] - Math.sin(a) * 12, by = hand[1] - Math.cos(a) * 12;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-a); fillRR(ctx, -13, -8, 26, 16, 5, '#1C1F24');
    if (o.bandCol) { ctx.shadowColor = o.bandCol; ctx.shadowBlur = 18; circle(ctx, 0, 0, 4.5, o.bandCol); }
    ctx.restore();
  }
  if (o.phone) { ctx.save(); ctx.translate(hand[0], hand[1] - 6); ctx.rotate(-0.25); fillRR(ctx, -9, -26, 20, 36, 4, '#111'); fillRR(ctx, -7, -24, 16, 31, 3, '#9CC3F5'); ctx.restore(); }
  ctx.restore();
  return { hand };
}

// ── band (top view) ─────────────────────────────────
// st: { l, r: LED colours or null, vl, vr: vibration 0..1, buzz: 0..1, sos: pressed 0..1, buzzOff: bool }
function band(ctx, cx, cy, s, st = {}, t = 0) {
  if (window.__sfx) { const f = window.__sfx; f.v = Math.max(f.v, st.vl || 0, st.vr || 0); f.b = Math.max(f.b, st.buzz || 0); if (st.buzz) f.bc = st.buzzCol || 'red'; }
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  // strap
  const strap = (dir) => {
    ctx.save(); ctx.scale(dir, 1);
    fillRR(ctx, 170, -62, 330, 124, 22, '#26292E');
    for (let i = 0; i < 7; i++) fillRR(ctx, 270 + i * 32, -46, 12, 92, 6, '#1B1D21');
    ctx.restore();
  };
  strap(-1); strap(1);
  // lugs with motors
  const lug = (dir, v) => {
    const jx = v ? Math.sin(t * 120) * 3 * v : 0;
    ctx.save(); ctx.translate(dir * 225 + jx, 0);
    fillRR(ctx, -58, -70, 116, 140, 30, '#2D3036');
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4;
    for (let k = 1; k <= 2; k++) { ctx.beginPath(); ctx.arc(0, 0, 12 * k + 4, -0.7, 0.7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 12 * k + 4, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); }
    circle(ctx, 0, 0, 6, 'rgba(255,255,255,0.45)');
    ctx.restore();
    if (v > 0.02) { // waves
      for (let k = 0; k < 3; k++) {
        const ph = ((t * 2.2 + k / 3) % 1);
        ctx.save(); ctx.globalAlpha = v * (1 - ph) * 0.9; ctx.strokeStyle = st.waveCol || '#93C5FD'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(dir * 225, 0, 80 + ph * 110, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    }
  };
  lug(-1, st.vl || 0); lug(1, st.vr || 0);
  // body
  shadow(ctx, 30, 12, 'rgba(0,0,0,0.35)');
  fillRR(ctx, -175, -100, 350, 200, 56, '#24272C'); noShadow(ctx);
  const g = ctx.createLinearGradient(0, -100, 0, 100); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.15)');
  rr(ctx, -175, -100, 350, 200, 56); ctx.fillStyle = g; ctx.fill();
  // buzzer grill
  for (let i = 0; i < 4; i++) line(ctx, -140 + i * 15, -40, -116 + i * 15, -70, 6, '#111316');
  // LEDs
  const led = (x, col) => {
    fillRR(ctx, x - 15, -84, 30, 22, 9, '#101214');
    if (col) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 40; fillRR(ctx, x - 12, -81, 24, 16, 7, col); ctx.globalAlpha = 0.35; circle(ctx, x, -73, 44, col); ctx.restore(); }
  };
  led(-22, st.l); led(22, st.r);
  // logo
  text(ctx, 'WearCare', -38, 22, 38, '#F1F5F9', { weight: 600, align: 'center' });
  ctx.beginPath(); ctx.moveTo(-80, 52); ctx.lineTo(-48, 52); ctx.lineTo(-40, 40); ctx.lineTo(-32, 64); ctx.lineTo(-24, 46); ctx.lineTo(-18, 52); ctx.lineTo(6, 52);
  ctx.lineWidth = 3.5; ctx.strokeStyle = '#CBD5E1'; ctx.stroke();
  // SOS button
  const p = st.sos || 0;
  ctx.save(); ctx.translate(112, 4); ctx.scale(1 - p * 0.06, 1 - p * 0.06);
  shadow(ctx, 8, 4 * (1 - p), 'rgba(0,0,0,0.5)'); fillRR(ctx, -38, -28, 76, 56, 14, p ? '#D92D2D' : '#EF3B3B'); noShadow(ctx);
  text(ctx, 'SOS', 0, 11, 28, '#fff', { weight: 800, align: 'center' }); ctx.restore();
  // buzzer sound
  if (st.buzz > 0.02) {
    for (let k = 0; k < 3; k++) { ctx.save(); ctx.globalAlpha = st.buzz * (0.9 - k * 0.25); ctx.strokeStyle = st.buzzCol || '#FCA5A5'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(-128, -55, 70 + k * 30, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke(); ctx.restore(); }
  }
  if (st.buzzOff) {
    ctx.save(); ctx.translate(-150, -150); fillRR(ctx, -34, -34, 68, 68, 20, 'rgba(255,255,255,0.95)');
    ctx.fillStyle = C.slate; ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(-6, -8); ctx.lineTo(6, -18); ctx.lineTo(6, 18); ctx.lineTo(-6, 8); ctx.lineTo(-16, 8); ctx.closePath(); ctx.fill();
    line(ctx, -20, -20, 20, 20, 5, C.red); ctx.restore();
  }
  ctx.restore();
}

// band state from mode + local time (seconds since mode start)
function bandState(mode, lt) {
  const ms = (lt * 1000);
  const on = (period, onMs, off = 0) => ((ms - off) % period + period) % period < onMs;
  switch (mode) {
    case 'right': { const c = ms % 1800; return { r: C.blue, vr: c < 600 ? 1 : 0 }; }
    case 'left': { const c = ms % 1800; return { l: C.blue, vl: (c < 200 || (c > 400 && c < 600)) ? 1 : 0 }; }
    case 'straight': return { l: C.blue, r: C.blue };
    case 'wrong': { const a = on(600, 300); return { l: a ? C.amber : null, r: a ? C.amber : null, vl: a ? 1 : 0, vr: a ? 1 : 0, buzz: on(600, 150) ? 1 : 0, buzzCol: '#FCD34D', waveCol: '#FCD34D' }; }
    case 'med': { const n = Math.floor(ms / 1000); const a = n < 3 && ms % 1000 < 500; return { l: n < 3 ? C.purple : null, r: n < 3 ? C.purple : null, vl: a ? 1 : 0, vr: a ? 1 : 0, buzzOff: true, waveCol: '#C4B5FD' }; }
    case 'fall': { const a = on(400, 200); return { l: a ? C.red : null, r: a ? C.red : null, buzz: on(800, 250) ? 1 : 0 }; }
    case 'sos': { const a = on(240, 120); const v = (ms % 3000) < 2000 ? 1 : 0; return { l: a ? C.red : null, r: a ? C.red : null, vl: v, vr: v, buzz: 1, waveCol: '#FCA5A5' }; }
    case 'green': return { l: C.mint, r: C.mint };
    default: return {};
  }
}

// ── phone mockup ────────────────────────────────────
function phone(ctx, img, x, y, h, { sy = 0, alpha = 1, scale = 1, rot = 0 } = {}) {
  if (alpha <= 0) return;
  const w = h * 390 / 844;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.scale(scale, scale); ctx.translate(-w / 2, -h / 2);
  shadow(ctx, 50, 24, 'rgba(15,23,42,0.35)'); fillRR(ctx, -12, -12, w + 24, h + 24, 58, '#0E1116'); noShadow(ctx);
  ctx.save(); rr(ctx, 0, 0, w, h, 46); ctx.clip();
  const inset = 52;
  if (img) { ctx.drawImage(img, 2, 2, 1, 1, 0, 0, w, inset); const srcH = img.width * (h - inset) / w; ctx.drawImage(img, 0, sy, img.width, srcH, 0, inset, w, h - inset);
    text(ctx, '9:41', 34, 34, 17, '#0F172A', { weight: 700, alpha: 0.85 }); fillRR(ctx, w - 62, 22, 30, 13, 4, 'rgba(15,23,42,0.75)'); }
  ctx.restore();
  fillRR(ctx, w / 2 - 52, 12, 104, 28, 14, '#0E1116');
  ctx.restore();
  return w;
}
// highlight ring on phone at screen-relative px (in source 390-wide coords)
function phoneMark(ctx, x, y, h, rx, ry, rw, rh, k, col = C.blue, sy = 0) {
  if (k <= 0) return; const sc = (h - 52) / 844; const syc = sy / 3 * sc; y += 52; h -= 52;
  ctx.save(); ctx.globalAlpha = clamp(k); ctx.lineWidth = 6; ctx.strokeStyle = col;
  const pad = 8 + (1 - easeOut(clamp(k))) * 30;
  rr(ctx, x + rx * sc - pad, y + ry * sc - syc - pad, rw * sc + pad * 2, rh * sc + pad * 2, 22); ctx.stroke(); ctx.restore();
}
function tap(ctx, x, y, k) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k; circle(ctx, x, y, 18 + k * 40, 'rgba(37,99,235,0.35)'); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 18 + k * 40, 0, 6.3); ctx.stroke(); ctx.restore(); }

// ── UI overlays ─────────────────────────────────────
function chip(ctx, s, x, y, { bg = 'rgba(255,255,255,0.96)', col = C.navy, size = 26, dot = null, alpha = 1, icon = null, pad = 22, align = 'left' } = {}) {
  if (alpha <= 0) return 0;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `700 ${size}px ${FF}`;
  const tw = ctx.measureText(s).width; const dw = dot ? size * 0.9 : 0; const w = tw + pad * 2 + dw; const h = size * 2;
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  shadow(ctx, 24, 8, 'rgba(15,23,42,0.18)'); fillRR(ctx, x0, y, w, h, h / 2, bg); noShadow(ctx);
  if (dot) { ctx.save(); ctx.shadowColor = dot; ctx.shadowBlur = 12; circle(ctx, x0 + pad + size * 0.3, y + h / 2, size * 0.28, dot); ctx.restore(); }
  text(ctx, s, x0 + pad + dw, y + h / 2 + size * 0.36, size, col, { weight: 700 });
  ctx.restore(); return w;
}
function title(ctx, t, a, b, s1, s2, { x = 96, y = 150, col = C.navy, sub = C.slate, size = 64 } = {}) {
  const k = fadeIO(t, a, b, 0.5); if (k <= 0) return;
  const e = easeOut(seg(t, a, a + 0.7));
  ctx.save(); ctx.globalAlpha = k;
  text(ctx, s1, x + (1 - e) * -40, y, size, col, { weight: 800 });
  if (s2) text(ctx, s2, x + (1 - easeOut(seg(t, a + 0.15, a + 0.85))) * -40, y + size * 0.78, size * 0.45, sub, { weight: 600 });
  ctx.restore();
}
function caption(ctx, s, t, a, b) {
  const k = fadeIO(t, a, b, 0.25); if (k <= 0) return;
  const lines = wrap(ctx, s, 1240, 32, 600); const lh = 44; const h = lines.length * lh + 30;
  ctx.save(); ctx.globalAlpha = k;
  ctx.font = `600 32px ${FF}`; const mw = Math.max(...lines.map((l) => ctx.measureText(l).width));
  fillRR(ctx, W / 2 - mw / 2 - 30, H - 46 - h, mw + 60, h, 18, 'rgba(15,23,42,0.78)');
  lines.forEach((l, i) => text(ctx, l, W / 2, H - 46 - h + 15 + lh * (i + 0.78), 32, '#fff', { weight: 600, align: 'center' }));
  ctx.restore();
}
function tag(ctx) { chip(ctx, 'CONCEPT SIMULATION · PROTOTYPE', W - 40, 34, { size: 16, align: 'right', bg: 'rgba(255,255,255,0.75)', col: C.slate, pad: 16 }); }
function card(ctx, x, y, w, h, { bg = '#fff', r = 28, alpha = 1 } = {}) { ctx.save(); ctx.globalAlpha *= alpha; shadow(ctx, 40, 14, 'rgba(15,23,42,0.22)'); fillRR(ctx, x, y, w, h, r, bg); noShadow(ctx); ctx.restore(); }
function uturn(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(ctx, 0, 0, 52, col); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(16, 24); ctx.lineTo(16, -6); ctx.arc(0, -6, 16, 0, Math.PI, true); ctx.lineTo(-16, 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-28, 10); ctx.lineTo(-16, 26); ctx.lineTo(-4, 10); ctx.stroke(); ctx.restore();
}
function arrowSign(ctx, x, y, s, dir, col = C.blue) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); circle(ctx, 0, 0, 50, col);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.moveTo(6, -16); ctx.lineTo(22, 0); ctx.lineTo(6, 16); ctx.stroke(); ctx.restore();
}
function pin(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -36, -30, -70, 0, -70); ctx.bezierCurveTo(30, -70, 30, -36, 0, 0); ctx.fillStyle = col; ctx.fill(); circle(ctx, 0, -45, 11, '#fff'); ctx.restore();
}
