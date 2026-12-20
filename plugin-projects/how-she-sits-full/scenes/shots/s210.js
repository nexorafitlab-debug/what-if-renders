// s210 [finale] smoother. Do not copy her like a trick.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s210', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smile", "variant": 0, "label": "NATURAL MIRRORING", "labelColor": "#3ddc84", "type": "mirror"}); } });
