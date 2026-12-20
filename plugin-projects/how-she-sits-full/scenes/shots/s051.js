// s051 [style2] legs crossed at the knee, with her body angled.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s051', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 2, "expr": "smile", "variant": 0, "label": "STYLE 2: CROSSED + ANGLED", "type": "pair", "womanTalk": false, "manTalk": false}); } });
