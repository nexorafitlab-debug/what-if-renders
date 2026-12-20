import { E, registerShot, talkAmount, layer, slowCam } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { presenterWall } from '../sets/presenter_wall.js';
import { statPop, scorePill } from '../_psych.js';
import { clock } from '/engine/fx2d.js';
registerShot('s017', { draw(g, t, info) {
  const cam = slowCam(t, info.dur, { type: 'pushIn', from: 1, to: 1.07, focus: [1100, 540] });
  layer(g, cam, 1, (g) => {
    const { GY } = presenterWall(g, t, { archX: 540 });
    // Milo waits, arms folded, tapping through the long refocus
    const folded = { ...POSES.crossArms, head: [6, -202] };
    const pose = breathe(posesAt(t, [[0, POSES.pointUp], [1.2, folded], [3.0, POSES.think]]), t, 1, 1);
    drawFigure(g, { x: 540, y: GY, s: 2.4, facing: 1, outfit: CAST.MILO.outfit, pose,
      expr: exprAt(t, [[0, 'smile'], [1.3, 'thinking'], [2.8, 'worried'], [3.5, 'smile']]),
      talk: talkAmount(info.globalT), blink: (t % 3.7) < 0.12, look: [0.7, -0.3], rim: MILO_RIM });
    // wall clock under the stat, hands spinning fast through the lost minutes
    clock(g, 1160, 818, 104, 10 * 3600 + t * 1500, { face: '#fffaf0', ink: '#33254f' });
  });
  statPop(g, t, { str: '23 MIN', sub: 'TO FULLY REFOCUS', at: 0.05, x: 1210, y: 420, size: 186 });
  scorePill(g, t, { score: 1, at: -1 });
} });
