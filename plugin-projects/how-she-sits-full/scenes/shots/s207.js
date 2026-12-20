// s207 [finale] in nineteen ninety-nine, described the chameleon
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s207', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smile", "variant": 0, "label": "NATURAL MIRRORING", "type": "mirror", "labelColor": "#3ddc84"}); } });
