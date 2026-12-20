// Bright office: cream-teal wall, big window with blinds, whiteboard, plant,
// background desk. Foreground desk drawn separately (officeDeskFront).
import { E, backdrop, linGrad, fillRect, rr, circle, seg, poly, glow, text, FONTS } from '/engine/core.js';
import { clock, dust } from '/engine/fx2d.js';

export function officeDesk(g, t) {
  const GY = 940, deskY = 772;
  backdrop(g, ['#dce8dd', '#c8dcd2'], [-E.W, -E.H, E.W * 3, E.H * 3]);
  fillRect(g, -E.W, 0, E.W * 3, GY, linGrad(g, 0, 0, 0, GY, ['#e6efe2', '#cfdfd2']));
  fillRect(g, -E.W, GY, E.W * 3, E.H, '#9a7a58');
  for (let i = 0; i < 6; i++) seg(g, [[-E.W, GY + 16 + i * 24], [E.W * 2, GY + 16 + i * 24]], 3, 'rgba(0,0,0,0.16)');
  // window with blinds (right), daylight
  rr(g, 1330, 90, 470, 520, 14); g.fillStyle = '#8a9a92'; g.fill();
  rr(g, 1348, 108, 434, 484, 8); g.fillStyle = linGrad(g, 0, 108, 0, 592, ['#bfe0f2', '#e8f2e2']); g.fill();
  circle(g, 1680, 200, 42, '#fff3d0'); glow(g, 1680, 200, 170, '#ffe2a8', 0.5);
  g.fillStyle = 'rgba(90,120,110,0.5)';
  g.fillRect(1400, 420, 90, 172); g.fillRect(1530, 380, 70, 212); g.fillRect(1640, 450, 110, 142);
  for (let i = 0; i < 9; i++) fillRect(g, 1348, 108 + i * 34, 434, 15, 'rgba(255,250,240,0.75)');
  seg(g, [[1565, 108], [1565, 592]], 8, '#8a9a92');
  // whiteboard (left) with sticky notes + chart
  rr(g, 90, 110, 520, 360, 14); g.fillStyle = '#7a8a92'; g.fill();
  rr(g, 106, 126, 488, 328, 8); g.fillStyle = '#fffdf6'; g.fill();
  text(g, 'FOCUS', 150, 178, { size: 44, color: '#35706f', font: FONTS.ui, weight: 900, align: 'left', spacing: 3 });
  seg(g, [[150, 216], [330, 216]], 6, 'rgba(53,112,111,0.4)');
  const bars = [70, 110, 88, 140];
  bars.forEach((bh, i) => { rr(g, 160 + i * 74, 420 - bh, 48, bh, 6); g.fillStyle = ['#7C5CBF', '#e07856', '#4a9a6a', '#f2b84a'][i]; g.fill(); });
  for (const [sx, sy, c] of [[470, 180, '#ffd76a'], [530, 240, '#f2a0b5'], [466, 300, '#9fd8c9']]) {
    g.save(); g.translate(sx, sy); g.rotate(0.06); fillRect(g, -34, -34, 68, 68, c);
    seg(g, [[-22, -12], [22, -12]], 5, 'rgba(51,37,79,0.5)'); seg(g, [[-22, 4], [14, 4]], 5, 'rgba(51,37,79,0.4)');
    g.restore();
  }
  // wall clock + poster (centre)
  clock(g, 760, 190, 56, 10.08 * 3600 + t, { face: '#fffaf0', ink: '#33254f' });
  rr(g, 880, 110, 300, 200, 12); g.fillStyle = '#33254f'; g.fill();
  text(g, 'ONE THING', 1030, 176, { size: 46, color: '#ffd76a', font: FONTS.ui, weight: 900, spacing: 2 });
  text(g, 'AT A TIME', 1030, 238, { size: 46, color: '#fff3e0', font: FONTS.ui, weight: 900, spacing: 2 });
  // shelf with binders (centre wall)
  fillRect(g, 700, 470, 430, 14, '#8a5a30');
  const cols = ['#7C5CBF', '#e07856', '#35706f', '#f2b84a', '#4a6b9a', '#c94a6b', '#4a9a6a'];
  cols.forEach((c, i) => { rr(g, 716 + i * 58, 470 - 96 - (i % 3) * 12, 44, 96 + (i % 3) * 12, 5); g.fillStyle = c; g.fill(); fillRect(g, 716 + i * 58 + 8, 470 - 70 - (i % 3) * 12, 28, 8, 'rgba(255,255,255,0.6)'); });
  // plant (left floor)
  poly(g, [[150, GY], [196, GY - 120], [300, GY - 120], [330, GY]], '#c96a3a');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    seg(g, [[240, GY - 116], [240 + Math.cos(a) * 150, GY - 116 + Math.sin(a) * 170]], 13, '#3d7a4a');
    circle(g, 240 + Math.cos(a) * 158, GY - 116 + Math.sin(a) * 178, 26, '#4a9a5a');
  }
  // background desk (right, behind foreground desk)
  rr(g, 1420, 700, 420, 30, 8); g.fillStyle = '#a8845e'; g.fill();
  fillRect(g, 1440, 730, 26, 210, '#8a6a48'); fillRect(g, 1790, 730, 26, 210, '#8a6a48');
  rr(g, 1560, 560, 190, 124, 8); g.fillStyle = '#23202e'; g.fill();
  rr(g, 1572, 572, 166, 100, 5); g.fillStyle = '#9fd8e8'; g.fill();
  dust(g, t, { count: 10, seed: 21 });
  return { GY, deskY };
}

