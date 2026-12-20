// scenes/_sits.js — hand-authored scene templates for how-she-sits-full.
// White line art on pure black; living man (amber) + woman (rose).
// Seven readable sitting styles, each with an A/B pose pair so every shot moves.
import { E, clamp, prog, ease, rr, circle, ring, seg, poly, text, alpha, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, exprAt, walkLocked } from '/engine/rig2d.js';
import { drawMan, drawWoman } from './cast.js';
import { cafeSet, cafeTable, streetSet, parkSet, livingSet, sofa, voidSet, dinnerSet, officeSet, trainSet, librarySet, loungeSet, waitingSet, rooftopSet, kitchenSet, gallerySet, porchSet, GY } from './sets/black_sets.js';
import { beatLabel, styleCard, styleDots, researchPanel, disclaimerPill, commentCard, heart, speechBubble, checkBadge, chair, traitPill, arrow, subscribeCard, crossMark, AMBER, ROSE, GREEN, RED, WHITE } from './_mind.js';

const P = (o) => o;
// Woman sitting styles. Local space faces +x; drawWoman flips facing to -1,
// so legs extend toward the man / frame centre in pair shots.
export const SIT = {
  // 1 knees together, ankles crossed/tucked (shins visibly cross)
  containedA: P({ head: [2,-184], sh: [0,-150], hip: [0,-74], eF: [16,-114], hF: [34,-84], eB: [9,-114], hB: [27,-84], kF: [42,-78], fF: [27,0], kB: [34,-75], fB: [45,0] }),
  containedB: P({ head: [5,-182], sh: [2,-148], hip: [0,-74], eF: [20,-112], hF: [40,-88], eB: [12,-112], hB: [32,-88], kF: [40,-77], fF: [29,0], kB: [33,-74], fB: [43,0] }),
  // 2 crossed at knee, top foot dangling, torso angled
  crossedA: P({ head: [7,-184], sh: [4,-150], hip: [0,-74], eF: [22,-116], hF: [44,-92], eB: [8,-114], hB: [24,-86], kF: [54,-84], fF: [40,-20], kB: [36,-72], fB: [42,0] }),
  crossedB: P({ head: [4,-182], sh: [1,-148], hip: [0,-74], eF: [18,-112], hF: [38,-88], eB: [14,-112], hB: [34,-90], kF: [52,-82], fF: [34,-28], kB: [35,-72], fB: [40,0] }),
  // 3 open + grounded, feet flat, arms unguarded
  groundedA: P({ head: [4,-184], sh: [1,-150], hip: [0,-74], eF: [24,-114], hF: [46,-82], eB: [-8,-114], hB: [-24,-84], kF: [50,-76], fF: [54,0], kB: [27,-73], fB: [22,0] }),
  groundedB: P({ head: [7,-182], sh: [3,-148], hip: [0,-74], eF: [28,-118], hF: [52,-94], eB: [-12,-116], hB: [-30,-92], kF: [48,-75], fF: [52,0], kB: [29,-73], fB: [25,0] }),
  // 4 leaning in toward table/person
  leanInA: P({ head: [29,-172], sh: [22,-140], hip: [0,-74], eF: [42,-112], hF: [68,-92], eB: [30,-110], hB: [56,-90], kF: [44,-76], fF: [46,0], kB: [36,-73], fB: [34,0] }),
  leanInB: P({ head: [24,-175], sh: [17,-143], hip: [0,-74], eF: [36,-110], hF: [60,-88], eB: [24,-108], hB: [48,-86], kF: [43,-75], fF: [45,0], kB: [35,-73], fB: [33,0] }),
  // 5 leaning back, taking space, one arm along sofa/chair
  leanBackA: P({ head: [-14,-180], sh: [-10,-147], hip: [0,-74], eF: [-30,-118], hF: [-60,-98], eB: [18,-114], hB: [42,-86], kF: [54,-71], fF: [70,0], kB: [42,-69], fB: [56,0] }),
  leanBackB: P({ head: [-10,-182], sh: [-7,-149], hip: [0,-74], eF: [-26,-122], hF: [-54,-104], eB: [22,-116], hB: [48,-92], kF: [52,-72], fF: [66,0], kB: [40,-70], fB: [52,0] }),
  // 6 perched on edge, feet ready, weight forward
  perchedA: P({ head: [14,-190], sh: [9,-156], hip: [8,-88], eF: [28,-124], hF: [48,-98], eB: [16,-122], hB: [34,-96], kF: [52,-88], fF: [40,0], kB: [42,-86], fB: [28,0] }),
  perchedB: P({ head: [11,-188], sh: [6,-154], hip: [6,-86], eF: [24,-120], hF: [42,-94], eB: [12,-118], hB: [28,-92], kF: [50,-86], fF: [44,0], kB: [40,-84], fB: [24,0] }),
  // 7 tucked under / curled sideways (feet up on sofa)
  tuckedA: P({ head: [8,-178], sh: [4,-145], hip: [0,-66], eF: [28,-112], hF: [44,-84], eB: [16,-110], hB: [30,-82], kF: [47,-105], fF: [3,-47], kB: [28,-97], fB: [-33,-43] }),
  tuckedB: P({ head: [12,-176], sh: [7,-143], hip: [0,-66], eF: [32,-116], hF: [50,-90], eB: [20,-112], hB: [36,-86], kF: [44,-102], fF: [7,-43], kB: [25,-94], fB: [-29,-39] }),
};
export const STYLE_POSES = {
  1: ['containedA', 'containedB'], 2: ['crossedA', 'crossedB'], 3: ['groundedA', 'groundedB'],
  4: ['leanInA', 'leanInB'], 5: ['leanBackA', 'leanBackB'], 6: ['perchedA', 'perchedB'], 7: ['tuckedA', 'tuckedB'],
};
const MAN_SIT = {
  a: P({ head: [4,-182], sh: [1,-148], hip: [0,-74], eF: [20,-114], hF: [42,-90], eB: [8,-112], hB: [26,-86], kF: [46,-76], fF: [50,0], kB: [36,-73], fB: [34,0] }),
  b: P({ head: [8,-180], sh: [4,-146], hip: [0,-74], eF: [26,-118], hF: [50,-96], eB: [12,-114], hB: [32,-90], kF: [45,-75], fF: [49,0], kB: [35,-73], fB: [33,0] }),
  back: P({ head: [-8,-180], sh: [-5,-147], hip: [0,-74], eF: [4,-112], hF: [28,-88], eB: [-18,-114], hB: [-34,-90], kF: [48,-73], fF: [58,0], kB: [38,-71], fB: [46,0] }),
};

