// s038 [style1] a narrow chair, cold air,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s038', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "nervous", "variant": 1, "label": "NARROW CHAIR, COLD AIR", "labelColor": "#ff9f43", "type": "pair", "womanTalk": true, "manTalk": false}); } });
