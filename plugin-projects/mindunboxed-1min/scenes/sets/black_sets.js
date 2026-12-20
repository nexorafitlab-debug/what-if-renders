// Minimal white line sets on pure black. GY = ground line.
import { E, fillRect, rr, circle, ring, seg, poly, text, alpha, glow, FONTS } from '/engine/core.js';
import { AMBER, ROSE, GREEN } from '../_mind.js';

export const GY = 940;
const LW = 'rgba(255,255,255,0.92)';
const DIM = 'rgba(255,255,255,0.45)';

export function base(g, t, glowColor = 'rgba(255,255,255,0.5)') {
  fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, '#000000');
  glow(g, E.W / 2, 520, 780, glowColor, 0.10);
  seg(g, [[-100, GY], [E.W + 100, GY]], 4, LW);
  // faint floor ticks drifting (environment motion)
  for (let i = 0; i < 12; i++) {
    const x = ((i * 190 - (t * 14) % 190) + E.W) % E.W;
    seg(g, [[x, GY + 42], [x + 54, GY + 42]], 3, 'rgba(255,255,255,0.16)');
  }
  return { GY };
}

function lampPost(g, x, t, phase = 0) {
  seg(g, [[x, GY], [x, GY - 430]], 5, LW);
  seg(g, [[x - 34, GY], [x + 34, GY]], 6, LW);
  circle(g, x, GY - 462, 30, '#000'); ring(g, x, GY - 462, 30, 4, AMBER);
  circle(g, x, GY - 462, 11, AMBER);
  glow(g, x, GY - 462, 150, AMBER, 0.30 + 0.06 * Math.sin(t * 3 + phase));
}

export function cafeSet(g, t) {
  base(g, t, AMBER);
  // CAFE sign
  rr(g, 770, 150, 380, 104, 18); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = AMBER; g.lineWidth = 4; g.stroke();
  text(g, 'C A F É', 960, 206, { size: 62, color: '#fff', font: FONTS.ui, weight: 900 });
  // window left, door right (line frames)
  g.strokeStyle = DIM; g.lineWidth = 4;
  g.strokeRect(150, 300, 330, 400); seg(g, [[315, 300], [315, 700]], 3, DIM); seg(g, [[150, 500], [480, 500]], 3, DIM);
  g.strokeRect(1470, 300, 300, 640); circle(g, 1512, 630, 10, LW);
  // hanging lamps sway gently
  for (const [px, ph] of [[620, 0], [1300, 2]]) {
    const sway = Math.sin(t * 1.4 + ph) * 10;
    seg(g, [[px, 0], [px + sway, 150]], 4, DIM);
    poly(g, [[px + sway - 58, 212], [px + sway + 58, 212], [px + sway + 24, 148], [px + sway - 24, 148]], '#000');
    g.strokeStyle = AMBER; g.lineWidth = 4;
    g.beginPath(); g.moveTo(px + sway - 58, 212); g.lineTo(px + sway + 58, 212); g.lineTo(px + sway + 24, 148); g.lineTo(px + sway - 24, 148); g.closePath(); g.stroke();
    circle(g, px + sway, 222, 13, AMBER); glow(g, px + sway, 228, 130, AMBER, 0.35);
  }
  return { GY, tableY: 760 };
}

export function cafeTable(g, t, cx = 960, tableY = 760) {
  // round table line + cups with steam
  g.strokeStyle = LW; g.lineWidth = 5;
  g.beginPath(); g.ellipse(cx, tableY, 270, 42, 0, 0, Math.PI * 2); g.stroke();
  seg(g, [[cx, tableY + 30], [cx, GY]], 6, LW);
  seg(g, [[cx - 90, GY], [cx + 90, GY]], 6, LW);
  for (const dx of [-150, 150]) {
    rr(g, cx + dx - 34, tableY - 52, 68, 44, 8); g.fillStyle = '#000'; g.fill();
    g.strokeStyle = dx < 0 ? AMBER : ROSE; g.lineWidth = 4; g.stroke();
    // steam curls rising
    for (let i = 0; i < 2; i++) {
      const ph = (t * 0.7 + i * 0.5) % 1;
      g.save(); g.globalAlpha = (1 - ph) * 0.8;
      g.strokeStyle = '#fff'; g.lineWidth = 3.5;
      g.beginPath();
      g.moveTo(cx + dx - 12 + i * 24, tableY - 66 - ph * 46);
      g.quadraticCurveTo(cx + dx - 24 + i * 24, tableY - 92 - ph * 46, cx + dx - 8 + i * 24, tableY - 112 - ph * 46);
      g.stroke(); g.restore();
    }
  }
}

export function streetSet(g, t) {
  base(g, t, AMBER);
  // building outlines with lit windows
  const buildings = [[90, 330, 300], [430, 230, 260], [1250, 270, 290], [1580, 380, 270]];
  buildings.forEach(([x, top, w], bi) => {
    g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(x, top, w, GY - top);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const wx = x + 36 + c * (w - 72) / 2 - 24, wy = top + 44 + r * 118;
      if (wy + 62 > GY - 30) continue;
      const lit = (bi + r * 3 + c) % 3 !== 0;
      rr(g, wx, wy, 48, 62, 4);
      g.fillStyle = lit ? 'rgba(255,159,67,0.30)' : '#000'; g.fill();
      g.strokeStyle = lit ? AMBER : DIM; g.lineWidth = 3; g.stroke();
    }
  });
  lampPost(g, 760, t, 0); lampPost(g, 1160, t, 2.4);
  // moon + stars twinkle
  ring(g, 1760, 150, 52, 4, LW); ring(g, 1784, 136, 44, 3, 'rgba(255,255,255,0.35)');
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % E.W, y = 60 + (i * 97) % 260;
    const a = 0.35 + 0.45 * Math.abs(Math.sin(t * 1.8 + i));
    circle(g, x, y, 3, alpha('#ffffff', a));
  }
  return { GY };
}

