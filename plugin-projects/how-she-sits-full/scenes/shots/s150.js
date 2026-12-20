// s150 [style5] relaxed hands, and conversation that keeps inviting you
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s150', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 5, "expr": "smile", "variant": 2, "label": null, "type": "solo", "pill": "NO HORMONE MAGIC", "pillColor": "#3ddc84"}); } });
