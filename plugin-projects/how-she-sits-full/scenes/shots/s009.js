// s009 [intro] But her sitting style can offer clues about
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s009', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 7, "expr": "smile", "variant": 2, "label": "STAY FOR STYLE SEVEN", "type": "pair", "womanTalk": false, "manTalk": true}); } });
