// s098 [style4] Her elbows come toward the table.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s098', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 4, "expr": "smile", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "LEANING IN", "pillColor": "#3ddc84"}); } });
