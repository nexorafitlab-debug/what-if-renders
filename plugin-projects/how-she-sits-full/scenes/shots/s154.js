// s154 [style6] She sits like the chair is temporary.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s154', { draw(g, t, info) { drawScene(g, t, info, {"set": "train", "style": 6, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ff9f43", "type": "solo", "pill": "THE CHAIR FEELS TEMPORARY", "pillColor": "#ff9f43"}); } });
