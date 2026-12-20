import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { signDots, scorePill } from '../_psych.js';
registerShot('s021', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 620 });
  const pose = breathe(posesAt(t, [[0, POSES.point], [1.1, POSES.explain]]), t, 1, 1);
  drawFigure(g, { x: 620, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [1.2, 'thinking']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.8, 0.4], rim: MILO_RIM });
  signDots(g, t, { filled: 2, total: 5, x: 1160, y: 560, at: 0.25, r: 64, gap: 156 });
  scorePill(g, t, { score: 2, at: -1 });
} });
