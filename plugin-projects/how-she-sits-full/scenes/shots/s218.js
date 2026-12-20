// s218 [finale] relaxed to tight, angled away to turned in,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s218', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 1, "expr": "nervous", "variant": 2, "label": null, "type": "detail", "pill": "DISTANCE VARIES BY CULTURE", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
