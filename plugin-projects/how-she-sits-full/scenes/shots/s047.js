// s047 [style1] If her shoulders drop and she turns toward you,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s047', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smile", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "detail", "pill": "SHOULDERS DROP?", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
