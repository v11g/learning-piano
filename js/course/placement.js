/**
 * Kiểm tra đầu vào: các phần ngắn theo đúng thứ tự khóa học. Dừng ở phần đầu tiên người học chưa quen
 * và bắt đầu từ `lesson` của phần đó. Qua hết thì sang chọn nhánh.
 *   read    đọc nốt, trang chờ từng nốt
 *   rhythm  gõ một phím theo tiếng nhịp, chỉ chấm lúc gõ
 */
import { spell } from "./course.js";

const ly = String.raw;

/** `count` nốt từ `pool`, hai nốt liền nhau khác nhau. `must`: nốt bắt buộc phải có. */
export function pick(pool, count, random, must = null) {
  const list = [];
  while (list.length < count) list.push(one(random, pool.filter((m) => m !== list.at(-1))));
  if (must !== null && !list.includes(must)) list[Math.floor(random() * count)] = must;
  return list;
}
const line = (midis, flats = false) => midis.map((m) => `${spell(m, flats)}4`).join(" ") + " |";
export const one = (random, list) => list[Math.floor(random() * list.length)];

export const PLACEMENT = [
  {
    id: "sol", title: "Đọc nốt khóa Sol", lesson: "nam-not-khoa-sol", kind: "read", ask: "Tay phải bấm lần lượt các nốt trên khuông.",
    make: (r) => ({ R: line(pick([60, 62, 64, 65, 67], 4, r)) }),
  },
  {
    id: "dai-ngan", title: "Nốt đen, nốt trắng", lesson: "do-dai-not", kind: "rhythm", ask: "Bấm phím Sol theo độ dài trên khuông. Trang đếm một ô rồi vào.",
    make: (r) => ({ absolute: false, R: one(r, [ly`g'4 g g2 | g2 g4 g |`, ly`g'2 g4 g | g4 g g2 |`]) }),
  },
  {
    id: "fa", title: "Đọc nốt khóa Fa", lesson: "khoa-fa", kind: "read", ask: "Tay trái bấm lần lượt các nốt trên khuông.",
    make: (r) => ({ L: line(pick([48, 50, 52, 53, 55], 4, r)) }),
  },
  {
    id: "hai-tay", title: "Hai tay cùng lúc", lesson: "noi-tiep", kind: "read", ask: "Chơi cả hai khuông, chậm cũng được.",
    make: (r) => one(r, [{ R: ly`e'4 d' c' d' | e'2 g' |`, L: ly`c1 | g2 c |` }, { R: ly`c'4 d' e' f' | g'2 e' |`, L: ly`c1 | g2 c |` }]),
  },
  {
    id: "moc-don", title: "Móc đơn và chấm dôi", lesson: "moc-don", kind: "rhythm", ask: "Bấm phím Sol theo độ dài trên khuông. Trang đếm một ô rồi vào.",
    make: (r) => ({ absolute: false, R: one(r, [ly`g'4 g8 g g4 g | g4. g8 g2 |`, ly`g'8 g g4 g8 g g4 | g4. g8 g4 g |`]) }),
  },
  {
    id: "hop-am", title: "Hợp âm C, F, G", lesson: "ba-hop-am", kind: "read", ask: "Tay trái bấm từng hợp âm, ba nốt cùng lúc.",
    make: (r) => {
      const shapes = { C: ly`<c e g>2`, F: ly`<f a c'>2`, G: ly`<g b d'>2` };
      const order = one(r, [["C", "F", "G", "C"], ["C", "G", "F", "C"], ["F", "C", "G", "C"]]);
      return { L: order.map((n) => shapes[n]).join(" ") + " |", chords: `${order[0]} ${order[1]} | ${order[2]} ${order[3]}` };
    },
  },
  {
    id: "ca-khuong", title: "Đọc nốt trên cả hai khuông", lesson: "doi-the-tay", kind: "read", ask: "Nốt nhảy rộng hơn, ở cả hai khóa.",
    make: (r) => ({ R: `${line(pick([69, 71, 72, 74, 76, 77, 79], 4, r))} R1 |`, L: `R1 | ${line(pick([41, 43, 45, 47, 57, 59, 60], 4, r))}` }),
  },
  {
    id: "phim-den", title: "Dấu thăng, dấu giáng", lesson: "phim-den", kind: "read", ask: "Nhìn hóa biểu ở đầu khuông trước khi bấm.",
    make: (r) => one(r, [
      { key: "G", R: line(pick([66, 67, 69, 71, 74, 76], 4, r, 66)) },
      { key: "F", R: line(pick([65, 67, 69, 70, 72, 74], 4, r, 70), true) },
    ]),
  },
];

/** Bài nhạc của một phần, dựng ngẫu nhiên để lần thử lại không giống lần trước. */
export function placementPiece(step, random = Math.random) {
  return { id: `kiem-tra-${step.id}`, title: step.title, key: "C", time: "4/4", tempo: 72, absolute: true, ...step.make(random) };
}

const MISSES = 1; // số chỗ được phép vấp trong một phần đọc nốt
const SLOW = 5; // giây cho mỗi lần bấm

/** @returns {boolean} đọc đủ trôi để qua phần này. Đoạn dài được vấp nhiều chỗ hơn, vì micro cũng có thể nghe nhầm. */
export const readsWell = ({ clean, total, seconds }, slow = SLOW) => clean >= total - Math.max(MISSES, Math.floor(total * 0.15)) && seconds / total <= slow;

/**
 * Chấm nhịp theo độ lệch so với chính người chơi: lệch đều một phía là độ trễ của micro, không phải lỗi nhịp.
 * @param {(number|null)[]} offsets độ lệch từng nốt (giây), null là không nghe thấy
 */
export function keepsTime(offsets, wrongs, beatSeconds) {
  const played = offsets.filter((o) => o !== null).sort((a, b) => a - b);
  if (played.length < offsets.length - 1 || wrongs > 1) return false;
  const middle = played[played.length >> 1];
  const steady = played.filter((o) => Math.abs(o - middle) <= Math.max(0.09, beatSeconds * 0.17)).length;
  return steady >= offsets.length * 0.75;
}
