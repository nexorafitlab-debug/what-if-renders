// s188 [style7] Do not treat smaller as weaker.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s188', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 7, "expr": "smile", "variant": 0, "label": "SMALLER IS NOT WEAKER", "labelColor": "#ff5252", "type": "compare", "style2": 7, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
