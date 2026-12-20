// s195 [finale] Now here is the real tell, and it is not a style.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s195', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 6, "expr": "smile", "variant": 0, "label": "THE REAL TELL: CHANGE", "labelColor": "#3ddc84", "type": "compare", "style2": 3, "pill": "BEFORE", "pill2": "AFTER"}); } });
