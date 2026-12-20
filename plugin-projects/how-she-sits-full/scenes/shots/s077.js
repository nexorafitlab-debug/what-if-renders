// s077 [style3] Arms unguarded. Bag down instead of held like a shield.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s077', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 2, "label": "NOT A SHIELD", "labelColor": "#3ddc84", "type": "detail", "pill": "BAG DOWN"}); } });
