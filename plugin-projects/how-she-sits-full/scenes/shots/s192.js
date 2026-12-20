// s192 [style7] a closed person. It may be a comfortable one.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s192', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 7, "expr": "happy", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "detail", "pill": "EASE AFTER FORMALITY", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
