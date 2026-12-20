import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s005', { draw(g, t, info) {
  voidSet(g, t, ROSE);
  const wp = breathe(posesAt(t, [[0, POSES.crossArms],[0.7, POSES.relaxed],[1.2, POSES.explain]]), t, 1, 5);
  drawWoman(g, t, { x: 960, y: GY, s: 2.85, facing: 1, pose: wp, expr: exprAt(t, [[0,'determined'],[0.8,'happy']]), talk: 0.3+0.3*Math.abs(Math.sin(t*9)), look: [0,0] });
  heart(g, 1240, 380 + Math.sin(t*4)*10, 0.9, ROSE, clamp(prog(t,0.4,0.9)));
  checkBadge(g, 680, 380, 46, true);
  beatLabel(g, t, 'SHE CANNOT FAKE IT', GREEN);
} });
