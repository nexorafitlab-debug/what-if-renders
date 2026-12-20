// s199 [finale] Then watch what changes when the topic changes.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s199', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 4, "expr": "smile", "variant": 1, "label": "WATCH THE TOPIC CHANGE", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
