import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { traitCard, scorePill, countingHand } from '../_psych.js';
registerShot('s015', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 1120 });
  const pose = breathe(posesAt(t, [[0, POSES.pointUp], [1.4, POSES.explain], [2.6, POSES.talk]]), t, 1, 1);
  drawFigure(g, { x: 1120, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'happy'], [1.6, 'smile'], [2.8, 'thinking']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0, -0.3], rim: MILO_RIM });
  // two-finger count beside his raised hand
  countingHand(g, 1252, 408, 2, t, { s: 0.88 });
  traitCard(g, t, { n: 2, title: 'INTERRUPTIONS ARE EXPENSIVE', at: 0.12, small: true });
  scorePill(g, t, { score: 1, at: -1 });
} });
