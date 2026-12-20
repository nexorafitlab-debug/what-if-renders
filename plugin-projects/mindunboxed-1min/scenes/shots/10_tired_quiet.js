import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s010', { draw(g, t, info) {
  const { benchY } = parkSet(g, t);
  const wp = breathe(posesAt(t, [[0, {...POSES.sitBack, head:[-2,-170]}],[1.6, {...POSES.sit, head:[8,-172], eF:[16,-104], hF:[34,-78]}],[2.6, POSES.sitBack]]), t, 1, 4);
  drawWoman(g, t, { x: 1130, y: benchY + 96, s: 2.45, pose: wp, expr: exprAt(t, [[0,'sleepy'],[1.8,'smile']]), look: [-0.4,0.3] });
  const mp = breathe(posesAt(t, [[0, POSES.sit],[1.5, {...POSES.sit, eF:[22,-116], hF:[44,-134]}]]), t, 1, 1);
  drawMan(g, t, { x: 790, y: benchY + 96, s: 2.45, pose: mp, expr: 'smile', talk: 0.2+0.25*Math.abs(Math.sin(t*8)), look: [0.7,0] });
  text(g, 'Z z', 1300 + Math.sin(t*2)*8, 330 - (t%1.6)*26, { size: 54, color: WHITE, font: FONTS.title, weight: 700 });
  beatLabel(g, t, 'NO APOLOGY NEEDED', GREEN);
} });
