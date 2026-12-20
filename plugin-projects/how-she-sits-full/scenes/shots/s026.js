// s026 [intro] clothing, and moment. Keep that rule in mind,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s026', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "smile", "variant": 1, "label": "PATTERNS BEAT ONE POSE", "type": "compare", "style2": 3, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
