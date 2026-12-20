// s001 [intro] She sits down across from you, adjusts her coat,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s001', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smile", "variant": 0, "label": "BEFORE SHE SAYS HELLO", "type": "pair", "womanTalk": false, "manTalk": false}); } });
