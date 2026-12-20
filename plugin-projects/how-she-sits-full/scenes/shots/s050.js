// s050 [style1] feel easy. Style two:
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s050', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 2, "expr": "smile", "variant": 1, "label": "STYLE 2 OF 7", "type": "card", "card": {"n": 2, "title": "CROSSED + ANGLED", "sub": "legs crossed at the knee"}, "labelColor": "#3ddc84"}); } });
