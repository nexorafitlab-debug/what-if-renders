import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s006', { draw(g, t, info) {
  voidSet(g, t, AMBER);
  const mp = breathe(posesAt(t, [[0, POSES.explain],[1.4, POSES.talk],[2.3, POSES.relaxed]]), t, 1, 1);
  drawMan(g, t, { x: 960, y: GY, s: 2.6, pose: mp, expr: 'smile', talk: talkAmount(info.globalT), look: [0,0] });
  disclaimerPill(g, t, 0.15);
  beatLabel(g, t, 'EDUCATION, NOT ADVICE', WHITE);
} });
