// s002 [intro] and crosses her ankles before she even says hello.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s002', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 1, "expr": "smile", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "ANKLES CROSSED", "pillColor": "#3ddc84"}); } });
