import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { disclaimer } from '../_psych.js';
registerShot('s007', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 700 });
  const pose = breathe(posesAt(t, [[0, POSES.explain], [1.3, POSES.talk], [2.3, POSES.explain]]), t, 1, 1);
  drawFigure(g, { x: 700, y: GY - 32, s: 2.3, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [1.4, 'neutral'], [2.4, 'smile']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0, 0], rim: MILO_RIM });
  disclaimer(g, t, { at: 0.12 });
} });
