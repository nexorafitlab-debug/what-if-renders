// s060 [style2] If she angles away, checks the room,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s060', { draw(g, t, info) { drawScene(g, t, info, {"set": "library", "style": 2, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff9f43", "type": "detail", "pill": "ANGLED AWAY", "pillColor": "#ff9f43", "arrowToLegs": true}); } });
