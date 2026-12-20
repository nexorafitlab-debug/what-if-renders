// s013 [intro] and what else could explain it.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s013', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 0, "label": "WHAT ELSE COULD EXPLAIN IT?", "labelColor": "#ff9f43", "type": "pair", "womanTalk": false, "manTalk": false}); } });
