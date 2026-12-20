// Bedroom at dawn: bed with rumpled blanket, nightstand with lamp + alarm
// clock, window with first light, poster, rug. Phone drawn by shot.
import { E, backdrop, linGrad, fillRect, rr, circle, seg, poly, glow, text, FONTS } from '/engine/core.js';
import { dust, windowFrame } from '/engine/fx2d.js';

export function bedroomNightstand(g, t) {
  const GY = 950, bedTop = 806;
  backdrop(g, ['#e8d8c8', '#dcc4ae'], [-E.W, -E.H, E.W * 3, E.H * 3]);
  fillRect(g, -E.W, 0, E.W * 3, GY, linGrad(g, 0, 0, 0, GY, ['#ecdcC8', '#e0c8ac']));
  fillRect(g, -E.W, GY, E.W * 3, E.H, '#8a6242');
  for (let i = 0; i < 6; i++) seg(g, [[-E.W, GY + 16 + i * 22], [E.W * 2, GY + 16 + i * 22]], 3, 'rgba(0,0,0,0.16)');
  g.fillStyle = '#7C5CBF'; g.beginPath(); g.ellipse(900, GY + 42, 560, 54, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,243,224,0.6)'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(900, GY + 42, 480, 42, 0, 0, Math.PI * 2); g.stroke();
  // dawn window (right)
  windowFrame(g, { x: 1380, y: 110, w: 400, h: 480, mullions: [0.5, 0.5] }, (gg) => {
    gg.fillStyle = linGrad(gg, 0, 0, 0, 480, ['#f9c98a', '#f7a86a', '#d87a6a']);
    gg.fillRect(0, 0, 400, 480);
    circle(gg, 130, 360, 54, '#fff3d0');
    gg.fillStyle = 'rgba(90,58,90,0.55)'; gg.fillRect(0, 420, 400, 60);
  });
  poly(g, [[1356, 84], [1460, 84], [1436, 620], [1366, 620]], '#7C5CBF');
  poly(g, [[1696, 84], [1804, 84], [1794, 620], [1720, 620]], '#7C5CBF');
  glow(g, 1580, 380, 420, '#ffcf8a', 0.3);
  // poster (centre wall): moon + stars, no text
  rr(g, 760, 140, 300, 380, 12); g.fillStyle = '#33254f'; g.fill();
  g.strokeStyle = '#8a5a30'; g.lineWidth = 10; g.stroke();
  circle(g, 940, 270, 58, '#ffe2a8');
  circle(g, 972, 252, 50, '#33254f');
  for (const [sx, sy] of [[820, 210], [870, 330], [990, 400], [830, 440], [950, 180]]) {
    seg(g, [[sx - 12, sy], [sx + 12, sy]], 5, '#ffd76a');
    seg(g, [[sx, sy - 12], [sx, sy + 12]], 5, '#ffd76a');
  }
  // string lights along the wall
  g.strokeStyle = 'rgba(90,70,50,0.55)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(120, 120);
  g.quadraticCurveTo(640, 230, 1180, 130); g.stroke();
  for (let i = 0; i <= 10; i++) {
    const u = i / 10, x = 120 + u * 1060, y = 120 + Math.sin(u * Math.PI) * 62 + u * 10;
    circle(g, x, y + 16, 10, i % 2 ? '#ffd76a' : '#f2a0b5');
    glow(g, x, y + 16, 44, '#ffd59a', 0.4);
  }
  // bed (left-centre): headboard, mattress, rumpled blanket, pillows
  rr(g, 150, 470, 90, 480, 24); g.fillStyle = '#6e452a'; g.fill();
  for (let i = 0; i < 4; i++) fillRect(g, 172, 520 + i * 104, 46, 64, 'rgba(0,0,0,0.18)');
  rr(g, 220, bedTop - 66, 860, 120, 26); g.fillStyle = '#fff6e6'; g.fill();          // mattress
  rr(g, 220, bedTop + 40, 860, 96, 16); g.fillStyle = '#8a6242'; g.fill();            // base
  // blanket with wave edge (right half, rumpled)
  g.fillStyle = '#35706f';
  g.beginPath(); g.moveTo(560, bedTop - 60);
  for (let x = 560; x <= 1080; x += 52) g.lineTo(x, bedTop - 60 + Math.sin(x * 0.05) * 12);
  g.lineTo(1080, bedTop + 92); g.lineTo(560, bedTop + 92); g.closePath(); g.fill();
  seg(g, [[620, bedTop - 30], [640, bedTop + 70]], 5, 'rgba(0,0,0,0.16)');
  seg(g, [[800, bedTop - 34], [820, bedTop + 70]], 5, 'rgba(0,0,0,0.16)');
  seg(g, [[970, bedTop - 28], [986, bedTop + 70]], 5, 'rgba(0,0,0,0.16)');
  fillRect(g, 560, bedTop + 62, 520, 14, 'rgba(255,215,106,0.65)');
  // pillows
  g.save(); g.translate(360, bedTop - 96); g.rotate(-0.1); rr(g, -110, -52, 220, 104, 36); g.fillStyle = '#fffaf0'; g.fill(); g.restore();
  g.save(); g.translate(540, bedTop - 88); g.rotate(0.08); rr(g, -96, -46, 192, 92, 32); g.fillStyle = '#f2d8b8'; g.fill(); g.restore();
  // nightstand (right of bed) with lamp + alarm clock + book
  const nx = 1140, nTop = 796;
  rr(g, nx, nTop, 230, 210, 14); g.fillStyle = '#7a4a30'; g.fill();
  rr(g, nx + 22, nTop + 26, 186, 74, 10); g.fillStyle = '#8a5a38'; g.fill();
  circle(g, nx + 115, nTop + 63, 10, '#ffd76a');
  rr(g, nx + 22, nTop + 118, 186, 74, 10); g.fillStyle = '#8a5a38'; g.fill();
  circle(g, nx + 115, nTop + 155, 10, '#ffd76a');
  seg(g, [[nx + 24, nTop + 210], [nx + 18, GY]], 12, '#5c3820');
  seg(g, [[nx + 206, nTop + 210], [nx + 212, GY]], 12, '#5c3820');
  // lamp (off / soft dawn — low glow)
  seg(g, [[nx + 58, nTop], [nx + 58, nTop - 130]], 9, '#5a4632');
  poly(g, [[nx + 6, nTop - 130], [nx + 110, nTop - 130], [nx + 88, nTop - 226], [nx + 28, nTop - 226]], '#f2b84a');
  glow(g, nx + 58, nTop - 140, 130, '#ffd59a', 0.28);
  // alarm clock showing 7:00
  rr(g, nx + 128, nTop - 74, 88, 74, 14); g.fillStyle = '#33254f'; g.fill();
  text(g, '7:00', nx + 172, nTop - 36, { size: 40, color: '#9fd8c9', font: FONTS.ui, weight: 900 });
  // book on nightstand
  rr(g, nx + 118, nTop - 22, 104, 22, 6); g.fillStyle = '#c94a6b'; g.fill();
  // slippers by the bed
  for (const dx of [0, 92]) {
    g.fillStyle = '#d06a8a'; g.beginPath(); g.ellipse(430 + dx, GY - 14, 52, 20, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#b5546b'; g.beginPath(); g.ellipse(404 + dx, GY - 24, 30, 16, 0, 0, Math.PI * 2); g.fill();
  }
  dust(g, t, { count: 10, seed: 61 });
  return { GY, bedTop, nightstand: { x: nx, top: nTop } };
}
