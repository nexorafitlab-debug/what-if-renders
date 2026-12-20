// s074 [style2] It is one line in a longer sentence.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s074', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 2, "expr": "smile", "variant": 2, "label": null, "labelColor": "#ffffff", "type": "detail", "pill": "ONE LINE, LONGER SENTENCE", "pillColor": "#ffffff", "arrowToLegs": true}); } });
