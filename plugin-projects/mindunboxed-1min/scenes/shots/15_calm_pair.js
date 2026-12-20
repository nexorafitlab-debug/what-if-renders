import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s015', { draw(g, t, info) {
  cafeSet(g, t);
  const mp = breathe(posesAt(t, [[0, POSES.sit],[1.3, {...POSES.sit, eF:[26,-122], hF:[50,-146]}]]), t, 1, 1);
  drawMan(g, t, { x: 660, y: GY, pose: mp, expr: 'smile', talk: 0.25+0.3*Math.abs(Math.sin(t*8)), look: [0.7,0] });
  const wp = breathe(posesAt(t, [[0, POSES.sitBack],[1.2, POSES.sit],[2.1, {...POSES.sit, eF:[24,-120], hF:[46,-142]}]]), t, 1, 4);
  drawWoman(g, t, { x: 1260, y: GY, pose: wp, expr: 'happy', talk: 0.25+0.3*Math.abs(Math.sin(t*9+2)), look: [-0.6,0] });
  cafeTable(g, t);
  heart(g, 960, 430 + Math.sin(t*3)*10, 0.8, ROSE, clamp(prog(t,0.4,0.9)));
  beatLabel(g, t, 'SHE CAN EXHALE', GREEN);
} });
