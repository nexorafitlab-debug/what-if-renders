// s200 [finale] Distance matters too. Sorokowska and colleagues,
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s200', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 4, "expr": "smile", "variant": 2, "label": "WHAT THE RESEARCH SAYS", "labelColor": "#3ddc84", "type": "research", "research": {"head": "Sorokowska et al., 2017", "lines": ["8,943 people, 42 countries", "Preferred distance varies", "by culture + relationship"]}}); } });
