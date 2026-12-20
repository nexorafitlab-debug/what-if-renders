// s145 [style5] or simply trust the room.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s145', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 5, "expr": "smile", "variant": 0, "label": null, "type": "solo", "pill": "THE CHAIR BELONGS TO HER", "pillColor": "#3ddc84"}); } });
