// s055 [style2] The important part is not the crossed leg by itself.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s055', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 2, "expr": "smile", "variant": 1, "label": "ANGLED AWAY", "labelColor": "#ff5252", "type": "pair", "womanTalk": true, "manTalk": false}); } });
