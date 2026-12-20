// s091 [style3] She may sit this way with everyone.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s091', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 3, "expr": "smile", "variant": 1, "label": null, "type": "solo", "pill": "A NARROW STUDY, NOT A LAW", "pillColor": "#3ddc84"}); } });
