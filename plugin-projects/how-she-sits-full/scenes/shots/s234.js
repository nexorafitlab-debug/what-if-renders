// s234 [ending] and which one have you misread?
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s234', { draw(g, t, info) { drawScene(g, t, info, {"set": "street", "style": 7, "expr": "smile", "variant": 2, "label": "COMPARE THE BASELINE", "labelColor": "#ff5252", "type": "pair", "womanTalk": false, "manTalk": true}); } });
