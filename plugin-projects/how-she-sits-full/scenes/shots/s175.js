// s175 [style7] She pulls her feet up, turns sideways,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s175', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 7, "expr": "smile", "variant": 2, "label": "FEET UP, TURNED SIDEWAYS", "type": "pair", "womanTalk": false, "manTalk": true}); } });
