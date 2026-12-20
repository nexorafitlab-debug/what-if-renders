import { E, registerShot, clamp, prog, ease, lerp, rr, circle } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { officeDesk, officeDeskFront } from '../sets/office_desk.js';
import { phone, seatChair, scorePill } from '../_psych.js';
registerShot('s014', { draw(g, t, info) {
  const { GY, deskY } = officeDesk(g, t);
  officeDeskFront(g, t, { deskY, monitorX: 600, kbX: 1000, typing: t > 1.5 });
  // open drawer under the desk, right side
  const dk = ease.out(prog(t, 0.25, 0.7));
  rr(g, 1080, deskY + 66, 300, 128, 12); g.fillStyle = '#6e5236'; g.fill();
  rr(g, 1100, deskY + 84, 260, 92, 10); g.fillStyle = '#543e28'; g.fill();
  rr(g, 1080 - dk * 6, deskY + 52, 300, 34, 10); g.fillStyle = '#8a6a48'; g.fill();
  seatChair(g, 920, GY, { color: '#33504f', pad: '#3d6a68' });
  // Milo reaches, slides the phone away, then sits back and refocuses
  const reach = { ...POSES.sit, head: [12, -164], eF: [36, -106], hF: [68, -90], eB: [14, -110], hB: [32, -88] };
  const type1 = { ...POSES.sit, head: [8, -172], eF: [26, -112], hF: [52, -92], eB: [16, -112], hB: [38, -92] };
  const pose = breathe(posesAt(t, [[0, reach], [1.15, reach], [1.7, type1], [2.3, POSES.sitBack], [2.7, type1]]), t, 0.7, 2);
  drawFigure(g, { x: 920, y: GY, s: 2.05, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'determined'], [1.6, 'smile'], [2.3, 'happy']]),
    talk: 0, blink: (t % 3.7) < 0.12, look: t < 1.4 ? [0.8, 0.6] : [0.4, 0.2], rim: MILO_RIM });
  // phone slides from desk into the drawer and vanishes inside
  const pk = ease.inOut(prog(t, 0.45, 1.35));
  if (pk < 1) {
    const px = lerp(1246, 1210, pk), py = lerp(deskY - 30, deskY + 118, pk * pk);
    phone(g, px, py, t, { s: lerp(0.88, 0.6, pk), rot: lerp(1.28, 1.45, pk), glow: 0.9 * (1 - pk), silent: pk < 0.4, notif: 2 });
  }
  // drawer closes
  const ck = ease.inOut(prog(t, 1.45, 1.85));
  if (ck > 0) {
    rr(g, 1080, deskY + 66, 300, 128 * ck + 8, 12); g.fillStyle = '#7a5c3c'; g.fill();
    circle(g, 1230, deskY + 66 + 64 * ck, 11, '#ffd76a');
  }
  scorePill(g, t, { score: 1, from: 0, at: -1, popAt: 2.28 });
} });
