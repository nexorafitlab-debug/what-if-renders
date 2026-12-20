// s230 [ending] The mature move is always the same:
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s230', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 7, "expr": "smile", "variant": 1, "label": "THE MATURE MOVE", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
