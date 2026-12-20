// s208 [finale] effect: people often match posture and mannerisms without
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s208', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 1, "expr": "smile", "variant": 1, "label": null, "type": "detail", "pill": "DISTANCE VARIES BY CULTURE", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
