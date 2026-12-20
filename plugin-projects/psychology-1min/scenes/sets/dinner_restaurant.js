// Warm restaurant: teal wall, pendant lamps, arched window, framed art,
// background tables. Foreground table drawn separately (dinnerTable) so seated
// figures sit behind it. Anchors: GY floor, tableY = tabletop surface.
import { E, backdrop, linGrad, fillRect, rr, circle, seg, poly, glow, alpha, text, FONTS } from '/engine/core.js';
import { dust, windowFrame } from '/engine/fx2d.js';

export function dinnerRestaurant(g, t) {
  const GY = 940, tableY = 752;
  backdrop(g, ['#2f6466', '#265355'], [-E.W, -E.H, E.W * 3, E.H * 3]);
  fillRect(g, -E.W, 0, E.W * 3, GY, linGrad(g, 0, 0, 0, GY, ['#35706f', '#2a5a5c']));
  // wainscot + trim
  fillRect(g, -E.W, 640, E.W * 3, GY - 640, '#24504f');
  fillRect(g, -E.W, 632, E.W * 3, 10, '#c98a4b');
  for (let x = 60; x < E.W; x += 240) { g.strokeStyle = 'rgba(255,243,224,0.13)'; g.lineWidth = 4; g.strokeRect(x, 672, 180, 220); }
  // floor
  fillRect(g, -E.W, GY, E.W * 3, E.H, '#6e452a');
  for (let i = 0; i < 7; i++) seg(g, [[-E.W, GY + 14 + i * 22], [E.W * 2, GY + 14 + i * 22]], 3, 'rgba(0,0,0,0.22)');
  // arched evening window (left)
  windowFrame(g, { x: 96, y: 120, w: 360, h: 430, mullions: [0.5, 0.45] }, (gg) => {
    gg.fillStyle = linGrad(gg, 0, 0, 0, 430, ['#f7b267', '#e07856', '#8a4a6b']);
    gg.fillRect(0, 0, 360, 430);
    circle(gg, 250, 300, 44, '#fff3d0');
    gg.fillStyle = 'rgba(38,26,64,0.55)';
    gg.fillRect(0, 350, 90, 80); gg.fillRect(120, 322, 70, 108); gg.fillRect(260, 340, 100, 90);
  });
  glow(g, 280, 330, 340, '#ffcf8a', 0.22);
  // framed art (right)
  for (const [x, y, w, h, c] of [[1420, 140, 300, 210, '#f2d8b8'], [1470, 400, 200, 150, '#e8b4a0']]) {
    rr(g, x - 12, y - 12, w + 24, h + 24, 10); g.fillStyle = '#8a5a30'; g.fill();
    rr(g, x, y, w, h, 6); g.fillStyle = c; g.fill();
    circle(g, x + w * 0.68, y + h * 0.36, h * 0.2, '#e07856');
    poly(g, [[x + 20, y + h - 16], [x + w * 0.42, y + h * 0.42], [x + w * 0.66, y + h - 16]], '#35706f');
    poly(g, [[x + w * 0.5, y + h - 16], [x + w * 0.78, y + h * 0.55], [x + w - 18, y + h - 16]], '#2a5a5c');
  }
  // shelf with bottles (centre-right wall)
  fillRect(g, 1080, 300, 280, 14, '#8a5a30');
  for (let i = 0; i < 5; i++) {
    const bx = 1104 + i * 54, bh = 74 + (i % 3) * 18;
    rr(g, bx, 300 - bh, 30, bh, 8); g.fillStyle = ['#4a7a5a', '#7a4a6b', '#c98a4b', '#35706f', '#a04a3a'][i]; g.fill();
    fillRect(g, bx + 10, 300 - bh - 22, 10, 24, 'rgba(0,0,0,0.3)');
  }
  // pendant lamps
  for (const px of [620, 960, 1300]) {
    seg(g, [[px, 0], [px, 120]], 5, '#1d2b2b');
    poly(g, [[px - 74, 196], [px + 74, 196], [px + 30, 118], [px - 30, 118]], '#c96a3a');
    circle(g, px, 202, 17, '#ffe2a8');
    glow(g, px, 216, 210, '#ffd59a', 0.4);
  }
  // background tables with tiny diners (silhouettes, far left/right edges)
  for (const [bx, flip] of [[210, 1], [1710, -1]]) {
    circle(g, bx - 56 * flip, 636, 30, 'rgba(20,26,34,0.75)');
    rr(g, bx - 92 * flip - 34, 664, 68, 96, 20); g.fillStyle = 'rgba(20,26,34,0.75)'; g.fill();
    rr(g, bx - 120, 742, 240, 26, 8); g.fillStyle = '#4a2e1e'; g.fill();
    fillRect(g, bx - 14, 768, 28, 120, '#3a2418');
    circle(g, bx + 40, 730, 9, '#ffe2a8'); glow(g, bx + 40, 726, 60, '#ffd59a', 0.5);
  }
  dust(g, t, { count: 12, seed: 7 });
  return { GY, tableY };
}

