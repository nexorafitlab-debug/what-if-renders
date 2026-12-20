// s171 [style6] If she settles after you make space, the pose was comfort,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s171', { draw(g, t, info) { drawScene(g, t, info, {"set": "waiting", "style": 6, "expr": "smile", "variant": 0, "label": "TWO MINUTES MEANS LITTLE", "labelColor": "#3ddc84", "type": "pair", "womanTalk": false, "manTalk": false}); } });
