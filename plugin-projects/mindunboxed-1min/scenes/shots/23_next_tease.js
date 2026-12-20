import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s023', { draw(g, t, info) {
  streetSet(g, t);
  const a = walkLocked(t, { x0: 380, stride: 54, stepDur: 0.48 });
  const b = walkLocked(t + 0.24, { x0: 380, stride: 54, stepDur: 0.48 });
  drawMan(g, t, { x: a.x, y: GY, pose: a.pose, expr: 'smile', look: [0.6,0] });
  drawWoman(g, t, { x: b.x + 260, y: GY, pose: b.pose, facing: 1, expr: exprAt(t, [[0,'smile'],[2.0,'thinking']]), look: [0.3,0.2] });
  speechBubble(g, t, { str: '...', x: b.x + 260, y: 300, at: 1.2 });
  beatLabel(g, t, 'NEXT: WHY SHE GOES QUIET', WHITE);
  signDots(g, t, { filled: 2, y: 992, at: 0.3 });
} });
