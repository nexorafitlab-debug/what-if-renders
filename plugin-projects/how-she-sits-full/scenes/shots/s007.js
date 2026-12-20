// s007 [intro] sits? Not from one pose.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s007', { draw(g, t, info) { drawScene(g, t, info, {"set": "park", "style": 5, "expr": "smile", "variant": 0, "label": null, "labelColor": "#ff5252", "type": "solo", "pill": "CLUES, NOT A VERDICT", "pillColor": "#ff5252"}); } });
