import { E, registerShot, clamp, prog, ease, rr, seg, fillRect } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { livingRoom, coffeeTable } from '../sets/living_room.js';
import { phone } from '../_psych.js';
registerShot('s006', { draw(g, t, info) {
  const { GY, tableY } = livingRoom(g, t);
  // Milo on the sofa reading; right hand turns a page at local 2.2
  const hold = { ...POSES.sit, head: [8, -170], eF: [24, -112], hF: [46, -96], eB: [14, -112], hB: [30, -96] };
  const turn = { ...hold, eF: [30, -124], hF: [58, -118] };
  const pose = breathe(posesAt(t, [[0, hold], [2.05, turn], [2.65, hold]]), t, 1, 2);
  drawFigure(g, { x: 880, y: GY - 8, s: 2.18, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [2.2, 'happy'], [3.0, 'smile']]), talk: 0,
    blink: (t % 3.7) < 0.12, look: [0.3, 0.8], rim: MILO_RIM });
  // open book in his hands, page sweeping over
  const bx = 982, by = GY - 226;
  g.save(); g.translate(bx, by); g.rotate(-0.06);
  rr(g, -92, -62, 184, 124, 10); g.fillStyle = '#7C5CBF'; g.fill();
  rr(g, -84, -54, 80, 108, 6); g.fillStyle = '#fff6e6'; g.fill();
  rr(g, 4, -54, 80, 108, 6); g.fillStyle = '#fff6e6'; g.fill();
  for (let i = 0; i < 5; i++) {
    seg(g, [[-70, -34 + i * 19], [-18, -34 + i * 19]], 4, 'rgba(51,37,79,0.45)');
    seg(g, [[18, -34 + i * 19], [70 - (i % 3) * 12, -34 + i * 19]], 4, 'rgba(51,37,79,0.45)');
  }
  const pk = prog(t, 2.05, 2.6);
  if (pk > 0 && pk < 1) {
    const px = 80 - pk * 160;
    g.fillStyle = 'rgba(255,250,240,0.95)';
    g.beginPath(); g.moveTo(0, -54); g.quadraticCurveTo(px * 0.6, -78, px, -48);
    g.lineTo(px, 48); g.quadraticCurveTo(px * 0.6, 66, 0, 54); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(160,130,90,0.6)'; g.lineWidth = 2.5; g.stroke();
  }
  g.restore();
  coffeeTable(g, t, { tableY });
  phone(g, 1190, tableY - 22, t, { s: 0.62, rot: 1.3, faceDown: true, silent: true });
} });
