// s020 [intro] outcomes better than chance. But Fleeson,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s020', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 3, "expr": "smile", "variant": 1, "label": "WHAT THE RESEARCH SAYS", "labelColor": "#3ddc84", "type": "research", "research": {"head": "Fleeson, 2001", "lines": ["Same person, wide range", "moment to moment", "Patterns beat one pose"]}}); } });
