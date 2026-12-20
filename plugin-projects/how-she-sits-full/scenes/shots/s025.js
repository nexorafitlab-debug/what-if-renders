// s025 [intro] and it changes with temperature, chair,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s025', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 0, "label": "TEMPERATURE + CHAIR + CLOTHES", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": false}); } });
