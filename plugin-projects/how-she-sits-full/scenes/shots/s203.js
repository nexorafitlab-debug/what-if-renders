// s203 [finale] preferred distance varied by relationship, age,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s203', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 6, "expr": "smile", "variant": 2, "label": "DISTANCE VARIES", "type": "distance", "pill": "HER NORMAL DISTANCE", "labelColor": "#3ddc84"}); } });
