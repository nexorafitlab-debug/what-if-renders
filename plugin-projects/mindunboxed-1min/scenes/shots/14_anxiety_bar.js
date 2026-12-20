import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s014', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const wp = breathe(posesAt(t, [[0, POSES.crossArms],[1.2, POSES.relaxed],[1.9, POSES.explain]]), t, 1, 5);
  drawWoman(g, t, { x: 960, y: GY, s: 2.65, facing: 1, pose: wp, expr: exprAt(t, [[0,'worried'],[1.3,'happy']]), look: [0,0] });
  calmBar(g, t, { y: 238, at: 0.2 });
  beatLabel(g, t, 'LOWER ANXIETY', GREEN);
} });
