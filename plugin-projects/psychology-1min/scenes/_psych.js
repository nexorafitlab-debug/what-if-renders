// scenes/_psych.js — psychology-series components: trait card, score pill,
// citation card, stat pop, sticker label, disclaimer, comment card, phones.
// Identity: violet #7C5CBF + cream #fff3e0 + gold #ffd76a on deep plum cards.
// All drawing in logical units (1920x1080). Text zones are fixed so cards never
// cover faces: trait top-left, score top-right, citation/disclaimer bottom-centre.
import { E, clamp, prog, ease, lerp, rr, circle, ring, seg, poly, text, measure, alpha, glow, FONTS } from '/engine/core.js';

const PLUM = 'rgba(38,26,64,0.94)';
const CREAM = '#fff3e0';
const GOLD = '#ffd76a';
const VIOLET = '#7C5CBF';
const VIOLET_LT = '#b79ced';

const popIn = (t, at, dur = 0.35) => ease.outBack(prog(t, at, at + dur));
const fadeIn = (t, at, dur = 0.3) => clamp(prog(t, at, at + dur));

// Trait card, top-left: "SIGN 1" small gold over the trait name in cream.
// Slides in from the left with a slight overshoot. o: { n, title, at=0, small }
export function traitCard(g, t, o = {}) {
  const at = o.at ?? 0;
  const k = popIn(t, at, 0.45);
  if (k <= 0.01) return null;
  const size = o.small ? 40 : 46;
  const title = String(o.title || '').toUpperCase();
  const w = Math.max(measure(g, title, size, FONTS.ui, 900), measure(g, `SIGN ${o.n}`, 30, FONTS.ui, 900)) + 150;
  const h = 118, x = 56 - (1 - k) * (w + 80), y = 52;
  g.save(); g.globalAlpha *= clamp(k * 1.4);
  rr(g, x + 6, y + 8, w, h, 26); g.fillStyle = 'rgba(20,12,40,0.35)'; g.fill();
  rr(g, x, y, w, h, 26); g.fillStyle = PLUM; g.fill();
  g.strokeStyle = alpha(GOLD, 0.95); g.lineWidth = 3.5; g.stroke();
  // number badge
  circle(g, x + 62, y + h / 2, 40, VIOLET);
  ring(g, x + 62, y + h / 2, 40, 3.5, GOLD);
  text(g, String(o.n), x + 62, y + h / 2 + 3, { size: 52, color: '#fff', font: FONTS.title, weight: 700 });
  text(g, `SIGN ${o.n}`, x + 122, y + 36, { size: 28, color: GOLD, font: FONTS.ui, weight: 900, align: 'left', spacing: 3 });
  text(g, title, x + 122, y + 80, { size, color: CREAM, font: FONTS.ui, weight: 900, align: 'left', spacing: 0.5 });
  g.restore();
  return { x, y, w, h };
}

