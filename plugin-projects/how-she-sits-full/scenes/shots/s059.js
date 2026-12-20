// s059 [style2] she may be giving you focused attention.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s059', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 2, "expr": "smile", "variant": 2, "label": "FOCUSED ATTENTION", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true}); } });
