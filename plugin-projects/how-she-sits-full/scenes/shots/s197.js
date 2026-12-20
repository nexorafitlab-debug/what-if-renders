// s197 [finale] with friends, at work, when she is tired,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s197', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "sleepy", "variant": 2, "label": "STRANGERS, FRIENDS, WORK", "type": "pair", "womanTalk": false, "manTalk": true}); } });
