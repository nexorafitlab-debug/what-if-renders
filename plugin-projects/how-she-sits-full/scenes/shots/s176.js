// s176 [style7] hugs a cushion, and becomes smaller in the corner of the couch.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s176', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 7, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ffffff", "type": "detail", "pill": "FEET UP, CUSHION HUGGED", "pillColor": "#ffffff", "arrowToLegs": true}); } });
