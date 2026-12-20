import { E, registerShot, talkAmount, clamp, prog, ease } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { commentBubble, scorePill, sticker } from '../_psych.js';
registerShot('s023', { draw(g, t, info) {
  const { GY } = presenterWall(g, t, { archX: 620 });
  // Milo points down at the comments, then waves goodbye on the hold
  const pointDown = { ...POSES.point, eF: [30, -128], hF: [52, -84], head: [6, -200] };
  const pose = breathe(posesAt(t, [[0, pointDown], [1.5, POSES.wave]]), t, 1, 1);
  drawFigure(g, { x: 620, y: GY, s: 2.45, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'happy'], [1.6, 'joy']]),
    talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.5, 0.5], rim: MILO_RIM });
  // comment bubbles pop in with scores
  const bubbles = [['0', 1080, 640, 0.25], ['1', 1340, 500, 0.65], ['2', 1580, 660, 1.05]];
  for (const [str, x, y, at] of bubbles) {
    const k = ease.outBack(prog(t, at, at + 0.4));
    if (k <= 0.01) continue;
    g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y);
    commentBubble(g, x, y, str, t, { seed: x });
    g.restore();
  }
  sticker(g, t, { str: 'NEXT: THE HABIT IN YOUR MORNING', x: 1180, y: 950, at: 1.65, rot: -0.03, size: 42 });
  scorePill(g, t, { score: 2, at: -1 });
} });
