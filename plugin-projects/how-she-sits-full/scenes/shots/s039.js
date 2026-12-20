// s039 [style1] culture, family habit, or years of being
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s039', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 1, "expr": "smile", "variant": 2, "label": null, "labelColor": "#ffffff", "type": "solo", "pill": "CULTURE + FAMILY HABIT", "pillColor": "#ffffff"}); } });
