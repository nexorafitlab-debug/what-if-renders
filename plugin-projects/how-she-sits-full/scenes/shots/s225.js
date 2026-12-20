// s225 [ending] Open and grounded may be ease.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s225', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "happy", "variant": 2, "label": "GROUNDED = EASE?", "labelColor": "#3ddc84", "type": "compare", "style2": 3, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
