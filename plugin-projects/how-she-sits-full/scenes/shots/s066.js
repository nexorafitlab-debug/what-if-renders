// s066 [style2] of it. Read the cluster.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s066', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 2, "expr": "smile", "variant": 0, "label": "READ THE CLUSTER", "type": "cluster", "items": ["GAZE", "TORSO", "DISTANCE", "VOICE"], "labelColor": "#3ddc84"}); } });
