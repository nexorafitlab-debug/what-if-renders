import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s019', { draw(g, t, info) {
  voidSet(g, t, AMBER);
  const mp = breathe(posesAt(t, [[0, POSES.point],[1.6, POSES.explain],[2.6, POSES.talk]]), t, 1, 1);
  drawMan(g, t, { x: 1450, y: GY, s: 2.6, facing: -1, pose: mp, expr: 'smile', talk: talkAmount(info.globalT), look: [-0.5,-0.2] });
  researchPanel(g, t, { head: 'Aron et al., 1997', lines: ['Gradual, mutual sharing', 'can build closeness'], at: 0.1 });
} });
