// s162 [style6] or unsure whether she wants to stay.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s162', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 6, "expr": "smile", "variant": 0, "label": null, "type": "detail", "pill": "MAKE IT EASIER", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
