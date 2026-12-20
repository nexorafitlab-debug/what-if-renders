import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s017', { draw(g, t, info) {
  voidSet(g, t, RED);
  const wp = breathe(posesAt(t, [[0, POSES.holdFront],[0.9, POSES.relaxed]]), t, 1, 5);
  drawWoman(g, t, { x: 1180, y: GY, s: 2.65, pose: wp, expr: exprAt(t, [[0,'neutral'],[1.0,'smile']]), look: [-0.5,0] });
  // polished mask icon, crossed out, drops away
  const drop = ease.inOut(prog(t, 0.55, 1.35)) * 260;
  g.save(); g.translate(620, 420 + drop); g.rotate(drop * 0.0016);
  g.strokeStyle = WHITE; g.lineWidth = 6;
  g.beginPath(); g.ellipse(0, 0, 138, 158, 0, 0, Math.PI*2); g.stroke();
  seg(g, [[-62,-34],[-24,-34]], 9, WHITE); seg(g, [[24,-34],[62,-34]], 9, WHITE);
  g.beginPath(); g.arc(0, 34, 52, 0.3, Math.PI-0.3); g.stroke();
  g.restore();
  seg(g, [[520,300],[720,540]], 10, RED);
  beatLabel(g, t, 'NOT THE POLISHED STORY', RED);
} });
