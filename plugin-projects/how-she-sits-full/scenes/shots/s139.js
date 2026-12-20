// s139 [style5] and found expansive or upright postures
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s139', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 5, "expr": "smile", "variant": 0, "label": "CONFIDENCE, WITH CAUTION", "type": "compare", "style2": 5, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
