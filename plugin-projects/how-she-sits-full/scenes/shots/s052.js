// s052 [style2] This often looks poised.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s052', { draw(g, t, info) { drawScene(g, t, info, {"set": "gallery", "style": 2, "expr": "smug", "variant": 1, "label": null, "labelColor": "#ffffff", "type": "solo", "pill": "POISED + SELECTIVE", "pillColor": "#ffffff"}); } });
