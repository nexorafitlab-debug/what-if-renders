// s101 [style4] signals, because she is reducing distance instead of protecting
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s101', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 4, "expr": "smile", "variant": 1, "label": "DISTANCE GETS SMALLER", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
