// s177 [style7] Some men call it childish.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s177', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 7, "expr": "smile", "variant": 1, "label": "NOT CHILDISH", "labelColor": "#ff5252", "type": "pair", "womanTalk": true, "manTalk": false}); } });
