// s040 [style1] taught to take up less space can produce the exact
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s040', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "smile", "variant": 0, "label": "TAUGHT TO TAKE LESS SPACE", "labelColor": "#ff9f43", "type": "pair", "womanTalk": false, "manTalk": false}); } });
