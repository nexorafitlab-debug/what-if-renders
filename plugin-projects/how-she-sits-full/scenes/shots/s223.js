// s223 [ending] a chair. Knees together may be polish.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s223', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ffffff", "type": "detail", "pill": "KNEES TOGETHER", "pillColor": "#ffffff", "arrowToLegs": true}); } });