function poseFor(style, t, dur, seed = 0) {
  const [a, b] = STYLE_POSES[style] || STYLE_POSES[3];
  const d = Math.max(1.2, dur || 2.4);
  return breathe(posesAt(t, [[0, SIT[a]], [d * 0.42, SIT[b]], [d * 0.82, SIT[a]]], 0.38), t, 1, seed);
}
function manPose(t, dur, variant = 0) {
  const keys = variant % 3 === 2 ? [[0, MAN_SIT.back], [(dur || 2.4) * 0.5, MAN_SIT.a]] : [[0, MAN_SIT.a], [(dur || 2.4) * 0.45, MAN_SIT.b], [(dur || 2.4) * 0.85, MAN_SIT.a]];
  return breathe(posesAt(t, keys, 0.38), t, 1, 7);
}
function talk(t, seed = 0) { return 0.25 + 0.4 * Math.abs(Math.sin(t * 8.5 + seed)); }

export function drawSet(g, t, name) {
  switch (name) {
    case 'cafe': cafeSet(g, t); break;
    case 'street': streetSet(g, t); break;
    case 'park': parkSet(g, t); break;
    case 'living': livingSet(g, t); break;
    case 'dinner': dinnerSet(g, t); break;
    case 'office': officeSet(g, t); break;
    case 'train': trainSet(g, t); break;
    case 'library': librarySet(g, t); break;
    case 'lounge': loungeSet(g, t); break;
    case 'waiting': waitingSet(g, t); break;
    case 'rooftop': rooftopSet(g, t); break;
    case 'kitchen': kitchenSet(g, t); break;
    case 'gallery': gallerySet(g, t); break;
    case 'porch': porchSet(g, t); break;
    default: voidSet(g, t, GREEN);
  }
}
const TABLE_SETS = new Set(['cafe', 'dinner', 'office', 'library', 'kitchen']);
const BENCH_SETS = new Set(['park', 'gallery', 'waiting', 'train']);
const SOFA_SETS = new Set(['living', 'lounge', 'porch']);

