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
  seg(g, [[bx - 330, GY - 300], [bx + 330, GY - 300]], 8, LW);
  seg(g, [[bx - 330, GY - 242], [bx + 330, GY - 242]], 8, LW);
  seg(g, [[bx - 310, GY - 185], [bx - 310, GY]], 7, LW);
  seg(g, [[bx + 310, GY - 185], [bx + 310, GY]], 7, LW);
  seg(g, [[bx - 350, GY - 185], [bx + 350, GY - 185]], 10, AMBER);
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

// ---- Fresh line sets for how-she-sits-full (same black identity, new places) ----
function signBoard(g, str, x, y, w, color) {
  rr(g, x - w / 2, y - 52, w, 104, 18); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = color; g.lineWidth = 4; g.stroke();
  text(g, str, x, y + 4, { size: 54, color: '#fff', font: FONTS.ui, weight: 900, spacing: 3 });
}
function pendant(g, t, x, phase, color = AMBER) {
  const sway = Math.sin(t * 1.3 + phase) * 9;
  seg(g, [[x, 0], [x + sway, 132]], 4, DIM);
  poly(g, [[x + sway - 56, 196], [x + sway + 56, 196], [x + sway + 24, 132], [x + sway - 24, 132]], '#000');
  g.strokeStyle = color; g.lineWidth = 4;
  g.beginPath(); g.moveTo(x + sway - 56, 196); g.lineTo(x + sway + 56, 196); g.lineTo(x + sway + 24, 132); g.lineTo(x + sway - 24, 132); g.closePath(); g.stroke();
  circle(g, x + sway, 208, 12, color); glow(g, x + sway, 214, 125, color, 0.32);
}
function plant(g, t, x, s = 1, phase = 0) {
  poly(g, [[x - 52 * s, GY], [x + 52 * s, GY], [x + 38 * s, GY - 92 * s], [x - 38 * s, GY - 92 * s]], '#000');
  g.strokeStyle = AMBER; g.lineWidth = 4; g.stroke();
  for (let i = -2; i <= 2; i++) {
    const sway = Math.sin(t * 1.5 + phase + i) * 7;
    g.strokeStyle = GREEN; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x, GY - 88 * s);
    g.quadraticCurveTo(x + i * 34 * s + sway, GY - 190 * s, x + i * 58 * s + sway, GY - (250 - Math.abs(i) * 24) * s); g.stroke();
    circle(g, x + i * 58 * s + sway, GY - (250 - Math.abs(i) * 24) * s, 12 * s, GREEN);
  }
}
export function dinnerSet(g, t) {
  base(g, t, ROSE); signBoard(g, 'DINNER', 960, 196, 430, ROSE);
  pendant(g, t, 560, 0, ROSE); pendant(g, t, 1360, 2.1, AMBER);
  g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(150, 320, 360, 430); g.strokeRect(1410, 320, 360, 430);
  for (const x of [330, 1590]) { ring(g, x, 470, 58, 4, 'rgba(255,107,157,0.7)'); seg(g, [[x - 90, 650], [x + 90, 650]], 4, DIM); }
  plant(g, t, 250, 0.9, 1); plant(g, t, 1690, 0.9, 3);
  return { GY, tableY: 760 };
}
export function officeSet(g, t) {
  base(g, t, AMBER); signBoard(g, 'OFFICE', 960, 190, 430, AMBER);
  g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(170, 300, 430, 470);
  for (let i = 0; i < 4; i++) seg(g, [[215, 385 + i * 92], [555, 385 + i * 92]], 3, DIM);
  g.strokeRect(1360, 300, 390, 470); seg(g, [[1555, 300], [1555, 770]], 3, DIM); seg(g, [[1360, 535], [1750, 535]], 3, DIM);
  ring(g, 960, 390, 76, 5, LW); seg(g, [[960, 390], [960, 338]], 6, AMBER);
  const a = t * 0.5; seg(g, [[960, 390], [960 + Math.sin(a) * 48, 390 - Math.cos(a) * 48]], 5, ROSE);
  plant(g, t, 285, 0.85, 2);
  return { GY, tableY: 780 };
}
export function trainSet(g, t) {
  base(g, t, GREEN); signBoard(g, 'TRAIN', 960, 190, 400, GREEN);
  for (const x of [250, 650, 1050, 1450]) {
    rr(g, x, 320, 300, 300, 34); g.fillStyle = '#000'; g.fill(); g.strokeStyle = DIM; g.lineWidth = 4; g.stroke();
    const off = (t * 90 + x) % 300;
    seg(g, [[x + off, 620], [x + off - 70, 320]], 3, 'rgba(61,220,132,0.35)');
    circle(g, x + 225, 405, 24, 'rgba(255,255,255,0.75)');
  }
  seg(g, [[120, 700], [1800, 700]], 7, LW); seg(g, [[120, 742], [1800, 742]], 5, DIM);
  for (let i = 0; i < 9; i++) seg(g, [[220 + i * 180, 742], [220 + i * 180, GY]], 4, DIM);
  return { GY, benchY: GY - 96 };
}
export function librarySet(g, t) {
  base(g, t, AMBER); signBoard(g, 'LIBRARY', 960, 190, 470, AMBER);
  for (const x0 of [150, 1370]) {
    g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(x0, 310, 400, 560);
    for (let r = 0; r < 4; r++) {
      seg(g, [[x0 + 18, 450 + r * 135], [x0 + 382, 450 + r * 135]], 4, DIM);
      for (let i = 0; i < 8; i++) {
        const bx = x0 + 38 + i * 42, bh = 82 + ((i * 37 + r * 19) % 34);
        rr(g, bx, 450 + r * 135 - bh, 28, bh, 3);
        g.fillStyle = ['rgba(255,159,67,0.35)', 'rgba(255,107,157,0.32)', 'rgba(61,220,132,0.28)'][(i + r) % 3]; g.fill();
        g.strokeStyle = DIM; g.lineWidth = 2.5; g.stroke();
      }
    }
  }
  pendant(g, t, 760, 0.5); pendant(g, t, 1160, 2.6);
  return { GY, tableY: 780 };
}
export function loungeSet(g, t) {
  base(g, t, ROSE); signBoard(g, 'LOUNGE', 960, 190, 450, ROSE);
  for (let i = 0; i < 11; i++) {
    const x = 220 + i * 148, y = 330 + Math.sin(i * 1.1) * 34 + Math.sin(t * 2 + i) * 4;
    if (i) seg(g, [[x - 148, 330 + Math.sin((i - 1) * 1.1) * 34], [x, y]], 3, DIM);
    circle(g, x, y + 18, 10, i % 2 ? ROSE : AMBER); glow(g, x, y + 18, 62, i % 2 ? ROSE : AMBER, 0.28);
  }
  g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(190, 470, 330, 300); g.strokeRect(1400, 470, 330, 300);
  plant(g, t, 300, 1, 0); plant(g, t, 1620, 1, 2);
  return { GY, sofaY: GY - 110 };
}
export function waitingSet(g, t) {
  base(g, t, AMBER); signBoard(g, 'WAITING', 960, 190, 480, AMBER);
  ring(g, 960, 405, 92, 5, LW);
  seg(g, [[960, 405], [960, 342]], 7, AMBER);
  const a = t * 0.9; seg(g, [[960, 405], [960 + Math.sin(a) * 58, 405 - Math.cos(a) * 58]], 6, ROSE);
  for (const x of [260, 1660]) { g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(x - 130, 430, 260, 330); seg(g, [[x - 130, 595], [x + 130, 595]], 3, DIM); }
  seg(g, [[300, GY - 185], [1620, GY - 185]], 10, AMBER);
  seg(g, [[360, GY - 185], [360, GY]], 7, LW); seg(g, [[1560, GY - 185], [1560, GY]], 7, LW);
  return { GY, benchY: GY - 96 };
}
export function rooftopSet(g, t) {
  base(g, t, AMBER);
  for (let i = 0; i < 34; i++) { const x = (i * 167) % E.W, y = 70 + (i * 89) % 300; circle(g, x, y, 3, alpha('#ffffff', 0.35 + 0.45 * Math.abs(Math.sin(t * 1.7 + i)))); }
  ring(g, 1650, 170, 58, 4, LW); ring(g, 1678, 154, 48, 3, 'rgba(255,255,255,0.35)');
  for (const [x, top, w] of [[80, 520, 300], [420, 430, 260], [1240, 470, 300], [1580, 560, 270]]) {
    g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(x, top, w, GY - top);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(g, x + 36 + c * (w - 72) / 2 - 22, top + 42 + r * 104, 44, 58, 4); g.fillStyle = (r + c) % 2 ? 'rgba(255,159,67,0.30)' : '#000'; g.fill(); g.strokeStyle = DIM; g.stroke(); }
  }
  for (let i = 0; i < 12; i++) seg(g, [[180 + i * 140, GY - 120], [180 + i * 140, GY]], 4, DIM);
  seg(g, [[120, GY - 120], [1800, GY - 120]], 6, LW);
  plant(g, t, 300, 0.9, 1); plant(g, t, 1620, 0.9, 4);
  return { GY, benchY: GY - 96 };
}
export function kitchenSet(g, t) {
  base(g, t, AMBER); signBoard(g, 'KITCHEN', 960, 190, 500, AMBER);
  for (const x of [210, 1390]) {
    g.strokeStyle = DIM; g.lineWidth = 4; g.strokeRect(x, 330, 320, 210); seg(g, [[x + 160, 330], [x + 160, 540]], 3, DIM);
    circle(g, x + 138, 440, 9, LW); circle(g, x + 182, 440, 9, LW);
    seg(g, [[x - 20, 700], [x + 340, 700]], 8, LW); seg(g, [[x + 20, 700], [x + 20, GY]], 6, DIM); seg(g, [[x + 300, 700], [x + 300, GY]], 6, DIM);
  }
  pendant(g, t, 760, 1); pendant(g, t, 1160, 3);
  plant(g, t, 370, 0.8, 2); plant(g, t, 1550, 0.8, 5);
  return { GY, tableY: 780 };
}
export function gallerySet(g, t) {
  base(g, t, GREEN); signBoard(g, 'GALLERY', 960, 190, 500, GREEN);
  const frames = [[210, 360, 330, 260, ROSE], [680, 330, 560, 330, AMBER], [1380, 360, 330, 260, GREEN]];
  frames.forEach(([x, y, w, h, c], i) => {
    rr(g, x, y, w, h, 8); g.fillStyle = '#000'; g.fill(); g.strokeStyle = c; g.lineWidth = 5; g.stroke();
    const sway = Math.sin(t * 1.2 + i * 2) * 8;
    ring(g, x + w / 2 + sway, y + h / 2 - 28, 58, 4, c);
    seg(g, [[x + 70, y + h - 58], [x + w / 2 + sway, y + h / 2 + 38], [x + w - 70, y + h - 58]], 5, LW);
  });
  seg(g, [[420, GY - 185], [1500, GY - 185]], 10, AMBER);
  seg(g, [[480, GY - 185], [480, GY]], 7, LW); seg(g, [[1440, GY - 185], [1440, GY]], 7, LW);
  return { GY, benchY: GY - 96 };
}
export function porchSet(g, t) {
  base(g, t, ROSE); signBoard(g, 'PORCH', 960, 190, 420, ROSE);
  for (const x of [250, 1670]) { seg(g, [[x, GY], [x, 300]], 10, LW); seg(g, [[x - 70, 300], [x + 70, 300]], 8, LW); }
  seg(g, [[180, 300], [1740, 300]], 8, LW);
  for (let i = 0; i < 11; i++) { const x = 330 + i * 126, y = 360 + Math.sin(i) * 26 + Math.sin(t * 2 + i) * 4; circle(g, x, y, 9, i % 2 ? AMBER : ROSE); glow(g, x, y, 58, i % 2 ? AMBER : ROSE, 0.26); }
  plant(g, t, 360, 1.05, 0); plant(g, t, 1560, 1.05, 3);
  return { GY, sofaY: GY - 110 };
}
