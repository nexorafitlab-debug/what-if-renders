// s143 [style5] testosterone, cortisol, or a dominant personality.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s143', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 5, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ff5252", "type": "detail", "pill": "THIS CAN READ AS ASSURANCE", "pillColor": "#ff5252", "arrowToLegs": true}); } });
