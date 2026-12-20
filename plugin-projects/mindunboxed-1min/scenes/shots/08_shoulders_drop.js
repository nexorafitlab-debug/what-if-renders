import { E, registerShot, talkAmount, clamp, prog, ease, seg, circle, ring, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from '../cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, GY } from '../sets/black_sets.js';
import { beatLabel, signCard, researchPanel, disclaimerPill, commentCard, signDots, heart, speechBubble, calmBar, checkBadge, AMBER, ROSE, GREEN, RED, WHITE } from '../_mind.js';
registerShot('s008', { draw(g, t, info) {
  cafeSet(g, t);
  const k = ease.inOut(prog(t, 0.25, 1.15));
  const tense = { ...POSES.sit, head:[4,-188], sh:[1,-156], eF:[18,-122], hF:[40,-96], eB:[12,-122], hB:[32,-96] };
  const loose = { ...POSES.sitBack, head:[-4,-172], sh:[-4,-140] };
  const wp = breathe(posesAt(t, [[0, tense],[0.9, loose]]), t, 1, 4);
  drawWoman(g, t, { x: 1180, y: GY, s: 2.6, pose: wp, expr: exprAt(t, [[0,'worried'],[0.9,'happy']]), look: [-0.4,0.2] });
  const mp = breathe(posesAt(t, [[0, POSES.sit],[1.0, {...POSES.sit, eF:[24,-118], hF:[46,-138]}]]), t, 1, 1);
  drawMan(g, t, { x: 660, y: GY, pose: mp, expr: 'smile', look: [0.7,0] });
  cafeTable(g, t, 920);
  beatLabel(g, t, 'HER SHOULDERS DROP', GREEN);
} });
