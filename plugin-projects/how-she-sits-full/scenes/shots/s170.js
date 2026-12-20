// s170 [style6] a better seat, or leaving soon.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s170', { draw(g, t, info) { drawScene(g, t, info, {"set": "street", "style": 6, "expr": "smile", "variant": 2, "label": null, "type": "presenter", "pill": "CONTEXT DECIDES", "pillColor": "#3ddc84"}); } });
