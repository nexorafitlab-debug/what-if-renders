// s023 [intro] Patterns beat one pose.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s023', { draw(g, t, info) { drawScene(g, t, info, {"set": "park", "style": 3, "expr": "smile", "variant": 1, "label": "PATTERNS BEAT ONE POSE", "labelColor": "#3ddc84", "type": "pair", "womanTalk": true, "manTalk": false}); } });
