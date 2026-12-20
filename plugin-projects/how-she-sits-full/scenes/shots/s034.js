// s034 [style1] the setting, or simply the picture she wants to present.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s034', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "smile", "variant": 0, "label": null, "type": "solo", "pill": "CULTURE + HABIT MATTER", "pillColor": "#3ddc84"}); } });
