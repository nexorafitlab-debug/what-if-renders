import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s013', { draw(g, t, info) {
  voidSet(g, t, AMBER);
  const mp = breathe(posesAt(t, [[0, POSES.explain],[1.3, POSES.talk]]), t, 1, 1);
  drawMan(g, t, { x: 1450, y: GY, s: 2.6, facing: -1, pose: mp, expr: 'happy', talk: talkAmount(info.globalT), look: [-0.5,0] });
  researchPanel(g, t, { head: 'Rice et al., 2020', lines: ['236 couples studied', 'Responsiveness + security'], at: -1 });
  const k = ease.outBack(prog(t, 0.25, 0.75));
  if (k > 0.01) { g.save(); g.translate(520, 800); g.scale(k, k);
    text(g, '236', 0, 0, { size: 120, color: GREEN, font: FONTS.title, weight: 700 });
    text(g, 'COUPLES', 0, 78, { size: 40, color: WHITE, font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); }
} });
