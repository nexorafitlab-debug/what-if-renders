import { E, registerShot, clamp, prog, ease, lerp } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, exprAt } from '/engine/rig2d.js';
import { CAST, MILO_RIM } from '../cast.js';
import { bedroomNightstand } from '../sets/bedroom_nightstand.js';
import { phone, sticker } from '../_psych.js';
registerShot('s003', { draw(g, t, info) {
  const { GY, bedTop } = bedroomNightstand(g, t);
  // Milo sits on the bed edge, stretches both arms up, then settles calm
  const stretch = { ...POSES.sit, eF: [26, -196], hF: [38, -248], eB: [-22, -194], hB: [-34, -244], head: [2, -186] };
  const settle = { ...POSES.sitBack, eF: [14, -104], hF: [34, -80] };
  const pose = breathe(posesAt(t, [[0, POSES.sit], [0.55, stretch], [1.45, settle]]), t, 1, 3);
  drawFigure(g, { x: 720, y: GY - 2, s: 2.0, facing: 1, outfit: CAST.MILO.outfit, pose,
    expr: exprAt(t, [[0, 'sleepy'], [0.7, 'happy'], [1.5, 'smile']]), talk: 0,
    blink: t < 0.6 || (t % 3.7) < 0.12, look: [0.3, -0.2], rim: MILO_RIM });
  // phone face down on the bed beside him, silent badge on
  phone(g, 1010, bedTop - 34, t, { s: 0.66, rot: 1.35, faceDown: true, silent: true });
  sticker(g, t, { str: 'SILENT ALL DAY', x: 960, y: 958, at: 0.85, rot: -0.05, size: 56 });
} });
