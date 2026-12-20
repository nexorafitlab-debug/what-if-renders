// s016 [intro] or psychological advice.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s016', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "smile", "variant": 0, "label": "EDUCATION, NOT ADVICE", "type": "disclaimer"}); } });
