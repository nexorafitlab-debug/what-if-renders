// Living room: cream wall, teal sofa, bookshelf, floor lamp, rug, window.
// Coffee table drawn separately (coffeeTable) for phone placement.
import { E, backdrop, linGrad, fillRect, rr, circle, seg, poly, glow } from '/engine/core.js';
import { dust, windowFrame } from '/engine/fx2d.js';

export function livingRoom(g, t) {
  const GY = 950;
  backdrop(g, ['#f2ddba', '#eccfa6'], [-E.W, -E.H, E.W * 3, E.H * 3]);
  fillRect(g, -E.W, 0, E.W * 3, GY, linGrad(g, 0, 0, 0, GY, ['#f5e2c0', '#eed2a8']));
  fillRect(g, -E.W, GY, E.W * 3, E.H, '#9a6e48');
  for (let i = 0; i < 6; i++) seg(g, [[-E.W, GY + 16 + i * 22], [E.W * 2, GY + 16 + i * 22]], 3, 'rgba(0,0,0,0.15)');
  // rug
  g.fillStyle = '#c96a5a'; g.beginPath(); g.ellipse(960, GY + 44, 640, 62, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,243,224,0.65)'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(960, GY + 44, 560, 48, 0, 0, Math.PI * 2); g.stroke();
  // window (left) with curtains, late-afternoon light
  windowFrame(g, { x: 110, y: 110, w: 400, h: 480, mullions: [0.5, 0.5] }, (gg) => {
    gg.fillStyle = linGrad(gg, 0, 0, 0, 480, ['#f9d8a0', '#f2a86a']);
    gg.fillRect(0, 0, 400, 480);
    circle(gg, 290, 330, 52, '#fff3d0');
    gg.fillStyle = 'rgba(122,74,107,0.5)'; gg.fillRect(0, 400, 400, 80);
  });
  poly(g, [[86, 84], [196, 84], [170, 620], [96, 620]], '#b5546b');
  poly(g, [[424, 84], [534, 84], [524, 620], [450, 620]], '#b5546b');
  glow(g, 310, 350, 380, '#ffcf8a', 0.28);
  // bookshelf (right)
  rr(g, 1470, 170, 360, 640, 12); g.fillStyle = '#6e452a'; g.fill();
  const cols = ['#7C5CBF', '#e07856', '#35706f', '#f2b84a', '#c94a6b', '#4a6b9a', '#4a9a6a', '#d06a8a'];
  for (let shelf = 0; shelf < 4; shelf++) {
    const sy = 330 + shelf * 150;
    fillRect(g, 1490, sy, 320, 14, '#54341e');
    let bx = 1504;
    for (let i = 0; i < 7; i++) {
      const bw = 30 + ((i * 29 + shelf * 13) % 16), bh = 96 + ((i * 37 + shelf * 7) % 34);
      rr(g, bx, sy - bh, bw, bh, 4); g.fillStyle = cols[(i + shelf * 3) % cols.length]; g.fill();
      fillRect(g, bx + 5, sy - bh + 14, bw - 10, 7, 'rgba(255,255,255,0.55)');
      bx += bw + 7;
    }
  }
  // wall art above sofa
  rr(g, 760, 130, 400, 220, 12); g.fillStyle = '#8a5a30'; g.fill();
  rr(g, 778, 148, 364, 184, 8); g.fillStyle = '#35706f'; g.fill();
  circle(g, 880, 230, 46, '#ffd76a');
  poly(g, [[778, 332], [920, 220], [1040, 332]], '#2a5a5c');
  poly(g, [[960, 332], [1060, 250], [1142, 332]], '#7C5CBF');
  // floor lamp (right of sofa)
  seg(g, [[1330, GY], [1330, 420]], 10, '#5a4632');
  poly(g, [[1264, 420], [1396, 420], [1366, 300], [1294, 300]], '#f2b84a');
  glow(g, 1330, 420, 240, '#ffd59a', 0.45);
  g.fillStyle = '#5a4632'; g.beginPath(); g.ellipse(1330, GY, 62, 14, 0, 0, Math.PI * 2); g.fill();
  // sofa (centre) — figures sit on it; seat top ~ GY-190
  const seatY = GY - 190;
  rr(g, 560, seatY - 300, 800, 330, 44); g.fillStyle = '#2f6466'; g.fill();       // back
  rr(g, 596, seatY - 268, 352, 250, 34); g.fillStyle = '#35706f'; g.fill();       // cushions
  rr(g, 972, seatY - 268, 352, 250, 34); g.fillStyle = '#35706f'; g.fill();
  rr(g, 540, seatY - 90, 840, 130, 34); g.fillStyle = '#2a5a5c'; g.fill();        // seat base
  rr(g, 520, seatY - 210, 110, 250, 40); g.fillStyle = '#265355'; g.fill();       // arms
  rr(g, 1290, seatY - 210, 110, 250, 40); g.fillStyle = '#265355'; g.fill();
  // throw pillows
  g.save(); g.translate(700, seatY - 120); g.rotate(-0.16); rr(g, -72, -72, 144, 144, 30); g.fillStyle = '#f2b84a'; g.fill(); g.restore();
  g.save(); g.translate(1220, seatY - 118); g.rotate(0.14); rr(g, -68, -68, 136, 136, 30); g.fillStyle = '#d06a8a'; g.fill(); g.restore();
  seg(g, [[600, GY - 40], [596, GY]], 14, '#4a3220');
  seg(g, [[1320, GY - 40], [1324, GY]], 14, '#4a3220');
  dust(g, t, { count: 10, seed: 41 });
  return { GY, seatY, tableY: GY - 92 };
}

// Coffee table in front of the sofa.
export function coffeeTable(g, t, o = {}) {
  const tableY = o.tableY ?? 858, cx = o.cx ?? 960;
  rr(g, cx - 380, tableY, 760, 34, 14); g.fillStyle = '#8a5a30'; g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.stroke();
  seg(g, [[cx - 330, tableY + 34], [cx - 344, tableY + 110]], 14, '#6e452a');
  seg(g, [[cx + 330, tableY + 34], [cx + 344, tableY + 110]], 14, '#6e452a');
  // book + mug on the table (phone drawn by shot)
  g.save(); g.translate(cx - 240, tableY - 8); g.rotate(-0.05);
  rr(g, -86, -20, 172, 26, 6); g.fillStyle = '#7C5CBF'; g.fill();
  fillRect(g, -86, -20, 18, 26, '#5c4396');
  g.restore();
  rr(g, cx + 250, tableY - 58, 56, 58, 9); g.fillStyle = '#35706f'; g.fill();
  seg(g, [[cx + 306, tableY - 44], [cx + 328, tableY - 30], [cx + 306, tableY - 16]], 7, '#35706f');
  const st = Math.sin(t * 2.4) * 4;
  seg(g, [[cx + 272, tableY - 66], [cx + 268 + st, tableY - 100]], 4, 'rgba(120,100,80,0.45)');
}
