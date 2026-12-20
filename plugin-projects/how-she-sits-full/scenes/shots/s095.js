// s095 [style3] and less guessing, subscribe and stay with us.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s095', { draw(g, t, info) { drawScene(g, t, info, {"set": "cafe", "style": 3, "expr": "smile", "variant": 2, "label": "SUBSCRIBE + STAY WITH US", "type": "subscribe", "labelColor": "#3ddc84"}); } });
