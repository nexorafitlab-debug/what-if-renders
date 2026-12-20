// s090 [style3] but grounded does not always mean interested in you.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s090', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "sleepy", "variant": 0, "label": "NOT ALWAYS ABOUT YOU", "labelColor": "#ff5252", "type": "compare", "style2": 3, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
