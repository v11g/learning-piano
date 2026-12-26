/** Hình minh họa trong bài học: khuông nhạc + phím đàn chạy cùng nhau, và thanh độ dài nốt. */
import { audio, now } from "../audio/engine.js";
import { loadPiano, playClick, playNote, stopPlaying } from "../audio/player.js";
import { hub } from "../input/hub.js";
import { buildScore, midiName } from "../practice/score.js";
import { choice, h, icon } from "./dom.js";
import { isBlack, keyboardLayout, rangeFor } from "./keyboard-layout.js";
import { Notation } from "./notation.js";

const SVG = "http://www.w3.org/2000/svg";
let stopCurrent = null; // chỉ một hình được phát tại một lúc
export function takeOver(stop) {
  if (stopCurrent !== stop) stopCurrent?.();
  stopCurrent = stop;
}
export function release(stop) {
  if (stopCurrent === stop) stopCurrent = null;
}

function svg(tag, attributes, parent) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  parent?.append(node);
  return node;
}

/** Bàn phím phẳng. show(Map midi → {hand, finger}) tô các phím đang bấm. */
export function flatKeyboard(from, to, { onKey, label = "Bàn phím" } = {}) {
  const layout = keyboardLayout(from, to);
  const unit = 40;
  const root = svg("svg", { viewBox: `0 0 ${layout.width * unit} 150`, class: "flat-keyboard", role: "img", "aria-label": label });
  const keys = new Map();
  for (const black of [false, true]) {
    for (const key of layout.keys.filter((k) => k.black === black)) {
      const width = key.width * unit;
      const x = key.x * unit;
      const group = svg("g", { class: `key ${black ? "black" : "white"}` }, root);
      svg("rect", { x: x - width / 2 + 0.75, y: 1, width: width - 1.5, height: black ? 92 : 148, rx: black ? 3 : 4 }, group);
      const text = svg("text", { x, y: black ? 78 : 128, "text-anchor": "middle" }, group);
      if (key.midi === 60) {
        svg("text", { x, y: 143, "text-anchor": "middle", class: "middle-c" }, group).textContent = "Đô giữa";
      }
      if (onKey) group.addEventListener("pointerdown", () => onKey(key.midi));
      keys.set(key.midi, { group, text });
    }
  }
  const show = (active) => {
    for (const [midi, { group, text }] of keys) {
      const on = active.get(midi);
      group.dataset.hand = on?.hand ?? "";
      group.dataset.state = on?.state ?? "";
      text.textContent = on ? (on.finger ?? "") : "";
    }
  };
  return { root, show };
}

export function demoVisual({ caption, piece }) {
  const score = buildScore({ id: "demo", ...piece });
  const midis = score.steps.flatMap((s) => s.notes.map((n) => n.midi));
  const host = h("div.demo-notation");
  const notation = new Notation(host);
  const keyboard = flatKeyboard(...rangeFor(midis, 14), {
    onKey: (midi) => sound(midi),
    label: `Bàn phím, các nốt ${[...new Set(midis)].map((m) => midiName(m)).join(", ")}`,
  });
  const button = h("button", { type: "button", onclick: toggle }, icon("play"), h("span", "Nghe và xem"));
  const root = h("figure.visual", h("figcaption", caption), host, keyboard.root, button);
  let frame = 0;

  const showStep = (step) => {
    notation.clearMarks();
    for (const n of step.notes) notation.mark(n.id, "now");
    keyboard.show(new Map(step.notes.map((n) => [n.midi, n])));
  };
  async function sound(midi) {
    audio();
    await loadPiano().catch(() => {});
    const t = now() + 0.02;
    hub.mute(t, t + 1);
    playNote({ midi, at: t, duration: 1 });
    keyboard.show(new Map([[midi, { hand: "R" }]]));
  }
  async function toggle() {
    if (root.playing) return stop();
    stopCurrent?.();
    audio();
    try {
      await loadPiano();
    } catch {
      button.lastChild.textContent = "Chưa tải được tiếng, thử lại";
      return;
    }
    root.playing = true;
    stopCurrent = stop;
    button.replaceChildren(icon("stop"), h("span", "Dừng"));
    const spt = 60 / score.tempo / score.beat;
    const zero = now() + 0.15;
    for (const s of score.steps) for (const n of s.notes) playNote({ midi: n.midi, at: zero + s.start * spt, duration: n.ticks * spt * 0.95 });
    hub.mute(zero, zero + score.length * spt);
    let shown = -1;
    const run = () => {
      const tick = (now() - zero) / spt;
      notation.follow(Math.max(0, tick));
      const at = score.steps.findLastIndex((s) => s.start <= tick);
      if (at !== shown && at >= 0) showStep(score.steps[(shown = at)]);
      if (tick < score.length) frame = requestAnimationFrame(run);
      else stop();
    };
    frame = requestAnimationFrame(run);
  }
  function stop() {
    cancelAnimationFrame(frame);
    if (root.playing) {
      stopPlaying();
      hub.unmute();
    }
    root.playing = false;
    stopCurrent = null;
    button.replaceChildren(icon("play"), h("span", "Nghe và xem"));
    rest();
  }
  function rest() {
    notation.follow(0);
    showStep(score.steps[0]);
  }
  notation.render(score, { hands: "RL", names: true, fingers: "all" });
  rest();
  const observer = new ResizeObserver(() => notation.layout());
  observer.observe(host);
  root.dispose = () => {
    stop();
    observer.disconnect();
  };
  return root;
}

