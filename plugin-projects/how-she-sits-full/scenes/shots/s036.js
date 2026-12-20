// s036 [style1] Others misread it as cold.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s036', { draw(g, t, info) { drawScene(g, t, info, {"set": "office", "style": 1, "expr": "nervous", "variant": 2, "label": "NOT AUTOMATICALLY COLD", "labelColor": "#ff5252", "type": "pair", "womanTalk": false, "manTalk": true}); } });
