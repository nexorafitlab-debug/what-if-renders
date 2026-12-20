import { E, registerShot, clamp, prog, ease, rr, seg } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { officeDesk, officeDeskFront } from '../sets/office_desk.js';
import { phone, seatChair, scorePill } from '../_psych.js';
registerShot('s016', { draw(g, t, info) {
  const { GY, deskY } = officeDesk(g, t);
  // Dev's phone buzzes on the background desk; Dev dives for it
  drawFigure(g, { x: 1620, y: GY, s: 1.9, facing: -1, outfit: CAST.DEV.outfit,
    pose: breathe(posesAt(t, [[0, POSES.stand], [0.5, POSES.reach]]), t, 1, 6),
    expr: exprAt(t, [[0, 'surprised'], [0.7, 'nervous']]), talk: 0,
    blink: ((t + 0.7) % 3.7) < 0.12, look: [-0.4, 0.7] });
  officeDeskFront(g, t, { deskY, monitorX: 600, kbX: 1000, typing: t < 0.35 });
  seatChair(g, 920, GY, { color: '#33504f', pad: '#3d6a68' });
  // Milo startles: jump + hands up, then annoyed slump
  const jump = Math.max(0, 1 - Math.abs(t - 0.45) / 0.28) * 26;
  const type1 = { ...POSES.sit, head: [8, -172], eF: [26, -112], hF: [52, -92], eB: [16, -112], hB: [38, -92] };
  const startle = { ...POSES.sit, head: [2, -188], eF: [30, -170], hF: [48, -216], eB: [-24, -168], hB: [-40, -212] };
  const pose = breathe(posesAt(t, [[0, type1], [0.38, startle], [1.05, { ...POSES.sit, head: [14, -158] }]]), t, 0.7, 2);
  drawFigure(g, { x: 920, y: GY - jump, s: 2.05, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'determined'], [0.38, 'shocked'], [1.05, 'angry']]),
    talk: 0, blink: false, look: [0.9, 0], rim: MILO_RIM });
  // papers jump off the desk
  for (let i = 0; i < 3; i++) {
    const pk = prog(t, 0.4 + i * 0.08, 1.35 + i * 0.08);
    if (pk <= 0) continue;
    const px = 1130 + i * 90 + pk * 60, py = deskY - 50 - Math.sin(pk * Math.PI) * (120 + i * 36);
    g.save(); g.translate(px, py); g.rotate(pk * (1.6 + i * 0.7) - 0.4);
    rr(g, -52, -36, 104, 72, 6); g.fillStyle = '#fffdf6'; g.fill();
    seg(g, [[-38, -16], [38, -16]], 4, 'rgba(51,37,79,0.4)');
    seg(g, [[-38, 2], [26, 2]], 4, 'rgba(51,37,79,0.35)');
    seg(g, [[-38, 20], [34, 20]], 4, 'rgba(51,37,79,0.3)');
    g.restore();
  }
  phone(g, 1486, 668, t, { s: 0.8, rot: 1.25, glow: 1, buzz: 1.2, notif: 3 });
  scorePill(g, t, { score: 1, at: -1 });
} });
