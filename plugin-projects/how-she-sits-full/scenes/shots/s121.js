// s121 [style4] Watch whether she returns to the lean after looking away,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s121', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 4, "expr": "smile", "variant": 0, "label": "RETURNING MATTERS", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": false}); } });
