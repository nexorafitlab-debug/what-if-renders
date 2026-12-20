// s120 [style4] the signal can disappear because the comfort disappears.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s120', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 4, "expr": "smile", "variant": 2, "label": null, "labelColor": "#3ddc84", "type": "detail", "pill": "DISTANCE GETS SMALLER", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