// Score pill, top-right: "YOUR SCORE: n". Pops in at o.at; when o.popAt is set
// the number flips from o.from to o.score at popAt with a gold pulse + ring.
export function scorePill(g, t, o = {}) {
  const at = o.at ?? 0;
  const k = popIn(t, at, 0.4);
  if (k <= 0.01) return null;
  const flipped = o.popAt === undefined || t >= o.popAt;
  const val = flipped ? o.score : (o.from ?? o.score);
  const pulse = o.popAt !== undefined ? Math.max(0, 1 - Math.abs(t - o.popAt - 0.12) / 0.35) : 0;
  const size = 42;
  const str = `YOUR SCORE: ${val}`;
  const w = measure(g, str, size, FONTS.ui, 900) + 84, h = 84;
  const cx = E.W - 56 - w / 2, cy = 52 + h / 2;
  const s = (0.6 + 0.4 * k) * (1 + pulse * 0.14);
  g.save(); g.translate(cx, cy); g.scale(s, s); g.globalAlpha *= clamp(k * 1.5);
  rr(g, -w / 2 + 5, -h / 2 + 7, w, h, h / 2); g.fillStyle = 'rgba(20,12,40,0.35)'; g.fill();
  rr(g, -w / 2, -h / 2, w, h, h / 2); g.fillStyle = pulse > 0.05 ? '#4a3480' : PLUM; g.fill();
  g.strokeStyle = alpha(GOLD, 0.95); g.lineWidth = 3.5; g.stroke();
  text(g, 'YOUR SCORE:', -w / 2 + 40, 3, { size, color: VIOLET_LT, font: FONTS.ui, weight: 900, align: 'left', spacing: 1 });
  const labW = measure(g, 'YOUR SCORE:', size, FONTS.ui, 900);
  text(g, String(val), -w / 2 + 52 + labW, 4, { size: 56, color: GOLD, font: FONTS.title, weight: 700, align: 'left', glow: 14 * pulse, glowColor: alpha(GOLD, 0.8) });
  g.restore();
  if (pulse > 0.05) ring(g, cx, cy, w * 0.55 + (1 - pulse) * 60, 4, alpha(GOLD, pulse * 0.7));
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

// Citation card, bottom-centre: "Ward et al., 2017 · University of Texas".
export function citationCard(g, t, o = {}) {
  const at = o.at ?? 0;
  const a = fadeIn(t, at, 0.35);
  if (a <= 0.01) return null;
  const size = 36;
  const str = o.str || '';
  const w = measure(g, str, size, FONTS.ui, 800) + 110, h = 72;
  const x = (E.W - w) / 2, y = E.H - 56 - h + (1 - a) * 26;
  g.save(); g.globalAlpha *= a;
  rr(g, x + 5, y + 7, w, h, h / 2); g.fillStyle = 'rgba(20,12,40,0.3)'; g.fill();
  rr(g, x, y, w, h, h / 2); g.fillStyle = 'rgba(255,243,224,0.96)'; g.fill();
  g.strokeStyle = alpha(VIOLET, 0.85); g.lineWidth = 3; g.stroke();
  // little book mark
  rr(g, x + 30, y + h / 2 - 16, 26, 32, 4); g.fillStyle = VIOLET; g.fill();
  seg(g, [[x + 43, y + h / 2 - 16], [x + 43, y + h / 2 + 16]], 3, CREAM);
  text(g, str, x + w / 2 + 24, y + h / 2 + 2, { size, color: '#33254f', font: FONTS.ui, weight: 800 });
  g.restore();
  return { x, y, w, h };
}

// Disclaimer line, bottom-centre small pill.
export function disclaimer(g, t, o = {}) {
  const at = o.at ?? 0;
  const a = fadeIn(t, at, 0.4);
  if (a <= 0.01) return null;
  const str = 'Education only — not medical advice';
  const size = 34;
  const w = measure(g, str, size, FONTS.ui, 800) + 80, h = 64;
  const x = (E.W - w) / 2, y = E.H - 52 - h;
  g.save(); g.globalAlpha *= a;
  rr(g, x, y, w, h, h / 2); g.fillStyle = 'rgba(38,26,64,0.88)'; g.fill();
  g.strokeStyle = 'rgba(255,243,224,0.55)'; g.lineWidth = 2.5; g.stroke();
  text(g, str, E.W / 2, y + h / 2 + 2, { size, color: CREAM, font: FONTS.ui, weight: 800 });
  g.restore();
  return { x, y, w, h };
}

// Stat pop: huge number with label under it, outBack scale + ring burst.
// o: { str='23 MIN', sub, at, x, y, size=190 }
export function statPop(g, t, o = {}) {
  const at = o.at ?? 0;
  const k = popIn(t, at, 0.5);
  if (k <= 0.01) return null;
  const x = o.x ?? E.W * 0.68, y = o.y ?? E.H * 0.42, size = o.size ?? 200;
  const s = 0.4 + 0.6 * k;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= clamp(k * 1.6);
  const w = measure(g, o.str, size, FONTS.title, 700) + 130, h = size * 1.28;
  rr(g, -w / 2 + 8, -h / 2 + 10, w, h, 40); g.fillStyle = 'rgba(20,12,40,0.35)'; g.fill();
  rr(g, -w / 2, -h / 2, w, h, 40); g.fillStyle = PLUM; g.fill();
  g.strokeStyle = alpha(GOLD, 0.95); g.lineWidth = 5; g.stroke();
  text(g, o.str, 0, o.sub ? -size * 0.14 : 6, { size, color: GOLD, font: FONTS.title, weight: 700, glow: 26, glowColor: alpha(GOLD, 0.55) });
  if (o.sub) text(g, o.sub, 0, size * 0.42, { size: 38, color: CREAM, font: FONTS.ui, weight: 900, spacing: 3 });
  g.restore();
  const rp = prog(t, at, at + 0.7);
  if (rp > 0 && rp < 1) ring(g, x, y, 180 + rp * 320, 5, alpha(GOLD, (1 - rp) * 0.75));
  return { x: x - 300, y: y - 140, w: 600, h: 280 };
}

// Sticker label: tilted bold text on a cream sticker with white border + shadow.
export function sticker(g, t, o = {}) {
  const at = o.at ?? 0;
  const k = popIn(t, at, 0.4);
  if (k <= 0.01) return null;
  const str = String(o.str || '').toUpperCase();
  const size = o.size ?? 54;
  const w = measure(g, str, size, FONTS.ui, 900) + 76, h = size * 1.72;
  const s = 0.5 + 0.5 * k;
  g.save(); g.translate(o.x ?? E.W / 2, o.y ?? E.H * 0.2); g.rotate((o.rot ?? -0.06) * k); g.scale(s, s);
  g.globalAlpha *= clamp(k * 1.6);
  rr(g, -w / 2 + 6, -h / 2 + 9, w, h, 22); g.fillStyle = 'rgba(20,12,40,0.35)'; g.fill();
  rr(g, -w / 2, -h / 2, w, h, 22); g.fillStyle = o.color || '#ffd76a'; g.fill();
  g.strokeStyle = '#fffaf0'; g.lineWidth = 7; g.stroke();
  text(g, str, 0, 4, { size, color: '#33254f', font: FONTS.ui, weight: 900, spacing: 1 });
  g.restore();
  return { w, h };
}

// Comment question card. o: { str, sub, at, x, y }
export function commentCard(g, t, o = {}) {
  const at = o.at ?? 0;
  const k = popIn(t, at, 0.45);
  if (k <= 0.01) return null;
  const str = o.str || 'HOW MANY POINTS SO FAR?';
  const size = 58;
  const w = measure(g, str, size, FONTS.ui, 900) + 120, h = o.sub ? 196 : 140;
  const x = o.x ?? E.W * 0.66, y = o.y ?? E.H * 0.4;
  const s = 0.6 + 0.4 * k;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= clamp(k * 1.5);
  rr(g, -w / 2 + 7, -h / 2 + 9, w, h, 34); g.fillStyle = 'rgba(20,12,40,0.35)'; g.fill();
  rr(g, -w / 2, -h / 2, w, h, 34); g.fillStyle = PLUM; g.fill();
  g.strokeStyle = alpha(GOLD, 0.95); g.lineWidth = 4; g.stroke();
  text(g, str, 0, o.sub ? -38 : 4, { size, color: CREAM, font: FONTS.ui, weight: 900, spacing: 0.5 });
  if (o.sub) {
    text(g, o.sub, -26, 44, { size: 40, color: GOLD, font: FONTS.ui, weight: 900 });
    const sw = measure(g, o.sub, 40, FONTS.ui, 900);
    const ax = sw / 2 + 14, bob = Math.sin(t * 5) * 5;
    poly(g, [[ax - 16, 26 + bob], [ax + 16, 26 + bob], [ax, 56 + bob]], GOLD);
  }
  g.restore();
  return { x: x - w / 2, y: y - h / 2, w, h };
}

// Sign dots row: filled = revealed signs, hollow "?" = still to come.
export function signDots(g, t, o = {}) {
  const at = o.at ?? 0;
  const total = o.total ?? 5, filled = o.filled ?? 2;
  const cx = o.x ?? E.W / 2, cy = o.y ?? E.H * 0.78, r = o.r ?? 52, gap = o.gap ?? 138;
  for (let i = 0; i < total; i++) {
    const k = popIn(t, at + i * 0.14, 0.35);
    if (k <= 0.01) continue;
    const x = cx + (i - (total - 1) / 2) * gap;
    g.save(); g.translate(x, cy); g.scale(k, k);
    circle(g, 4, 6, r, 'rgba(20,12,40,0.3)');
    circle(g, 0, 0, r, i < filled ? VIOLET : 'rgba(255,243,224,0.92)');
    ring(g, 0, 0, r, 4, i < filled ? GOLD : alpha(VIOLET, 0.7));
    text(g, i < filled ? String(i + 1) : '?', 0, 4, { size: 56, color: i < filled ? '#fff' : VIOLET, font: FONTS.title, weight: 700 });
    g.restore();
  }
}

// Focus / brain-power bar that drains from o.from to o.to over the shot.
export function focusBar(g, t, o = {}) {
  const at = o.at ?? 0;
  const a = fadeIn(t, at, 0.3);
  if (a <= 0.01) return;
  const k = ease.inOut(prog(t, at + 0.3, at + (o.dur ?? 2.2)));
  const v = lerp(o.from ?? 1, o.to ?? 0.45, k);
  const w = o.w ?? 460, h = 44, x = (o.x ?? E.W / 2) - w / 2, y = o.y ?? E.H * 0.24;
  g.save(); g.globalAlpha *= a;
  text(g, o.label || 'BRAIN POWER', x, y - 44, { size: 34, color: '#33254f', font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
  rr(g, x, y - h / 2, w, h, h / 2); g.fillStyle = 'rgba(38,26,64,0.85)'; g.fill();
  const fw = Math.max(h, (w - 10) * v);
  rr(g, x + 5, y - h / 2 + 5, fw - 5, h - 10, (h - 10) / 2);
  g.fillStyle = v > 0.65 ? '#5fd39a' : v > 0.5 ? '#ffd76a' : '#ff8a5c'; g.fill();
  g.restore();
}

// ---------- phones ----------
// Bell with a slash = silent. Drawn centred at (x, y), radius r.
export function silentIcon(g, x, y, r, color = '#fff3e0') {
  g.save(); g.translate(x, y);
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(-r * 0.55, r * 0.42);
  g.quadraticCurveTo(-r * 0.55, -r * 0.5, 0, -r * 0.72);
  g.quadraticCurveTo(r * 0.55, -r * 0.5, r * 0.55, r * 0.42);
  g.lineTo(r * 0.72, r * 0.62); g.lineTo(-r * 0.72, r * 0.62);
  g.closePath(); g.fill();
  circle(g, 0, r * 0.82, r * 0.18, color);
  circle(g, 0, -r * 0.86, r * 0.16, color);
  seg(g, [[-r * 0.95, r * 0.95], [r * 0.95, -r * 0.95]], r * 0.22, '#ff6f61');
  g.restore();
}

// Notification burst arcs around a buzzing phone.
export function buzzArcs(g, x, y, t, r = 90, color = '#ff8a5c') {
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.6 + i / 3) % 1;
    g.save(); g.globalAlpha = (1 - ph) * 0.85;
    g.strokeStyle = color; g.lineWidth = 6; g.lineCap = 'round';
    const rr2 = r * (0.55 + ph * 0.75);
    g.beginPath(); g.arc(x, y, rr2, -0.7, 0.7); g.stroke();
    g.beginPath(); g.arc(x, y, rr2, Math.PI - 0.7, Math.PI + 0.7); g.stroke();
    g.restore();
  }
}

// A readable phone. o: { rot, s=1 (unit ~ 92x184), faceDown, glow (0..1 screen
// light), buzz (jitter amount, needs t), silent (badge), notif (count of
// notification bars), screenColor }
export function phone(g, x, y, t = 0, o = {}) {
  const s = o.s ?? 1;
  const jx = o.buzz ? Math.sin(t * 55) * 3.2 * o.buzz : 0;
  const jy = o.buzz ? Math.cos(t * 47) * 2.2 * o.buzz : 0;
  if (o.glow > 0.02) glow(g, x + jx, y + jy, 190 * s, '#bfe0ff', 0.5 * o.glow * (0.8 + 0.2 * Math.sin(t * 6)));
  g.save(); g.translate(x + jx, y + jy); g.rotate(o.rot ?? 0); g.scale(s, s);
  rr(g, -46, -92, 92, 184, 16); g.fillStyle = '#17141f'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; g.stroke();
  if (o.faceDown) {
    rr(g, -38, -84, 76, 168, 12); g.fillStyle = o.back || '#4a3480'; g.fill();
    // camera pill + lens
    rr(g, -30, -76, 34, 34, 10); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fill();
    circle(g, -13, -59, 9, '#17141f'); circle(g, -16, -62, 3, 'rgba(191,224,255,0.9)');
    seg(g, [[-30, 58], [30, 58]], 4, 'rgba(255,255,255,0.18)');
  } else {
    rr(g, -38, -84, 76, 168, 10);
    g.fillStyle = o.glow > 0.02 ? (o.screenColor || '#cfe8ff') : '#2a2438'; g.fill();
    if (o.glow > 0.02) {
      circle(g, 0, -52, 17, 'rgba(255,255,255,0.85)');
      text(g, '9:41', 0, -52, { size: 19, color: '#33254f', font: FONTS.ui, weight: 900 });
      const n = o.notif ?? 2;
      for (let i = 0; i < n; i++) {
        const ny = -14 + i * 40;
        rr(g, -30, ny, 60, 30, 8); g.fillStyle = 'rgba(255,255,255,0.92)'; g.fill();
        circle(g, -18, ny + 15, 7, i % 2 ? '#ff8a5c' : '#7C5CBF');
        seg(g, [[-6, ny + 10], [22, ny + 10]], 4, 'rgba(51,37,79,0.55)');
        seg(g, [[-6, ny + 20], [14, ny + 20]], 4, 'rgba(51,37,79,0.35)');
      }
    } else {
      seg(g, [[-24, -60], [10, 30]], 7, 'rgba(255,255,255,0.10)');
    }
  }
  g.restore();
  if (o.silent) {
    const bx = x + 52 * s, by = y - 84 * s;
    circle(g, bx + 3, by + 4, 34 * s, 'rgba(20,12,40,0.35)');
    circle(g, bx, by, 34 * s, '#fff3e0');
    ring(g, bx, by, 34 * s, 3.5, VIOLET);
    silentIcon(g, bx, by, 21 * s, '#33254f');
  }
  if (o.buzz) buzzArcs(g, x, y, t, 105 * s);
}

// Counting hand: palm + fingers, n raised (others folded). Centred at (x, y),
// fingers point up. Used beside Milo's raised hand for the score prompt.
export function countingHand(g, x, y, n, t = 0, o = {}) {
  const s = o.s ?? 1;
  const ink = '#17141f';
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot ?? -0.08);
  const fingers = [
    { dx: -34, len: 58, a: -0.28 }, { dx: -12, len: 74, a: -0.09 },
    { dx: 10, len: 80, a: 0.08 }, { dx: 31, len: 64, a: 0.26 },
  ];
  fingers.forEach((f, i) => {
    const up = i < n;
    const len = up ? f.len : 20;
    const tipX = f.dx + Math.sin(f.a) * len, tipY = -34 - Math.cos(f.a) * len;
    seg(g, [[f.dx, -30], [tipX, tipY]], 19, ink);
    if (up) circle(g, tipX, tipY, 4, 'rgba(255,215,106,0.9)');
  });
  // thumb
  const thumbUp = n >= 5;
  seg(g, [[38, 6], thumbUp ? [74, -34] : [58, -6]], 19, ink);
  // palm
  g.fillStyle = ink;
  g.beginPath(); g.ellipse(0, 8, 46, 48, 0, 0, Math.PI * 2); g.fill();
  seg(g, [[-14, 48], [-12, 96]], 30, ink); // wrist into sleeve
  g.restore();
}

