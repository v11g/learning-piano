/** Hợp âm: đọc tên, dời giọng, viết đúng tên nốt, xếp thế tay phải. */
import { KEYS } from "../practice/score.js";

const LETTERS = "CDEFGAB";
const WHITE = [0, 2, 4, 5, 7, 9, 11];
/** Mỗi loại: [số bậc tính từ nốt gốc, số nửa cung] của từng nốt. */
const QUALITIES = {
  "": [[0, 0], [2, 4], [4, 7]], m: [[0, 0], [2, 3], [4, 7]], dim: [[0, 0], [2, 3], [4, 6]], aug: [[0, 0], [2, 4], [4, 8]],
  sus4: [[0, 0], [3, 5], [4, 7]], sus2: [[0, 0], [1, 2], [4, 7]], 6: [[0, 0], [2, 4], [4, 7], [5, 9]], m6: [[0, 0], [2, 3], [4, 7], [5, 9]],
  7: [[0, 0], [2, 4], [4, 7], [6, 10]], maj7: [[0, 0], [2, 4], [4, 7], [6, 11]], m7: [[0, 0], [2, 3], [4, 7], [6, 10]],
  m7b5: [[0, 0], [2, 3], [4, 6], [6, 10]], dim7: [[0, 0], [2, 3], [4, 6], [6, 9]], "7sus4": [[0, 0], [3, 5], [4, 7], [6, 10]],
  5: [[0, 0], [4, 7]], add9: [[0, 0], [1, 2], [2, 4], [4, 7]], mmaj7: [[0, 0], [2, 3], [4, 7], [6, 11]],
};

