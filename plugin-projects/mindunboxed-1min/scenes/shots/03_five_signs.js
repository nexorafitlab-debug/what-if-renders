import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s003', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const mp = breathe(posesAt(t, [[0, POSES.pointUp],[1.2, POSES.explain],[1.9, POSES.talk]]), t, 1, 1);
  drawMan(g, t, { x: 620, y: GY, pose: mp, expr: 'happy', talk: talkAmount(info.globalT), look: [0.3,-0.2] });
  const wp = breathe(posesAt(t, [[0, POSES.relaxed],[1.1, POSES.shrug],[1.8, POSES.relaxed]]), t, 1, 5);
  drawWoman(g, t, { x: 1300, y: GY, pose: wp, expr: 'smile', look: [-0.6,0] });
  signDots(g, t, { filled: 0, y: 248, at: 0.25 });
  beatLabel(g, t, '5 SIGNS SHE FEELS SAFE', GREEN);
} });
