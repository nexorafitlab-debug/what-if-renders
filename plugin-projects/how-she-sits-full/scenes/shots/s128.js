// s128 [style5] This can read as assurance.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s128', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "smug", "variant": 1, "label": "THIS CAN READ AS ASSURANCE", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
