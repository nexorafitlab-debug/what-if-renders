// s158 [style6] This can signal alertness.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s158', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 6, "expr": "surprised", "variant": 2, "label": "ALERT OR UNSETTLED", "labelColor": "#ff9f43", "type": "compare", "style2": 6, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