function woman(g, t, o) {
  const style = o.style || 3;
  if (o.chair !== false && !SOFA_SETS.has(o.set) && !BENCH_SETS.has(o.set)) chair(g, o.x, GY, -1);
  drawWoman(g, t, {
    x: o.x, y: style === 7 ? GY - 26 : GY, s: o.s || 2.64, pose: poseFor(style, t, o.dur, o.seed || 3),
    expr: o.expr || 'smile', talk: o.talk ? talk(t, 2) : 0, look: o.look || [-0.6, 0], seated: true,
  });
  if (style === 7) { // cushion she hugs
    rr(g, o.x - 112, GY - 356, 84, 104, 24); g.fillStyle = '#000'; g.fill();
    g.strokeStyle = ROSE; g.lineWidth = 4; g.stroke();
  }
  if (style === 6) { // bag still on shoulder
    seg(g, [[o.x + 42, GY - 420], [o.x + 96, GY - 300]], 5, AMBER);
    rr(g, o.x + 58, GY - 302, 84, 96, 16); g.fillStyle = '#000'; g.fill();
    g.strokeStyle = AMBER; g.lineWidth = 4; g.stroke();
  }
}
function manSeated(g, t, o) {
  if (o.chair !== false && !SOFA_SETS.has(o.set) && !BENCH_SETS.has(o.set)) chair(g, o.x, GY, 1);
  drawMan(g, t, {
    x: o.x, y: GY, s: 2.72, pose: manPose(t, o.dur, o.variant || 0),
    expr: o.expr || 'smile', talk: o.talk ? talk(t, 5) : 0, look: [0.7, 0],
  });
}
function manStanding(g, t, o) {
  const d = o.dur || 2.4;
  const pose = breathe(posesAt(t, [[0, POSES.explain], [d * 0.45, POSES.point], [d * 0.8, POSES.talk]], 0.35), t, 1, 9);
  drawMan(g, t, { x: o.x, y: GY, s: o.s || 2.72, pose, expr: o.expr || 'smile', talk: o.talk === false ? 0 : talk(t, 1), look: o.look || [-0.5, 0] });
}
function label(g, t, o) { if (o.label) beatLabel(g, t, o.label, o.labelColor || WHITE); }

