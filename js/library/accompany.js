/**
 * Phần đệm hai tay cho một bài hát, dựng từ vòng hợp âm bằng ba mẫu đệm chung của khóa học.
 * Bài nào cũng dùng đúng ba mẫu này: ở đây không có giai điệu, câu dạo hay lời của bài hát.
 */
import { bassName, chordFingers, chordText, easyKey, fifthOf, moveChord, noteFrom, readChord, rightNames, voice } from "./chords.js";

export const LEVEL_NAMES = { 1: "Mức 1, giữ hợp âm", 2: "Mức 2, rải hợp âm", 3: "Mức 3, đệm ballad" };
export const LEVEL_ABOUT = {
  1: "Tay phải bấm cả hợp âm rồi giữ, tay trái giữ nốt trầm.",
  2: "Tay phải rải từng nốt của hợp âm, tay trái giữ nốt trầm. Có pedal.",
  3: "Tay trái rải rộng: gốc, quãng năm, quãng tám. Tay phải bấm hợp âm, có một nhịp đẩy. Có pedal.",
};
export const SECTION_NAMES = {
  intro: "Dạo đầu", verse: "Phiên khúc", pre: "Tiền điệp khúc", chorus: "Điệp khúc", post: "Sau điệp khúc", bridge: "Đoạn chuyển", inter: "Gian tấu", outro: "Kết", rap: "Rap", rest: "Nghỉ", turn: "Nối", link: "Nối",
};
/** "verse-2" → "Phiên khúc 2" */
export const sectionName = (id) => {
  const [base, number] = id.split("-");
  return SECTION_NAMES[base] + (number ? ` ${number}` : "");
};

const LENGTHS = { 1: "4", 2: "2", 3: "2.", 4: "1" };

/** Mỗi mẫu nhận hợp âm và số phách, trả về phần của hai tay và pedal. `first` là hợp âm tay phải có ghi số ngón ở lần đầu gặp. */
const SIMPLE = {
  1: ({ first, bass }, n) => ({ R: chordText(first, LENGTHS[n]), L: bass.text + LENGTHS[n] }),
  2: ({ right, bass }, n) => {
    const wave = right.length === 4 ? [0, 1, 2, 3, 2, 1] : [0, 1, 2, 1];
    const run = n === 3 ? [0, 1, 2, 1, 2, 1] : Array.from({ length: n * 2 }, (_, i) => wave[i % wave.length]);
    return { R: run.map((i, k) => right[i].text + (k ? "" : "8")).join(" "), L: bass.text + LENGTHS[n], pedal: LENGTHS[n] };
  },
  3: ({ first, right, low, fifth, top, tenth: high }, n, tenth = high === top ? fifth : high) => ({
    R: { 1: chordText(first, "4"), 2: `${chordText(first, "4.")} ${chordText(right, "8")}`, 3: `${chordText(first, "4.")} ${chordText(right, "8~")} ${chordText(right, "4")}`, 4: `${chordText(first, "4.")} ${chordText(right, "8~")} ${chordText(right, "4")} ${chordText(right, "4")}` }[n],
    L: { 1: `${low.text}8 ${fifth.text}`, 2: `${low.text}8 ${fifth.text} ${top.text} ${fifth.text}`, 3: `${low.text}8 ${fifth.text} ${top.text} ${tenth.text} ${top.text} ${fifth.text}`, 4: `${low.text}8 ${fifth.text} ${top.text} ${tenth.text} ${top.text} ${fifth.text} ${top.text} ${fifth.text}` }[n],
    pedal: LENGTHS[n],
  }),
};
/** Nhịp đếm theo đen chấm (6/8, 12/8): n là số phách, mỗi phách ba móc đơn. */
const DOTTED = { 1: "4.", 2: "2.", 4: "1." };
const COMPOUND = {
  1: ({ first, bass }, n) => ({ R: chordText(first, DOTTED[n]), L: bass.text + DOTTED[n] }),
  2: ({ right, bass }, n) => ({ R: Array(n).fill([0, 1, 2]).flat().map((i, k) => right[i].text + (k ? "" : "8")).join(" "), L: bass.text + DOTTED[n], pedal: DOTTED[n] }),
  3: ({ first, right, low, fifth, top, tenth }, n) => ({
    R: Array.from({ length: n }, (_, k) => chordText(k ? right : first, "4.")).join(" "),
    L: Array.from({ length: n }, (_, k) => (k % 2 ? [tenth, top, fifth] : [low, fifth, top])).flat().map((x, k) => x.text + (k ? "" : "8")).join(" "),
    pedal: DOTTED[n],
  }),
};

const REST = { 2: "R2", 3: "R2.", 4: "R1" };
const REST_3 = { 2: "R2.", 4: "R1." }; // nhịp chia ba

/** Chia số phách của ô cho các hợp âm: đều nhau, hoặc theo số ghi sau dấu hai chấm ("F:1 G:1 C:2"). */
export function shares(bar, beats) {
  const items = bar.split(/\s+/).map((word) => word.split(":"));
  if (items.every(([, n]) => n)) return items.map(([name, n]) => [name, Number(n)]);
  if (beats % items.length === 0) return items.map(([name]) => [name, beats / items.length]);
  // Ba hợp âm trong bốn phách: hai hợp âm đầu một phách, hợp âm cuối hai phách
  return items.map(([name], i) => [name, i === items.length - 1 ? beats - items.length + 1 : 1]);
}

