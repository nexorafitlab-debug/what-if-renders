// s126 [style5] Legs relaxed. Chest open.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s126', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 5, "expr": "smile", "variant": 2, "label": "THIS CAN READ AS ASSURANCE", "type": "pair", "womanTalk": false, "manTalk": true}); } });
