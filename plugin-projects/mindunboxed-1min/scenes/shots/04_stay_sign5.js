import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s004', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const wp = breathe(posesAt(t, [[0, POSES.relaxed],[0.8, {...POSES.relaxed, eF:[24,-150], hF:[44,-176]}]]), t, 1, 5);
  drawWoman(g, t, { x: 1330, y: GY, s: 2.7, pose: wp, expr: 'happy', look: [-0.5,0] });
  signCard(g, t, { n: 5, title: 'STAY FOR THIS ONE', at: 0.08 });
  beatLabel(g, t, 'STAY FOR SIGN 5', GREEN);
} });
