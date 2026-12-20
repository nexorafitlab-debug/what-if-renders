// s144 [style5] She may be tired, sore, warm,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s144', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 5, "expr": "happy", "variant": 2, "label": "TIRED, SORE, OR TRUSTING", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true, "heart": true}); } });
