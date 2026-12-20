// s114 [style4] funny part ends, it can signal engagement.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s114', { draw(g, t, info) { drawScene(g, t, info, {"set": "rooftop", "style": 4, "expr": "smile", "variant": 2, "label": null, "labelColor": "#3ddc84", "type": "presenter", "pill": "ENGAGEMENT, NOT A CONFESSION", "pillColor": "#3ddc84"}); } });
