// s134 [style5] open displays made people appear more dominant
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s134', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "smile", "variant": 1, "label": "STYLE 5: LEANING BACK", "type": "pair", "womanTalk": true, "manTalk": false}); } });