// Floating comment bubble with a number in it.
export function commentBubble(g, x, y, str, t, o = {}) {
  const bob = Math.sin(t * 2.4 + (o.seed ?? 0)) * 7;
  const w = o.w ?? 150, h = 96;
  g.save(); g.translate(x, y + bob);
  rr(g, -w / 2 + 5, -h / 2 + 7, w, h, 30); g.fillStyle = 'rgba(20,12,40,0.3)'; g.fill();
  rr(g, -w / 2, -h / 2, w, h, 30); g.fillStyle = '#fffaf0'; g.fill();
  poly(g, [[-w * 0.22, h / 2 - 4], [-w * 0.34, h / 2 + 26], [w * 0.02, h / 2 - 4]], '#fffaf0');
  text(g, str, 0, 4, { size: 48, color: '#33254f', font: FONTS.title, weight: 700 });
  g.restore();
}

// Simple dining/office chair behind a seated figure (draw before the figure).
export function seatChair(g, x, gy, o = {}) {
  const c = o.color || '#5a3a26', s = o.s ?? 1;
  rr(g, x - 86 * s, gy - 330 * s, 172 * s, 240 * s, 26 * s); g.fillStyle = c; g.fill();
  rr(g, x - 66 * s, gy - 310 * s, 132 * s, 200 * s, 20 * s); g.fillStyle = o.pad || '#7a4a30'; g.fill();
  seg(g, [[x - 70 * s, gy - 90 * s], [x - 78 * s, gy]], 13 * s, c);
  seg(g, [[x + 70 * s, gy - 90 * s], [x + 78 * s, gy]], 13 * s, c);
}
