// s041 [style1] same posture. Vrugt and Luyerink,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s041', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 1, "label": "WHAT THE RESEARCH SAYS", "type": "research", "research": {"head": "Vrugt & Luyerink, 2000", "lines": ["Posture judged through", "gender stereotypes", "Room, clothes, culture"]}, "labelColor": "#3ddc84"}); } });
