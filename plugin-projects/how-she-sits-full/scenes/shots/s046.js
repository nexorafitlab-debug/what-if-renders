// s046 [style1] after she relaxes.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s046', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "smile", "variant": 0, "label": "POSTURE IS TRAINED", "type": "pair", "womanTalk": false, "manTalk": false}); } });
