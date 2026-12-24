/** Vị trí các phím, dùng chung cho bản 3D, bản 2D và hình minh họa. Đơn vị: bề rộng một phím trắng. */
const BLACK = new Set([1, 3, 6, 8, 10]);
export const isBlack = (midi) => BLACK.has(((midi % 12) + 12) % 12);
/** Phím đen không nằm đúng giữa hai phím trắng. */
const NUDGE = { 1: -0.1, 3: 0.1, 6: -0.13, 8: 0, 10: 0.13 };
export const BLACK_WIDTH = 0.58;

export function keyboardLayout(from, to) {
  while (isBlack(from)) from--;
  while (isBlack(to)) to++;
  const keys = [];
  let white = 0;
  for (let midi = from; midi <= to; midi++) {
    if (isBlack(midi)) keys.push({ midi, black: true, x: white + (NUDGE[((midi % 12) + 12) % 12] ?? 0), width: BLACK_WIDTH });
    else {
      keys.push({ midi, black: false, x: white + 0.5, width: 1 });
      white++;
    }
  }
  return { from, to, keys, width: white, byMidi: new Map(keys.map((k) => [k.midi, k])) };
}

/** Khoảng phím đủ cho bài, thêm lề, tối thiểu `least` phím trắng, luôn có Đô giữa để định hướng. */
export function rangeFor(midis, least = 15) {
  let from = Math.min(60, ...midis) - 2;
  let to = Math.max(60, ...midis) + 2;
  for (;;) {
    const layout = keyboardLayout(from, to);
    if (layout.width >= least || (from <= 21 && to >= 108)) return [layout.from, layout.to];
    // nới đều hai phía, ưu tiên bên ít chỗ hơn so với Đô giữa
    if (60 - from <= to - 60 && from > 21) from--;
    else if (to < 108) to++;
    else from--;
  }
}
