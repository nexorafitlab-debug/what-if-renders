// s008 [intro] Anyone who promises that is selling you a shortcut.
import { registerShot } from '/engine/core.js';
import { drawScene } from '../_sits.js';
registerShot('s008', { draw(g, t, info) { drawScene(g, t, info, {"set": "void", "style": 7, "expr": "smile", "variant": 1, "label": null, "labelColor": "#ff5252", "type": "presenter", "pill": "NO SHORTCUT EXISTS", "pillColor": "#ff5252"}); } });