/** @typedef {{step:number, alter:number}} Name bậc 0 (Đô) tới 6 (Si) và dấu hóa */
const readName = (text) => ({ step: LETTERS.indexOf(text[0]), alter: (text.match(/#/g)?.length ?? 0) - (text.slice(1).match(/b/g)?.length ?? 0) });
const showName = ({ step, alter }) => LETTERS[step] + (alter > 0 ? "#".repeat(alter) : "b".repeat(-alter));
const pitchClass = ({ step, alter }) => (((WHITE[step] + alter) % 12) + 12) % 12;
const above = (name, degrees, semis) => {
  const step = (name.step + degrees) % 7;
  let alter = (pitchClass(name) + semis - WHITE[step] + 120) % 12;
  if (alter > 6) alter -= 12;
  return { step, alter };
};

export function readChord(text) {
  const [, root, quality, bass] = /^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/.exec(text) ?? [];
  if (!root || !(quality in QUALITIES)) throw new Error(`Không đọc được hợp âm "${text}"`);
  return { root: readName(root), quality, bass: bass ? readName(bass) : null };
}
const showChord = ({ root, quality, bass }) => `${showName(root)}${quality}${bass ? `/${showName(bass)}` : ""}`;

const tonic = (key) => readName(key.replace(/m$/, ""));
/** Khoảng cách đi lên từ giọng này tới giọng kia. */
export function stepBetween(from, to) {
  const [a, b] = [tonic(from), tonic(to)];
  return { degrees: (b.step - a.step + 7) % 7, semis: (pitchClass(b) - pitchClass(a) + 12) % 12 };
}
/** Dời một hợp âm từ giọng này sang giọng khác, giữ đúng khoảng cách nên tên nốt không bị đổi thành tên khác. */
export function moveChord(text, from, to) {
  if (from === to) return text;
  const { degrees, semis } = stepBetween(from, to);
  const { root, quality, bass } = readChord(text);
  const moved = { quality, root: above(root, degrees, semis), bass: bass && above(bass, degrees, semis) };
  // Đoạn đã chuyển giọng có thể rơi vào tên nhiều dấu hóa (Rê giáng thứ): chọn tên cùng phím mà dễ đọc hơn
  const twins = [moved, ...[1, 6].map((d) => ({ quality, root: above(moved.root, d, 0), bass: moved.bass && above(moved.bass, d, 0) }))];
  return showChord(twins.reduce((a, b) => (weight(b) < weight(a) - 1 ? b : a)));
}
/** Độ khó đọc của một hợp âm: tổng dấu hóa, dấu kép tính nặng. */
const weight = ({ root, quality, bass }) => [root, ...(bass ? [bass] : []), ...QUALITIES[quality].map(([d, n]) => above(root, d, n))].reduce((sum, { alter }) => sum + (Math.abs(alter) > 1 ? 9 : Math.abs(alter)), 0);
/** Nốt vẫn còn dấu kép (hợp âm giảm bảy) thì viết bằng tên phím trắng. */
const plainName = (name) => (Math.abs(name.alter) < 2 ? name : above(name, name.alter > 0 ? 1 : 6, 0));

/** Giọng dễ gần giọng gốc nhất, và phải bấm Transpose bao nhiêu nửa cung để nghe ra giọng gốc. */
export function easyKey(key) {
  if (Math.abs(KEYS[key]) <= 1) return { key, shift: 0 };
  const minor = key.endsWith("m");
  const options = (minor ? ["Am", "Em", "Dm"] : ["C", "G", "F"]).map((to) => {
    let shift = (pitchClass(tonic(key)) - pitchClass(tonic(to)) + 12) % 12;
    if (shift > 6) shift -= 12;
    return { key: to, shift };
  });
  return options.reduce((a, b) => (Math.abs(b.shift) < Math.abs(a.shift) ? b : a));
}

const LILY = { "-2": "eses", "-1": "es", 0: "", 1: "is", 2: "isis" };
/** @returns {{midi:number, text:string}} nốt viết theo cú pháp của score.js, quãng tám tuyệt đối */
export function noteAt(name, octave) {
  const marks = octave >= 3 ? "'".repeat(octave - 3) : ",".repeat(3 - octave);
  return { midi: 12 * (octave + 1) + WHITE[name.step] + name.alter, text: `${LETTERS[name.step].toLowerCase()}${LILY[name.alter]}${marks}` };
}
/** Nốt có tên này, nằm trong khoảng một quãng tám kể từ `low`. */
export function noteFrom(name, low) {
  for (let octave = 0; ; octave++) {
    const note = noteAt(name, octave);
    if (note.midi >= low) return note;
  }
}

/** Tên các nốt của hợp âm, từ nốt gốc. */
export const chordNames = (chord) => QUALITIES[chord.quality].map(([degrees, semis]) => plainName(above(chord.root, degrees, semis)));
export const bassName = (chord) => chord.bass ?? chord.root;
export const fifthOf = (chord) => plainName(above(chord.root, 4, QUALITIES[chord.quality].find(([d]) => d === 4)[1]));

/** Các nốt tay phải nên bấm: hợp âm bốn nốt ở mức dễ thì bỏ nốt gốc (tay trái đã giữ). */
export function rightNames(chord, size = 4) {
  const names = chordNames(chord);
  if (names.length <= size) return names;
  return names.slice(1);
}

/**
 * Xếp hợp âm gần thế trước nhất, nằm quanh nốt Sol giữa khuông Sol.
 * @returns {{midi:number, text:string}[]} từ thấp lên cao
 */
export function voice(names, before, { center = 67, low = 57, high = 79 } = {}) {
  let best = null;
  for (let turn = 0; turn < names.length; turn++) {
    const order = [...names.slice(turn), ...names.slice(0, turn)];
    for (let from = low; from <= high; from += 12) {
      const notes = [noteFrom(order[0], from)];
      for (const name of order.slice(1)) notes.push(noteFrom(name, notes.at(-1).midi + 1));
      if (notes.at(-1).midi > high) continue;
      const middle = notes.reduce((sum, n) => sum + n.midi, 0) / notes.length;
      let cost = Math.abs(middle - center) * (before ? 0.35 : 1);
      if (before) cost += (Math.abs(notes[0].midi - before[0].midi) + Math.abs(notes.at(-1).midi - before.at(-1).midi) + Math.abs(middle - before.reduce((s, n) => s + n.midi, 0) / before.length)) / 1.5;
      if (!best || cost < best.cost) best = { cost, notes };
    }
  }
  return best.notes;
}
export const chordText = (notes, tail) => (notes.length > 1 ? `<${notes.map((n) => n.text).join(" ")}>${tail}` : `${notes[0].text}${tail}`);
/** Ngón tay phải cho một thế ba hoặc bốn nốt. */
export function chordFingers(notes) {
  if (notes.length !== 3) return notes.length === 4 ? [1, 2, 3, 5] : [1];
  const [a, b] = [notes[1].midi - notes[0].midi, notes[2].midi - notes[1].midi];
  return b > a && b >= 5 ? [1, 2, 5] : [1, 3, 5];
}
