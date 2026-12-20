// s035 [style1] Some men misread this as shy.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s035', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "nervous", "variant": 1, "label": null, "labelColor": "#ff5252", "type": "presenter", "pill": "NOT AUTOMATICALLY SHY", "pillColor": "#ff5252"}); } });
