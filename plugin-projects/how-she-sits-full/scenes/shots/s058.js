// s058 [style2] face, and conversation keep turning toward you,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s058', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 2, "expr": "smile", "variant": 1, "label": null, "type": "presenter", "pill": "READ THE CLUSTER", "pillColor": "#3ddc84"}); } });
