/**
 * Đọc bản nhạc viết bằng một phần nhỏ cú pháp LilyPond (\relative):
 *
 *   c4-1 d e8 fis g2.-5    tên nốt (is = thăng, es = giáng), độ dài, số ngón
 *   c' c,                  lên, xuống một quãng tám
 *   <c e g>2  q            hợp âm, lặp lại hợp âm trước
 *   r4  R1  R2.*4          dấu lặng, lặng cả ô
 *   c4~ c                  dấu nối
 *   c4-.                   nảy ngón (staccato)
 *   \t { c8 e g }          chùm ba (3 nốt trong thời gian của 2)
 *   \clef treble           đổi khóa giữa bài (treble hoặc bass)
 *   |                      vạch nhịp, chỉ để dễ đọc và để kiểm tra
 */
import { completeFingering } from "./fingering.js";

/** Số tick trong một nốt đen. Chia hết cho 3, 8 nên đủ cho chùm ba và móc kép. */
export const QUARTER = 96;
const WHOLE = QUARTER * 4;

const STEPS = "cdefgab";
const SEMITONES = [0, 2, 4, 5, 7, 9, 11];
export const NOTE_NAMES = ["Đô", "Rê", "Mi", "Fa", "Sol", "La", "Si"];

const NOTE = /^([a-g])(isis|eses|is|es|s)?([',]*)[!?]?/;
const DURATION = /^(16|32|1|2|4|8)(\.*)/;
const TOKEN = /\\clef\s+(?:treble|bass)|\\t|\{|\}|\||q[^\s{}|]*|<[^>]*>[^\s{}|]*|[^\s{}|]+/g;

/** @typedef {{midi:number, step:number, alter:number, octave:number, finger:number|null, tied:boolean, id:string}} Pitch */
/** @typedef {{start:number, ticks:number, base:number, dots:number, rest:boolean, wholeRest:boolean, triplet:number|null, clef:string|null, staccato:boolean, tieNext:boolean, pitches:Pitch[], id:string}} Event */

export function midiOf(step, alter, octave) {
  return 12 * (octave + 1) + SEMITONES[step] + alter;
}

export function noteName({ step, alter }) {
  return NOTE_NAMES[step] + (alter > 0 ? " thăng" : alter < 0 ? " giáng" : "");
}

/** Tên ngắn cho phím đen, dùng khi chỉ biết số MIDI. */
export function midiName(midi, flats = false) {
  const pc = ((midi % 12) + 12) % 12;
  const white = SEMITONES.indexOf(pc);
  if (white >= 0) return NOTE_NAMES[white];
  return flats ? `${NOTE_NAMES[SEMITONES.indexOf(pc + 1)]} giáng` : `${NOTE_NAMES[SEMITONES.indexOf(pc - 1)]} thăng`;
}

/**
 * @param {string} text
 * @param {{octave:number, prefix:string, absolute?:boolean}} options octave: quãng tám của nốt Đô làm mốc.
 *   absolute: tên nốt không phụ thuộc nốt trước (c = Đô quãng 3, c' = Đô giữa)
 * @returns {{events: Event[], bars: number[]}} bars: vị trí các vạch nhịp trong bản gốc
 */
export function parseVoice(text, { octave, prefix, absolute = false }) {
  const events = [];
  const bars = [];
  let ref = { step: 0, octave: absolute ? 3 : octave };
  const home = ref;
  let time = 0;
  let base = 4;
  let dots = 0;
  let triplet = null;
  let triplets = 0;
  let chord = null;
  let tied = new Set();
  let clef = null; // null: khóa mặc định của tay đó

  const readPitch = (src, previous) => {
    const from = absolute ? home : previous;
    const m = NOTE.exec(src);
    if (!m) throw new Error(`${prefix}: không đọc được nốt "${src}"`);
    const step = STEPS.indexOf(m[1]);
    const alter = { is: 1, isis: 2, es: -1, s: -1, eses: -2 }[m[2]] ?? 0;
    // \relative: chọn quãng tám gần nốt trước nhất (không quá quãng 4)
    let diff = step - from.step;
    if (!absolute && diff > 3) diff -= 7;
    if (!absolute && diff < -3) diff += 7;
    const position = from.octave * 7 + from.step + diff;
    const marks = [...m[3]].reduce((a, c) => a + (c === "'" ? 1 : -1), 0);
    const oct = Math.floor(position / 7) + marks;
    return { pitch: { step, alter, octave: oct, midi: midiOf(step, alter, oct), finger: null }, rest: src.slice(m[0].length) };
  };
  const readFinger = (src) => {
    const m = /-([1-5])/.exec(src);
    return m ? Number(m[1]) : null;
  };

  const add = (pitches, tail, extra = {}) => {
    const m = DURATION.exec(tail);
    if (m) {
      base = Number(m[1]);
      dots = m[2].length;
      tail = tail.slice(m[0].length);
    }
    let ticks = WHOLE / base;
    for (let d = 0, half = ticks / 2; d < dots; d++, half /= 2) ticks += half;
    if (triplet !== null) ticks = (ticks * 2) / 3;
    const repeat = Number(/^\*(\d+)/.exec(tail)?.[1] ?? 1);
    for (let i = 0; i < repeat; i++) {
      const id = `${prefix}${events.length}`;
      events.push({
        id, start: time, ticks, base, dots, triplet,
        rest: pitches.length === 0, wholeRest: false, clef,
        staccato: tail.includes("-."), tieNext: tail.includes("~"),
        pitches: pitches.map((p, k) => ({ ...p, tied: tied.has(p.midi), id: `${id}-${k}` })),
        ...extra,
      });
      time += ticks;
    }
    if (pitches.length) tied = new Set(tail.includes("~") ? pitches.map((p) => p.midi) : []);
    return tail;
  };

  for (const [token] of text.matchAll(TOKEN)) {
    if (token === "|") bars.push(time);
    else if (token.startsWith("\\clef")) clef = token.split(/\s+/)[1];
    else if (token === "\\t") triplet = triplets++;
    else if (token === "{") continue;
    else if (token === "}") triplet = null;
    else if (token[0] === "r") add([], token.slice(1));
    else if (token[0] === "R") add([], token.slice(1), { wholeRest: true });
    else if (token[0] === "q") add(chord.map((p) => ({ ...p, finger: null })), token.slice(1));
    else if (token[0] === "<") {
      const close = token.indexOf(">");
      let from = ref;
      chord = token.slice(1, close).trim().split(/\s+/).map((src, i) => {
        const { pitch, rest } = readPitch(src, from);
        pitch.finger = readFinger(rest);
        from = pitch;
        if (i === 0) ref = pitch;
        return pitch;
      });
      add(chord, token.slice(close + 1));
    } else {
      const { pitch, rest } = readPitch(token, ref);
      pitch.finger = readFinger(rest);
      ref = pitch;
      add([pitch], rest);
    }
  }
  return { events, bars, length: time };
}

const KEYS = { C: 0, G: 1, D: 2, A: 3, E: 4, F: -1, Bb: -2, Eb: -3, Am: 0, Em: 1, Dm: -1, Gm: -2 };

/**
 * @param {object} piece mục trong js/course/pieces.js
 */
export function buildScore(piece) {
  const [beats, unit] = (piece.time ?? "4/4").split("/").map(Number);
  const measure = (WHOLE / unit) * beats;
  const pickup = piece.pickup ? (WHOLE / 4) * piece.pickup : 0;
  const hands = {};
  let length = 0;
  for (const hand of ["R", "L"]) {
    if (!piece[hand]) continue;
    const voice = parseVoice(piece[hand], { octave: piece[`octave${hand}`] ?? (hand === "R" ? 4 : 3), prefix: hand, absolute: piece.absolute });
    completeFingering(voice.events, hand);
    hands[hand] = voice;
    length = Math.max(length, voice.length);
    for (const bar of voice.bars) {
      if ((bar - pickup) % measure !== 0 && bar !== voice.length) {
        throw new Error(`${piece.id}: vạch nhịp lệch ở tay ${hand}, tick ${bar}`);
      }
    }
  }
  if (hands.R && hands.L && hands.R.length !== hands.L.length) {
    throw new Error(`${piece.id}: hai tay dài khác nhau (${hands.R.length} và ${hands.L.length})`);
  }

  const measures = [];
  for (let start = 0, i = 0; start < length; i++) {
    const end = Math.min(length, start + (i === 0 && pickup ? pickup : measure));
    measures.push({ index: i, start, end });
    start = end;
  }

  // Nhịp 6/8 đếm theo nốt đen chấm, các nhịp khác theo mẫu số.
  const compound = unit === 8 && beats > 3 && beats % 3 === 0;
  const beat = compound ? (WHOLE / 8) * 3 : WHOLE / unit;
  return {
    id: piece.id, title: piece.title, key: piece.key ?? "C", fifths: KEYS[piece.key ?? "C"],
    beats, unit, measure, pickup, beat, compound, length, measures, hands,
    tempo: piece.tempo ?? 72, chords: piece.chords ?? null,
    steps: buildSteps(hands),
  };
}

/**
 * Gộp hai tay thành các "bước": mỗi bước là những phím phải gõ cùng lúc.
 * Nốt nối (tied) không gõ lại nên không nằm trong bước nào.
 */
function buildSteps(hands) {
  const map = new Map();
  for (const [hand, { events }] of Object.entries(hands)) {
    events.forEach((event, index) => {
      for (const pitch of event.pitches) {
        if (pitch.tied) continue;
        let ticks = event.ticks;
        // cộng thêm độ dài các nốt nối phía sau
        for (let k = index; events[k].tieNext && events[k + 1]?.pitches.some((p) => p.midi === pitch.midi); k++) ticks += events[k + 1].ticks;
        if (!map.has(event.start)) map.set(event.start, []);
        map.get(event.start).push({ midi: pitch.midi, hand, finger: pitch.finger, ticks, id: pitch.id, event: event.id, step: pitch.step, alter: pitch.alter });
      }
    });
  }
  return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([start, notes], index) => ({ index, start, notes }));
}

/** Lọc các bước theo tay đang tập. */
export function stepsFor(score, hands) {
  return score.steps
    .map((s) => ({ ...s, notes: s.notes.filter((n) => hands.includes(n.hand)) }))
    .filter((s) => s.notes.length)
    .map((s, index) => ({ ...s, index }));
}