export function parkSet(g, t, o = {}) {
  base(g, t, GREEN);
  // trees: trunk + canopy circles, leaves sway
  for (const [x, s, ph] of [[300, 1.15, 0], [1620, 1.3, 2], [1330, 0.8, 4]]) {
    seg(g, [[x, GY], [x, GY - 300 * s]], 9, LW);
    seg(g, [[x, GY - 210 * s], [x - 90 * s, GY - 300 * s]], 6, LW);
    seg(g, [[x, GY - 230 * s], [x + 90 * s, GY - 320 * s]], 6, LW);
    const sway = Math.sin(t * 1.2 + ph) * 8;
    for (const [dx, dy, r] of [[0, -420, 150], [-120, -350, 105], [120, -350, 105]]) {
      ring(g, x + dx * s + sway, GY + dy * s, r * s, 4, 'rgba(61,220,132,0.85)');
    }
    // falling leaf
    const lp = (t * 0.22 + ph * 0.17) % 1;
    g.save(); g.translate(x + Math.sin(lp * 9 + ph) * 60, GY - 430 * s + lp * 400); g.rotate(lp * 6);
    g.fillStyle = GREEN; g.beginPath(); g.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2); g.fill(); g.restore();
  }
  // bench centre
  if (o.bench === false) { lampPost(g, 620, t, 1); return { GY, benchY: GY - 96 }; }
  const bx = 960;
  seg(g, [[bx - 330, GY - 190], [bx + 330, GY - 190]], 8, LW);
  seg(g, [[bx - 330, GY - 128], [bx + 330, GY - 128]], 8, LW);
  seg(g, [[bx - 310, GY - 190], [bx - 310, GY]], 7, LW);
  seg(g, [[bx + 310, GY - 190], [bx + 310, GY]], 7, LW);
  seg(g, [[bx - 350, GY - 96], [bx + 350, GY - 96]], 10, AMBER);
  lampPost(g, 620, t, 1);
  return { GY, benchY: GY - 96 };
}

export function livingSet(g, t) {
  base(g, t, ROSE);
  // window with curtains + moon
  g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(180, 210, 420, 470);
  seg(g, [[390, 210], [390, 680]], 3, DIM); seg(g, [[180, 445], [600, 445]], 3, DIM);
  ring(g, 500, 310, 38, 3.5, LW);
  for (const cx of [180, 600]) {
    g.strokeStyle = ROSE; g.lineWidth = 4;
    g.beginPath(); g.moveTo(cx, 210);
    g.quadraticCurveTo(cx + (cx < 400 ? 52 : -52), 445, cx, 680); g.stroke();
  }
  // floor lamp right, warm glow pulse
  seg(g, [[1660, GY], [1660, GY - 470]], 6, LW);
  poly(g, [[1596, GY - 470], [1724, GY - 470], [1692, GY - 590], [1628, GY - 590]], '#000');
  g.strokeStyle = AMBER; g.lineWidth = 4;
  g.beginPath(); g.moveTo(1596, GY - 470); g.lineTo(1724, GY - 470); g.lineTo(1692, GY - 590); g.lineTo(1628, GY - 590); g.closePath(); g.stroke();
  glow(g, 1660, GY - 520, 240, AMBER, 0.34 + 0.05 * Math.sin(t * 2.6));
  // picture frame centre wall: heart line art
  rr(g, 850, 210, 300, 230, 10); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = DIM; g.lineWidth = 4; g.stroke();
  // rug ellipse
  g.strokeStyle = 'rgba(255,107,157,0.55)'; g.lineWidth = 4;
  g.beginPath(); g.ellipse(960, GY + 46, 560, 52, 0, 0, Math.PI * 2); g.stroke();
  return { GY, sofaY: GY - 110 };
}

export function sofa(g, cx = 960, seatY = GY - 110) {
  // sofa outline behind seated pair (draw before figures' lower bodies cover)
  rr(g, cx - 470, seatY - 250, 940, 270, 46); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = LW; g.lineWidth = 5; g.stroke();
  seg(g, [[cx, seatY - 250], [cx, seatY + 20]], 3.5, DIM);
  rr(g, cx - 520, seatY - 130, 110, 190, 40); g.fillStyle = '#000'; g.fill(); g.strokeStyle = LW; g.stroke();
  rr(g, cx + 410, seatY - 130, 110, 190, 40); g.fillStyle = '#000'; g.fill(); g.stroke();
  seg(g, [[cx - 470, seatY + 60], [cx + 470, seatY + 60]], 6, LW);
}

export function voidSet(g, t, glowColor = GREEN) {
  base(g, t, glowColor);
  // spotlight cone from top centre, gentle sway
  const sway = Math.sin(t * 0.9) * 26;
  g.save(); g.globalAlpha = 0.13; g.fillStyle = glowColor;
  g.beginPath(); g.moveTo(960 + sway, 0); g.lineTo(560, GY); g.lineTo(1360, GY); g.closePath(); g.fill(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 4;
  g.beginPath(); g.ellipse(960, GY + 6, 400, 42, 0, 0, Math.PI * 2); g.stroke();
  return { GY };
}
