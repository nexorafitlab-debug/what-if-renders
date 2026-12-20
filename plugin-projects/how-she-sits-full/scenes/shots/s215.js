// s215 [finale] discomfort, caffeine, pain, or a simple need to
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s215', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "nervous", "variant": 2, "label": "THE REAL TELL: CHANGE", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true}); } });
