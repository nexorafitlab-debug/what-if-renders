// s157 [style6] toward the exit, the clock, or the next obligation.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s157', { draw(g, t, info) { drawScene(g, t, info, {"set": "waiting", "style": 6, "expr": "smile", "variant": 1, "label": "TOWARD THE EXIT?", "labelColor": "#ff9f43", "type": "pair", "womanTalk": true, "manTalk": false}); } });
