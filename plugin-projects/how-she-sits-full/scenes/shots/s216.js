// s216 [finale] move. It is not a diagnosis.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s216', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 1, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff5252", "type": "solo", "pill": "NOT A DIAGNOSIS", "pillColor": "#ff5252"}); } });
