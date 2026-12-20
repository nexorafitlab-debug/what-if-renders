// s108 [style4] is not a confession. She may be trying to hear you
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s108', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 4, "expr": "smile", "variant": 2, "label": null, "labelColor": "#ff5252", "type": "solo", "pill": "MAYBE SHE CANNOT HEAR", "pillColor": "#ff5252"}); } });
