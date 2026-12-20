// s006 [intro] So can you determine a woman's personality by how she
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s006', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "smile", "variant": 2, "label": "NOT FROM ONE POSE", "type": "compare", "style2": 3, "pill": "ONE MOMENT", "pill2": "ANOTHER MOMENT"}); } });
