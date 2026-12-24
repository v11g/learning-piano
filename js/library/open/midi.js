/** Đọc tệp MIDI chuẩn: nốt, nhịp, giọng, tốc độ. MIDI không ghi khuông hay bè, nên phải làm tròn nhịp và chia hai tay. */
import { KEYS, QUARTER } from "../../practice/score.js";
import { MAX_BARS, keyFor } from "./musicxml.js";
import { pitchText, spell, toText, writeBar } from "./write.js";

const MAX_NOTES = 20000;

export function parseMidi(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (at) => String.fromCharCode(...bytes.subarray(at, at + 4));
  if (bytes.length < 14 || tag(0) !== "MThd") throw new Error("Tệp này không phải tệp MIDI.");
  const division = view.getUint16(12);
  if (division & 0x8000) throw new Error("Tệp MIDI này đếm theo khung hình phim nên không ra được khuông nhạc.");
  const scale = QUARTER / Math.max(1, division);
  const tracks = [];
  const tempos = [];
  const times = [];
  const keys = [];
  let count = 0;
  let tiny = 0; // nốt bấm nhả cùng lúc, thường là nốt hoa mỹ
  for (let at = 8 + view.getUint32(4); at + 8 <= bytes.length; ) {
    const size = view.getUint32(at + 4);
    const end = Math.min(bytes.length, at + 8 + size);
    if (tag(at) !== "MTrk") {
      at = at + 8 + size;
      continue;
    }
    let i = at + 8;
    let tick = 0;
    let running = 0;
    let name = "";
    const channels = new Map(); // kênh → { notes, open, program }
    const vary = () => {
      let value = 0;
      for (let k = 0; k < 4 && i < end; k++) {
        const byte = bytes[i++];
        value = value * 128 + (byte & 127);
        if (byte < 128) break;
      }
      return value;
    };
    while (i < end) {
      tick += vary();
      let status = bytes[i];
      if (status >= 0x80) i++;
      else status = running;
      if (status === 0xff) {
        const type = bytes[i++];
        const length = vary();
        const data = bytes.subarray(i, i + length);
        i += length;
        if (type === 0x2f) break;
        if (type === 0x03 && !name) name = new TextDecoder().decode(data).trim();
        if (type === 0x51 && length === 3) tempos.push([tick * scale, 60e6 / (data[0] * 65536 + data[1] * 256 + data[2])]);
        if (type === 0x58 && length >= 2 && data[0] > 0 && data[1] <= 4) times.push([tick * scale, `${data[0]}/${2 ** data[1]}`]);
        if (type === 0x59 && length >= 2) keys.push([tick * scale, keyFor((data[0] << 24) >> 24, data[1] === 1)]);
        continue;
      }
      if (status === 0xf0 || status === 0xf7) {
        i += vary();
        continue;
      }
      if (status < 0x80) throw new Error("Tệp MIDI bị hỏng, không đọc được.");
      running = status;
      const kind = status >> 4;
      const channel = status & 15;
      if (!channels.has(channel)) channels.set(channel, { notes: [], open: new Map(), program: null });
      const own = channels.get(channel);
      const a = bytes[i++];
      const b = kind === 0xc || kind === 0xd ? 0 : bytes[i++];
      if (kind === 0xc) own.program ??= a;
      if (kind === 0x9 || kind === 0x8) {
        const started = own.open.get(a);
        if (started !== undefined) {
          if (tick > started) own.notes.push({ midi: a, start: started * scale, end: tick * scale });
          else tiny++;
          own.open.delete(a);
        }
        if (kind === 0x9 && b > 0) {
          own.open.set(a, tick);
          if (++count > MAX_NOTES) throw new Error("Tệp MIDI có quá nhiều nốt để làm bài tập.");
        }
      }
    }
    for (const own of channels.values()) tiny += own.open.size;
    for (const [channel, own] of channels) if (own.notes.length) tracks.push({ name: name || `Bè ${tracks.length + 1}`, channel, program: own.program, notes: own.notes });
    at = at + 8 + size;
  }
  return { tracks, tempos, times, keys, tiny };
}

