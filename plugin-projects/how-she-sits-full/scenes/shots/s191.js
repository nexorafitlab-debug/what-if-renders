// s191 [style7] A curled body with warm eye contact is not
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s191', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 7, "expr": "happy", "variant": 0, "label": "CURLED, BUT WARM", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": false, "heart": true}); } });
