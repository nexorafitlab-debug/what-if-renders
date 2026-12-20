// s122 [style4] laughing, or taking a sip.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s122', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 4, "expr": "happy", "variant": 1, "label": "LEAN + EYE CONTACT + SMILE", "type": "compare", "style2": 4, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
