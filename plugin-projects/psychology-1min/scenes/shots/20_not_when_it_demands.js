import { E, registerShot, clamp } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkLocked, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { cafeStreet } from '../sets/cafe_street.js';
import { phone, scorePill } from '../_psych.js';
registerShot('s020', { draw(g, t, info) {
  const { GY } = cafeStreet(g, t);
  // June left, Rosa right: both phones buzzing, both glued
  drawFigure(g, { x: 330, y: GY, s: 2.0, facing: 1, outfit: CAST.JUNE.outfit,
    pose: breathe(posesAt(t, [[0, POSES.phone], [0.9, { ...POSES.phone, head: [10, -192] }]]), t, 1, 4),
    expr: exprAt(t, [[0, 'surprised'], [0.9, 'nervous']]), talk: 0,
    blink: ((t + 0.5) % 3.7) < 0.12, look: [0.3, 0.7] });
  phone(g, 330 + 62, GY - 330, t, { s: 0.62, rot: 0.15, glow: 1, buzz: 1, notif: 3 });
  drawFigure(g, { x: 1560, y: GY, s: 2.0, facing: -1, outfit: CAST.ROSA.outfit,
    pose: breathe(posesAt(t, [[0, { ...POSES.phone, head: [10, -192] }], [1.0, POSES.phone]]), t, 1, 7),
    expr: exprAt(t, [[0, 'nervous'], [1.0, 'worried']]), talk: 0,
    blink: ((t + 1.9) % 3.7) < 0.12, look: [-0.3, 0.7] });
  phone(g, 1560 - 62, GY - 330, t, { s: 0.62, rot: -0.15, glow: 1, buzz: 1, notif: 3 });
  // Milo walks calmly between them, phone in pocket, then a small wave
  const w = walkLocked(t, { x0: 700, stride: 62, stepDur: 0.42, facing: 1 });
  const walking = t < 1.35;
  const pose = walking ? w.pose : breathe(posesAt(t, [[1.35, POSES.wave]]), t, 1, 1);
  drawFigure(g, { x: walking ? w.x : 700 + (62 / 0.42) * 1.35, y: GY, s: 2.1, facing: 1,
    outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [1.35, 'happy']]), talk: 0,
    blink: (t % 3.7) < 0.12, look: [0.4, -0.1], rim: MILO_RIM });
  scorePill(g, t, { score: 2, from: 1, at: -1, popAt: 1.26 });
} });
