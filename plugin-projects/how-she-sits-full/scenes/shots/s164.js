// s164 [style6] minutes means little. Perching for forty minutes
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s164', { draw(g, t, info) { drawScene(g, t, info, {"set": "street", "style": 6, "expr": "smile", "variant": 2, "label": null, "labelColor": "#ff9f43", "type": "solo", "pill": "FORTY MINUTES IS A CLUE", "pillColor": "#ff9f43"}); } });
