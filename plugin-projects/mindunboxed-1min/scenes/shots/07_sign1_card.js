import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s007', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const wp = breathe(posesAt(t, [[0, POSES.relaxed],[1.2, POSES.explain],[2.0, POSES.relaxed]]), t, 1, 5);
  drawWoman(g, t, { x: 1360, y: GY, s: 2.75, pose: wp, expr: exprAt(t, [[0,'smile'],[1.4,'happy']]), look: [-0.5,0] });
  signCard(g, t, { n: 1, title: 'SHE STOPS', sub: 'PERFORMING', at: 0.1 });
} });
