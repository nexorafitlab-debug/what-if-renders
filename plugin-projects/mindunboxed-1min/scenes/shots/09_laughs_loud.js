import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s009', { draw(g, t, info) {
  cafeSet(g, t);
  const bounce = Math.abs(Math.sin(t*7)) * 14;
  const wp = breathe(posesAt(t, [[0, {...POSES.sit, eF:[30,-140], hF:[58,-168]}],[0.6, {...POSES.sit, eF:[22,-120], hF:[48,-128]}],[1.2, {...POSES.sit, eF:[32,-142], hF:[60,-172]}],[1.8, POSES.sit]]), t, 1, 4);
  drawWoman(g, t, { x: 1220, y: GY - bounce, s: 2.6, pose: wp, expr: 'joy', talk: 0.55+0.4*Math.abs(Math.sin(t*11)), look: [-0.5,0] });
  const mp = breathe(posesAt(t, [[0, POSES.sitBack],[1.1, POSES.sit]]), t, 1, 1);
  drawMan(g, t, { x: 660, y: GY, pose: mp, expr: 'happy', look: [0.7,0] });
  cafeTable(g, t, 940);
  for (let i=0;i<3;i++){ const ph=(t*1.1+i/3)%1; ring(g, 1220, 330, 60+ph*150, 4, alpha(GREEN,(1-ph)*0.8)); }
  beatLabel(g, t, 'SHE LAUGHS LOUD', GREEN);
} });
