// node audio.js video_only.sfx.json ../audio out.wav — voiceover + music + sfx, synthesized.
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const [sfxPath, voDir, outWav] = process.argv.slice(2);
const SR = 48000, DUR = 91, N = SR * DUR;
const SC = [0, 9, 19, 29, 44, 51, 62, 70, 80, 86, 91];
const VO_START = [0.6, 9.5, 19.5, 29.5, 44.6, 51.4, 62.4, 70.5, 80.5, 86.6];
const mus = new Float32Array(N), sfx = new Float32Array(N), vo = new Float32Array(N), amb = new Float32Array(N);
const TAU = Math.PI * 2; const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const sceneAt = (t) => { for (let i = 0; i < SC.length - 1; i++) if (t < SC[i + 1]) return i; return 9; };

// ── voiceover ──
VO_START.forEach((st, i) => {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', path.join(voDir, `s${i + 1}.aiff`), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 });
  const a = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4); const o = Math.round(st * SR);
  for (let k = 0; k < a.length && o + k < N; k++) vo[o + k] += a[k] * 1.05;
});
// VO presence envelope for ducking
const duck = new Float32Array(N); { let e = 0; for (let k = 0; k < N; k++) { const x = Math.abs(vo[k]); e = x > e ? e + (x - e) * 0.01 : e * 0.99995; duck[k] = e; } }

// ── music ──
function pad(t0, t1, notes, amp) {
  const a = Math.round(t0 * SR), b = Math.min(N, Math.round((t1 + 1.6) * SR));
  for (const m of notes) { const f = hz(m); for (let k = a; k < b; k++) {
    const t = k / SR, lt = t - t0; const env = Math.min(1, lt / 0.9) * (t > t1 ? Math.max(0, 1 - (t - t1) / 1.6) : 1);
    const s = Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * 2 * f * t + 0.3) + 0.12 * Math.sin(TAU * 3 * f * t) + 0.6 * Math.sin(TAU * f * 1.0025 * t);
    mus[k] += s * env * amp; } }
}
function pluck(t0, m, amp, dec = 0.7) { const f = hz(m); const a = Math.round(t0 * SR), b = Math.min(N, a + SR * 1.4);
  for (let k = a; k < b; k++) { const lt = (k - a) / SR; mus[k] += (Math.sin(TAU * f * lt) + 0.25 * Math.sin(TAU * 2 * f * lt)) * Math.exp(-lt / dec) * Math.min(1, lt / 0.005) * amp; } }
const CALM = [[48, 55, 59, 64], [45, 52, 57, 60], [41, 48, 52, 57], [43, 50, 55, 59]]; // Cmaj7 Am7 Fmaj7 G
const TENSE = [[45, 52, 57, 60], [41, 48, 53, 57], [38, 50, 53, 57], [40, 47, 52, 56]];  // Am F Dm E
const HOPE = [[41, 48, 53, 57], [43, 50, 55, 59], [45, 52, 57, 60], [43, 50, 55, 62]];
let t = 0, ci = 0; while (t < 51) { const ch = CALM[ci % 4]; pad(t, Math.min(t + 4, 51), ch, 0.012); for (let e = 0; e < 8; e++) { const tt = t + e * 0.5; if (tt < 50.6) pluck(tt, ch[[0, 2, 1, 3, 2, 1, 3, 2][e]] + 12, 0.022); } t += 4; ci++; }
t = 51; ci = 0; while (t < 70) { const ch = TENSE[ci % 4]; pad(t, Math.min(t + 2.5, 70), ch, 0.011); t += 2.5; ci++; }
for (let hb = 51.2; hb < 70; hb += 0.85) { for (const [o, g] of [[0, 1], [0.18, 0.6]]) { const a = Math.round((hb + o) * SR); for (let k = a; k < a + SR * 0.25 && k < N; k++) { const lt = (k - a) / SR; mus[k] += Math.sin(TAU * (58 - lt * 40) * lt) * Math.exp(-lt / 0.07) * 0.09 * g; } } }
t = 70; ci = 0; while (t < 86) { const ch = HOPE[ci % 4]; pad(t, Math.min(t + 4, 86), ch, 0.011); for (let e = 0; e < 4; e++) pluck(t + e, ch[e % 4] + 12, 0.018, 0.9); t += 4; ci++; }
pad(86, 90.2, [48, 55, 60, 64, 67], 0.012); [72, 76, 79, 84].forEach((m, i) => pluck(86.4 + i * 0.22, m, 0.03, 1.2));

