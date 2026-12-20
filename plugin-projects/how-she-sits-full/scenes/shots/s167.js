// s167 [style6] She may have a train, a child, a work message,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s167', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 6, "expr": "smile", "variant": 2, "label": "TRAIN, CHILD, WORK, HEADACHE", "labelColor": "#ff9f43", "type": "pair", "womanTalk": false, "manTalk": true}); } });
