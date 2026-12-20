// s085 [style3] found that an open body position produced more
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s085', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 3, "expr": "smile", "variant": 1, "label": "STYLE 3: OPEN + GROUNDED", "type": "pair", "womanTalk": true, "manTalk": false}); } });