// Main scene dispatcher. o: {type,set,style,style2,label,labelColor,expr,expr2,
//   pill,pillColor,card:{n,title,sub},research:{head,lines},bubble,filled,variant}
export function drawScene(g, t, info, o) {
  const dur = info.dur || 2.4;
  const set = o.set || 'void';
  drawSet(g, t, set);
  const type = o.type || 'pair';
  if (type === 'pair') {
    if (SOFA_SETS.has(set)) sofa(g, 960, GY - 110);
    manSeated(g, t, { x: 650, dur, set, variant: o.variant, expr: o.expr2 || 'smile', talk: o.manTalk });
    woman(g, t, { x: 1270, dur, set, style: o.style, expr: o.expr, talk: o.womanTalk });
    if (TABLE_SETS.has(set)) cafeTable(g, t, 960, 760);
    if (o.bubble) speechBubble(g, t, { str: o.bubble, x: 1270, y: 300, at: 0.45 });
    if (o.heart) heart(g, 960, 430 + Math.sin(t * 2.4) * 8, 0.85, ROSE, 0.95);
  } else if (type === 'solo') {
    if (SOFA_SETS.has(set)) sofa(g, 1080, GY - 110);
    woman(g, t, { x: o.x || 1120, dur, set, style: o.style, expr: o.expr, talk: o.womanTalk, s: o.s || 2.9 });
    if (o.pill) traitPill(g, t, o.pill, o.pillX || 560, o.pillY || 430, o.pillColor || GREEN, 0.35);
    if (o.arrowToLegs) arrow(g, t, 620, 560, (o.x || 1120) - 190, GY - 120, GREEN, 0.4);
    if (o.cross) crossMark(g, t, 560, 430, 58, 0.4);
    if (o.check) checkBadge(g, 560, 430, 52, true);
  } else if (type === 'detail') {
    // Larger woman, legs readable, arrow to the sitting detail.
    if (SOFA_SETS.has(set)) sofa(g, 1080, GY - 110);
    woman(g, t, { x: 1160, dur, set, style: o.style, expr: o.expr, s: 3.25 });
    ring(g, 930, GY - 120, 150 + Math.sin(t * 3) * 8, 4, alpha(GREEN, 0.75));
    arrow(g, t, 560, 600, 820, GY - 170, GREEN, 0.35);
    if (o.pill) traitPill(g, t, o.pill, 520, 470, o.pillColor || GREEN, 0.3);
    if (o.cross) crossMark(g, t, 520, 640, 52, 0.55);
  } else if (type === 'compare') {
    // Same woman, two moments: baseline vs change.
    woman(g, t, { x: 560, dur, set, style: o.style, expr: o.expr || 'neutral', s: 2.55, seed: 2 });
    woman(g, t, { x: 1360, dur, set, style: o.style2 || o.style, expr: o.expr2 || 'happy', s: 2.55, seed: 6 });
    arrow(g, t, 800, 520, 1120, 520, GREEN, 0.45);
    traitPill(g, t, o.pill || 'BASELINE', 560, 300, AMBER, 0.25);
    traitPill(g, t, o.pill2 || 'CHANGE', 1360, 300, GREEN, 0.5);
  } else if (type === 'presenter') {
    manStanding(g, t, { x: o.x || 620, dur, expr: o.expr2 || 'smile' });
    if (o.pill) traitPill(g, t, o.pill, 1250, 520, o.pillColor || GREEN, 0.35);
    if (o.cross) crossMark(g, t, 1250, 600, 54, 0.55);
    if (o.check) checkBadge(g, 1250, 600, 52, true);
  } else if (type === 'research') {
    researchPanel(g, t, { head: o.research.head, lines: o.research.lines, at: 0.08 });
    manStanding(g, t, { x: 1510, dur, expr: 'smile', look: [-0.8, 0] });
  } else if (type === 'card') {
    if (SOFA_SETS.has(set) || o.style === 7 || o.style === 5) sofa(g, 1360, GY - 110);
    woman(g, t, { x: 1360, dur, set, style: o.style, expr: o.expr || 'happy', s: 2.8 });
    styleCard(g, t, { n: o.card.n, title: o.card.title, sub: o.card.sub, at: 0.1 });
  } else if (type === 'dots') {
    manStanding(g, t, { x: 520, dur, expr: 'smile' });
    woman(g, t, { x: 1400, dur, set, style: o.style || 3, expr: 'happy' });
    styleDots(g, t, { filled: o.filled ?? 0, y: 292, at: 0.15 });
  } else if (type === 'disclaimer') {
    manStanding(g, t, { x: 960, dur, expr: 'neutral' });
    disclaimerPill(g, t, 0.15);
  } else if (type === 'subscribe') {
    manStanding(g, t, { x: 380, dur, expr: 'happy' });
    woman(g, t, { x: 1540, dur, set, style: o.style || 3, expr: 'happy' });
    subscribeCard(g, t, { at: 0.15 });
  } else if (type === 'comment') {
    manStanding(g, t, { x: 350, dur, expr: 'smile' });
    woman(g, t, { x: 1570, dur, set, style: o.style || 7, expr: 'happy' });
    commentCard(g, t, { str: o.comment || 'WHICH STYLE DO YOU NOTICE?', sub: 'TELL ME IN THE COMMENTS', y: 330, at: 0.12 });
  } else if (type === 'walk') {
    const wm = walkLocked(t, { x0: 430, stride: 52, stepDur: 0.5, facing: 1 });
    drawMan(g, t, { x: wm.x, y: GY, pose: breathe(wm.pose, t, 0.6, 4), expr: 'smile', look: [0.6, 0] });
    const ww = walkLocked(t, { x0: 760, stride: 52, stepDur: 0.5, facing: 1 });
    drawWoman(g, t, { x: ww.x, y: GY, pose: breathe(ww.pose, t, 0.6, 8), expr: 'happy', talk: talk(t, 3), look: [-0.4, 0] });
    if (o.bubble) speechBubble(g, t, { str: o.bubble, x: 1180, y: 320, at: 0.5 });
    styleDots(g, t, { filled: 7, y: 840, at: 0.2 });
  } else if (type === 'cluster') {
    woman(g, t, { x: 1180, dur, set, style: o.style || 2, expr: o.expr || 'smile', s: 2.85 });
    const items = o.items || ['GAZE', 'TORSO', 'DISTANCE', 'VOICE'];
    items.forEach((str, i) => traitPill(g, t, str, 430, 330 + i * 118, i % 2 ? AMBER : GREEN, 0.25 + i * 0.22));
  } else if (type === 'distance') {
    manSeated(g, t, { x: 520, dur, set, expr: 'smile' });
    woman(g, t, { x: 1400, dur, set, style: o.style || 3, expr: 'smile' });
    const k = ease.inOut(prog(t, 0.3, Math.max(1.2, dur - 0.3)));
    const x2 = 760 + k * 400;
    seg(g, [[700, GY - 44], [1220, GY - 44]], 5, 'rgba(255,255,255,0.55)');
    seg(g, [[760, GY - 44], [x2, GY - 44]], 8, GREEN);
    seg(g, [[760, GY - 78], [760, GY - 10]], 6, GREEN);
    seg(g, [[x2, GY - 78], [x2, GY - 10]], 6, GREEN);
    traitPill(g, t, o.pill || 'HER NORMAL DISTANCE', 960, 330, GREEN, 0.3);
  } else if (type === 'mirror') {
    // Natural mirroring: both lean the same way, gently.
    manSeated(g, t, { x: 650, dur, set, expr: 'smile', variant: 1 });
    woman(g, t, { x: 1270, dur, set, style: 4, expr: 'happy' });
    if (TABLE_SETS.has(set)) cafeTable(g, t, 960, 760);
    arrow(g, t, 760, 430, 900, 430, AMBER, 0.4);
    arrow(g, t, 1160, 430, 1020, 430, ROSE, 0.65);
    heart(g, 960, 350 + Math.sin(t * 2.4) * 7, 0.8, ROSE, 0.95);
  } else if (type === 'fidget') {
    woman(g, t, { x: 1120, dur, set, style: 6, expr: o.expr || 'nervous', s: 3.0 });
    // tapping foot marks + motion arcs
    for (let i = 0; i < 3; i++) {
      const a = 0.35 + 0.4 * Math.abs(Math.sin(t * 7 + i));
      g.strokeStyle = alpha(AMBER, a); g.lineWidth = 5;
      g.beginPath(); g.arc(930, GY - 36, 54 + i * 34, Math.PI * 1.15, Math.PI * 1.75); g.stroke();
    }
    if (o.pill) traitPill(g, t, o.pill, 520, 430, AMBER, 0.3);
  }
  label(g, t, o);
}
