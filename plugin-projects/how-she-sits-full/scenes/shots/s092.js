// s092 [style3] The clue becomes stronger when openness increases
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s092', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "happy", "variant": 2, "label": null, "labelColor": "#3ddc84", "type": "presenter", "pill": "NOT ALWAYS ABOUT YOU", "pillColor": "#3ddc84"}); } });
