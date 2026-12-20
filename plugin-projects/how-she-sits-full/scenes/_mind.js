// scenes/_mind.js — MindUnboxed-style components, our own build:
// white line art on pure black, living man+woman pair, beat labels,
// SIGN n/5 cards, research panel, disclaimer, comment card.
// Man accent amber #ff9f43, woman accent rose #ff6b9d.
import { E, clamp, prog, ease, rr, circle, ring, seg, poly, text, measure, alpha, glow, FONTS } from '/engine/core.js';
import { face } from '/engine/rig2d.js';

export const AMBER = '#ff9f43';
export const ROSE = '#ff6b9d';
export const GREEN = '#3ddc84';
export const RED = '#ff5252';
export const WHITE = '#ffffff';

const popIn = (t, at, dur = 0.35) => ease.outBack(prog(t, at, at + dur));
const fadeIn = (t, at, dur = 0.3) => clamp(prog(t, at, at + dur));

// Living line-art figure from rig pose points. who: 'man' | 'woman'
export function lineFigure(g, o) {
  const p = o.pose, s = o.s ?? 2.4, f = o.facing ?? 1;
  const accent = o.who === 'woman' ? ROSE : AMBER;
  g.save();
  if (o.alpha != null) g.globalAlpha *= o.alpha;
  // soft ground shadow ellipse (white, faint)
  g.fillStyle = 'rgba(255,255,255,0.10)';
  g.beginPath(); g.ellipse(o.x, o.y + 4, 52 * s * 0.62, 7 * s * 0.62, 0, 0, Math.PI * 2); g.fill();
  g.translate(o.x, o.y); g.scale(f * s, s);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const W = WHITE, dim = 'rgba(255,255,255,0.55)';
  // woman long hair behind body
  if (o.who === 'woman') {
    g.strokeStyle = ROSE; g.lineWidth = 4.2;
    for (const dx of [-24, -17, 17, 24]) {
      g.beginPath();
      g.moveTo(p.head[0] + dx * 0.72, p.head[1] - 18);
      g.quadraticCurveTo(p.head[0] + dx * 1.25, p.head[1] + 28, p.head[0] + dx * 1.05, p.sh[1] + 42);
      g.stroke();
    }
  }
  // far limbs
  seg(g, [p.hip, p.kB, p.fB], 6.5, dim);
  seg(g, [p.sh, p.eB, p.hB], 6, dim);
  // torso garment outline, black fill
  if (o.who === 'woman') {
    // dress: shoulders to triangle skirt
    g.beginPath();
    g.moveTo(p.sh[0] - 14, p.sh[1] - 4); g.lineTo(p.sh[0] + 14, p.sh[1] - 4);
    const hem = o.seated ? 34 : 52, flare = o.seated ? 29 : 34;
    g.lineTo(p.hip[0] + flare, p.hip[1] + hem); g.lineTo(p.hip[0] - flare, p.hip[1] + hem);
    g.closePath(); g.fillStyle = '#000'; g.fill();
    g.strokeStyle = ROSE; g.lineWidth = 3.6; g.stroke();
    seg(g, [[p.sh[0] - 13, p.sh[1] + 26], [p.sh[0] + 13, p.sh[1] + 26]], 2.6, alpha(ROSE, 0.7));
  } else {
    g.beginPath();
    g.moveTo(p.sh[0] - 19, p.sh[1] - 5); g.quadraticCurveTo(p.sh[0], p.sh[1] - 12, p.sh[0] + 19, p.sh[1] - 5);
    g.lineTo(p.hip[0] + 19, p.hip[1] + 14); g.lineTo(p.hip[0] - 19, p.hip[1] + 14);
    g.closePath(); g.fillStyle = '#000'; g.fill();
    g.strokeStyle = AMBER; g.lineWidth = 3.6; g.stroke();
    seg(g, [[p.sh[0] + 2, p.sh[1] + 4], [p.hip[0] + 2, p.hip[1] + 10]], 2.2, alpha(AMBER, 0.65));
  }
  // near leg (woman: legs below dress)
  seg(g, [p.hip, p.kF, p.fF], 7, W);
  if (o.who !== 'woman') seg(g, [p.hip, p.kB, p.fB], 6.5, dim);
  // feet ovals
  for (const ft of [p.fF, p.fB]) {
    g.strokeStyle = W; g.lineWidth = 3;
    g.beginPath(); g.ellipse(ft[0] + 6, ft[1] - 1, 11, 4.5, 0, 0, Math.PI * 2); g.stroke();
  }
  // near arm
  seg(g, [p.sh, p.eF, p.hF], 6.5, W);
  // hands: white outline circles
  for (const h of [p.hF, p.hB]) { circle(g, h[0], h[1], 7.5, '#000'); ring(g, h[0], h[1], 7.5, 3, W); }
  // head: black fill, white outline
  circle(g, p.head[0], p.head[1], 26, '#000');
  ring(g, p.head[0], p.head[1], 26, 3.6, W);
  if (o.who === 'man') {
    // three hair spikes
    for (const [dx, dy] of [[-14, -30], [0, -36], [14, -30]]) {
      seg(g, [[p.head[0] + dx * 0.6, p.head[1] - 22], [p.head[0] + dx, p.head[1] + dy]], 4, W);
    }
  } else {
    // hair arc over top + blush
    g.strokeStyle = ROSE; g.lineWidth = 4;
    g.beginPath(); g.arc(p.head[0], p.head[1] - 2, 27, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    circle(g, p.head[0] + 15, p.head[1] + 7, 4.6, alpha(ROSE, 0.75));
    circle(g, p.head[0] - 9, p.head[1] + 7, 3.6, alpha(ROSE, 0.5));
  }
  // living face (white features on black head)
  face(g, p.head[0], p.head[1], 26, {
    expr: o.expr || 'smile', talk: o.talk || 0, blink: !!o.blink,
    look: o.look || [0, 0], color: W,
  });
  g.restore();
}

export function beatLabel(g, t, str, color = WHITE, at = 0.08) {
  const k = popIn(t, at, 0.35);
  if (k <= 0.01) return;
  const size = 46;
  const w = measure(g, str, size, FONTS.ui, 900) + 72, h = 82;
  const x = (E.W - w) / 2, y = 44;
  g.save(); g.translate(E.W / 2, y + h / 2); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  g.globalAlpha *= clamp(k * 1.5);
  rr(g, -w / 2, -h / 2, w, h, h / 2); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = color; g.lineWidth = 3.5; g.stroke();
  text(g, str, 0, 3, { size, color, font: FONTS.ui, weight: 900, spacing: 1.5 });
  g.restore();
}

// SIGN n/5 card, left side. o {n, title, sub, at}
export function signCard(g, t, o = {}) {
  const at = o.at ?? 0.1;
  const k = popIn(t, at, 0.45);
  if (k <= 0.01) return;
  const x = 150, y = 300;
  g.save(); g.translate(x, y); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.globalAlpha *= clamp(k * 1.5);
  text(g, `SIGN ${o.n}/5`, 0, 0, { size: 120, color: GREEN, font: FONTS.title, weight: 700, align: 'left', glow: 22, glowColor: alpha(GREEN, 0.5) });
  if (o.title) text(g, o.title, 4, 108, { size: 58, color: WHITE, font: FONTS.ui, weight: 900, align: 'left', spacing: 0.5 });
  if (o.sub) text(g, o.sub, 4, 172, { size: 40, color: 'rgba(255,255,255,0.75)', font: FONTS.ui, weight: 800, align: 'left' });
  g.restore();
  const rp = prog(t, at, at + 0.7);
  if (rp > 0 && rp < 1) ring(g, x + 250, y - 30, 170 + rp * 240, 4, alpha(GREEN, (1 - rp) * 0.7));
}

// Research panel, left. lines appear one by one.
export function researchPanel(g, t, o = {}) {
  const at = o.at ?? 0.1;
  const a = fadeIn(t, at, 0.35);
  if (a <= 0.01) return;
  const x = 110, y = 250, w = 820, h = 400;
  g.save(); g.globalAlpha *= a;
  rr(g, x, y, w, h, 28); g.fillStyle = 'rgba(10,10,14,0.92)'; g.fill();
  g.strokeStyle = WHITE; g.lineWidth = 3.5; g.stroke();
  text(g, 'RESEARCH', x + 48, y + 66, { size: 36, color: GREEN, font: FONTS.ui, weight: 900, align: 'left', spacing: 4 });
  text(g, o.head || '', x + 48, y + 140, { size: 52, color: WHITE, font: FONTS.ui, weight: 900, align: 'left' });
  (o.lines || []).forEach((ln, i) => {
    const la = fadeIn(t, at + 0.45 + i * 0.55, 0.35);
    if (la <= 0.01) return;
    g.save(); g.globalAlpha *= la;
    circle(g, x + 62, y + 216 + i * 74, 9, GREEN);
    text(g, ln, x + 96, y + 218 + i * 74, { size: 42, color: 'rgba(255,255,255,0.92)', font: FONTS.ui, weight: 800, align: 'left' });
    g.restore();
  });
  g.restore();
}

export function disclaimerPill(g, t, at = 0.1) {
  const a = fadeIn(t, at, 0.35);
  if (a <= 0.01) return;
  const str = 'Education only — not medical or psychological advice';
  const size = 38, w = measure(g, str, size, FONTS.ui, 800) + 90, h = 76;
  const x = (E.W - w) / 2, y = 152;
  g.save(); g.globalAlpha *= a;
  rr(g, x, y, w, h, h / 2); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.stroke();
  text(g, str, E.W / 2, y + h / 2 + 2, { size, color: WHITE, font: FONTS.ui, weight: 800 });
  g.restore();
}

export function commentCard(g, t, o = {}) {
  const at = o.at ?? 0.1;
  const k = popIn(t, at, 0.45);
  if (k <= 0.01) return;
  const x = o.x ?? E.W * 0.5, y = o.y ?? 330;
  g.save(); g.translate(x, y); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.globalAlpha *= clamp(k * 1.5);
  const w = 980, h = 230;
  rr(g, -w / 2, -h / 2, w, h, 36); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = GREEN; g.lineWidth = 4; g.stroke();
  text(g, o.str || 'WHICH SIGN HAVE YOU SEEN?', 0, -36, { size: 60, color: WHITE, font: FONTS.ui, weight: 900 });
  const bob = Math.sin(t * 5) * 6;
  text(g, o.sub || 'TELL ME IN THE COMMENTS', -30, 52, { size: 42, color: GREEN, font: FONTS.ui, weight: 900 });
  poly(g, [[330, 30 + bob], [366, 30 + bob], [348, 66 + bob]], GREEN);
  g.restore();
}

export function signDots(g, t, o = {}) {
  const at = o.at ?? 0.1, filled = o.filled ?? 2;
  const cx = o.x ?? E.W / 2, cy = o.y ?? 800, r = 56, gap = 150;
  for (let i = 0; i < 5; i++) {
    const k = popIn(t, at + i * 0.13, 0.35);
    if (k <= 0.01) continue;
    const x = cx + (i - 2) * gap;
    g.save(); g.translate(x, cy); g.scale(k, k);
    circle(g, 0, 0, r, '#000');
    ring(g, 0, 0, r, 4.5, i < filled ? GREEN : 'rgba(255,255,255,0.65)');
    text(g, i < filled ? String(i + 1) : '?', 0, 4, { size: 58, color: i < filled ? GREEN : 'rgba(255,255,255,0.8)', font: FONTS.title, weight: 700 });
    g.restore();
  }
}

export function heart(g, x, y, s, color = ROSE, a = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a;
  g.beginPath();
  g.moveTo(0, 34);
  g.bezierCurveTo(-52, 2, -34, -38, 0, -16);
  g.bezierCurveTo(34, -38, 52, 2, 0, 34);
  g.closePath(); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = color; g.lineWidth = 5 / s * 0.9 + 2; g.stroke();
  g.restore();
}

export function speechBubble(g, t, o = {}) {
  const at = o.at ?? 0.2;
  const k = popIn(t, at, 0.4);
  if (k <= 0.01) return;
  const bob = Math.sin(t * 2.2) * 6;
  const x = o.x ?? 960, y = (o.y ?? 300) + bob;
  const size = 44, w = measure(g, o.str || '', size, FONTS.ui, 900) + 84, h = 104;
  g.save(); g.translate(x, y); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.globalAlpha *= clamp(k * 1.5);
  rr(g, -w / 2, -h / 2, w, h, 34); g.fillStyle = '#fff'; g.fill();
  poly(g, [[-30, h / 2 - 6], [-58, h / 2 + 40], [26, h / 2 - 6]], '#fff');
  text(g, o.str || '', 0, 3, { size, color: '#000', font: FONTS.ui, weight: 900 });
  g.restore();
}

// Anxiety bar draining down (green = calmer)
export function calmBar(g, t, o = {}) {
  const at = o.at ?? 0.2;
  const a = fadeIn(t, at, 0.3);
  if (a <= 0.01) return;
  const k = ease.inOut(prog(t, at + 0.25, at + 1.9));
  const v = 0.88 + (0.34 - 0.88) * k;
  const w = 620, h = 52, x = (o.x ?? E.W / 2) - w / 2, y = o.y ?? 300;
  g.save(); g.globalAlpha *= a;
  text(g, o.label || 'ATTACHMENT ANXIETY', x, y - 52, { size: 38, color: WHITE, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
  rr(g, x, y - h / 2, w, h, h / 2); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = WHITE; g.lineWidth = 3.5; g.stroke();
  const fw = Math.max(h, (w - 12) * v);
  rr(g, x + 6, y - h / 2 + 6, fw - 6, h - 12, (h - 12) / 2);
  g.fillStyle = v > 0.62 ? RED : v > 0.45 ? AMBER : GREEN; g.fill();
  g.restore();
}

export function checkBadge(g, x, y, r, ok = true) {
  circle(g, x, y, r, '#000');
  ring(g, x, y, r, 4.5, ok ? GREEN : RED);
  if (ok) seg(g, [[x - r * 0.45, y], [x - r * 0.12, y + r * 0.38], [x + r * 0.5, y - r * 0.4]], 8, GREEN);
  else { seg(g, [[x - r * 0.38, y - r * 0.38], [x + r * 0.38, y + r * 0.38]], 8, RED); seg(g, [[x + r * 0.38, y - r * 0.38], [x - r * 0.38, y + r * 0.38]], 8, RED); }
}


// STYLE n/7 card, left side. o {n, title, sub, at}
export function styleCard(g, t, o = {}) {
  const at = o.at ?? 0.1;
  const k = popIn(t, at, 0.45);
  if (k <= 0.01) return;
  const x = 130, y = 300;
  g.save(); g.translate(x, y); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.globalAlpha *= clamp(k * 1.5);
  text(g, `STYLE ${o.n}/7`, 0, 0, { size: 112, color: GREEN, font: FONTS.title, weight: 700, align: 'left', glow: 22, glowColor: alpha(GREEN, 0.5) });
  if (o.title) text(g, o.title, 4, 104, { size: 56, color: WHITE, font: FONTS.ui, weight: 900, align: 'left', spacing: 0.5 });
  if (o.sub) text(g, o.sub, 4, 166, { size: 39, color: 'rgba(255,255,255,0.78)', font: FONTS.ui, weight: 800, align: 'left' });
  g.restore();
  const rp = prog(t, at, at + 0.7);
  if (rp > 0 && rp < 1) ring(g, x + 270, y - 30, 170 + rp * 240, 4, alpha(GREEN, (1 - rp) * 0.7));
}

export function styleDots(g, t, o = {}) {
  const at = o.at ?? 0.1, filled = o.filled ?? 0;
  const cx = o.x ?? E.W / 2, cy = o.y ?? 800, r = 46, gap = 122;
  for (let i = 0; i < 7; i++) {
    const k = popIn(t, at + i * 0.1, 0.35);
    if (k <= 0.01) continue;
    const x = cx + (i - 3) * gap;
    g.save(); g.translate(x, cy); g.scale(k, k);
    circle(g, 0, 0, r, '#000');
    ring(g, 0, 0, r, 4.5, i < filled ? GREEN : 'rgba(255,255,255,0.65)');
    text(g, i < filled ? String(i + 1) : '?', 0, 4, { size: 50, color: i < filled ? GREEN : 'rgba(255,255,255,0.8)', font: FONTS.title, weight: 700 });
    g.restore();
  }
}

// Simple chair drawn behind a seated figure. facing: 1 faces right, -1 faces left.
// Seat height aligns with hip at about y-190 for scale 2.64.
export function chair(g, x, y, facing = -1, color = 'rgba(255,255,255,0.92)') {
  const backX = x - facing * 92, seatY = y - 190, frontX = x + facing * 118;
  seg(g, [[backX, seatY + 8], [backX, seatY - 250]], 8, color);
  seg(g, [[backX, seatY - 238], [backX + facing * 54, seatY - 238]], 7, color);
  seg(g, [[backX, seatY - 150], [backX + facing * 48, seatY - 150]], 6, 'rgba(255,255,255,0.55)');
  seg(g, [[backX - facing * 18, seatY], [frontX, seatY]], 10, color);
  seg(g, [[frontX - facing * 12, seatY], [frontX - facing * 22, y]], 7, color);
  seg(g, [[backX + facing * 8, seatY], [backX - facing * 8, y]], 7, 'rgba(255,255,255,0.65)');
}

export function traitPill(g, t, str, x, y, color = GREEN, at = 0.25) {
  const k = popIn(t, at, 0.35);
  if (k <= 0.01) return;
  const size = 40, w = measure(g, str, size, FONTS.ui, 900) + 64, h = 74;
  g.save(); g.translate(x, y); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.globalAlpha *= clamp(k * 1.5);
  rr(g, -w / 2, -h / 2, w, h, h / 2); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = color; g.lineWidth = 3.5; g.stroke();
  text(g, str, 0, 3, { size, color, font: FONTS.ui, weight: 900, spacing: 1 });
  g.restore();
}

export function arrow(g, t, x1, y1, x2, y2, color = GREEN, at = 0.35) {
  const k = clamp(prog(t, at, at + 0.55));
  if (k <= 0.01) return;
  const ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k;
  seg(g, [[x1, y1], [ex, ey]], 6, color);
  if (k > 0.82) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    poly(g, [[ex, ey], [ex - Math.cos(a - 0.45) * 34, ey - Math.sin(a - 0.45) * 34], [ex - Math.cos(a + 0.45) * 34, ey - Math.sin(a + 0.45) * 34]], color);
  }
}

export function subscribeCard(g, t, o = {}) {
  const at = o.at ?? 0.1;
  const k = popIn(t, at, 0.45);
  if (k <= 0.01) return;
  const bob = Math.sin(t * 4) * 5;
  g.save(); g.translate(E.W / 2, 390 + bob); g.scale(0.65 + 0.35 * k, 0.65 + 0.35 * k); g.globalAlpha *= clamp(k * 1.5);
  rr(g, -430, -118, 860, 236, 42); g.fillStyle = '#000'; g.fill();
  g.strokeStyle = RED; g.lineWidth = 5; g.stroke();
  text(g, 'SUBSCRIBE', 0, -28, { size: 82, color: WHITE, font: FONTS.ui, weight: 900, spacing: 3 });
  text(g, 'READ PEOPLE WITH MORE CARE', 0, 58, { size: 38, color: GREEN, font: FONTS.ui, weight: 900, spacing: 1.5 });
  poly(g, [[-392, -42], [-392, 42], [-322, 0]], RED);
  g.restore();
}

export function crossMark(g, t, x, y, r = 54, at = 0.3) {
  const k = popIn(t, at, 0.35);
  if (k <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(k, k);
  circle(g, 0, 0, r, '#000'); ring(g, 0, 0, r, 5, RED);
  seg(g, [[-r * 0.42, -r * 0.42], [r * 0.42, r * 0.42]], 10, RED);
  seg(g, [[r * 0.42, -r * 0.42], [-r * 0.42, r * 0.42]], 10, RED);
  g.restore();
}
