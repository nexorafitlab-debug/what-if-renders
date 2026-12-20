// s053 [style2] One leg over the other, torso turned slightly,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s053', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 2, "expr": "smile", "variant": 2, "label": "READ THE WHOLE ANGLE", "type": "pair", "womanTalk": false, "manTalk": true}); } });
