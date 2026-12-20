// s072 [style2] A poised woman is not automatically distant,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s072', { draw(g, t, info) { drawScene(g, t, info, {"set": "library", "style": 2, "expr": "smug", "variant": 0, "label": null, "labelColor": "#ff5252", "type": "solo", "pill": "ONE LINE, LONGER SENTENCE", "pillColor": "#ff5252"}); } });
