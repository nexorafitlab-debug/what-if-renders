// s021 [intro] in two thousand one, showed the same person behaves across a
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s021', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 2, "label": "SAME PERSON, MANY STATES", "labelColor": "#ffffff", "type": "pair", "womanTalk": false, "manTalk": true}); } });
