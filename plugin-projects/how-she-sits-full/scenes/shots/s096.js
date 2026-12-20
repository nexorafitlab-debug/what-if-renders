// s096 [style3] We are only halfway through the chair.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s096', { draw(g, t, info) { drawScene(g, t, info, {"set": "kitchen", "style": 3, "expr": "smile", "variant": 0, "label": null, "type": "solo", "pill": "FEET FLAT, ARMS OPEN", "pillColor": "#3ddc84"}); } });
