// s110 [style4] interesting story. She may be excited by the topic,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s110', { draw(g, t, info) { drawScene(g, t, info, {"set": "dinner", "style": 4, "expr": "sleepy", "variant": 1, "label": null, "labelColor": "#ff9f43", "type": "detail", "pill": "TOPIC, NOT ONLY YOU", "pillColor": "#ff9f43", "arrowToLegs": true}); } });
