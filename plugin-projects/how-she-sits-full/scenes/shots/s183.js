// s183 [style7] She is choosing softness.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s183', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 7, "expr": "happy", "variant": 1, "label": "CHOOSING SOFTNESS", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false, "heart": true}); } });
