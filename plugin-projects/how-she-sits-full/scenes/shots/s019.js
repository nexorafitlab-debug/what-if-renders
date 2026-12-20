// s019 [intro] found that short samples of expressive behavior predicted some
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s019', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "smile", "variant": 0, "label": "NOT FROM ONE POSE", "type": "pair", "womanTalk": false, "manTalk": false}); } });