// ── sfx from rendered band states ──
const { fps, frames } = JSON.parse(fs.readFileSync(sfxPath, 'utf8'));
const val = (key, k) => { const fi = k / SR * fps; const i = Math.floor(fi); const f = frames[Math.min(frames.length - 1, i)]; return f ? f[key] : 0; };
let ve = 0, be = 0;
for (let k = 0; k < N; k++) {
  const tt = k / SR; const sc = sceneAt(tt); const g = sc === 6 ? 0.25 : sc === 1 ? 0.8 : 1;
  ve += ((val('v', k) ? 1 : 0) - ve) * 0.004; be += ((val('b', k) ? 1 : 0) - be) * 0.01;
  if (ve > 0.001) sfx[k] += ve * g * 0.16 * (Math.sin(TAU * 150 * tt) + 0.5 * Math.sin(TAU * 300 * tt + 1) + 0.25 * Math.sign(Math.sin(TAU * 75 * tt))) * (0.85 + 0.15 * Math.sin(TAU * 27 * tt));
  if (be > 0.001) sfx[k] += be * g * (sc === 6 ? 0.25 : 1) * 0.035 * (Math.sin(TAU * 2700 * tt) + 0.33 * Math.sin(TAU * 8100 * tt));
}
function oneShot(t0, len, fn, amp) { const a = Math.round(t0 * SR); for (let k = a; k < a + len * SR && k < N; k++) sfx[k] += fn((k - a) / SR) * amp; }
// impact thud (fall)
oneShot(53.45, 0.6, (l) => Math.sin(TAU * (80 - 50 * l) * l) * Math.exp(-l / 0.12) + (rnd() * 2 - 1) * Math.exp(-l / 0.03) * 0.6, 0.5);
// taps
for (const tp of [38.1, 48.6]) oneShot(tp, 0.06, (l) => Math.sin(TAU * 1500 * l) * Math.exp(-l / 0.012), 0.18);
// notification chimes
const chime = (t0, amp = 0.12) => { oneShot(t0, 1.2, (l) => Math.sin(TAU * 880 * l) * Math.exp(-l / 0.35), amp); oneShot(t0 + 0.14, 1.2, (l) => Math.sin(TAU * 1320 * l) * Math.exp(-l / 0.4), amp); };
chime(40.5); chime(62.3); chime(63.2); chime(49.0, 0.08);
// whooshes at cuts
for (const c of SC.slice(1, -1)) oneShot(c - 0.3, 0.6, (l) => (rnd() * 2 - 1) * Math.sin(Math.PI * l / 0.6) ** 2, 0.035);
// siren (ambulance arriving)
oneShot(80.0, 4.5, (l) => { const f = Math.floor(l / 0.45) % 2 ? 770 : 960; return Math.sin(TAU * f * l) * Math.min(1, l / 1.0) * Math.max(0, 1 - Math.max(0, l - 2.8) / 1.7); }, 0.05);

// ── ambience ──
let lp = 0, lp2 = 0;
for (let k = 0; k < N; k++) {
  const tt = k / SR; const sc = sceneAt(tt);
  const lvl = { 0: 1, 2: 1, 3: tt < 40 ? 0.55 : 0.15, 4: 0.3, 5: 1, 6: 0, 7: 0.9, 8: 0.8 }[sc] || 0;
  const n = rnd() * 2 - 1; lp += (n - lp) * 0.02; lp2 += (lp - lp2) * 0.05; amb[k] += lp2 * lvl * 0.5;
}
// traffic passes + birds in the park
for (const [t0, d] of [[1.0, 3.5], [20.5, 3], [52.0, 4], [6.0, 3]]) oneShot(t0, d, (l) => { const e = Math.sin(Math.PI * l / d) ** 2; lp = lp + ((rnd() * 2 - 1) - lp) * 0.08; return lp * e; }, 0.08);
for (let i = 0; i < 9; i++) { const t0 = 44.3 + rnd() * 6.2; const f0 = 3200 + rnd() * 1800; oneShot(t0, 0.35, (l) => Math.sin(TAU * (f0 + Math.sin(l * 60) * 400) * l) * Math.exp(-l / 0.08) * Math.min(1, l / 0.01), 0.02); }

// ── mix + write ──
const out = Buffer.alloc(44 + N * 4); let peak = 0; const mix = new Float32Array(N);
for (let k = 0; k < N; k++) { const d = 1 - Math.min(0.55, duck[k] * 6); let x = vo[k] + mus[k] * d * 1.0 + sfx[k] + amb[k] * d; const tt = k / SR; if (tt > DUR - 1.2) x *= Math.max(0, (DUR - tt) / 1.2); mix[k] = Math.tanh(x * 1.1) / 1.1; peak = Math.max(peak, Math.abs(mix[k])); }
const norm = 0.95 / Math.max(peak, 0.5);
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22);
out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(N * 4, 40);
for (let k = 0; k < N; k++) { const s = Math.max(-1, Math.min(1, mix[k] * norm)) * 32767 | 0; out.writeInt16LE(s, 44 + k * 4); out.writeInt16LE(s, 46 + k * 4); }
fs.writeFileSync(outWav, out); console.log('wrote', outWav, 'peak', peak.toFixed(3));
