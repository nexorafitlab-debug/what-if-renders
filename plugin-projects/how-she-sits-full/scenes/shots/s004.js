// s004 [intro] Perched on the edge. Most men ignore it...
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s004', { draw(g, t, info) { drawScene(g, t, info, {"set": "street", "style": 6, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff9f43", "type": "detail", "pill": "PERCHED ON THE EDGE", "pillColor": "#ff9f43", "arrowToLegs": true}); } });
