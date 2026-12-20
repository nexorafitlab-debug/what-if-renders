// s070 [style2] personal? Did she cross away after a question landed badly?
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s070', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 2, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ff9f43", "type": "detail", "pill": "SHE CROSSES AWAY", "pillColor": "#ff9f43", "arrowToLegs": true}); } });
