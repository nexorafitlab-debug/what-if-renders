// s181 [style7] playfulness, warmth, or the feeling of being at home.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s181', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 7, "expr": "happy", "variant": 2, "label": "EASE AFTER FORMALITY", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true, "heart": true}); } });
