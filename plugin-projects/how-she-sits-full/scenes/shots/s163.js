// s163 [style6] Context decides. On a first coffee, perching for two
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s163', { draw(g, t, info) { drawScene(g, t, info, {"set": "waiting", "style": 6, "expr": "smile", "variant": 1, "label": "CONTEXT DECIDES", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
