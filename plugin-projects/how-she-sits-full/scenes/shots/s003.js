// s003 [intro] Knees together. Leaning in.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s003', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 4, "expr": "smile", "variant": 2, "label": "KNEES TOGETHER", "labelColor": "#ffffff", "type": "pair", "womanTalk": false, "manTalk": true}); } });
