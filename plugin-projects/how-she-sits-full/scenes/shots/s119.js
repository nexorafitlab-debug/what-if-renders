// s119 [style4] If you chase every inch she gives,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s119', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 4, "expr": "smile", "variant": 1, "label": "DO NOT CHASE EVERY INCH", "labelColor": "#ff5252", "type": "pair", "womanTalk": true, "manTalk": false}); } });
