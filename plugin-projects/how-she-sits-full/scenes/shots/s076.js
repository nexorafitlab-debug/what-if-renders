// s076 [style3] Feet flat. Knees in a natural position.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s076', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "FEET FLAT, ARMS OPEN", "pillColor": "#3ddc84"}); } });