/** Đoán giọng từ các nốt khi tệp không ghi (so với khuôn Krumhansl). */
function guessKey(notes) {
  const major = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const minor = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const weight = Array(12).fill(0);
  for (const n of notes) weight[n.midi % 12] += Math.min(QUARTER * 2, n.end - n.start);
  const likeness = (shape, root) => {
    const mean = (list) => list.reduce((a, b) => a + b, 0) / 12;
    const [ma, mb] = [mean(shape), mean(weight)];
    let [top, a2, b2] = [0, 0, 0];
    for (let i = 0; i < 12; i++) {
      const [a, b] = [shape[i] - ma, weight[(i + root) % 12] - mb];
      top += a * b;
      a2 += a * a;
      b2 += b * b;
    }
    return top / Math.sqrt(a2 * b2 || 1);
  };
  const roots = { C: 0, G: 7, D: 2, A: 9, E: 4, B: 11, F: 5, Bb: 10, Eb: 3, Ab: 8, Db: 1, Gb: 6 };
  let best = ["C", -1];
  for (const [name, root] of Object.entries(roots)) {
    const relative = Object.keys(KEYS).find((k) => k.endsWith("m") && KEYS[k] === KEYS[name]);
    for (const [key, value] of [[name, likeness(major, root)], [relative, likeness(minor, (root + 9) % 12)]]) if (value > best[1]) best = [key, value];
  }
  return best[0];
}

/** Đưa một mốc về lưới của phách: móc kép hoặc chùm ba, tùy phách đó gần với lưới nào hơn. */
function quantize(notes) {
  const beats = new Map();
  for (const n of notes) {
    const k = Math.floor((n.start + 4) / QUARTER);
    beats.set(k, [...(beats.get(k) ?? []), n.start - k * QUARTER]);
  }
  const grid = new Map();
  let error = 0;
  for (const [k, list] of beats) {
    const off = (unit) => list.reduce((sum, t) => sum + Math.abs(t - Math.round(t / unit) * unit), 0);
    const [two, three] = [off(24), off(32)];
    grid.set(k, three < two * 0.6 && list.some((t) => t > 8 && t < 88) ? 32 : 24);
    error += Math.min(two, three);
  }
  const snap = (t) => {
    const k = Math.floor((t + 4) / QUARTER);
    const unit = grid.get(k) ?? 24;
    return k * QUARTER + Math.round((t - k * QUARTER) / unit) * unit;
  };
  const result = notes.map((n) => {
    const start = snap(n.start);
    const unit = grid.get(Math.floor(start / QUARTER)) ?? 24;
    return { ...n, start, end: Math.max(start + unit, snap(n.end)) };
  });
  return { notes: result, error: error / Math.max(1, notes.length) };
}

/** Bản thu tay hay nhả phím sớm: kéo nốt tới nốt kế nếu chỉ hở dưới nửa phách, cho khuông nhạc đỡ dấu lặng vụn. */
function fillGaps(notes) {
  const starts = [...new Set(notes.map((n) => n.start))].sort((a, b) => a - b);
  return notes.map((n) => {
    const next = starts.find((t) => t >= n.end);
    return next && next - n.end <= QUARTER / 2 && next - n.start <= QUARTER * 2 && starts.find((t) => t > n.start) === next ? { ...n, end: next } : n;
  });
}

/** Đặt tên nốt. Nốt ngoài giọng đi lên nửa cung thì viết thăng, đi xuống nửa cung thì viết giáng. */
function nameNotes(notes, fifths) {
  const list = [...notes].sort((a, b) => a.start - b.start || a.midi - b.midi);
  return list.map((n, i) => {
    let name = spell(n.midi, fifths);
    const at = list.slice(i + 1, i + 12).find((x) => x.start > n.start)?.start;
    const near = (step) => list.slice(i + 1, i + 12).some((x) => x.start === at && x.midi === n.midi + step);
    const inKey = spell(n.midi, fifths).alter === spellInKey(name.step, fifths);
    if (!inKey) for (const [step, order] of [[1, fifths + 5], [-1, fifths - 3]]) if (near(step)) name = spell(n.midi, order);
    return { ...n, name: pitchText(name) };
  });
}
const spellInKey = (step, fifths) => {
  const place = [1, 3, 5, 0, 2, 4, 6][step]; // thứ tự thăng: Fa Đô Sol Rê La Mi Si
  return fifths > place ? 1 : fifths < 0 && 6 - place < -fifths ? -1 : 0;
};

