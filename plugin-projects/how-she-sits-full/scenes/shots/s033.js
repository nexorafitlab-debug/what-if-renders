// s033 [style1] She may be thinking about manners, clothing,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s033', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 2, "label": "MANNERS + CLOTHING + SETTING", "labelColor": "#ffffff", "type": "compare", "style2": 1, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
