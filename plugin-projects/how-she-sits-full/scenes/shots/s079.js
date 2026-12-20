// s079 [style3] She is not shrinking into the chair, and she is not performing
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s079', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 3, "expr": "smile", "variant": 1, "label": "COMFORTABLE WITH HERSELF", "labelColor": "#ff5252", "type": "pair", "womanTalk": true, "manTalk": false}); } });
