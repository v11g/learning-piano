/** Đọc MusicXML ngay trong trình duyệt. Chỉ lấy nốt, nhịp, giọng, số ngón, tên hợp âm, sắc thái đầu ô. */
import { KEYS, QUARTER } from "../../practice/score.js";
import { gap, lengths, pitchText, toText, writeBar } from "./write.js";

const TYPES = { whole: 1, half: 2, quarter: 4, eighth: 8, "16th": 16, "32nd": 32, "64th": 64 };
const STEPS = "CDEFGAB";
const WHITE = [0, 2, 4, 5, 7, 9, 11];
export const MAX_BARS = 400;
const KINDS = { major: "", minor: "m", dominant: "7", "major-seventh": "maj7", "minor-seventh": "m7", diminished: "dim", "diminished-seventh": "dim7", "half-diminished": "m7b5", augmented: "aug", "suspended-fourth": "sus4", "suspended-second": "sus2", "major-sixth": "6", "minor-sixth": "m6", "dominant-ninth": "9", "major-ninth": "maj9", "minor-ninth": "m9" };

export const keyFor = (fifths, minor) => Object.keys(KEYS).find((k) => KEYS[k] === Math.max(-7, Math.min(7, fifths)) && k.endsWith("m") === minor);
const one = (node, name) => [...node.children].find((c) => c.tagName === name) ?? null;
const every = (node, name) => [...node.children].filter((c) => c.tagName === name);
const text = (node, name) => one(node, name)?.textContent.trim() ?? "";
const number = (node, name, other = 0) => {
  const value = Number(text(node, name));
  return text(node, name) !== "" && Number.isFinite(value) ? value : other;
};

export function parseXml(source) {
  if (/<!ENTITY/i.test(source)) throw new Error("Tệp có phần khai báo lạ nên trang không mở, để giữ an toàn.");
  const doc = new DOMParser().parseFromString(source, "application/xml");
  const root = doc.documentElement;
  if (!root || doc.getElementsByTagName("parsererror").length) throw new Error("Tệp MusicXML bị hỏng, không đọc được.");
  if (root.tagName === "score-timewise") throw new Error("Tệp này xếp theo ô nhịp. Mở bằng MuseScore rồi xuất lại MusicXML là đọc được.");
  if (root.tagName !== "score-partwise") throw new Error("Tệp này không phải bản nhạc MusicXML.");
  return root;
}

/** Các bè (nhạc cụ) trong tệp. */
export function listParts(root) {
  const names = new Map(every(one(root, "part-list") ?? root, "score-part").map((p) => [p.getAttribute("id"), text(p, "part-name")]));
  return every(root, "part").map((node, i) => ({
    node, name: names.get(node.getAttribute("id")) || `Bè ${i + 1}`,
    staves: Math.max(1, ...[...node.getElementsByTagName("staves")].map((s) => Number(s.textContent) || 1)),
    notes: node.getElementsByTagName("pitch").length,
  })).filter((p) => p.notes > 0);
}

