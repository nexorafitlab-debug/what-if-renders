// s062 [style2] she may be less available in that moment.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s062', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 2, "expr": "smile", "variant": 2, "label": null, "labelColor": "#ff9f43", "type": "solo", "pill": "LESS AVAILABLE RIGHT NOW", "pillColor": "#ff9f43"}); } });
