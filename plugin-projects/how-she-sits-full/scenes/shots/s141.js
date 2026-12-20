// s141 [style5] contractive or slumped postures.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s141', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 5, "expr": "smile", "variant": 2, "label": null, "type": "presenter", "pill": "TIRED, SORE, OR TRUSTING", "pillColor": "#3ddc84"}); } });
