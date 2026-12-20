// s220 [ending] So, can you determine her personality by how she sits?
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s220', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 7, "expr": "smile", "variant": 0, "label": "SEVEN STYLES, ONE RULE", "type": "dots", "womanTalk": false, "manTalk": false, "filled": 7, "labelColor": "#3ddc84"}); } });
