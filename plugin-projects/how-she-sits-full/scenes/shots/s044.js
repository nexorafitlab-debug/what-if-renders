// s044 [style1] clothes, and culture, not proved by biology.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s044', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ff5252", "type": "solo", "pill": "CLOTHES CAN EXPLAIN IT", "pillColor": "#ff5252"}); } });
