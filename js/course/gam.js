/**
 * Dựng bài tập gam hai quãng tám, hai tay song song: đi lên hai ô, đi xuống hai ô.
 * @param {string} notes 15 tên nốt đi lên, viết theo \relative
 * @param {string} right số ngón tay phải khi đi lên; đi xuống dùng ngược lại
 * @param {{down?:string}} options down: 15 nốt khi đi xuống khác lúc đi lên (gam thứ giai điệu), vẫn viết từ thấp lên cao
 */
export function gam(id, title, key, notes, right, left, { down = notes, tempo = 66, ...more } = {}) {
  const bars = (fingers) => {
    const line = (names, order) => names.map((n, i) => `${n}${i === 0 ? "8" : i === 14 ? "4" : ""}-${order[i]}${i === 7 ? " |" : ""}`).join(" ");
    return `${line(notes.split(" "), [...fingers])} | ${line(down.split(" ").reverse(), [...fingers].reverse())} |`;
  };
  return { id, title, key, time: "4/4", tempo, R: bars(right), L: bars(left), ...more };
}
