// s198 [finale] and when she is with you? That is her baseline.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s198', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 0, "label": "KNOW HER BASELINE", "labelColor": "#3ddc84", "type": "compare", "style2": 4, "pill": "HER BASELINE", "pill2": "WITH YOU"}); } });
