// s228 [ending] Perched may be readiness or discomfort.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s228', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 6, "expr": "smile", "variant": 2, "label": "PERCHED = READINESS?", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true}); } });
