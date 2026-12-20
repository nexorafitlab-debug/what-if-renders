// s037 [style1] Slow down. A skirt, a dress,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s037', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 1, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff9f43", "type": "detail", "pill": "CLOTHES CAN EXPLAIN IT", "pillColor": "#ff9f43", "arrowToLegs": true}); } });
