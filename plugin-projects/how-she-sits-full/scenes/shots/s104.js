// s104 [style4] proximity, eye contact, and smiling,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s104', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 4, "expr": "smile", "variant": 1, "label": null, "type": "presenter", "pill": "ENGAGEMENT, NOT A CONFESSION", "pillColor": "#3ddc84"}); } });
