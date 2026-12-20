import { E, registerShot, talkAmount, layer, slowCam } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { commentCard, scorePill } from '../_psych.js';
registerShot('s022', { draw(g, t, info) {
  const cam = slowCam(t, info.dur, { type: 'pushIn', from: 1, to: 1.06, focus: [1000, 540] });
  layer(g, cam, 1, (g) => {
    const { GY } = presenterWall(g, t, { archX: 560 });
    const pose = breathe(posesAt(t, [[0, POSES.shrug], [1.0, POSES.explain]]), t, 1, 1);
    drawFigure(g, { x: 560, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
      expr: exprAt(t, [[0, 'thinking'], [0.9, 'happy']]),
      talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.5, -0.2], rim: MILO_RIM });
  });
  commentCard(g, t, { str: 'HOW MANY POINTS SO FAR?', sub: 'Tell me below', at: 0.15, x: 1280, y: 500 });
  scorePill(g, t, { score: 2, at: -1 });
} });
