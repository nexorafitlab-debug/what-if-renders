// s166 [style6] But do not make it personal too quickly.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s166', { draw(g, t, info) { drawScene(g, t, info, {"set": "train", "style": 6, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ff5252", "type": "detail", "pill": "DO NOT MAKE IT PERSONAL", "pillColor": "#ff5252", "arrowToLegs": true}); } });
