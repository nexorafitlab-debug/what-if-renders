import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s020', { draw(g, t, info) {
  parkSet(g, t, { bench: false });
  const a = walkLocked(t, { x0: 430, stride: 52, stepDur: 0.5 });
  const b = walkLocked(t + 0.25, { x0: 430, stride: 52, stepDur: 0.5 });
  drawMan(g, t, { x: a.x, y: GY, pose: a.pose, expr: 'smile', talk: 0.25+0.3*Math.abs(Math.sin(t*8)), look: [0.6,0] });
  drawWoman(g, t, { x: b.x + 270, y: GY, pose: b.pose, facing: 1, expr: 'happy', talk: 0.25+0.3*Math.abs(Math.sin(t*9+1)), look: [-0.4,0] });
  // two-way arrows between them
  const ax = a.x + 135, bob = Math.sin(t*4)*8;
  seg(g, [[ax-70, 470+bob],[ax+70, 470+bob]], 7, GREEN);
  seg(g, [[ax+70,470+bob],[ax+38,448+bob],[ax+38,492+bob]], 7, GREEN);
  seg(g, [[ax+70, 545-bob],[ax-70, 545-bob]], 7, ROSE);
  seg(g, [[ax-70,545-bob],[ax-38,523-bob],[ax-38,567-bob]], 7, ROSE);
  beatLabel(g, t, 'MUTUAL, NOT ONE-SIDED', GREEN);
} });
