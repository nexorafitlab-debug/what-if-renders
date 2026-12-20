import { E, registerShot, talkAmount } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { citationCard, scorePill, sticker } from '../_psych.js';
import { clock } from '/engine/fx2d.js';
registerShot('s018', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 680 });
  const pose = breathe(posesAt(t, [[0, POSES.point], [1.1, POSES.explain]]), t, 1, 1);
  drawFigure(g, { x: 680, y: GY - 20, s: 2.35, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: 'smile', talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.6, 0.2], rim: MILO_RIM });
  clock(g, 1310, 462, 176, 10 * 3600 + 23 * 60 + t * 120, { face: '#fffaf0', ink: '#33254f' });
  sticker(g, t, { str: '23 MIN', x: 1310, y: 716, at: 0.3, rot: 0.05, size: 52, color: '#b79ced' });
  citationCard(g, t, { str: 'Gloria Mark \u00b7 UC Irvine', at: 0.15 });
  scorePill(g, t, { score: 1, at: -1 });
} });
