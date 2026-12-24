/**
 * Viết nốt đọc từ tệp thành cú pháp của score.js. Mỗi bè là một chuỗi mục:
 *   { notes: [{ name, midi, tie, finger }], dur: "4.", short: true }   nốt hoặc hợp âm
 *   { rest: "r4" }   { mark: "\\t {" }   { mark: "|" }
 */
import { QUARTER } from "../../practice/score.js";

const LETTERS = "cdefgab";
const LILY = { "-2": "eses", "-1": "es", 0: "", 1: "is", 2: "isis" };
export const pitchText = ({ step, alter, octave }) => `${LETTERS[step]}${LILY[alter]}${octave >= 3 ? "'".repeat(octave - 3) : ",".repeat(3 - octave)}`;

const FIFTHS = [3, 0, 4, 1, 5, 2, 6]; // Fa Đô Sol Rê La Mi Si
/** Tên của một phím trong giọng có `fifths` dấu hóa: chọn tên nằm gần giọng nhất trên vòng quãng năm. */
export function spell(midi, fifths) {
  let at = ((((midi % 12) + 12) % 12) * 7) % 12; // Đô = 0, Sol = 1, Fa = 11 hoặc -1
  while (at > fifths + 7) at -= 12;
  while (at < fifths - 4) at += 12;
  const step = FIFTHS[(((at + 1) % 7) + 7) % 7];
  const alter = Math.floor((at + 1) / 7);
  return { step, alter, octave: Math.floor((midi - alter) / 12) - 1 };
}

const PLAIN = [[384, "1"], [288, "2."], [192, "2"], [144, "4."], [96, "4"], [72, "8."], [48, "8"], [36, "16."], [24, "16"], [18, "32."], [12, "32"], [6, "64"]];
/** Cắt một khoảng thành những trị số nốt viết được, không vắt qua phách một cách khó đọc. */
export function lengths(from, to) {
  const list = [];
  let at = from;
  while (to - at > 3) {
    const [ticks, text] = PLAIN.find(([n, t]) => n <= to - at + 0.5 && Math.round(at) % ((t.endsWith(".") ? (n / 3) * 2 : n) / 2) === 0) ?? PLAIN.at(-1);
    list.push([ticks, text]);
    at += ticks;
  }
  return list;
}
export const gap = (from, to, letter = "r") => lengths(from, to).map(([, t]) => ({ rest: letter + t }));

const near = (value, unit) => Math.abs(value / unit - Math.round(value / unit)) * unit < 0.8;

/**
 * Viết một ô của một bè từ danh sách nốt có lúc bắt đầu và kết thúc (tick theo cả bài).
 * Nốt còn vang khi có nốt mới vào thì viết nối sang đoạn sau.
 * @returns {{items:object[], moved:number}} moved: số mốc phải dời về lưới gần nhất vì không viết được đúng
 */
export function writeBar(notes, start, end, { unit = QUARTER, rest = "r" } = {}) {
  let moved = 0;
  const inside = notes.filter((n) => n.start < end - 0.8 && n.end > start + 0.8);
  if (!inside.length) return { items: gap(0, end - start, rest), moved };
  const cuts = [...new Set(inside.flatMap((n) => [n.start, n.end]).filter((t) => t > start + 0.8 && t < end - 0.8))].sort((a, b) => a - b).filter((t, i, all) => i === 0 || t - all[i - 1] > 0.8);
  const regions = [];
  for (let at = start; at < end - 1e-6; at += unit) {
    const stop = Math.min(end, at + unit);
    const own = cuts.filter((t) => t > at + 0.8 && t < stop - 0.8).map((t) => t - at);
    const kind = own.every((t) => near(t, 6)) || stop - at < unit - 1 ? 1 : [3, 6, 5, 7, 12].find((n) => own.every((t) => near(t, unit / n))) ?? 1;
    regions.push({ at, stop, kind, own });
  }
  const put = (from, to, dur) => {
    const here = inside.filter((n) => n.start <= from + 0.8 && n.end >= to - 0.8);
    return here.length ? { notes: here.map((n) => ({ name: n.name, midi: n.midi, tie: n.end > to + 0.8 })), dur } : { rest: rest + dur };
  };
  const items = [];
  for (let i = 0; i < regions.length; i++) {
    const { at, kind, own } = regions[i];
    if (kind === 1) {
      // Gộp các phách chia đôi liền nhau, để nốt trắng không bị xé thành hai nốt đen
      let last = i;
      while (regions[last + 1]?.kind === 1) last++;
      const { stop } = regions[last];
      const points = [at, ...cuts.filter((t) => t > at + 0.8 && t < stop - 0.8), stop];
      for (let k = 0; k + 1 < points.length; k++) {
        const snap = (t) => start + Math.round((t - start) / 6) * 6;
        let from = snap(points[k]);
        if (Math.abs(from - points[k]) > 0.8) moved++;
        for (const [ticks, text] of lengths(from - start, snap(points[k + 1]) - start)) {
          // Tìm nốt theo mốc gốc, viết độ dài theo mốc đã dời
          const item = put(points[k], points[k + 1], text);
          if (item.notes && from + ticks < snap(points[k + 1]) - 0.8) item.notes.forEach((n) => (n.tie = true));
          items.push(item);
          from += ticks;
        }
      }
      i = last;
      continue;
    }
    // Chùm: `kind` nốt chia đều một phách, viết bằng trị số của lũy thừa hai ngay dưới nó
    const base = kind === 3 ? 2 : kind < 8 ? 4 : 8;
    const points = [0, ...own.map((t) => Math.round((t / unit) * kind)), kind];
    items.push({ mark: kind === 3 ? "\\t {" : `\\u${kind}/${base} {` });
    for (let k = 0; k + 1 < points.length; k++) {
      let from = points[k];
      const last = points[k + 1];
      for (const [ticks, text] of lengths((from * unit) / base, (last * unit) / base)) {
        const item = put(at + (points[k] * unit) / kind, at + (last * unit) / kind, text);
        from += (ticks * base) / unit;
        if (item.notes && from < last - 0.01) item.notes.forEach((n) => (n.tie = true));
        items.push(item);
      }
    }
    items.push({ mark: "}" });
  }
  return { items, moved };
}

/** Ghép cả bè thành chữ. Dấu nối chỉ giữ khi nốt kế trong bè đúng là phím đó, không thì nốt sau vẫn phải bấm lại. */
export function toText(items) {
  let broken = 0;
  let before = null;
  for (const item of items) {
    if (item.mark) continue;
    for (const note of before?.notes ?? []) {
      if (note.tie && !item.notes?.some((n) => n.midi === note.midi)) {
        note.tie = false;
        broken++;
      }
    }
    before = item;
  }
  for (const note of before?.notes ?? []) note.tie = false;
  const text = items.map((item) => {
    if (item.mark) return item.mark;
    if (item.rest) return item.rest;
    const all = item.notes.every((n) => n.tie);
    const names = item.notes.map((n) => n.name + (n.tie && !all ? "~" : "") + (n.finger ? `-${n.finger}` : ""));
    const [head, finger] = names.length === 1 ? [item.notes[0].name, item.notes[0].finger ? `-${item.notes[0].finger}` : ""] : [`<${names.join(" ")}>`, ""];
    return `${head}${item.dur}${all ? "~" : ""}${finger}${item.short ? "-." : ""}`;
  }).join(" ");
  return { text, broken };
}
