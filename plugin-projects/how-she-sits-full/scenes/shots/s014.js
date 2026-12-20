// s014 [intro] Stay for style seven, the one most men misread.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s014', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 7, "expr": "smile", "variant": 1, "label": "STAY FOR STYLE SEVEN", "labelColor": "#3ddc84", "type": "card", "card": {"n": 7, "title": "TUCKED IN", "sub": "the one most men misread"}}); } });
