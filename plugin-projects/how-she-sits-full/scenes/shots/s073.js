// s073 [style2] and a crossed leg is not a locked door.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s073', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 2, "expr": "smile", "variant": 1, "label": "NOT A LOCKED DOOR", "labelColor": "#ff5252", "type": "pair", "womanTalk": true, "manTalk": false}); } });
