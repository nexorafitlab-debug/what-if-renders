// s127 [style5] She looks like the chair belongs to her.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s127', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 5, "expr": "smile", "variant": 0, "label": null, "labelColor": "#3ddc84", "type": "detail", "pill": "THE CHAIR BELONGS TO HER", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
