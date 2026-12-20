// s067 [style2] Gaze. Torso. Distance.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s067', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 2, "expr": "smile", "variant": 1, "label": "READ THE CLUSTER", "type": "cluster", "items": ["GAZE", "TORSO", "DISTANCE", "VOICE"], "labelColor": "#3ddc84"}); } });
