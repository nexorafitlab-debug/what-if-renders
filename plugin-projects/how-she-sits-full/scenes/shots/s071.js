// s071 [style2] That movement tells you more than the pose she started with.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s071', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 2, "expr": "smile", "variant": 2, "label": "NOT A LOCKED DOOR", "type": "pair", "womanTalk": false, "manTalk": true}); } });
