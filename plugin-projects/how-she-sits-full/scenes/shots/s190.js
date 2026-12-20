// s190 [style7] and attention stay open while her legs tuck in.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s190', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 7, "expr": "smile", "variant": 2, "label": null, "type": "presenter", "pill": "CHOOSING SOFTNESS", "pillColor": "#3ddc84"}); } });
