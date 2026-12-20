// s043 [style1] stereotypes. It is trained by room,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s043', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 0, "label": "TRAINED BY ROOM + CULTURE", "labelColor": "#ffffff", "type": "compare", "style2": 1, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
