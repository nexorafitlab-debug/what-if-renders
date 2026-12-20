// s030 [style1] She looks contained, neat, and aware of how she is presenting
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s030', { draw(g, t, info) { drawScene(g, t, info, {"set": "office", "style": 1, "expr": "smile", "variant": 2, "label": "CONTAINED + NEAT", "labelColor": "#ffffff", "type": "pair", "womanTalk": false, "manTalk": true}); } });
