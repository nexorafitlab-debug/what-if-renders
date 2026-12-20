// s099 [style4] Her shoulders turn. Her face gets closer
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s099', { draw(g, t, info) { drawScene(g, t, info, {"set": "kitchen", "style": 4, "expr": "smile", "variant": 2, "label": "A CLEAR MOMENTARY SIGNAL", "type": "pair", "womanTalk": false, "manTalk": true}); } });
