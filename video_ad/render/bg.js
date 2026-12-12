// Backgrounds: Mumbai street (parallax), unfamiliar lane, park, office.
const GROUND = 868;       // feet line on the footpath
const WALL = 770;         // where building fronts meet the footpath
const SIGNS = ['Sharma Medical', 'Ganesh Chai', 'Kirana Store', 'Shree Sweets', 'Mobile Repair', 'Laxmi Bakery', 'Fresh Fruits', 'Xerox · Print'];
const PAL = ['#EBD9C2', '#D6E2E6', '#F0DFC6', '#CFD9DD', '#E7CFC6', '#DDE6D2', '#E9E1F0', '#F3E6CF'];
const PAL_LANE = ['#B9B2A8', '#A9B3B6', '#C2B6A3', '#ADA6A1', '#B6AE9C', '#A5ADA8'];
const AWN = ['#D9534F', '#2F8F83', '#E0A43A', '#3E78B2', '#8C5BA8', '#5E9E4E'];

function buildings(ctx, camX, par, lane, seedBase) {
  const off = camX * par;
  const startI = Math.floor((off - 600) / 360), endI = Math.floor((off + W + 600) / 360);
  for (let i = startI; i <= endI; i++) {
    const r = rng(i * 7919 + seedBase);
    const bw = 300 + r() * 140; const bx = i * 360 - off; const bh = (lane ? 380 : 430) + r() * (lane ? 220 : 330);
    const pal = lane ? PAL_LANE : PAL; const col = pal[Math.floor(r() * pal.length)];
    const top = WALL - bh;
    fillRR(ctx, bx, top, bw, bh, 4, col);
    ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(bx + bw - 18, top, 18, bh); // side shade
    fillRR(ctx, bx - 8, top - 14, bw + 16, 18, 3, lane ? '#8F8880' : '#C9B9A3'); // parapet
    // windows
    const cols = 3 + Math.floor(r() * 2), rows = Math.floor((bh - 190) / 110);
    for (let rI = 0; rI < rows; rI++) for (let cI = 0; cI < cols; cI++) {
      const wx = bx + 28 + cI * ((bw - 56) / cols), wy = top + 40 + rI * 110, ww = (bw - 56) / cols - 26;
      fillRR(ctx, wx, wy, ww, 62, 4, lane ? '#6F7A80' : '#8FB4C8');
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(wx + 6, wy + 6, ww * 0.35, 50);
      line(ctx, wx - 4, wy + 74, wx + ww + 4, wy + 74, 6, lane ? '#7d766e' : '#B9AA96'); // ledge
      if (r() < 0.35) fillRR(ctx, wx + ww - 30, wy + 30, 26, 22, 3, '#E6E6E6'); // AC unit
      if (r() < 0.25) { line(ctx, wx, wy + 62, wx + ww, wy + 62, 3, '#555'); for (let k = 0; k < 4; k++) line(ctx, wx + 6 + k * ww / 4, wy + 62, wx + 6 + k * ww / 4, wy + 50, 2, ['#E95F5F', '#F4C542', '#5FA8E9'][k % 3]); } // clothes line
    }
    // shopfront
    const sh = 170; const sy = WALL - sh;
    fillRR(ctx, bx + 10, sy, bw - 20, sh, 3, lane ? '#6E6A66' : '#F7F2EA');
    const aw = lane ? '#7A7470' : AWN[Math.floor(r() * AWN.length)];
    for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? aw : (lane ? '#8a847e' : '#fff'); ctx.fillRect(bx + 10 + k * (bw - 20) / 8, sy - 30, (bw - 20) / 8 + 1, 34); }
    ctx.beginPath(); for (let k = 0; k < 8; k++) ctx.arc(bx + 10 + (k + 0.5) * (bw - 20) / 8, sy + 4, (bw - 20) / 16, 0, Math.PI); ctx.fillStyle = aw; ctx.fill();
    fillRR(ctx, bx + 30, sy - 86, bw - 60, 48, 6, lane ? '#5d5955' : '#1F3B5B');
    if (!lane) text(ctx, SIGNS[((i % SIGNS.length) + SIGNS.length) % SIGNS.length], bx + bw / 2, sy - 52, 26, '#FDF6E3', { weight: 700, align: 'center' });
    else if (r() < 0.5) text(ctx, 'Lane ' + (((i % 9) + 9) % 9 + 2), bx + bw / 2, sy - 52, 24, '#cfc8c0', { weight: 600, align: 'center' });
    // shutter / interior
    fillRR(ctx, bx + 34, sy + 40, bw - 68, sh - 40, 2, lane ? '#57534F' : '#C9B79C');
    if (lane) for (let k = 0; k < 9; k++) line(ctx, bx + 36, sy + 48 + k * 14, bx + bw - 36, sy + 48 + k * 14, 2, '#4a4743');
    else { for (let k = 0; k < 3; k++) fillRR(ctx, bx + 46 + k * (bw - 92) / 3, sy + 60, (bw - 92) / 3 - 14, 46, 4, ['#F3C969', '#E58F65', '#9CCB86'][k]); fillRR(ctx, bx + 40, sy + 120, bw - 80, 12, 2, '#8B6B4A'); }
  }
}
function skyline(ctx, camX, lane) {
  const off = camX * 0.18;
  for (let i = Math.floor((off - 300) / 210); i <= Math.floor((off + W + 300) / 210); i++) {
    const r = rng(i * 104729 + 3); const h = 250 + r() * 330; const x = i * 210 - off;
    fillRR(ctx, x, WALL - 300 - h, 190, h + 300, 3, lane ? '#B8C0C6' : '#C9DCE6');
    for (let k = 0; k < 6; k++) ctx.fillRect(x + 24, WALL - 300 - h + 30 + k * 46, 140, 6), ctx.fillStyle = lane ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.35)';
  }
}
function trees(ctx, camX, par, every, seed, lane) {
  const off = camX * par;
  for (let i = Math.floor((off - 400) / every); i <= Math.floor((off + W + 400) / every); i++) {
    const r = rng(i * 31337 + seed); if (r() < 0.25) continue; const x = i * every - off + r() * 120; const base = WALL + 18;
    line(ctx, x, base, x, base - 230, 26, '#7A5A40');
    const g = lane ? ['#6E8B67', '#5D7A58'] : ['#6FAE63', '#5A9752', '#7DBB6E'];
    circle(ctx, x - 60, base - 250, 80, g[0]); circle(ctx, x + 55, base - 270, 90, g[1]); circle(ctx, x, base - 330, 95, g[2] || g[0]);
    fillRR(ctx, x - 36, base - 6, 72, 16, 6, '#B9A88E');
  }
}
function lamps(ctx, camX, every) {
  const off = camX;
  for (let i = Math.floor((off - 200) / every); i <= Math.floor((off + W + 200) / every); i++) {
    const x = i * every - off + 80; line(ctx, x, 900, x, 470, 10, '#4B5563'); line(ctx, x, 476, x + 70, 470, 8, '#4B5563'); fillRR(ctx, x + 60, 464, 42, 14, 6, '#FDE68A');
  }
}
function road(ctx, camX, lane) {
  // footpath
  ctx.fillStyle = lane ? '#B8B1A6' : '#D9D1C3'; ctx.fillRect(0, WALL, W, 140);
  ctx.strokeStyle = lane ? 'rgba(0,0,0,0.10)' : 'rgba(0,0,0,0.07)'; ctx.lineWidth = 3;
  const o = camX % 90; for (let x = -o; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, WALL); ctx.lineTo(x - 40, 910); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, 840); ctx.lineTo(W, 840); ctx.stroke();
  // curb
  ctx.fillStyle = '#A79F92'; ctx.fillRect(0, 906, W, 18);
  const o2 = camX % 120; for (let x = -o2; x < W; x += 120) { ctx.fillStyle = '#F2EFE8'; ctx.fillRect(x, 906, 60, 18); }
  // road
  ctx.fillStyle = lane ? '#5F636A' : '#676C75'; ctx.fillRect(0, 924, W, H - 924);
  const o3 = (camX * 1.0) % 260; for (let x = -o3; x < W; x += 260) fillRR(ctx, x, 1018, 130, 12, 4, '#E8E4D8');
}
function vehicle(ctx, x, kind, t, dy = 0) {
  ctx.save(); ctx.translate(x, dy);
  if (kind === 'auto') {
    fillRR(ctx, -110, 930, 220, 110, 40, '#2E8B57'); fillRR(ctx, -110, 930, 220, 46, 30, '#F2C230');
    fillRR(ctx, -70, 950, 70, 46, 8, '#BFD8E8'); circle(ctx, -60, 1042, 22, '#222'); circle(ctx, 70, 1042, 22, '#222'); circle(ctx, -60, 1042, 9, '#999'); circle(ctx, 70, 1042, 9, '#999');
  } else if (kind === 'ambulance') {
    fillRR(ctx, -190, 900, 380, 150, 18, '#FFFFFF'); fillRR(ctx, 110, 920, 80, 70, 10, '#BFD8E8'); ctx.fillStyle = '#E11D48'; ctx.fillRect(-190, 990, 380, 16);
    ctx.fillStyle = '#E11D48'; ctx.fillRect(-60, 925, 18, 54); ctx.fillRect(-78, 943, 54, 18);
    text(ctx, '108', 30, 975, 34, '#E11D48', { weight: 800, align: 'center' });
    const fl = Math.floor(t * 6) % 2; fillRR(ctx, -40, 884, 40, 18, 6, fl ? '#EF4444' : '#3B82F6'); fillRR(ctx, 6, 884, 40, 18, 6, fl ? '#3B82F6' : '#EF4444');
    ctx.save(); ctx.globalAlpha = 0.35; circle(ctx, fl ? -20 : 26, 893, 60, fl ? '#EF4444' : '#3B82F6'); ctx.restore();
    circle(ctx, -110, 1050, 28, '#222'); circle(ctx, 110, 1050, 28, '#222'); circle(ctx, -110, 1050, 11, '#aaa'); circle(ctx, 110, 1050, 11, '#aaa');
  } else {
    fillRR(ctx, -160, 960, 320, 80, 26, kind); fillRR(ctx, -100, 918, 190, 60, 26, kind); fillRR(ctx, -84, 928, 74, 40, 10, '#CFE3EF'); fillRR(ctx, 0, 928, 74, 40, 10, '#CFE3EF');
    circle(ctx, -95, 1040, 24, '#222'); circle(ctx, 95, 1040, 24, '#222'); circle(ctx, -95, 1040, 10, '#aaa'); circle(ctx, 95, 1040, 10, '#aaa');
  }
  ctx.restore();
}
function sky(ctx, lane, warm = 1) {
  const g = ctx.createLinearGradient(0, 0, 0, WALL); g.addColorStop(0, lane ? '#B9C7D2' : '#BFE0F2'); g.addColorStop(1, lane ? '#E6E1D8' : '#FCEFD9');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, WALL);
  if (!lane) { ctx.save(); ctx.globalAlpha = 0.55 * warm; const sg = ctx.createRadialGradient(260, 120, 10, 260, 120, 520); sg.addColorStop(0, '#FFF4C9'); sg.addColorStop(1, 'rgba(255,244,201,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function street(ctx, camX, { lane = false, traffic = [], t = 0 } = {}) {
  sky(ctx, lane); skyline(ctx, camX, lane); buildings(ctx, camX, 0.62, lane, lane ? 99 : 11);
  trees(ctx, camX, 0.62, 720, lane ? 5 : 1, lane); road(ctx, camX, lane); lamps(ctx, camX, 980);
  return () => { for (const v of traffic) vehicle(ctx, v.x, v.kind, t, v.dy || 0); if (lane) { ctx.save(); ctx.fillStyle = 'rgba(40,52,70,0.12)'; ctx.fillRect(0, 0, W, H); ctx.restore(); } };
}
function park(ctx, camX) {
  sky(ctx, false); skyline(ctx, camX * 0.5, false);
  ctx.fillStyle = '#8CC47A'; ctx.fillRect(0, 700, W, H - 700);
  ctx.fillStyle = '#7DB86C'; ctx.beginPath(); ctx.ellipse(W / 2, 700, 1300, 80, 0, Math.PI, 0); ctx.fill();
  // path
  ctx.fillStyle = '#E3D6BE'; ctx.beginPath(); ctx.moveTo(0, 900); ctx.quadraticCurveTo(900, 840, W, 905); ctx.lineTo(W, 990); ctx.quadraticCurveTo(900, 930, 0, 990); ctx.fill();
  trees(ctx, camX, 1, 560, 77, false);
  for (let i = 0; i < 14; i++) { const r = rng(i * 17 + 4); circle(ctx, r() * W, 760 + r() * 120, 18 + r() * 14, ['#F4A6B5', '#FBD26A', '#FFFFFF'][i % 3]); }
}
function benchDraw(ctx, x, y) {
  fillRR(ctx, x - 190, y - 160, 380, 22, 8, '#9C6B43'); fillRR(ctx, x - 190, y - 128, 380, 22, 8, '#9C6B43');
  fillRR(ctx, x - 200, y - 86, 400, 26, 8, '#B07A4D'); line(ctx, x - 170, y - 70, x - 170, y, 12, '#3F3F46'); line(ctx, x + 170, y - 70, x + 170, y, 12, '#3F3F46');
}
function office(ctx) {
  ctx.fillStyle = '#EEF2F6'; ctx.fillRect(0, 0, W, H);
  fillRR(ctx, 120, 120, 760, 520, 10, '#BFE0F2'); for (let i = 0; i < 7; i++) fillRR(ctx, 150 + i * 105, 300 + (i % 3) * 40, 86, 340, 3, ['#C9DCE6', '#B8CFDB', '#D4E3EA'][i % 3]);
  line(ctx, 500, 120, 500, 640, 14, '#E2E8F0'); line(ctx, 120, 380, 880, 380, 14, '#E2E8F0'); ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 16; rr(ctx, 120, 120, 760, 520, 10); ctx.stroke();
  ctx.fillStyle = '#D8C3A5'; ctx.fillRect(0, 780, W, H - 780);
  fillRR(ctx, 260, 700, 900, 34, 8, '#8B6B4A'); line(ctx, 300, 734, 300, 1000, 18, '#6B5238'); line(ctx, 1120, 734, 1120, 1000, 18, '#6B5238');
  fillRR(ctx, 760, 560, 230, 140, 10, '#334155'); fillRR(ctx, 772, 572, 206, 116, 6, '#93C5FD'); fillRR(ctx, 730, 696, 290, 12, 6, '#475569');
  fillRR(ctx, 320, 640, 80, 60, 10, '#E07A5F'); circle(ctx, 360, 600, 48, '#5A9752'); circle(ctx, 330, 620, 34, '#6FAE63');
}
