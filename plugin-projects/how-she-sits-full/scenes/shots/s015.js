// s015 [intro] This is education only, not medical
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s015', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "smile", "variant": 2, "label": "EDUCATION, NOT ADVICE", "labelColor": "#ff5252", "type": "disclaimer"}); } });
