import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s016', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const wp = breathe(posesAt(t, [[0, POSES.relaxed],[1.4, POSES.explain],[2.5, POSES.talk]]), t, 1, 5);
  drawWoman(g, t, { x: 1380, y: GY, s: 2.75, pose: wp, expr: exprAt(t, [[0,'smile'],[1.6,'happy']]), talk: 0.3+0.3*Math.abs(Math.sin(t*9)), look: [-0.5,0] });
  signCard(g, t, { n: 2, title: 'THE UNPOLISHED', sub: 'TRUTH', at: 0.1 });
} });
