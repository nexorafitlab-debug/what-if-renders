import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s002', { draw(g, t, info) {
  streetSet(g, t);
  const a = walkLocked(t, { x0: 560, stride: 54, stepDur: 0.46 });
  const b = walkLocked(t + 0.23, { x0: 560, stride: 54, stepDur: 0.46 });
  drawMan(g, t, { x: a.x, y: GY, pose: a.pose, expr: 'smile', look: [0.6,0] });
  drawWoman(g, t, { x: b.x + 250, y: GY, pose: b.pose, facing: 1, expr: exprAt(t, [[0,'smile'],[1.5,'happy']]), talk: 0.25+0.3*Math.abs(Math.sin(t*8)), look: [-0.4,0] });
  const hp = 0.75 + 0.18*Math.sin(t*5);
  heart(g, b.x + 125, 430 + Math.sin(t*3)*12, hp, ROSE, clamp(prog(t,0.5,1.0)));
  beatLabel(g, t, 'IN SMALL MOMENTS', WHITE);
} });
