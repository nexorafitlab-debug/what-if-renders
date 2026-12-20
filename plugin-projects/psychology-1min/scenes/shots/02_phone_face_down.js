import { E, registerShot, layer, slowCam, clamp, prog, ease, circle, ring } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { dinnerRestaurant, dinnerTable } from '../sets/dinner_restaurant.js';
import { phone, seatChair, silentIcon } from '../_psych.js';
registerShot('s002', { draw(g, t, info) {
  const cam = slowCam(t, info.dur, { type: 'pushIn', from: 1, to: 1.16, focus: [820, 700] });
  layer(g, cam, 1, (g) => {
    const { GY, tableY } = dinnerRestaurant(g, t);
    seatChair(g, 560, GY + 30, { s: 1.15 }); seatChair(g, 1400, GY + 30, { s: 1.15 });
    const miloPose = breathe(posesAt(t, [[0, POSES.sit], [1.6, { ...POSES.sit, head: [8, -172] }]]), t, 1, 2);
    drawFigure(g, { x: 560, y: GY + 30, s: 2.25, facing: 1, outfit: CAST.MILO.outfit, pose: miloPose,
      expr: exprAt(t, [[0, 'neutral'], [1.64, 'smile']]), talk: 0, blink: (t % 3.7) < 0.12, look: [0.4, 0.7], rim: MILO_RIM });
    drawFigure(g, { x: 1400, y: GY + 30, s: 2.25, facing: -1, outfit: CAST.JUNE.outfit,
      pose: breathe(posesAt(t, [[0, POSES.sit], [1.2, { ...POSES.sit, head: [10, -168] }]]), t, 1, 5),
      expr: exprAt(t, [[0, 'smile'], [1.8, 'surprised']]), talk: 0, blink: ((t + 0.9) % 3.7) < 0.12, look: [-0.3, 0.7] });
    dinnerTable(g, t, { tableY: tableY + 26, plates: [560, 1400] });
    // Milo's phone, big and readable, face down
    phone(g, 838, tableY - 6, t, { s: 0.92, rot: 1.28, faceDown: true });
    // silent badge pops on the word "Silent" (local 1.64)
    const k = ease.outBack(prog(t, 1.64, 2.0));
    if (k > 0.01) {
      const bx = 838 + 86, by = tableY - 92;
      g.save(); g.translate(bx, by); g.scale(k, k);
      circle(g, 3, 4, 46, 'rgba(20,12,40,0.35)');
      circle(g, 0, 0, 46, '#fff3e0'); ring(g, 0, 0, 46, 4, '#7C5CBF');
      silentIcon(g, 0, 0, 29, '#33254f');
      g.restore();
    }
    // June's phone lights up brighter and brighter
    phone(g, 1148, tableY - 6, t, { s: 0.92, rot: -1.22, glow: 0.45 + 0.5 * clamp(t / 2.2), notif: 3 });
  });
} });
