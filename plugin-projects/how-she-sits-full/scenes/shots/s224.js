// s224 [ending] Crossed and angled may be poise.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s224', { draw(g, t, info) { drawScene(g, t, info, {"set": "street", "style": 2, "expr": "smile", "variant": 1, "label": "CROSSED = POISE?", "labelColor": "#ffffff", "type": "pair", "womanTalk": true, "manTalk": false}); } });
