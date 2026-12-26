/** Những mảnh dùng chung khi viết lộ trình: hình minh họa và thứ tự tay tập. */
export const ly = String.raw;
export const demo = (caption, piece) => ({ type: "demo", caption, piece: { key: "C", time: "4/4", tempo: 80, ...piece } });
/** Nhịp: bóng nảy theo số đếm, độ dài từng nốt, và gõ theo. `more` xem ở js/view/beat-visual.js (unit, bar, group, together, first). */
export const beat = (caption, beats, rows, more = {}) => ({ type: "beat", caption, beats, rows, ...more });

export const RIGHT = ["R"];
export const LEFT = ["L"];
export const BOTH = ["R", "L", "RL"];
