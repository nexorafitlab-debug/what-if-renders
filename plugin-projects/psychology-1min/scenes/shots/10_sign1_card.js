import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { traitCard, scorePill } from '../_psych.js';
registerShot('s010', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 960 });
  const pose = breathe(posesAt(t, [[0, POSES.pointUp], [1.5, POSES.explain], [2.5, POSES.talk]]), t, 1, 1);
  drawFigure(g, { x: 960, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'happy'], [1.6, 'smile']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0, -0.3], rim: MILO_RIM });
  traitCard(g, t, { n: 1, title: 'PROTECTS FOCUS', at: 0.12 });
  scorePill(g, t, { score: 0, at: -1 });
} });
