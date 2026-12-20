// s184 [style7] Clothing, flexibility, temperature, furniture,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s184', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 7, "expr": "smile", "variant": 2, "label": null, "type": "solo", "pill": "STYLE 7: TUCKED IN", "pillColor": "#3ddc84"}); } });
