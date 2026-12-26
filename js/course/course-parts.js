/** Những mảnh dùng chung khi viết lộ trình: hình minh họa và thứ tự tay tập. */
export const ly = String.raw;
export const demo = (caption, piece) => ({ type: "demo", caption, piece: { key: "C", time: "4/4", tempo: 80, ...piece } });
/** Như rhythm, thêm bóng nảy theo phách và phần gõ theo. */
export const beat = (caption, beats, rows) => ({ type: "beat", caption, beats, rows });
export const rhythm = (caption, beats, rows) => ({ type: "rhythm", caption, beats, rows });

export const RIGHT = ["R"];
export const LEFT = ["L"];
export const BOTH = ["R", "L", "RL"];
