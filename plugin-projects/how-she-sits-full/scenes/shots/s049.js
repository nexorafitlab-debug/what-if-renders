// s049 [style1] If she stays tight, respect the pace and make the space
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s049', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 1, "expr": "nervous", "variant": 0, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "RESPECT THE PACE", "pillColor": "#3ddc84"}); } });
