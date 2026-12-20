import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { scorePill } from '../_psych.js';
registerShot('s008', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 800 });
  const pose = breathe(posesAt(t, [[0, POSES.talk], [0.25, POSES.pointUp]]), t, 1, 1);
  drawFigure(g, { x: 800, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: 'happy', talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.6, -0.7], rim: MILO_RIM });
  scorePill(g, t, { score: 0, at: 0.08 });
} });
