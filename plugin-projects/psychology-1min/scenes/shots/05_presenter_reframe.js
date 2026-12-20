import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
registerShot('s005', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 960 });
  const pose = breathe(posesAt(t, [[0, POSES.talk], [1.1, POSES.explain], [2.2, POSES.talk]]), t, 1, 1);
  drawFigure(g, { x: 960, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [1.5, 'thinking'], [2.5, 'smile']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0, 0], rim: MILO_RIM });
} });
