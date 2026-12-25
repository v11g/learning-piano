/** Giai điệu thuộc phạm vi công cộng, soạn cho hai tay ở ba mức từ chính giai điệu và hợp âm. */
import { QUARTER, parseVoice } from "../practice/score.js";
import { bassName, chordNames, easyKey, fifthOf, moveChord, noteAt, noteFrom, readChord, rightNames, stepBetween } from "./chords.js";
import { shares } from "./accompany.js";

export const TUNE_ABOUT = {
  1: "Tay phải chơi giai điệu, tay trái giữ nốt trầm.",
  2: "Tay phải chơi giai điệu, tay trái rải hợp âm. Có pedal.",
  3: "Giai điệu có thêm nốt hợp âm bên dưới, tay trái rải rộng. Có pedal.",
};
const NAME = /(^|[\s<{])([a-g])(isis|eses|is|es)?([',]*)/g;
const ALTER = { isis: 2, is: 1, es: -1, eses: -2 };

/** Dời cả giai điệu sang giọng khác, giữ nguyên nhịp và số ngón. */
export function moveMelody(text, from, to) {
  const { degrees, semis } = stepBetween(from, to);
  const list = [];
  const read = (letter, accidental, marks) => ({ step: "cdefgab".indexOf(letter), alter: ALTER[accidental] ?? 0, octave: 3 + (marks.match(/'/g)?.length ?? 0) - (marks.match(/,/g)?.length ?? 0) });
  const shifted = (n) => {
    const position = n.octave * 7 + n.step + degrees;
    const [octave, step] = [Math.floor(position / 7), ((position % 7) + 7) % 7];
    const midi = noteAt(n, n.octave).midi + semis;
    const alter = midi - noteAt({ step, alter: 0 }, octave).midi;
    return { step, alter, octave };
  };
  text.replace(NAME, (_, before, ...parts) => list.push(noteAt(read(...parts), read(...parts).octave).midi + semis));
  // Đặt giai điệu trên khuông Sol, thấp nhất có thể mà không lấn tay trái
  const low = Math.min(...list);
  const high = Math.max(...list);
  let lift = 0;
  while (high + lift * 12 > 79 && low + (lift - 1) * 12 >= 57) lift--;
  while (low + lift * 12 < 55) lift++;
  if (high + lift * 12 > 88 && low + (lift - 1) * 12 >= 52) lift--; // thà thấp một chút còn hơn quá nhiều dòng kẻ phụ
  return text.replace(NAME, (_, before, ...parts) => {
    const n = shifted(read(...parts));
    return before + noteAt(n, n.octave + lift).text;
  });
}

const LENGTHS = { 1: "4", 2: "2", 3: "2.", 4: "1" };
const DOTTED = { 1: "4.", 2: "2.", 4: "1." };
const eighths = (notes) => notes.map((n, i) => n.text + (i ? "" : "8")).join(" ");

/** Tay trái của một hợp âm kéo dài n phách. `ceiling`: nốt thấp nhất của giai điệu lúc đó, tay trái không vượt qua. */
function left(level, chord, n, { compound, final, ceiling }) {
  const root = bassName(chord);
  const held = compound ? DOTTED[n] : LENGTHS[n];
  if (level === 1 || final) return noteFrom(root, level === 1 ? 41 : 36).text + held;
  const low = noteFrom(root, 36);
  const fifth = noteFrom(chord.bass ? chord.root : fifthOf(chord), low.midi + 1);
  let top = noteFrom(chord.bass ? fifthOf(chord) : chord.root, fifth.midi + 1);
  if (top.midi >= ceiling) top = fifth.midi - low.midi < 12 ? low : fifth;
  const third = noteFrom(rightNames(chord, 3)[chord.quality.includes("7") ? 0 : 1], fifth.midi + 1);
  const tenth = level === 3 && third.midi > top.midi && third.midi < Math.min(63, ceiling) ? third : top;
  if (compound) return eighths(Array.from({ length: n }, (_, k) => (k % 2 ? [tenth, top, fifth] : [low, fifth, top])).flat());
  if (n === 3 && level === 2) return top === low ? `${low.text}4 ${fifth.text} ${fifth.text}` : `${low.text}4 <${fifth.text} ${top.text}> q`;
  if (n === 1) return eighths([low, fifth]);
  if (n === 2) return eighths([low, fifth, top, fifth]);
  const up = tenth === top ? [low, fifth, top, fifth, top, fifth] : [low, fifth, top, tenth, top, fifth];
  return eighths(n === 3 ? up : level === 2 || tenth === top ? [low, fifth, top, fifth, low, fifth, top, fifth] : [...up, top, fifth]);
}

/** Thêm nốt hợp âm bên dưới những nốt giai điệu rơi vào chỗ đổi hợp âm. */
function thicken(melody, spans) {
  const { events } = parseVoice(melody, { octave: 4, prefix: "R", absolute: true });
  let k = -1;
  return melody.replace(/\\u\d+\/\d+|\\[td](?![a-z])|[{}|]|<[^>]*>[^\s{}|]*|[^\s{}|]+/g, (token) => {
    if (/^[\\{}|]/.test(token)) return token;
    const event = events[++k];
    const [note] = event.pitches;
    if (!note || event.pitches.length > 1 || note.tied || event.triplet !== null || event.ticks < QUARTER / 2) return token;
    const span = spans.find((s) => s.start === event.start);
    if (!span) return token;
    const under = [];
    for (const name of chordNames(span.chord)) for (const octave of [3, 4, 5]) {
      const n = noteAt(name, octave);
      if (n.midi >= 60 && n.midi <= note.midi - 3 && n.midi >= note.midi - 9) under.push(n);
    }
    under.sort((a, b) => b.midi - a.midi);
    const [, head, tail] = /^([a-g](?:isis|eses|is|es)?[',]*)(.*)$/.exec(token);
    return under.length ? `<${under.slice(0, event.ticks >= QUARTER ? 2 : 1).reverse().map((n) => n.text).join(" ")} ${head}>${tail.replace(/-[1-5]/, "")}` : token;
  });
}

const lower = (text) => text.replace(NAME, (_, before, letter, accidental = "", marks) => before + letter + accidental + (marks.includes("'") ? marks.slice(1) : `${marks},`));

/**
 * Trường riêng của vài bài: `cut` là số ô đầu dùng cho mức 1, `tempo1` là tốc độ của mức 1,
 * `unison` là những ô mà bản gốc cho hai tay chơi cùng nốt cách một quãng tám (từ mức 2).
 * @param {{level:1|2|3, original?:boolean}} options
 */
export function arrange(tune, { level, original = false }) {
  const [count, unit] = tune.meter.split("/").map(Number);
  const compound = unit === 8 && count % 3 === 0 && count > 3;
  const beats = compound ? count / 3 : unit === 8 ? 1 : (count * 4) / unit;
  const beat = compound ? QUARTER * 1.5 : QUARTER;
  const key = original ? tune.key : easyKey(tune.key).key;
  // Mức 1 của bài dài chỉ lấy đoạn đầu
  const keep = (text, extra = 0) => (level === 1 && tune.cut ? text.split("|").slice(0, tune.cut + extra).join("|") : text);
  const melody = moveMelody(keep(tune.melody, tune.pickup ? 1 : 0), tune.key, key);
  const together = new Set(level > 1 ? tune.unison : []);
  const bars = keep(tune.chords).split("|").map((bar, i) => (together.has(i) ? "NC" : bar.trim()));
  const melodyBars = melody.split("|").slice(tune.pickup ? 1 : 0);
  const spans = [];
  const sung = parseVoice(melody, { octave: 4, prefix: "R", absolute: true }).events;
  let at = (tune.pickup ?? 0) * QUARTER;
  const L = bars.map((bar, i) => (together.has(i) ? ((at += beats * beat), lower(melodyBars[i]).trim()) : shares(bar, beats).map(([name, n]) => {
    if (name === "NC") {
      at += n * beat;
      return `r${(compound ? DOTTED : LENGTHS)[n]}`;
    }
    const chord = readChord(moveChord(name, tune.key, key));
    const start = at;
    spans.push({ start, chord });
    at += n * beat;
    const ceiling = Math.min(127, ...sung.filter((e) => e.start + e.ticks > start && e.start < at).flatMap((e) => e.pitches.map((p) => p.midi)));
    return left(level, chord, n, { compound, ceiling, final: i === bars.length - 1 });
  }).join(" ")));
  const rest = { 0.25: "r16", 0.5: "r8", 0.75: "r8.", 1: "r4", 1.5: "r4.", 2: "r2", 3: "r2." }[tune.pickup];
  const chords = bars.map((bar) => shares(bar, beats).map(([name, n], i, all) => (name === "NC" ? "." : moveChord(name, tune.key, key)) + " .".repeat(all.every(([, m]) => m === n) ? 0 : n - 1)).join(" ")).join(" | ");
  const pedal = bars.map((bar) => shares(bar, beats).map(([name, n]) => (name === "NC" ? "-" : "") + (compound ? DOTTED : LENGTHS)[n]).join(" ")).join(" | ");
  return {
    id: `kho/${tune.id}/${level}${original ? "g" : ""}`, title: tune.title, source: tune.source, key, time: tune.meter, tempo: level === 1 && tune.tempo1 ? tune.tempo1 : Math.round(tune.tempo * [0, 0.85, 1, 1][level]), absolute: true,
    ...(tune.pickup && { pickup: tune.pickup }), chords, marks: tune.marks,
    R: level === 3 ? thicken(melody, spans) : melody,
    L: `${rest ? `${rest} | ` : ""}${L.join(" | ")} |`,
    ...(level > 1 && { pedal }), ...(level === 3 && { listen: "main" }),
  };
}
