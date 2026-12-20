// s029 [style1] or tucked. This is the polished seat.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s029', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smug", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "THE POLISHED SEAT", "pillColor": "#3ddc84"}); } });
