import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s011', { draw(g, t, info) {
  voidSet(g, t, GREEN);
  const mp = breathe(posesAt(t, [[0, POSES.explain],[1.6, POSES.talk],[2.6, POSES.relaxed]]), t, 1, 1);
  drawMan(g, t, { x: 960, y: GY, s: 2.6, pose: mp, expr: 'smile', talk: talkAmount(info.globalT), look: [0,0] });
  heart(g, 560, 400 + Math.sin(t*3.4)*10, 1.0, ROSE, clamp(prog(t,0.3,0.8)));
  checkBadge(g, 560, 560, 48, true);
  // gavel / judgment crossed out
  g.save(); g.translate(1360, 430); g.rotate(-0.5 + Math.sin(t*2)*0.05);
  seg(g, [[0,0],[0,150]], 16, WHITE); seg(g, [[-72,-34],[72,-34]], 34, WHITE);
  g.restore();
  seg(g, [[1268,330],[1452,560]], 10, RED);
  beatLabel(g, t, 'UNDERSTANDING, NOT JUDGMENT', WHITE);
} });
