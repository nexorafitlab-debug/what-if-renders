import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s001', { draw(g, t, info) {
  cafeSet(g, t);
  const mp = breathe(posesAt(t, [[0, POSES.sitBack],[1.4, POSES.sit],[2.6, {...POSES.sit, eF:[24,-118], hF:[48,-140]}]]), t, 1, 1);
  drawMan(g, t, { x: 650, y: GY, pose: mp, expr: exprAt(t, [[0,'smile'],[2.0,'thinking']]), talk: 0, look: [0.7,0] });
  const wp = breathe(posesAt(t, [[0, {...POSES.sit, eF:[26,-128], hF:[52,-152]}],[1.1, {...POSES.sit, eF:[20,-116], hF:[42,-106]}],[2.2, {...POSES.sit, eF:[28,-130], hF:[54,-156]}]]), t, 1, 4);
  drawWoman(g, t, { x: 1270, y: GY, pose: wp, expr: 'happy', talk: 0.3+0.35*Math.abs(Math.sin(t*9)), look: [-0.6,0] });
  cafeTable(g, t);
  speechBubble(g, t, { str: 'I FEEL SAFE WITH YOU', x: 1270, y: 300, at: 0.9 });
  if (t > 0.85) seg(g, [[1010,352],[1530,248]], 9, RED);
  beatLabel(g, t, 'SHE RARELY SAYS IT', WHITE);
} });
