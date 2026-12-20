import { E, registerShot, clamp, prog, ease } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { dinnerRestaurant, dinnerTable } from '../sets/dinner_restaurant.js';
import { phone, seatChair, sticker } from '../_psych.js';
registerShot('s004', { draw(g, t, info) {
  const { GY, tableY } = dinnerRestaurant(g, t);
  seatChair(g, 640, GY + 18, { s: 1.12 }); seatChair(g, 1280, GY + 18, { s: 1.12 });
  // Milo: arms folded calm, then nods at the camera on "Already nodding?" (local 1.86)
  const folded = { ...POSES.sitBack, eF: [18, -116], hF: [-6, -128], eB: [12, -118], hB: [16, -130] };
  let pose = breathe(posesAt(t, [[0, folded], [1.86, POSES.sit]]), t, 1, 1);
  const nod = t > 1.86 ? Math.abs(Math.sin((t - 1.86) * 7)) * 7 * Math.max(0, 1 - (t - 1.86) / 1.1) : 0;
  pose = { ...pose, head: [pose.head[0], pose.head[1] + nod] };
  drawFigure(g, { x: 640, y: GY + 18, s: 2.22, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [1.86, 'happy']]), talk: 0, blink: (t % 3.7) < 0.12,
    look: t > 1.86 ? [0, 0] : [0.6, 0.2], rim: MILO_RIM });
  // June: her phone buzzes, she lunges for it
  const grab = { ...POSES.sit, head: [14, -166], eF: [34, -104], hF: [64, -88], eB: [10, -110], hB: [30, -84] };
  drawFigure(g, { x: 1280, y: GY + 18, s: 2.22, facing: -1, outfit: CAST.JUNE.outfit,
    pose: breathe(posesAt(t, [[0, POSES.sit], [0.45, grab], [1.5, { ...grab, head: [16, -158] }]]), t, 1, 4),
    expr: exprAt(t, [[0, 'surprised'], [0.8, 'nervous'], [1.8, 'worried']]), talk: 0,
    blink: ((t + 1.1) % 3.7) < 0.12, look: [-0.2, 0.8] });
  dinnerTable(g, t, { tableY, plates: [640, 1280] });
  phone(g, 838, tableY - 16, t, { s: 0.62, rot: 1.32, faceDown: true, silent: true });
  phone(g, 1106, tableY - 18, t, { s: 0.66, rot: -1.2, glow: 1, buzz: 1, notif: 3 });
  sticker(g, t, { str: 'SILENT ALL DAY', x: 960, y: 958, at: -1, rot: -0.05, size: 56 });
} });
