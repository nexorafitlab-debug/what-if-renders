// s136 [style5] were associated with greater romantic desirability.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s136', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "smile", "variant": 0, "label": "THIS CAN READ AS ASSURANCE", "type": "pair", "womanTalk": false, "manTalk": false}); } });
