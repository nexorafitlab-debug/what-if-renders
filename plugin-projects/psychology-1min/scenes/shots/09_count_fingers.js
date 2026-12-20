import { E, registerShot, talkAmount, circle, ring } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { scorePill, countingHand } from '../_psych.js';
registerShot('s009', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 660 });
  const pose = breathe(posesAt(t, [[0, POSES.explain], [1.2, POSES.talk], [2.2, POSES.explain]]), t, 1, 1);
  drawFigure(g, { x: 660, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [1.6, 'happy']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.7, -0.2], rim: MILO_RIM });
  // counting hand counts 1 -> 2 -> 3 on the ticks
  const n = t < 0.3 ? 0 : t < 1.2 ? 1 : t < 2.1 ? 2 : 3;
  circle(g, 1230, 560, 215, 'rgba(255,243,224,0.92)');
  ring(g, 1230, 560, 215, 6, '#7C5CBF');
  countingHand(g, 1230, 600, n, t, { s: 1.55 });
  scorePill(g, t, { score: 0, at: -1 });
} });
