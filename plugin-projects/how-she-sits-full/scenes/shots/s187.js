// s187 [style7] Do not tease her for it.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s187', { draw(g, t, info) { drawScene(g, t, info, {"set": "porch", "style": 7, "expr": "happy", "variant": 2, "label": "DO NOT TEASE HER FOR IT", "labelColor": "#ff5252", "type": "pair", "womanTalk": false, "manTalk": true}); } });
