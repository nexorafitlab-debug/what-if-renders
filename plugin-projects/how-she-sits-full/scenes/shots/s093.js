// s093 [style3] around you over time.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s093', { draw(g, t, info) { drawScene(g, t, info, {"set": "park", "style": 3, "expr": "smile", "variant": 0, "label": "OPENNESS OVER TIME", "type": "pair", "womanTalk": false, "manTalk": false}); } });
