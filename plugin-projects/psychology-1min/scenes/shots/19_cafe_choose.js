import { E, registerShot, clamp, prog, ease, lerp } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { cafeStreet, cafeTable } from '../sets/cafe_street.js';
import { phone, seatChair, scorePill } from '../_psych.js';
registerShot('s019', { draw(g, t, info) {
  const { GY, tableY } = cafeStreet(g, t);
  seatChair(g, 560, GY, { color: '#33504f', pad: '#3d6a68' });
  seatChair(g, 1100, GY, { color: '#33504f', pad: '#3d6a68' });
  // Milo picks his phone up on his own schedule, checks, smiles, puts it down
  const pick = { ...POSES.sit, head: [10, -168], eF: [28, -120], hF: [50, -132], eB: [14, -110], hB: [32, -88] };
  const pose = breathe(posesAt(t, [[0, POSES.sit], [0.55, pick], [1.55, pick], [1.95, POSES.sitBack]]), t, 1, 2);
  drawFigure(g, { x: 560, y: GY, s: 2.0, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'smile'], [0.9, 'happy'], [1.7, 'smile']]), talk: 0,
    blink: (t % 3.7) < 0.12, look: t > 0.5 && t < 1.7 ? [0.5, 0.6] : [0.7, 0], rim: MILO_RIM });
  // Rosa chats across the table, her phone face down too
  drawFigure(g, { x: 1100, y: GY, s: 2.0, facing: -1, outfit: CAST.ROSA.outfit,
    pose: breathe(posesAt(t, [[0, { ...POSES.sit, eF: [24, -126], hF: [48, -146] }],
      [1.0, { ...POSES.sit, eF: [18, -116], hF: [40, -104] }]]), t, 1, 7),
    expr: 'happy', talk: 0.3 + 0.3 * Math.abs(Math.sin(t * 8.5)),
    blink: ((t + 1.6) % 3.7) < 0.12, look: [-0.6, 0] });
  cafeTable(g, t, { cx: 830, tableY });
  const up = ease.inOut(prog(t, 0.45, 0.85)) * (1 - ease.inOut(prog(t, 1.55, 1.9)));
  phone(g, lerp(716, 664, up), lerp(tableY - 18, 636, up), t,
    { s: 0.68, rot: lerp(1.3, 0.18, up), faceDown: up < 0.5, glow: up >= 0.5 ? 0.8 : 0, silent: up < 0.5, notif: 1 });
  phone(g, 952, tableY - 18, t, { s: 0.62, rot: -1.3, faceDown: true, back: '#8a4a6b' });
  scorePill(g, t, { score: 1, at: -1 });
} });