function readPart(node) {
  const lost = { grace: 0, cue: 0, jumps: 0, long: 0, unpitched: 0, quarter: 0 };
  const state = { divisions: 1, time: "4/4", fifths: 0, minor: false, move: null };
  let tempo = null;
  let ending = null;
  let clef = null;
  const measures = every(node, "measure").map((measure) => {
    const bar = { notes: [], chords: [], dynamic: null, start: false, end: 0, endings: null };
    let at = 0;
    let longest = 0;
    let chordStart = 0;
    const ticks = (n) => (n * QUARTER) / state.divisions;
    for (const item of measure.children) {
      const name = item.tagName;
      if (name === "attributes") {
        state.divisions = Math.max(1, number(item, "divisions", state.divisions));
        const key = one(item, "key");
        if (key && one(key, "fifths")) {
          state.fifths = number(key, "fifths");
          state.minor = text(key, "mode") === "minor";
        }
        const time = one(item, "time");
        if (time && one(time, "beats")) {
          const beats = every(time, "beats").flatMap((b) => b.textContent.split("+")).reduce((sum, n) => sum + (Number(n) || 0), 0);
          const unit = number(time, "beat-type", 4);
          if (beats > 0 && [1, 2, 4, 8, 16].includes(unit)) state.time = `${beats}/${unit}`;
        }
        clef ??= text(one(item, "clef") ?? item, "sign") || null;
        const move = one(item, "transpose");
        if (move) state.move = { semis: number(move, "chromatic") + 12 * number(move, "octave-change"), steps: number(move, "diatonic") + 7 * number(move, "octave-change") };
      } else if (name === "backup") at = Math.max(0, at - ticks(number(item, "duration")));
      else if (name === "forward") at += ticks(number(item, "duration"));
      else if (name === "harmony") {
        const root = one(item, "root");
        const letter = root && text(root, "root-step");
        if (letter) {
          const sign = (n) => (n > 0 ? "#".repeat(n) : "b".repeat(-n));
          const bass = one(item, "bass");
          const kind = KINDS[text(item, "kind")] ?? "";
          bar.chords.push({ at, name: `${letter}${sign(number(root, "root-alter"))}${kind}${bass ? `/${text(bass, "bass-step")}${sign(number(bass, "bass-alter"))}` : ""}` });
        }
      } else if (name === "direction" || name === "sound") {
        const sound = name === "sound" ? item : one(item, "sound");
        if (sound?.getAttribute("tempo")) tempo ??= Number(sound.getAttribute("tempo")) || null;
        if (sound && ["dacapo", "dalsegno", "tocoda", "fine"].some((a) => sound.hasAttribute(a))) lost.jumps++;
        const mark = item.getElementsByTagName("dynamics")[0]?.children[0]?.tagName;
        if (mark && /^[pmfsz]+$/.test(mark) && at < 1) bar.dynamic ??= mark;
        const beat = item.getElementsByTagName("metronome")[0];
        if (beat && text(beat, "per-minute")) {
          const base = TYPES[text(beat, "beat-unit")] ?? 4;
          tempo ??= (parseFloat(text(beat, "per-minute")) * 4 * (one(beat, "beat-unit-dot") ? 1.5 : 1)) / base || null;
        }
      } else if (name === "barline") {
        const repeat = one(item, "repeat");
        if (repeat?.getAttribute("direction") === "forward") bar.start = true;
        if (repeat?.getAttribute("direction") === "backward") bar.end = Math.min(8, Number(repeat.getAttribute("times")) || 2);
        const volta = one(item, "ending");
        if (volta?.getAttribute("type") === "start") ending = (volta.getAttribute("number") ?? "1").split(/[\s,]+/).map(Number).filter(Boolean);
        bar.endings ??= ending;
        if (volta && volta.getAttribute("type") !== "start") ending = null;
      } else if (name === "note") {
        if (one(item, "grace")) {
          lost.grace++;
          continue;
        }
        const length = ticks(number(item, "duration"));
        const chord = Boolean(one(item, "chord"));
        const start = chord ? chordStart : at;
        if (!chord) {
          chordStart = at;
          at += length;
        }
        longest = Math.max(longest, start + length);
        if (one(item, "cue")) {
          if (item.getAttribute("print-object") !== "no") lost.cue++;
          continue;
        }
        const pitch = one(item, "pitch");
        if (!pitch && !one(item, "rest")) {
          lost.unpitched++;
          continue;
        }
        const change = one(item, "time-modification");
        const notations = one(item, "notations");
        const note = {
          start, end: start + length, chord, voice: text(item, "voice") || "1", staff: number(item, "staff", 1), rest: !pitch,
          type: TYPES[text(item, "type")] ?? 0, dots: every(item, "dot").length,
          actual: change ? number(change, "actual-notes", 1) : 1, normal: change ? number(change, "normal-notes", 1) : 1,
          normalType: TYPES[change ? text(change, "normal-type") : ""] ?? 0,
        };
        if (pitch) {
          let step = STEPS.indexOf(text(pitch, "step"));
          let octave = number(pitch, "octave", 4);
          const raw = number(pitch, "alter");
          if (raw % 1) lost.quarter++;
          let alter = Math.round(raw);
          let midi = 12 * (octave + 1) + WHITE[step] + alter;
          if (state.move) {
            const place = octave * 7 + step + state.move.steps;
            [octave, step] = [Math.floor(place / 7), ((place % 7) + 7) % 7];
            midi += state.move.semis;
            alter = midi - 12 * (octave + 1) - WHITE[step];
          }
          if (Math.abs(alter) > 2 || midi < 21 || midi > 108) {
            lost.long++;
            continue;
          }
          note.midi = midi;
          note.name = pitchText({ step, alter, octave });
          note.tie = every(item, "tie").some((t) => t.getAttribute("type") === "start");
          note.finger = Number(notations?.getElementsByTagName("fingering")[0]?.textContent.trim().match(/^[1-5]$/)?.[0]) || null;
          note.short = Boolean(notations?.getElementsByTagName("staccato").length);
        }
        bar.notes.push(note);
      }
    }
    bar.endings ??= ending;
    const shift = state.move ? ((((state.move.semis * 7) % 12) + 18) % 12) - 6 : 0;
    let fifths = state.fifths + shift;
    if (fifths > 7) fifths -= 12;
    if (fifths < -7) fifths += 12;
    const [beats, unit] = state.time.split("/").map(Number);
    return Object.assign(bar, { time: state.time, key: keyFor(fifths, state.minor), usual: (beats * 4 * QUARTER) / unit, length: Math.round(Math.max(longest, at)) });
  });
  return { measures, lost, tempo, clef };
}

