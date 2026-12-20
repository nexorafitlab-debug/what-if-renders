import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s012', { draw(g, t, info) {
  voidSet(g, t, AMBER);
  const mp = breathe(posesAt(t, [[0, POSES.point],[1.1, POSES.explain]]), t, 1, 1);
  drawMan(g, t, { x: 1450, y: GY, s: 2.6, facing: -1, pose: mp, expr: 'smile', talk: talkAmount(info.globalT), look: [-0.5,-0.2] });
  researchPanel(g, t, { head: 'Rice et al., 2020', lines: ['Perceived partner', 'responsiveness'], at: 0.1 });
} });
