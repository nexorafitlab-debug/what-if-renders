// s236 [ending] Next, five things her voice does when she likes you.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s236', { draw(g, t, info) { drawScene(g, t, info, {"set": "street", "style": 7, "expr": "smile", "variant": 1, "label": "NEXT: HER VOICE WHEN SHE LIKES YOU", "type": "walk", "labelColor": "#3ddc84", "bubble": "..."}); } });