/** Có phần mềm ghi ngoặc kết ngắn hơn đoạn kết thật: kéo ngoặc tới tận dấu lặp. */
function fullEndings(measures) {
  const bars = measures.map(({ start, end, endings }) => ({ start, end, endings }));
  for (let i = 0; i < bars.length; i++) {
    if (!bars[i].endings || bars[i].end || bars[i + 1]?.endings) continue;
    let j = i + 1;
    while (j < bars.length && !bars[j].end && !bars[j].endings && !bars[j].start) j++;
    if (bars[j]?.end && !bars[j].endings && bars[j + 1]?.endings) for (let k = i + 1; k <= j; k++) bars[k].endings = bars[i].endings;
  }
  return bars;
}

/** Thứ tự chơi khi viết liền các đoạn lặp và các ô kết 1, 2. Trả về null nếu dấu lặp làm sót ô nhịp. */
export function playOrder(list, limit = MAX_BARS) {
  const measures = fullEndings(list);
  const order = [];
  let start = 0;
  let pass = 1;
  let ended = false; // vừa ra khỏi ô kết
  for (let i = 0; i < measures.length && order.length < limit; ) {
    const bar = measures[i];
    if ((bar.start && start !== i) || (ended && !bar.endings)) {
      start = i;
      pass = 1;
    }
    ended = false;
    if (bar.endings && !bar.endings.includes(pass)) {
      i++;
      continue;
    }
    order.push(i);
    ended = Boolean(bar.endings);
    if (bar.end && pass < bar.end) {
      pass++;
      i = start;
      ended = false;
      continue;
    }
    if (bar.end && !bar.endings) {
      start = i + 1;
      pass = 1;
    }
    i++;
  }
  return order.length < limit && new Set(order).size < measures.length ? null : order;
}

/** Viết một bè theo đúng trị số ghi trong tệp. Trả về null nếu bè chồng nốt hoặc thiếu trị số. */
function writeVoice(notes, length, hidden) {
  const events = [];
  for (const note of notes) {
    const last = events.at(-1);
    if (note.chord && last && !last.rest && last.start === note.start) last.notes.push(note);
    else events.push({ ...note, notes: note.rest ? [] : [note] });
  }
  events.sort((a, b) => a.start - b.start);
  const items = [];
  let at = 0;
  let group = null; // chùm đang viết
  const close = () => {
    if (group) items.push({ mark: "}" });
    group = null;
  };
  for (const event of events) {
    if (event.start < at - 0.8 || event.end > length + 0.8) return null;
    if (event.start > at + 0.8) {
      close();
      items.push(...gap(at, event.start, hidden ? "s" : "r"));
    }
    const ratio = `${event.actual}/${event.normal}`;
    let dur;
    if (event.rest && !event.type) {
      if (event.end - event.start > length - 1) return gap(0, length, hidden ? "s" : "r");
      dur = lengths(event.start, event.end).length === 1 ? lengths(event.start, event.end)[0][1] : null;
    } else if (event.type) {
      const nominal = (4 * QUARTER) / event.type;
      const full = nominal * (2 - 0.5 ** event.dots);
      if (Math.abs((full * event.normal) / event.actual - (event.end - event.start)) > 0.8) return null;
      dur = `${event.type}${".".repeat(event.dots)}`;
    }
    if (!dur) return null;
    if (group && group.ratio !== ratio) close();
    if (event.actual !== event.normal && !group) {
      items.push({ mark: ratio === "3/2" ? "\\t {" : ratio === "2/3" ? "\\d {" : `\\u${ratio} {` });
      const unit = event.normalType || Math.max(...events.filter((e) => e.actual === event.actual && e.type).map((e) => e.type));
      group = { ratio, stop: event.start + (event.normal * 4 * QUARTER) / unit };
    }
    if (event.notes.length) items.push({ notes: event.notes.map((n) => ({ name: n.name, midi: n.midi, tie: n.tie, finger: n.finger })), dur, short: event.notes.some((n) => n.short) });
    else items.push({ rest: (hidden ? "s" : "r") + dur });
    at = event.end;
    if (group && at >= group.stop - 0.8) close();
  }
  close();
  if (length > at + 0.8) items.push(...gap(at, length, hidden ? "s" : "r"));
  return items;
}

