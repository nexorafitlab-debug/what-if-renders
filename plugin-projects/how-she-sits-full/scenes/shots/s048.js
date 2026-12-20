// s048 [style1] the first pose was probably presentation.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s048', { draw(g, t, info) { drawScene(g, t, info, {"set": "office", "style": 1, "expr": "smile", "variant": 2, "label": "CONTAINED + NEAT", "type": "pair", "womanTalk": false, "manTalk": true}); } });
