// s193 [style7] The question is whether she is curling toward the conversation
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s193', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 7, "expr": "smile", "variant": 2, "label": "TOWARD OR AWAY?", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true}); } });
