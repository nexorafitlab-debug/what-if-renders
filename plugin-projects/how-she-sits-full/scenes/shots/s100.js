// s100 [style4] when you speak. This is one of the clearest momentary
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s100', { draw(g, t, info) { drawScene(g, t, info, {"set": "library", "style": 4, "expr": "sleepy", "variant": 0, "label": null, "type": "detail", "pill": "LEAN + EYE CONTACT + SMILE", "pillColor": "#3ddc84", "arrowToLegs": true}); } });
