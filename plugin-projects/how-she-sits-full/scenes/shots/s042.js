// s042 [style1] in two thousand, found posture is judged through gender
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s042', { draw(g, t, info) { drawScene(g, t, info, {"set": "office", "style": 1, "expr": "smile", "variant": 2, "label": "SAME PERSON, MANY STATES", "labelColor": "#ffffff", "type": "pair", "womanTalk": false, "manTalk": true}); } });
