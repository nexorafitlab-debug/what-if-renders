// s083 [style3] Open posture also changes how people receive us.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s083', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 3, "expr": "smile", "variant": 2, "label": "OPEN READS WARMER", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": true}); } });