// Foreground dinner table: cloth, plates, glasses, candle. Phones drawn by shot.
export function dinnerTable(g, t, o = {}) {
  const tableY = o.tableY ?? 752, x0 = o.x0 ?? 330, x1 = o.x1 ?? 1590;
  rr(g, x0 - 26, tableY, x1 - x0 + 52, 300, 18); g.fillStyle = '#f2e3cc'; g.fill();
  fillRect(g, x0 - 26, tableY + 64, x1 - x0 + 52, 10, 'rgba(201,106,58,0.35)');
  for (let x = x0 + 30; x < x1; x += 92) seg(g, [[x, tableY + 84], [x - 12, tableY + 292]], 4, 'rgba(160,120,80,0.25)');
  rr(g, x0 - 40, tableY - 22, x1 - x0 + 80, 40, 14); g.fillStyle = '#fff6e6'; g.fill();
  g.strokeStyle = 'rgba(160,120,80,0.4)'; g.lineWidth = 3; g.stroke();
  // plates in front of the two seats
  for (const px of o.plates ?? [640, 1280]) {
    g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(px, tableY + 6, 96, 26, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(160,120,80,0.45)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#e8a86a'; g.beginPath(); g.ellipse(px, tableY + 2, 58, 16, 0, 0, Math.PI * 2); g.fill();
    circle(g, px - 24, tableY - 2, 11, '#7a9a4a'); circle(g, px + 26, tableY, 10, '#c94a3a'); circle(g, px + 4, tableY - 6, 9, '#f2c21a');
    // cutlery
    seg(g, [[px - 122, tableY - 8], [px - 116, tableY + 18]], 6, '#b8bcc4');
    seg(g, [[px + 118, tableY - 8], [px + 124, tableY + 18]], 6, '#b8bcc4');
    // glass
    poly(g, [[px + 150, tableY - 64], [px + 186, tableY - 64], [px + 180, tableY - 6], [px + 156, tableY - 6]], 'rgba(207,232,255,0.5)');
    fillRect(g, px + 154, tableY - 40, 28, 30, 'rgba(224,120,86,0.65)');
  }
  // candle centre
  rr(g, 940, tableY - 58, 40, 58, 8); g.fillStyle = '#fff3e0'; g.fill();
  const fl = Math.sin(t * 9) * 3;
  g.fillStyle = '#ffb84a'; g.beginPath(); g.ellipse(960 + fl * 0.4, tableY - 76, 10, 19 + fl, fl * 0.04, 0, Math.PI * 2); g.fill();
  glow(g, 960, tableY - 76, 130, '#ffd59a', 0.55);
  // bread basket
  g.fillStyle = '#a06a38'; g.beginPath(); g.ellipse(820, tableY - 2, 72, 24, 0, 0, Math.PI); g.fill();
  g.fillStyle = '#e0aa6a'; g.beginPath(); g.ellipse(796, tableY - 16, 34, 17, -0.3, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(848, tableY - 14, 32, 16, 0.25, 0, Math.PI * 2); g.fill();
}
