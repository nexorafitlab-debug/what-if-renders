// s173 [style7] legs tucked under, or curled sideways on the sofa.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s173', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 7, "expr": "smile", "variant": 0, "label": "STYLE 7: TUCKED IN", "type": "pair", "womanTalk": false, "manTalk": false}); } });