/** Chia nốt của một bè duy nhất cho hai tay: theo chỗ trống lớn nhất quanh Đô giữa, không để một tay ôm quá một quãng mười. */
function splitHands(notes) {
  const groups = new Map();
  for (const n of notes) groups.set(n.start, [...(groups.get(n.start) ?? []), n]);
  const R = [];
  const L = [];
  let edge = 60;
  for (const [, list] of [...groups].sort((a, b) => a[0] - b[0])) {
    list.sort((a, b) => a.midi - b.midi);
    let cut = list.filter((n) => n.midi < edge).length;
    if (list.length > 1) {
      let best = -Infinity;
      for (let k = 0; k <= list.length; k++) {
        const [low, high] = [list.slice(0, k), list.slice(k)];
        const span = (x) => (x.length ? x.at(-1).midi - x[0].midi : 0);
        const space = k && k < list.length ? list[k].midi - list[k - 1].midi : 0;
        const middle = k && k < list.length ? (list[k].midi + list[k - 1].midi) / 2 : k ? list[k - 1].midi + 3 : list[0].midi - 3;
        const score = space - Math.abs(middle - 60) * 0.7 - Math.max(0, span(low) - 14) * 4 - Math.max(0, span(high) - 14) * 4 - Math.max(0, low.length - 5) * 20 - Math.max(0, high.length - 5) * 20;
        if (score > best) [best, cut] = [score, k];
      }
    }
    L.push(...list.slice(0, cut));
    R.push(...list.slice(cut));
    if (cut && cut < list.length) edge = Math.min(66, Math.max(54, (list[cut].midi + list[cut - 1].midi) / 2));
  }
  return { R, L };
}

/** Xếp nốt của một tay vào hai bè. Không còn chỗ thì cắt ngắn nốt đang ngân, và đếm lại để báo. */
function twoVoices(notes, hand) {
  const groups = new Map();
  for (const n of notes) {
    const k = `${n.start}/${n.end}`;
    groups.set(k, [...(groups.get(k) ?? []), n]);
  }
  const list = [...groups.values()].map((g) => ({ start: g[0].start, end: g[0].end, notes: g, height: g.reduce((s, n) => s + n.midi, 0) / g.length }));
  list.sort((a, b) => a.start - b.start || (hand === "R" ? b.height - a.height : a.height - b.height));
  const voices = [[], []];
  let cut = 0;
  for (const chunk of list) {
    let place = voices.findIndex((v) => !v.length || v.at(-1).end <= chunk.start + 0.5);
    if (place < 0) {
      place = voices.findIndex((v) => v.at(-1).start < chunk.start);
      if (place < 0) {
        // Cùng lúc bấm mà khác độ dài, cả hai bè đều bận: nhập vào hợp âm của bè thứ hai
        const host = voices[1].at(-1);
        host.notes.push(...chunk.notes);
        cut++;
        continue;
      }
      voices[place].at(-1).end = chunk.start;
      cut++;
    }
    voices[place].push(chunk);
  }
  return { voices: voices.map((v) => v.flatMap((c) => c.notes.map((n) => ({ ...n, start: c.start, end: c.end })))), cut };
}

