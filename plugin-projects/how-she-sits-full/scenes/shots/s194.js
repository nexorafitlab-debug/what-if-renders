// s194 [style7] or away from it.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s194', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 7, "expr": "smile", "variant": 0, "label": null, "type": "solo", "pill": "FEET UP, TURNED SIDEWAYS", "pillColor": "#3ddc84"}); } });
