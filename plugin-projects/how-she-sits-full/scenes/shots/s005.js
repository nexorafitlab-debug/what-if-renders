// s005 [intro] or read far too much into it.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s005', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 2, "expr": "smile", "variant": 1, "label": "IGNORE IT, OR OVERREAD IT", "type": "pair", "womanTalk": true, "manTalk": false}); } });
