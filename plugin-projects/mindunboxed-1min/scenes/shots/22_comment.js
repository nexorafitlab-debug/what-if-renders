import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s022', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const mp = breathe(posesAt(t, [[0, POSES.explain],[1.4, POSES.talk],[2.2, POSES.point]]), t, 1, 1);
  drawMan(g, t, { x: 350, y: GY, pose: mp, expr: 'happy', talk: talkAmount(info.globalT), look: [0.4,0] });
  const wp = breathe(posesAt(t, [[0, POSES.relaxed],[1.3, POSES.explain]]), t, 1, 5);
  drawWoman(g, t, { x: 1570, y: GY, pose: wp, expr: 'smile', look: [-0.6,0] });
  commentCard(g, t, { x: 960, y: 305, at: 0.15 });
} });
