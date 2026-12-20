import { E, registerShot, layer, slowCam } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { officeDesk, officeDeskFront } from '../sets/office_desk.js';
import { phone, seatChair, citationCard, scorePill } from '../_psych.js';
registerShot('s012', { draw(g, t, info) {
  const cam = slowCam(t, info.dur, { type: 'pushIn', from: 1, to: 1.13, focus: [1180, 640] });
  layer(g, cam, 1, (g) => {
    const { GY, deskY } = officeDesk(g, t);
    officeDeskFront(g, t, { deskY, monitorX: 580, kbX: 1030, typing: t < 1.6 });
    seatChair(g, 940, GY + 24, { color: '#33504f', pad: '#3d6a68', s: 1.12 });
    // Milo typing slows; his eyes keep sliding to the glowing phone
    const type1 = { ...POSES.sit, head: [8, -172], eF: [26, -112], hF: [52, -92], eB: [16, -112], hB: [38, -92] };
    const glance = { ...type1, head: [14, -164], hF: [48, -84], hB: [34, -86] };
    const pose = breathe(posesAt(t, [[0, type1], [1.1, glance], [2.0, type1], [2.5, glance]]), t, 0.6, 2);
    drawFigure(g, { x: 940, y: GY + 24, s: 2.2, facing: 1, outfit: CAST.MILO.outfit, pose,
      expr: exprAt(t, [[0, 'determined'], [1.1, 'thinking'], [2.0, 'determined'], [2.5, 'worried']]),
      talk: 0, blink: (t % 3.7) < 0.12, look: t > 1.0 ? [0.9, 0.6] : [0.4, 0.3], rim: MILO_RIM });
    phone(g, 1252, deskY - 26, t, { s: 0.95, rot: 1.28, glow: 0.75 + 0.25 * Math.sin(t * 5), silent: true, notif: 3 });
  });
  citationCard(g, t, { str: 'Ward et al., 2017 \u00b7 University of Texas', at: -1 });
  scorePill(g, t, { score: 0, at: -1 });
} });