/**
 * @param {Element} root
 * @param {number|null} choice số thứ tự bè muốn lấy; null: tự chọn
 * @returns {{piece:object, report:string[], parts:string[], part:number}}
 */
export function readMusicXml(root, choice = null, fallbackTitle = "") {
  const parts = listParts(root);
  if (!parts.length) throw new Error("Tệp này không có nốt nhạc nào.");
  const report = [];
  const grand = parts.findIndex((p) => p.staves > 1);
  const pair = choice === null && grand < 0 && parts.length === 2;
  const part = choice !== null && parts[choice] ? choice : Math.max(0, grand);
  const main = readPart(parts[part].node);
  const other = pair ? readPart(parts[1].node) : null;
  if (parts.length > 1 && !pair) report.push(`Tệp có ${parts.length} bè, đang lấy bè "${parts[part].name}".`);
  if (pair) report.push("Tệp có hai bè một khuông: bè đầu cho tay phải, bè sau cho tay trái.");
  const { measures } = main;
  let order = playOrder(measures);
  if (!order) {
    order = measures.map((_, i) => i).slice(0, MAX_BARS);
    report.push("Dấu lặp trong tệp không khớp nhau, nên trang chơi một lượt từ đầu tới cuối.");
  }
  order = order.filter((i) => measures[i].length > 0);
  if (!order.length) throw new Error("Tệp này không có ô nhịp nào có nốt.");
  if (order.length > measures.length) report.push("Các đoạn lặp được viết liền ra.");
  if (order.length >= MAX_BARS) report.push(`Bài dài, chỉ mở ${MAX_BARS} ô đầu.`);

  // Khuông một cho tay phải, khuông hai trở đi cho tay trái. Bè một khuông thì theo khóa nhạc.
  const single = parts[part].staves === 1 && !pair;
  const handOf = (staff) => (single ? (main.clef === "F" ? "L" : "R") : staff === 1 ? "R" : "L");
  const hands = single ? [handOf(1)] : ["R", "L"];
  const take = (i, hand) => (pair ? (hand === "R" ? measures[i].notes : other.measures[i]?.notes ?? []) : measures[i].notes.filter((n) => handOf(n.staff) === hand)).map((n) => ({ ...n, voice: `${n.staff}/${n.voice}` }));
  if (parts[part].staves > 2) report.push("Bè này có hơn hai khuông: từ khuông thứ hai trở đi gộp vào tay trái.");

  const piece = { title: text(one(root, "work") ?? root, "work-title") || text(root, "movement-title") || fallbackTitle, absolute: true, meters: {}, keys: {}, lengths: {} };
  const first = measures[order[0]];
  Object.assign(piece, { time: first.time, key: first.key });
  const pickup = first.length < first.usual - 1;
  if (pickup) piece.pickup = first.length / QUARTER;
  const numberOf = (k) => k + (pickup ? 0 : 1);
  let [time, key] = [first.time, first.key];
  order.forEach((i, k) => {
    const bar = measures[i];
    if (bar.time !== time) piece.meters[numberOf(k)] = time = bar.time;
    if (bar.key !== key) piece.keys[numberOf(k)] = key = bar.key;
    if (Math.abs(bar.length - bar.usual) > 1 && !(k === 0 && pickup)) piece.lengths[numberOf(k)] = bar.length / QUARTER;
  });

  let merged = 0;
  let broken = 0;
  for (const hand of hands) {
    const heights = new Map();
    order.forEach((i) => take(i, hand).forEach((n) => n.midi && heights.set(n.voice, [...(heights.get(n.voice) ?? []), n.midi])));
    const mean = (voice) => (heights.get(voice) ?? [60]).reduce((a, b) => a + b, 0) / (heights.get(voice)?.length ?? 1);
    const rank = [...heights.keys()].sort((a, b) => (hand === "R" ? mean(b) - mean(a) : mean(a) - mean(b)));
    const lines = [[], []];
    let second = false;
    for (const i of order) {
      const { length } = measures[i];
      const notes = take(i, hand);
      const active = rank.filter((voice) => notes.some((n) => n.voice === voice && !n.rest));
      let written = active.length <= 2 ? active.map((voice, n) => writeVoice(notes.filter((x) => x.voice === voice), length, n > 0)) : [null];
      if (written.some((w) => !w)) {
        // Quá nhiều bè hoặc trị số lạ: viết lại theo lúc bấm và lúc nhả, đủ mọi nốt
        const sounding = notes.filter((n) => !n.rest);
        written = [writeBar(sounding, 0, length).items];
        written[0].forEach((item) => item.notes?.forEach((n) => (n.tie ||= sounding.some((s) => s.midi === n.midi && s.tie && s.end > length - 1))));
        merged++;
      }
      lines[0].push(...(written[0] ?? gap(0, length)), { mark: "|" });
      lines[1].push(...(written[1] ?? gap(0, length, "s")), { mark: "|" });
      second ||= Boolean(written[1]);
    }
    const [upper, two] = lines.map(toText);
    piece[hand] = upper.text;
    broken += upper.broken;
    if (second) {
      piece[`${hand}2`] = two.text;
      broken += two.broken;
    }
  }

  const named = order.map((i) => measures[i]);
  if (named.some((bar) => bar.chords.length)) {
    const list = named.slice(pickup ? 1 : 0).map((bar) => {
      const [beats, unit] = bar.time.split("/").map(Number);
      const slots = Array(beats).fill(".");
      for (const { at, name } of bar.chords) slots[Math.min(beats - 1, Math.round((at * unit) / (4 * QUARTER)))] = name;
      return slots.join(" ");
    });
    piece.chords = list.join(" | ");
  }
  const dynamics = named.map((bar, k) => [numberOf(k), bar.dynamic]).filter(([n, mark], k, all) => mark && n > 0 && mark !== all[k - 1]?.[1]);
  if (dynamics.length) piece.dyn = Object.fromEntries(dynamics);
  const [beats, unit] = piece.time.split("/").map(Number);
  const beat = unit === 8 && beats > 3 && beats % 3 === 0 ? 1.5 : 4 / unit;
  piece.tempo = Math.round(Math.min(240, Math.max(30, (main.tempo ?? 90) / beat)));
  if (!main.tempo) report.push("Tệp không ghi tốc độ, tạm để 90 nốt đen mỗi phút.");

  const lost = { ...main.lost };
  if (other) for (const k of Object.keys(lost)) lost[k] += other.lost[k];
  if (lost.grace) report.push(`Bỏ ${lost.grace} nốt hoa mỹ, vì trang chưa chấm được loại nốt này.`);
  if (lost.cue) report.push(`Bỏ ${lost.cue} nốt nhắc (nốt nhỏ của nhạc cụ khác).`);
  if (lost.unpitched) report.push(`Bỏ ${lost.unpitched} nốt gõ không có cao độ.`);
  if (lost.long) report.push(`Bỏ ${lost.long} nốt nằm ngoài bàn phím 88 phím.`);
  if (lost.quarter) report.push(`${lost.quarter} nốt nửa cung lẻ được làm tròn về phím gần nhất.`);
  if (lost.jumps) report.push("Bài có dấu quay lại (D.C., D.S., Coda). Trang viết theo thứ tự in, không tự quay lại.");
  if (merged) report.push(`${merged} ô có nhiều bè chồng nhau được viết gộp. Đủ nốt, nhưng cách viết khác bản gốc.`);
  if (broken) report.push(`${broken} dấu nối không ghép được với nốt sau, nên nốt sau phải bấm lại.`);
  return { piece, report, parts: parts.map((p) => p.name), part: pair ? null : part };
}