// Foreground desk: top, monitor with code lines, keyboard, mug, papers, lamp.
// Phone + hands drawn by the shot on top. o: { monitorX, typing (t-driven) }
export function officeDeskFront(g, t, o = {}) {
  const deskY = o.deskY ?? 772, x0 = o.x0 ?? 300, x1 = o.x1 ?? 1420;
  rr(g, x0, deskY, x1 - x0, 300, 14); g.fillStyle = '#8a6a48'; g.fill();
  rr(g, x0 - 24, deskY - 26, x1 - x0 + 48, 44, 12); g.fillStyle = '#b08a5e'; g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.stroke();
  for (let x = x0 + 60; x < x1 - 40; x += 150) seg(g, [[x, deskY + 40], [x, deskY + 270]], 4, 'rgba(0,0,0,0.14)');
  // monitor
  const mx = o.monitorX ?? 700;
  seg(g, [[mx, deskY - 26], [mx, deskY - 92]], 20, '#3a3a44');
  rr(g, mx - 250, deskY - 430, 500, 344, 16); g.fillStyle = '#23202e'; g.fill();
  rr(g, mx - 230, deskY - 410, 460, 304, 8); g.fillStyle = '#1d2b3a'; g.fill();
  const lineCols = ['#9fd8c9', '#ffd76a', '#b79ced', '#f2a0b5', '#9fd8ff'];
  for (let i = 0; i < 9; i++) {
    const lw = 150 + ((i * 137) % 230);
    const grow = o.typing ? Math.min(1, Math.max(0, t * 1.4 - i * 0.32)) : 1;
    rr(g, mx - 200 + (i % 3) * 36, deskY - 378 + i * 32, lw * grow, 15, 7);
    g.fillStyle = lineCols[i % lineCols.length]; g.globalAlpha = 0.85; g.fill(); g.globalAlpha = 1;
  }
  if (o.typing && Math.sin(t * 7) > 0) fillRect(g, mx + 60, deskY - 378 + 8 * 32, 12, 18, '#fff3e0');
  glow(g, mx, deskY - 260, 330, '#9fd8ff', 0.16);
  // keyboard
  const kbX = o.kbX ?? mx;
  rr(g, kbX - 190, deskY - 66, 380, 52, 10); g.fillStyle = '#3a3a44'; g.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) {
    const down = o.typing && ((c + r * 3 + Math.floor(t * 9)) % 7 === 0);
    rr(g, kbX - 172 + c * 30, deskY - 58 + r * 15 + (down ? 3 : 0), 24, 11, 3);
    g.fillStyle = down ? '#ffd76a' : '#5a5a66'; g.fill();
  }
  // mug with steam
  rr(g, x0 + 90, deskY - 92, 62, 66, 9); g.fillStyle = '#e07856'; g.fill();
  seg(g, [[x0 + 152, deskY - 76], [x0 + 176, deskY - 60], [x0 + 152, deskY - 42]], 7, '#e07856');
  const st = Math.sin(t * 2.6) * 4;
  seg(g, [[x0 + 112, deskY - 100], [x0 + 108 + st, deskY - 138]], 4, 'rgba(90,90,90,0.4)');
  seg(g, [[x0 + 134, deskY - 100], [x0 + 138 - st, deskY - 134]], 4, 'rgba(90,90,90,0.32)');
  // papers + pencil pot
  g.save(); g.translate(o.paperX ?? (x0 + 270), deskY - 40); g.rotate(-0.07);
  fillRect(g, -95, -26, 190, 52, '#fffdf6');
  for (let i = 0; i < 3; i++) seg(g, [[-78, -12 + i * 14], [60 - i * 22, -12 + i * 14]], 4, 'rgba(51,37,79,0.4)');
  g.restore();
  const potX = o.potX ?? (mx + 330);
  rr(g, potX, deskY - 104, 54, 78, 8); g.fillStyle = '#7C5CBF'; g.fill();
  seg(g, [[potX + 14, deskY - 104], [potX, deskY - 158]], 7, '#f2b84a');
  seg(g, [[potX + 30, deskY - 104], [potX + 38, deskY - 162]], 7, '#e07856');
  seg(g, [[potX + 44, deskY - 104], [potX + 62, deskY - 150]], 7, '#35706f');
}
