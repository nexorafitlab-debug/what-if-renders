import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s018', { draw(g, t, info) {
  const { sofaY } = livingSet(g, t);
  sofa(g, 960, sofaY);
  const wp = breathe(posesAt(t, [[0, {...POSES.sit, eF:[26,-126], hF:[50,-150]}],[1.2, {...POSES.sit, eF:[18,-112], hF:[38,-104]}],[2.4, {...POSES.sit, eF:[28,-128], hF:[52,-154]}],[3.2, POSES.sit]]), t, 1, 4);
  drawWoman(g, t, { x: 1160, y: sofaY + 110, s: 2.45, pose: wp, expr: exprAt(t, [[0,'worried'],[2.2,'smile']]), talk: 0.35+0.35*Math.abs(Math.sin(t*9)), look: [-0.6,0] });
  const mp = breathe(posesAt(t, [[0, POSES.sitBack],[1.8, POSES.sit],[3.0, {...POSES.sit, eF:[22,-114], hF:[42,-130]}]]), t, 1, 1);
  drawMan(g, t, { x: 760, y: sofaY + 110, s: 2.45, pose: mp, expr: 'smile', look: [0.7,0] });
  heart(g, 1000, 300, 0.75, ROSE, clamp(prog(t,1.2,1.8)));
  beatLabel(g, t, 'THE THING SHE HIDES', WHITE);
} });
