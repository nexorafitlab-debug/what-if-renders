// s065 [style2] in a shoe. Chair angle and comfort explain most
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s065', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 2, "expr": "smile", "variant": 2, "label": "CHAIR ANGLE + COMFORT", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true}); } });