/** Các hàng thanh dài ngắn trên cùng một trục phách. Số âm là chỗ im. */
export function rhythmVisual({ caption, beats, rows }) {
  const playhead = h("i.playhead");
  const lines = rows.map(([name, lengths], r) => {
    const button = h("button", { type: "button", "aria-label": `Nghe hàng ${name}`, onclick: () => play(r) }, icon("play"));
    return h("div.rhythm-row", button, h("span.rhythm-name", name),
      h("div.rhythm-bars", lengths.map((d) => h(`i${d < 0 ? ".rest" : ""}`, { style: `width:${(100 * Math.abs(d)) / beats}%` }))));
  });
  const axis = h("div.rhythm-row.rhythm-axis", h("span"), h("span"), h("div.rhythm-bars", Array.from({ length: beats }, (_, i) => h("b", { style: `width:${100 / beats}%` }, String(i + 1)))));
  const chart = h("div.rhythm", axis, lines, h("div.rhythm-track", playhead));
  const root = h("figure.visual", h("figcaption", caption), chart);
  let frame = 0;

  async function play(row) {
    stopCurrent?.();
    audio();
    try {
      await loadPiano();
    } catch {
      return;
    }
    stopCurrent = stop;
    const beat = beats > 4 ? 0.42 : 0.75;
    const zero = now() + 0.12;
    let t = 0;
    for (const d of rows[row][1]) {
      if (d > 0) playNote({ midi: 67, at: zero + t * beat, duration: d * beat * 0.92 });
      t += Math.abs(d);
    }
    for (let i = 0; i < beats; i++) playClick(zero + i * beat, i === 0);
    hub.mute(zero, zero + beats * beat);
    lines.forEach((l, i) => l.classList.toggle("is-playing", i === row));
    const run = () => {
      const at = (now() - zero) / beat / beats;
      playhead.style.left = `${Math.max(0, Math.min(1, at)) * 100}%`;
      playhead.style.opacity = 1;
      if (at < 1) frame = requestAnimationFrame(run);
      else stop();
    };
    frame = requestAnimationFrame(run);
  }
  function stop() {
    cancelAnimationFrame(frame);
    stopPlaying();
    hub.unmute();
    lines.forEach((l) => l.classList.remove("is-playing"));
    playhead.style.opacity = 0;
    stopCurrent = null;
  }
  root.dispose = () => stopCurrent === stop && stop();
  return root;
}
const TONICS = [["C", 0], ["D", 2], ["E", 4], ["F", 5], ["G", 7], ["A", 9], ["Bb", 10]];
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const DEGREES = { I: 0, ii: 1, iii: 2, IV: 3, V: 4, vi: 5 };

