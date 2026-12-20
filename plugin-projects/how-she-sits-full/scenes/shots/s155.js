// s155 [style6] Feet ready. Bag still on her shoulder.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s155', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 6, "expr": "surprised", "variant": 2, "label": "FEET READY, BAG ON", "labelColor": "#ff9f43", "type": "pair", "womanTalk": false, "manTalk": true}); } });
