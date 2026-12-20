// s165 [style6] while checking the door means the setting is not landing.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s165', { draw(g, t, info) { drawScene(g, t, info, {"set": "waiting", "style": 6, "expr": "smile", "variant": 0, "label": "THE CHAIR FEELS TEMPORARY", "labelColor": "#ff5252", "type": "pair", "womanTalk": false, "manTalk": false}); } });
