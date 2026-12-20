// s232 [ending] ask when unsure, and believe her words over your
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s232', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 7, "expr": "smile", "variant": 0, "label": "BELIEVE HER WORDS", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": false}); } });
