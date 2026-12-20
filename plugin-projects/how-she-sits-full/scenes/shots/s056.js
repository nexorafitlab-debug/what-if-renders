// s056 [style2] It is the angle of the whole body.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s056', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 2, "expr": "smile", "variant": 2, "label": "READ THE WHOLE ANGLE", "labelColor": "#3ddc84", "type": "compare", "style2": 2, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
