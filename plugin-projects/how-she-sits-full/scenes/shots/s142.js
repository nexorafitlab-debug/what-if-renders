// s142 [style5] But no hormone magic: posture does not prove
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s142', { draw(g, t, info) { drawScene(g, t, info, {"set": "lounge", "style": 5, "expr": "smile", "variant": 0, "label": "NO HORMONE MAGIC", "labelColor": "#ff5252", "type": "pair", "womanTalk": false, "manTalk": false}); } });
