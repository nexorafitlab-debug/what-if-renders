// s130 [style5] or comfortable enough not to perform smallness.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s130', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "happy", "variant": 0, "label": null, "labelColor": "#ff5252", "type": "solo", "pill": "NOT PERFORMING SMALLNESS", "pillColor": "#ff5252"}); } });
