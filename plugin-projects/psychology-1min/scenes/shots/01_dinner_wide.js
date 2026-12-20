import { E, registerShot, layer } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { dinnerRestaurant, dinnerTable } from '../sets/dinner_restaurant.js';
import { phone, seatChair } from '../_psych.js';
registerShot('s001', { draw(g, t, info) {
  const { GY, tableY } = dinnerRestaurant(g, t);
  seatChair(g, 640, GY + 18, { s: 1.12 }); seatChair(g, 1280, GY + 18, { s: 1.12 });
  // Milo seated left, listening; June right, chatting with hand gestures
  const miloPose = breathe(posesAt(t, [[0, POSES.sitBack], [1.1, POSES.sit]]), t, 1, 1);
  drawFigure(g, { x: 640, y: GY + 18, s: 2.22, facing: 1, outfit: CAST.MILO.outfit, pose: miloPose,
    expr: exprAt(t, [[0, 'smile'], [1.4, 'neutral']]), talk: 0, blink: (t % 3.7) < 0.12, look: [0.7, 0], rim: MILO_RIM });
  const junePose = breathe(posesAt(t, [[0, { ...POSES.sit, eF: [26, -128], hF: [52, -150] }],
    [0.8, { ...POSES.sit, eF: [20, -118], hF: [44, -104] }],
    [1.6, { ...POSES.sit, eF: [28, -132], hF: [56, -158] }]]), t, 1, 4);
  drawFigure(g, { x: 1280, y: GY + 18, s: 2.22, facing: -1, outfit: CAST.JUNE.outfit, pose: junePose,
    expr: 'happy', talk: 0.35 + 0.35 * Math.abs(Math.sin(t * 9)), blink: ((t + 1.3) % 3.7) < 0.12, look: [-0.6, 0] });
  dinnerTable(g, t, { tableY, plates: [640, 1280] });
  phone(g, 838, tableY - 16, t, { s: 0.62, rot: 1.32, faceDown: true });           // Milo: face down
  phone(g, 1106, tableY - 16, t, { s: 0.62, rot: -1.25, glow: 0.35, notif: 2 });    // June: lit
} });