/** Tên hợp âm ở một bậc của gam trưởng, viết đúng bậc chữ cái: IV của F là Bb chứ không phải A#. */
export function chordAt([name, pitch], degree) {
  const at = DEGREES[degree];
  const letter = "CDEFGAB"[("CDEFGAB".indexOf(name[0]) + at) % 7];
  const target = pitch + MAJOR[at];
  const alter = ((target - MAJOR["CDEFGAB".indexOf(letter)] + 18) % 12) - 6;
  const minor = degree === degree.toLowerCase();
  return { name: letter + (alter > 0 ? "#" : alter < 0 ? "b" : "") + (minor ? "m" : ""), semitones: target % 12, minor };
}

/**
 * Bảng đổi giọng: chọn giọng, mỗi bậc hiện hợp âm tương ứng, bấm để nghe.
 * `song` là khoảng [thấp nhất, cao nhất] của một bài tính từ nốt chủ, tô sẵn hai phím đó.
 */
export function keysVisual({ caption, degrees, song }) {
  const keyboard = flatKeyboard(48, 84, { label: "Bàn phím" });
  const buttons = h("div.degrees");
  let tonic = TONICS[song ? 4 : 0];
  let timers = [];
  const root = h("figure.visual.keys-visual", h("figcaption", caption),
    choice("Giọng", TONICS.map((t) => [t[0], t[0]]), tonic[0], (name) => {
      stop();
      tonic = TONICS.find((t) => t[0] === name);
      draw();
    }), buttons, keyboard.root,
    h("div.row", song
      ? [h("button", { type: "button", onclick: () => ends(0) }, icon("play"), h("span", "Nốt thấp nhất")), h("button", { type: "button", onclick: () => ends(1) }, icon("play"), h("span", "Nốt cao nhất"))]
      : h("button", { type: "button", onclick: () => play(degrees) }, icon("play"), h("span", "Nghe cả vòng"))));

  // Giọng Sol: Rê ngay trên Đô giữa tới Rê phía trên. Các giọng khác lấy vị trí gần đó nhất.
  const base = () => (tonic[1] > 7 ? 48 : 60) + tonic[1];
  const range = () => song.map((n) => base() + n);
  const rest = () => keyboard.show(new Map(song ? range().map((m) => [m, { hand: "R" }]) : []));
  function draw() {
    buttons.replaceChildren(...degrees.map((d) => h("button.degree", { type: "button", onclick: () => play([d]) }, h("small", d), h("b", chordAt(tonic, d).name))));
    rest();
  }
  async function begin() {
    stopCurrent?.();
    audio();
    await loadPiano();
    stopCurrent = stop;
    return now() + 0.1;
  }
  const later = (at, run) => timers.push(setTimeout(run, Math.max(0, (at - now()) * 1000)));
  async function play(list) {
    const zero = await begin().catch(() => null);
    if (zero === null) return;
    const length = 1.2;
    list.forEach((d, i) => {
      const chord = chordAt(tonic, d);
      const low = 60 + (chord.semitones > 7 ? chord.semitones - 12 : chord.semitones);
      const midis = [low, low + (chord.minor ? 3 : 4), low + 7];
      for (const midi of [low - 12, ...midis]) playNote({ midi, at: zero + i * length, duration: length * 0.95, gain: 0.55 });
      later(zero + i * length, () => keyboard.show(new Map(midis.map((m) => [m, { hand: "R" }]))));
    });
    finish(zero, list.length * length);
  }
  async function ends(which) {
    const zero = await begin().catch(() => null);
    if (zero === null) return;
    const midi = range()[which];
    playNote({ midi, at: zero, duration: 1.8 });
    keyboard.show(new Map([[midi, { hand: "R" }]]));
    finish(zero, 1.8);
  }
  function finish(zero, seconds) {
    hub.mute(zero, zero + seconds);
    later(zero + seconds, stop);
  }
  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    if (stopCurrent !== stop) return;
    stopPlaying();
    hub.unmute();
    stopCurrent = null;
    rest();
  }
  draw();
  root.dispose = stop;
  return root;
}
export { isBlack };
