// s140 [style5] could increase self-reported confidence compared with
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s140', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "happy", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "NO HORMONE MAGIC", "pillColor": "#3ddc84"}); } });
