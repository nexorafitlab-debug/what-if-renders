// Presenter backdrop: warm cream wall, teal arch behind Milo, violet rug,
// plant + framed print. Our own identity (violet/cream/teal), plain on purpose
// so trait cards and score pill stay readable.
import { E, backdrop, linGrad, fillRect, rr, circle, seg, poly, glow } from '/engine/core.js';
import { dust } from '/engine/fx2d.js';

export function presenterWall(g, t, o = {}) {
  const GY = 972;
  backdrop(g, ['#f7e3c2', '#f2d3ac'], [-E.W, -E.H, E.W * 3, E.H * 3]);
  fillRect(g, -E.W, 0, E.W * 3, GY, linGrad(g, 0, 0, 0, GY, ['#f9e8cc', '#f0d0a4']));
  // soft sun patches on the wall
  glow(g, 1560, 240, 420, '#ffe2a8', 0.35);
  glow(g, 300, 700, 360, '#ffd59a', 0.22);
  // teal arch (centrepiece) — Milo stands in front of it
  const ax = o.archX ?? E.W / 2;
  g.fillStyle = '#35706f';
  g.beginPath();
  g.moveTo(ax - 360, GY); g.lineTo(ax - 360, 430);
  g.arc(ax, 430, 360, Math.PI, 0);
  g.lineTo(ax + 360, GY); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,215,106,0.85)'; g.lineWidth = 7;
  g.beginPath();
  g.moveTo(ax - 360, GY); g.lineTo(ax - 360, 430);
  g.arc(ax, 430, 360, Math.PI, 0);
  g.lineTo(ax + 360, GY); g.stroke();
  // inner arch shading + hanging bulb inside the arch
  g.fillStyle = 'rgba(0,0,0,0.10)';
  g.beginPath();
  g.moveTo(ax - 306, GY); g.lineTo(ax - 306, 436);
  g.arc(ax, 436, 306, Math.PI, 0);
  g.lineTo(ax + 306, GY); g.closePath(); g.fill();
  seg(g, [[ax, 78], [ax, 168]], 5, '#33254f');
  circle(g, ax, 188, 24, '#ffe2a8'); glow(g, ax, 188, 150, '#ffd59a', 0.55);
  // floor + rug
  fillRect(g, -E.W, GY, E.W * 3, E.H, '#a87a52');
  for (let i = 0; i < 5; i++) seg(g, [[-E.W, GY + 18 + i * 24], [E.W * 2, GY + 18 + i * 24]], 3, 'rgba(0,0,0,0.15)');
  g.fillStyle = '#7C5CBF'; g.beginPath(); g.ellipse(ax, GY + 52, 470, 56, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,215,106,0.8)'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(ax, GY + 52, 420, 44, 0, 0, Math.PI * 2); g.stroke();
  // plant (left)
  poly(g, [[196, GY], [228, GY - 130], [348, GY - 130], [368, GY]], '#c96a3a');
  fillRect(g, 220, GY - 146, 136, 22, '#a8542e');
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i - 3.5) * 0.3 + Math.sin(t * 1.1 + i) * 0.015;
    seg(g, [[288, GY - 140], [288 + Math.cos(a) * 170, GY - 140 + Math.sin(a) * 210]], 14, '#3d7a4a');
    circle(g, 288 + Math.cos(a) * 180, GY - 140 + Math.sin(a) * 220, 30, i % 2 ? '#4a9a5a' : '#35704a');
  }
  // framed print (right): sun over hills, no text
  rr(g, 1500, 250, 300, 380, 14); g.fillStyle = '#8a5a30'; g.fill();
  rr(g, 1520, 270, 260, 340, 8); g.fillStyle = '#f7e3c2'; g.fill();
  circle(g, 1650, 400, 62, '#f2b84a');
  poly(g, [[1520, 610], [1610, 480], [1700, 610]], '#35706f');
  poly(g, [[1640, 610], [1720, 510], [1780, 610]], '#7C5CBF');
  // small side table + books (right floor)
  rr(g, 1560, GY - 210, 220, 26, 10); g.fillStyle = '#8a5a30'; g.fill();
  seg(g, [[1590, GY - 184], [1580, GY]], 12, '#6e452a');
  seg(g, [[1750, GY - 184], [1760, GY]], 12, '#6e452a');
  rr(g, 1600, GY - 262, 120, 24, 6); g.fillStyle = '#e07856'; g.fill();
  rr(g, 1614, GY - 286, 104, 24, 6); g.fillStyle = '#35706f'; g.fill();
  rr(g, 1628, GY - 308, 88, 22, 6); g.fillStyle = '#7C5CBF'; g.fill();
  dust(g, t, { count: 10, seed: 31 });
  return { GY };
}
