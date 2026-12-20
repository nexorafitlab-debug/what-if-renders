// s011 [intro] attention, and the state she is in right now.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s011', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 2, "expr": "smile", "variant": 1, "label": "HER STATE RIGHT NOW", "labelColor": "#ffffff", "type": "pair", "womanTalk": true, "manTalk": false}); } });