export function readMidi(bytes, choice = null, fallbackTitle = "") {
  const { tracks, tempos, times, keys, tiny } = parseMidi(bytes);
  const drums = tracks.filter((t) => t.channel === 9);
  const all = tracks.filter((t) => t.channel !== 9);
  if (!all.length) throw new Error("Tệp MIDI này không có nốt nào chơi được trên piano.");
  const report = ["MIDI chỉ ghi lúc bấm và lúc nhả phím, nên khuông nhạc do trang suy ra và có thể khác bản in. Bài có nhịp lấy đà thì vạch nhịp có thể lệch."];
  if (tiny) report.push(`Bỏ ${tiny} nốt không có độ dài, thường là nốt hoa mỹ.`);
  if (drums.length) report.push("Bỏ bè trống.");
  const mean = (t) => t.notes.reduce((s, n) => s + n.midi, 0) / t.notes.length;
  const pianos = all.filter((t) => (t.program ?? 0) < 8);
  let used;
  let part = null;
  if (choice !== null && all[choice]) {
    used = [all[choice]];
    part = choice;
  } else if (all.length <= 2) used = all;
  else if (pianos.length) used = pianos;
  else {
    part = all.reduce((best, t, i) => (t.notes.length > all[best].notes.length ? i : best), 0);
    used = [all[part]];
  }
  if (used.length < all.length) report.push(`Tệp có ${all.length} bè, đang lấy ${used.map((t) => `"${t.name}"`).join(" và ")}.`);
  const outside = used.flatMap((t) => t.notes).filter((n) => n.midi < 21 || n.midi > 108).length;
  if (outside) report.push(`Bỏ ${outside} nốt nằm ngoài bàn phím 88 phím.`);
  const flat = used.map((t) => t.notes.filter((n) => n.midi >= 21 && n.midi <= 108));
  const tidy = quantize(flat.flatMap((notes, i) => notes.map((n) => ({ ...n, track: i }))));
  const loose = tidy.error > 1.5;
  if (loose) report.push("Nốt trong tệp không bám phách, có lẽ là bản thu tay. Trang đã làm tròn, nên nhịp có thể sai.");
  let hands;
  if (used.length === 2) {
    const upper = mean(used[0]) >= mean(used[1]) ? 0 : 1;
    hands = { R: tidy.notes.filter((n) => n.track === upper), L: tidy.notes.filter((n) => n.track !== upper) };
  } else if (used.length > 2 && used.some((t) => mean(t) >= 60) && used.some((t) => mean(t) < 60)) {
    hands = { R: tidy.notes.filter((n) => mean(used[n.track]) >= 60), L: tidy.notes.filter((n) => mean(used[n.track]) < 60) };
    report.push("Các bè cao được giao cho tay phải, các bè trầm cho tay trái.");
  } else {
    hands = splitHands(tidy.notes);
    if (hands.R.length && hands.L.length) report.push("Tệp không tách hai tay, trang tự chia theo độ cao.");
  }

  // Các ô nhịp
  times.sort((a, b) => a[0] - b[0]);
  const last = Math.max(...tidy.notes.map((n) => n.end));
  const bars = [];
  for (let at = 0; at < last - 1 && bars.length < MAX_BARS; ) {
    const time = times.findLast(([t]) => t <= at + 1)?.[1] ?? "4/4";
    const [beats, unit] = time.split("/").map(Number);
    bars.push({ at, time, end: at + (beats * 4 * QUARTER) / unit });
    at = bars.at(-1).end;
  }
  if (bars.at(-1).end < last - 1) report.push(`Bài dài, chỉ mở ${MAX_BARS} ô đầu.`);
  while (bars.length > 1 && !tidy.notes.some((n) => n.start < bars[0].end)) bars.shift(); // bỏ các ô trống ở đầu
  const guessed = guessKey(tidy.notes);
  const written = keys.filter(([, k]) => k);
  const key = written.length && !(written.length === 1 && written[0][1] === "C") ? written[0][1] : guessed;
  if (!written.length) report.push("Tệp không ghi giọng, trang đoán theo các nốt.");
  const piece = { title: fallbackTitle || used[0].name, absolute: true, time: bars[0].time, key, meters: {}, keys: {}, lengths: {} };
  bars.forEach((bar, k) => k && bar.time !== bars[k - 1].time && (piece.meters[k + 1] = bar.time));
  const fifths = KEYS[key];
  let cut = 0;
  let moved = 0;
  for (const hand of ["R", "L"]) {
    if (!hands[hand].length) continue;
    const { voices, cut: short } = twoVoices(nameNotes(loose ? fillGaps(hands[hand]) : hands[hand], fifths), hand);
    cut += short;
    voices.forEach((notes, v) => {
      if (!notes.length) return;
      const items = bars.flatMap((bar) => {
        const [beats, unit] = bar.time.split("/").map(Number);
        const result = writeBar(notes, bar.at, bar.end, { unit: unit === 8 ? (beats % 3 === 0 ? QUARTER * 1.5 : QUARTER / 2) : QUARTER, rest: v ? "s" : "r" });
        moved += result.moved;
        return [...result.items, { mark: "|" }];
      });
      piece[hand + (v ? "2" : "")] = toText(items).text;
    });
  }
  if (cut) report.push(`${cut} nốt ngân dài được viết ngắn lại, vì một tay chỉ viết được hai bè.`);
  if (moved) report.push(`${moved} chỗ được dời nhẹ về phách gần nhất.`);
  const quarter = tempos[0]?.[1] ?? 120;
  if (new Set(tempos.map(([, t]) => Math.round(t / 4))).size > 1) report.push("Tốc độ trong tệp thay đổi, trang dùng tốc độ lúc đầu.");
  const [beats, unit] = piece.time.split("/").map(Number);
  piece.tempo = Math.round(Math.min(240, Math.max(30, quarter / (unit === 8 && beats > 3 && beats % 3 === 0 ? 1.5 : 4 / unit))));
  return { piece, report, parts: all.map((t) => t.name), part };
}
