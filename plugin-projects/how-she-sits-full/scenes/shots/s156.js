// s156 [style6] Weight forward, but not toward you...
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s156', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 6, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff5252", "type": "detail", "pill": "ALERT OR UNSETTLED", "pillColor": "#ff5252", "arrowToLegs": true}); } });
