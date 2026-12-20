// s069 [style2] Did she uncross and turn toward you when the topic became
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s069', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 2, "expr": "smile", "variant": 0, "label": "SHE TURNS TOWARD YOU", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": false}); } });
