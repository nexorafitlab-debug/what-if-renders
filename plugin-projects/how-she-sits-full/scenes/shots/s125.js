// s125 [style5] One arm along the sofa.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s125', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 5, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ffffff", "type": "solo", "pill": "ONE ARM ALONG THE SOFA", "pillColor": "#ffffff"}); } });
