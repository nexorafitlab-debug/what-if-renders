import { E, registerShot } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { officeDesk, officeDeskFront } from '../sets/office_desk.js';
import { phone, seatChair, citationCard, scorePill, focusBar } from '../_psych.js';
registerShot('s013', { draw(g, t, info) {
  const { GY, deskY } = officeDesk(g, t);
  officeDeskFront(g, t, { deskY, monitorX: 600, kbX: 1000, typing: false });
  seatChair(g, 920, GY, { color: '#33504f', pad: '#3d6a68' });
  // Milo droops as the bar drains, staring at the phone instead of the screen
  const droop = { ...POSES.sit, head: [16, -156], sh: [6, -138], eF: [22, -104], hF: [44, -82], eB: [12, -104], hB: [30, -82] };
  const pose = breathe(posesAt(t, [[0, { ...POSES.sit, head: [10, -168] }], [1.2, droop]]), t, 0.7, 2);
  drawFigure(g, { x: 920, y: GY, s: 2.05, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'thinking'], [1.1, 'worried'], [1.9, 'sad']]),
    talk: 0, blink: (t % 3.7) < 0.12, look: [0.9, 0.6], rim: MILO_RIM });
  phone(g, 1246, deskY - 30, t, { s: 0.88, rot: 1.28, glow: 0.9 + 0.1 * Math.sin(t * 5), silent: true, notif: 3 });
  focusBar(g, t, { x: 1420, y: 262, w: 470, from: 1, to: 0.42, at: 0.15, dur: 1.9, label: 'BRAIN POWER' });
  citationCard(g, t, { str: 'Ward et al., 2017 \u00b7 University of Texas', at: -1 });
  scorePill(g, t, { score: 0, at: -1 });
} });
