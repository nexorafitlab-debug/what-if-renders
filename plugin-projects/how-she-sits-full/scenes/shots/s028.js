// s028 [style1] Style one: knees together, ankles crossed
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s028', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 1, "expr": "smile", "variant": 0, "label": "STYLE 1 OF 7", "labelColor": "#3ddc84", "type": "card", "card": {"n": 1, "title": "KNEES TOGETHER", "sub": "ankles crossed or tucked"}}); } });
