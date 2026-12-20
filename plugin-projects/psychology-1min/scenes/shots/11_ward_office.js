import { E, registerShot } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { officeDesk, officeDeskFront } from '../sets/office_desk.js';
import { phone, seatChair, citationCard, scorePill } from '../_psych.js';
registerShot('s011', { draw(g, t, info) {
  const { GY, deskY } = officeDesk(g, t);
  // Dev in the background, on his phone, pacing his attention away
  drawFigure(g, { x: 1580, y: GY, s: 1.9, facing: -1, outfit: CAST.DEV.outfit,
    pose: breathe(posesAt(t, [[0, POSES.phone], [1.6, POSES.talk], [2.6, POSES.phone]]), t, 1, 6),
    expr: exprAt(t, [[0, 'nervous'], [1.8, 'worried']]), talk: 0.3 + 0.3 * Math.abs(Math.sin(t * 8)),
    blink: ((t + 0.7) % 3.7) < 0.12, look: [0.2, 0.4] });
  officeDeskFront(g, t, { deskY, monitorX: 660, kbX: 1110, typing: true });
  seatChair(g, 1040, GY, { color: '#33504f', pad: '#3d6a68' });
  // Milo typing at the desk, focused
  const type1 = { ...POSES.sit, head: [8, -172], eF: [26, -112], hF: [52, -92], eB: [16, -112], hB: [38, -92] };
  const type2 = { ...type1, hF: [52, -86], hB: [38, -98], head: [9, -170] };
  const pose = breathe(posesAt(t, [[0, type1], [0.5, type2], [1.0, type1], [1.5, type2], [2.0, type1], [2.6, type2]]), t, 0.6, 2);
  drawFigure(g, { x: 1040, y: GY, s: 2.0, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: 'determined', talk: 0, blink: (t % 3.7) < 0.12, look: [0.5, 0.3], rim: MILO_RIM });
  // his silent phone on the desk, screen glowing
  phone(g, 1306, deskY - 34, t, { s: 0.72, rot: 1.3, glow: 0.85, silent: true, notif: 2 });
  citationCard(g, t, { str: 'Ward et al., 2017 \u00b7 University of Texas', at: 0.25 });
  scorePill(g, t, { score: 0, at: -1 });
} });
