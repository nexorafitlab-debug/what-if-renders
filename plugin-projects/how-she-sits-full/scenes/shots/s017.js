// s017 [intro] Brief behavior can carry real clues.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s017', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 1, "label": null, "labelColor": "#3ddc84", "type": "solo", "pill": "BRIEF CLUES ARE REAL", "pillColor": "#3ddc84"}); } });
