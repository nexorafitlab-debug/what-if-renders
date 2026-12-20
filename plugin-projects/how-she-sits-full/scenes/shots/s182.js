// s182 [style7] She is not presenting herself to a room anymore.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s182', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 7, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff5252", "type": "detail", "pill": "SMALLER IS NOT WEAKER", "pillColor": "#ff5252", "arrowToLegs": true}); } });