/**
 * @param {object} song bài trong js/library/songs-*.js
 * @param {{level:1|2|3, original?:boolean, whole?:boolean}} options
 *   original: giọng của bản thu, không thì giọng dễ. whole: đủ thứ tự cả bài, không thì mỗi đoạn một lần.
 */
export function accompany(song, { level, original = false, whole = false }) {
  const [beatsPerBar, unit] = (song.meter ?? "4/4").split("/").map(Number);
  const compound = unit === 8;
  const beats = compound ? beatsPerBar / 3 : beatsPerBar;
  const key = original ? song.key : easyKey(song.key).key;
  const order = whole ? song.order : [];
  // Bản gọn: mỗi đoạn một lần, hai đoạn cùng vòng hợp âm thì viết chung
  const names = new Map(song.order.map((id) => [id, [sectionName(id)]]));
  if (!whole) {
    const same = new Map(); // vòng hợp âm → đoạn đã viết
    for (const id of names.keys()) {
      const bars = song.sections[id].bars.join("|");
      if (id === "rest") continue;
      if (same.has(bars)) names.get(same.get(bars)).push(sectionName(id));
      else {
        same.set(bars, id);
        order.push(id);
      }
    }
  }
  const R = [];
  const L = [];
  const chords = [];
  const pedal = [];
  const marks = {};
  const meters = {};
  let before = null;
  const usual = song.meter ?? "4/4";
  let now = usual;
  const seen = new Set();
  let lastSection = null;
  order.forEach((id) => {
    const section = song.sections[id];
    const times = section.times ?? 1;
    const again = whole ? times : 1;
    if (id !== lastSection) marks[R.length + 1] = names.get(id).join(", ");
    lastSection = id;
    for (let t = 0; t < again; t++) for (const text of section.bars) {
      const [bar, only] = text.split("@"); // "D@2": ô này chỉ có 2 phách
      const size = only ? Number(only) : beats;
      const meter = only ? (compound ? `${only * 3}/8` : `${only}/4`) : usual;
      if (meter !== now) meters[R.length + 1] = now = meter;
      if (bar === "NC") {
        for (const hand of [R, L]) hand.push((compound ? REST_3 : REST)[size]);
        chords.push("NC");
        pedal.push(`-${compound ? DOTTED[size] : LENGTHS[size]}`);
        continue;
      }
      const parts = shares(bar, size).map(([name, n]) => {
        const moved = moveChord(name, song.key, key);
        const chord = readChord(moved);
        const names = rightNames(chord, level === 1 || compound ? 3 : 4);
        const right = voice(names, before, level === 3 ? { center: 69, low: 60 } : {});
        before = right;
        const bass = noteFrom(bassName(chord), level === 3 ? 36 : 41);
        const fifth = noteFrom(chord.bass ? chord.root : fifthOf(chord), bass.midi + 1);
        let top = noteFrom(chord.bass ? fifthOf(chord) : chord.root, fifth.midi + 1);
        if (top.midi >= right[0].midi && fifth.midi < right[0].midi) top = fifth; // không lấn sang chỗ tay phải
        const third = noteFrom(rightNames(chord, 3)[chord.quality.includes("7") ? 0 : 1], top.midi + 1);
        const tenth = third.midi < right[0].midi ? third : top;
        const shape = right.map((x) => x.text).join(" ");
        const first = level !== 2 && !seen.has(shape) ? right.map((x, i) => ({ ...x, text: `${x.text}-${chordFingers(right)[i]}` })) : right;
        seen.add(shape);
        const pattern = (compound ? COMPOUND : SIMPLE)[level];
        return { name: moved, ...pattern({ first, right, bass, low: bass, fifth, top, tenth }, n) };
      });
      R.push(parts.map((p) => p.R).join(" "));
      L.push(parts.map((p) => p.L).join(" "));
      // Tên hợp âm chia đều ô nhịp, nên hợp âm dài thì ghi thêm chỗ trống
      const list = shares(bar, size).map(([, n]) => n);
      chords.push(parts.map((p, i) => p.name + " .".repeat(list.every((n) => n === list[0]) ? 0 : list[i] - 1)).join(" "));
      pedal.push(parts.map((p) => p.pedal).join(" "));
    }
  });
  const bars = (list) => `${list.join(" | ")} |`;
  return {
    id: variantId(song.id, { level, original, whole }), title: song.title, key, time: song.meter ?? "4/4", tempo: song.bpm, absolute: true,
    source: `${song.artist}, phần đệm ${LEVEL_NAMES[level].split(",")[0].toLowerCase()}`,
    chords: chords.join(" | "), marks, meters, R: bars(R), L: bars(L), ...(level > 1 && { pedal: pedal.join(" | ") }), ...(level === 3 && { listen: "main" }),
  };
}
export const variantId = (id, { level, original, whole }) => `kho/${id}/${level}${original ? "g" : ""}${whole ? "d" : ""}`;
export const readVariant = (text = "1") => ({ level: Math.min(3, Math.max(1, parseInt(text, 10) || 1)), original: text.includes("g"), whole: text.includes("d") });
