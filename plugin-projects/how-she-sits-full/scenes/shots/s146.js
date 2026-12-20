// s146 [style5] Taking space can be confidence.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s146', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "smug", "variant": 1, "label": "THIS CAN READ AS ASSURANCE", "type": "pair", "womanTalk": true, "manTalk": false}); } });
