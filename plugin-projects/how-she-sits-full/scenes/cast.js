// Consistent pair across the video: MAN amber #ff9f43, WOMAN rose #ff6b9d,
// white line art, black fill heads. Living: breathe/talk/blink/expression.
import { lineFigure } from './_mind.js';
export const MAN = { name: 'Man', accent: '#ff9f43' };
export const WOMAN = { name: 'Woman', accent: '#ff6b9d' };
export function drawMan(g, t, o) {
  lineFigure(g, { who: 'man', s: 2.72, facing: 1, blink: (t % 3.7) < 0.12, ...o });
}
export function drawWoman(g, t, o) {
  lineFigure(g, { who: 'woman', s: 2.64, facing: -1, blink: ((t + 1.4) % 3.9) < 0.12, ...o });
}
