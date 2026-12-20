// Café street, bright morning: café front with awning + window, pavement,
// planters, streetlamp, neighbouring buildings. Round café table separate.
import { E, backdrop, linGrad, fillRect, rr, circle, seg, poly, glow, text, FONTS } from '/engine/core.js';
import { dust } from '/engine/fx2d.js';

export function cafeStreet(g, t) {
  const GY = 952;
  backdrop(g, ['#a8d4ec', '#e8f0dc'], [-E.W, -E.H, E.W * 3, E.H * 3]);
  fillRect(g, -E.W, 0, E.W * 3, GY, linGrad(g, 0, 0, 0, GY, ['#b5dcf0', '#eef0da']));
  circle(g, 1700, 150, 58, '#fff3d0'); glow(g, 1700, 150, 260, '#ffe2a8', 0.6);
  // clouds drifting
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 520 + t * 14) % (E.W + 500)) - 250, cy = 110 + i * 56;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath(); g.ellipse(cx, cy, 130, 34, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(cx + 70, cy + 12, 90, 26, 0, 0, Math.PI * 2); g.fill();
  }
  // neighbouring buildings (edges)
  for (const [bx, bw, bh, c] of [[-40, 300, 640, '#d8b48f'], [1660, 320, 700, '#c9a8b8']]) {
    fillRect(g, bx, GY - bh, bw, bh, c);
    for (let r = 0; r < 4; r++) for (let col = 0; col < 2; col++) {
      rr(g, bx + 44 + col * 130, GY - bh + 60 + r * 140, 82, 100, 8);
      g.fillStyle = (r + col) % 2 ? '#8fb8c9' : '#f7d8a0'; g.fill();
      g.strokeStyle = 'rgba(90,70,50,0.5)'; g.lineWidth = 4; g.stroke();
    }
  }
  // café front (centre-left)
  fillRect(g, 330, 240, 900, GY - 240, '#f2ddba');
  fillRect(g, 330, 240, 900, 26, '#c96a3a');
  // sign
  rr(g, 560, 286, 440, 92, 20); g.fillStyle = '#35706f'; g.fill();
  g.strokeStyle = '#ffd76a'; g.lineWidth = 4; g.stroke();
  text(g, 'MORNING CUP', 780, 334, { size: 54, color: '#fff3e0', font: FONTS.ui, weight: 900, spacing: 3 });
  // awning stripes
  for (let i = 0; i < 9; i++) {
    const ax = 380 + i * 88;
    poly(g, [[ax, 420], [ax + 88, 420], [ax + 104, 510], [ax - 16, 510]], i % 2 ? '#fff3e0' : '#c96a5a');
  }
  // café window + door
  rr(g, 420, 540, 520, 330, 14); g.fillStyle = '#7a5a3a'; g.fill();
  rr(g, 438, 558, 484, 294, 8); g.fillStyle = linGrad(g, 0, 558, 0, 852, ['#cfe8e2', '#8fb8a8']); g.fill();
  seg(g, [[680, 558], [680, 852]], 10, '#7a5a3a');
  seg(g, [[438, 700], [922, 700]], 8, '#7a5a3a');
  // silhouettes inside: counter + hanging lamps
  fillRect(g, 470, 760, 420, 92, 'rgba(51,37,79,0.45)');
  for (const lx of [540, 680, 820]) { seg(g, [[lx, 558], [lx, 616]], 4, 'rgba(51,37,79,0.6)'); circle(g, lx, 630, 15, '#ffe2a8'); glow(g, lx, 630, 80, '#ffd59a', 0.5); }
  rr(g, 1000, 540, 170, GY - 540, 12); g.fillStyle = '#35706f'; g.fill();
  rr(g, 1020, 566, 130, 220, 8); g.fillStyle = '#cfe8e2'; g.fill();
  circle(g, 1144, 800, 9, '#ffd76a');
  // pavement + road edge
  fillRect(g, -E.W, GY, E.W * 3, E.H, '#c9b8a0');
  for (let x = -100; x < E.W + 100; x += 220) seg(g, [[x, GY], [x - 40, E.H]], 4, 'rgba(90,70,50,0.3)');
  fillRect(g, -E.W, GY + 104, E.W * 3, 10, 'rgba(90,70,50,0.35)');
  // planters with shrubs
  for (const px of [300, 1280]) {
    poly(g, [[px - 76, GY], [px - 60, GY - 92], [px + 60, GY - 92], [px + 76, GY]], '#a8542e');
    for (let i = 0; i < 6; i++) circle(g, px + (i - 2.5) * 34, GY - 118 - (i % 3) * 22, 36, i % 2 ? '#4a9a5a' : '#3d7a4a');
    circle(g, px - 30, GY - 150, 9, '#f2a0b5'); circle(g, px + 42, GY - 132, 9, '#ffd76a');
  }
  // streetlamp (right)
  seg(g, [[1520, GY], [1520, 380], [1452, 352]], 11, '#33504f');
  circle(g, 1444, 356, 22, '#fff3d0'); glow(g, 1444, 356, 110, '#ffe2a8', 0.35);
  dust(g, t, { count: 8, seed: 51 });
  return { GY, tableY: 800 };
}

// Round café table with two cups. Phone drawn by shot.
export function cafeTable(g, t, o = {}) {
  const cx = o.cx ?? 780, tableY = o.tableY ?? 800;
  seg(g, [[cx, tableY + 16], [cx, tableY + 168]], 16, '#33504f');
  g.fillStyle = '#33504f'; g.beginPath(); g.ellipse(cx, tableY + 172, 86, 16, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(cx, tableY, 250, 46, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(122,90,58,0.5)'; g.lineWidth = 4; g.stroke();
  for (const dx of [-130, 130]) {
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx + dx, tableY - 2, 52, 15, 0, 0, Math.PI * 2); g.fill();
    rr(g, cx + dx - 30, tableY - 52, 60, 46, 9); g.fillStyle = dx < 0 ? '#e07856' : '#35706f'; g.fill();
    seg(g, [[cx + dx + 30, tableY - 40], [cx + dx + 50, tableY - 28], [cx + dx + 30, tableY - 16]], 6, dx < 0 ? '#e07856' : '#35706f');
    const st = Math.sin(t * 2.8 + dx) * 4;
    seg(g, [[cx + dx, tableY - 60], [cx + dx - 4 + st, tableY - 92]], 4, 'rgba(120,100,80,0.5)');
  }
  // small vase flower
  poly(g, [[cx - 14, tableY - 4], [cx - 8, tableY - 56], [cx + 8, tableY - 56], [cx + 14, tableY - 4]], '#7C5CBF');
  seg(g, [[cx, tableY - 56], [cx + 6, tableY - 96]], 5, '#3d7a4a');
  circle(g, cx + 8, tableY - 104, 16, '#f2a0b5'); circle(g, cx + 8, tableY - 104, 6, '#ffd76a');
}
