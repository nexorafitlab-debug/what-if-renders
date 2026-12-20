// s217 [finale] Transitions matter more than isolated frames:
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s217', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 1, "label": "TRANSITIONS TELL THE STORY", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
