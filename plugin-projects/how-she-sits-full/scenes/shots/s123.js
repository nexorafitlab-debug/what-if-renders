// s123 [style4] Returning is often more informative than arriving.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s123', { draw(g, t, info) { drawScene(g, t, info, {"set": "kitchen", "style": 4, "expr": "smile", "variant": 2, "label": null, "type": "solo", "pill": "TOGETHER IS THE KEY WORD", "pillColor": "#3ddc84"}); } });
