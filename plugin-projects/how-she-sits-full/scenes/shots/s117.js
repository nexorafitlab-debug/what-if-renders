// s117 [style4] Listen better. Then give her room to choose the
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s117', { draw(g, t, info) { drawScene(g, t, info, {"set": "kitchen", "style": 4, "expr": "smile", "variant": 2, "label": "DISTANCE GETS SMALLER", "type": "pair", "womanTalk": false, "manTalk": true}); } });
