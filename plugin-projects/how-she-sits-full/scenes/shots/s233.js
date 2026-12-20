// s233 [ending] interpretation. Which sitting style do you notice most,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s233', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 7, "expr": "smile", "variant": 1, "label": "YOUR TURN", "type": "comment", "labelColor": "#3ddc84", "comment": "WHICH STYLE DO YOU NOTICE?"}); } });
