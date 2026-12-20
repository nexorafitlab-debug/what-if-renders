// s032 [style1] or in a formal room, it can signal social awareness.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s032', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "smile", "variant": 1, "label": "SOCIAL AWARENESS", "labelColor": "#ffffff", "type": "pair", "womanTalk": true, "manTalk": false}); } });
