// s113 [style4] and a body that stays turned toward you after the
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s113', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 4, "expr": "smile", "variant": 1, "label": null, "type": "solo", "pill": "MAYBE SHE CANNOT HEAR", "pillColor": "#3ddc84"}); } });
