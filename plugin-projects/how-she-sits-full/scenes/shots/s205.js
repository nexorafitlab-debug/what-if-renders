// s205 [finale] normal, not inches. Mirroring can also appear
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s205', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smile", "variant": 1, "label": "NATURAL MIRRORING", "labelColor": "#3ddc84", "type": "mirror"}); } });
