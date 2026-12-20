// s227 [ending] Leaning back may be assurance or rest.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s227', { draw(g, t, info) { drawScene(g, t, info, {"set": "living", "style": 5, "expr": "sleepy", "variant": 1, "label": null, "labelColor": "#ffffff", "type": "presenter", "pill": "LEANING BACK = ASSURANCE?", "pillColor": "#ffffff"}); } });
