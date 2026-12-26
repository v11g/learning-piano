/** Hình có tiếng cho phần nhạc lý: phím đàn có tên nốt và khoảng cách, số chỉ nhịp, tốc độ và sắc thái. */
import { audio, now } from "../audio/engine.js";
import { loadPiano, playNote, stopPlaying } from "../audio/player.js";
import { hub } from "../input/hub.js";
import { midiName } from "../practice/score.js";
import { beatVisual } from "./beat-visual.js";
import { choice, h, icon } from "./dom.js";
import { keyboardLayout } from "./keyboard-layout.js";
import { demoVisual, keysVisual, release, takeOver } from "./visuals.js";

const SVG = "http://www.w3.org/2000/svg";
function shape(tag, attributes, ...children) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}

const SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
export const letterOf = (midi, flats = false) => (flats ? FLATS : SHARPS)[midi % 12];
/** Khoảng cách tính bằng cung: 1 nửa cung là ½, 3 nửa cung là 1½. */
export const inTones = (semitones) => `${Math.floor(semitones / 2) || ""}${semitones % 2 ? "½" : ""}`;

/** Phát một chuỗi { at, notes, duration, gain, show } trên đồng hồ âm thanh, mỗi lúc chỉ một hình được phát. */
function player(rest) {
  let timers = [];
  const button = h("button", { type: "button" }, icon("play"), h("span", "Nghe"));
  const face = (on) => button.replaceChildren(icon(on ? "stop" : "play"), h("span", on ? "Dừng" : button.dataset.label ?? "Nghe"));
  let on = false;
  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    if (!on) return;
    on = false;
    stopPlaying();
    hub.unmute();
    release(stop);
    face(false);
    rest();
  }
  async function play(events, length) {
    stop();
    takeOver(stop);
    audio();
    try {
      await loadPiano();
    } catch {
      release(stop);
      button.lastChild.textContent = "Chưa tải được tiếng, thử lại";
      return;
    }
    stop();
    takeOver(stop);
    on = true;
    face(true);
    const zero = now() + 0.1;
    hub.mute(zero, zero + length);
    for (const e of events) {
      for (const midi of e.notes) playNote({ midi, at: zero + e.at, duration: e.duration, gain: e.gain ?? 0.6 });
      timers.push(setTimeout(e.show, Math.max(0, (zero + e.at - now()) * 1000)));
    }
    timers.push(setTimeout(stop, (zero + length - now()) * 1000));
  }
  return { button, play, stop, playing: () => on };
}

const UNIT = 40, HEIGHT = 150, SKY = 58;

/**
 * Phím đàn có tên nốt. Phần trên ghi khoảng cách giữa các nốt được chọn.
 * @param {{steps?:"cung"|"semi", words?:boolean, pairs?:boolean, from?:number, to?:number, options:{label:string, notes:number[], note?:string, flats?:boolean, together?:boolean}[]}} spec
 */
export function noteKeysVisual({ caption, steps, words = false, pairs = false, from, to, options }) {
  let option = options[0];
  const host = h("div.note-keys");
  const note = h("p.theory-note", { role: "status" });
  let groups = new Map(), arcs = [];
  const sound = player(() => light([]));
  const root = h("figure.visual.theory-visual", h("figcaption", caption),
    options.length > 1 && choice("Chọn", options.map((o, i) => [i, o.label]), 0, (i) => {
      sound.stop();
      option = options[i];
      draw();
      listen();
    }), host, note, h("div.row", sound.button));

  function draw() {
    const low = Math.min(...option.notes), high = Math.max(...option.notes);
    const layout = keyboardLayout(from ?? low, to ?? high);
    const sky = steps ? SKY : 4;
    const wide = layout.width > 11;
    const picture = shape("svg", { viewBox: `0 0 ${layout.width * UNIT} ${HEIGHT + sky}`, role: "img", class: wide ? "wide" : "", "aria-label": `Bàn phím, các nốt ${option.notes.map((m) => midiName(m, option.flats)).join(", ")}` });
    picture.style.maxWidth = `${layout.width * 74}px`;
    groups = new Map();
    for (const black of [false, true]) {
      for (const key of layout.keys.filter((k) => k.black === black)) {
        const chosen = option.notes.includes(key.midi);
        const x = key.x * UNIT, width = key.width * UNIT;
        const group = shape("g", { class: `note-key ${black ? "black" : "white"}${chosen ? " chosen" : ""}` },
          shape("rect", { x: x - width / 2 + 0.75, y: sky, width: width - 1.5, height: black ? 92 : HEIGHT - 2, rx: black ? 3 : 4 }));
        if (black && chosen) group.append(text(x, sky + 80, letterOf(key.midi, option.flats), "letter"));
        if (!black && (chosen || !wide)) group.append(text(x, sky + 122, midiName(key.midi), "name"), text(x, sky + 140, letterOf(key.midi), "letter"));
        group.addEventListener("pointerdown", () => press(key.midi));
        groups.set(key.midi, group);
        picture.append(group);
      }
    }
    arcs = [];
    if (steps) {
      option.notes.slice(1).forEach((midi, i) => {
        if (pairs && i % 2) return;
        const [a, b] = [layout.byMidi.get(option.notes[i]).x * UNIT, layout.byMidi.get(midi).x * UNIT];
        const mid = (a + b) / 2, size = midi - option.notes[i];
        const lift = Math.min(38, 20 + (b - a) * 0.12);
        const arc = shape("g", { class: "step" }, shape("path", { d: `M${a} ${sky - 4}Q${mid} ${sky - 4 - lift * 1.4} ${b} ${sky - 4}` }),
          text(mid, sky - 12 - lift * 0.7, steps === "cung" ? inTones(size) : words ? `${size} nửa cung` : size, "size"));
        picture.append(arc);
        arcs.push({ arc, step: i });
      });
    }
    host.replaceChildren(picture);
    note.textContent = option.note ?? "";
    note.hidden = !options.some((o) => o.note);
  }
  const text = (x, y, content, kind) => {
    const node = shape("text", { x, y, "text-anchor": "middle", class: kind });
    node.textContent = String(content);
    return node;
  };
  /** Tô các phím đang vang, và bước vừa đi tới. */
  function light(midis, step = -1) {
    groups.forEach((group, midi) => group.classList.toggle("on", midis.includes(midi)));
    arcs.forEach((a) => a.arc.classList.toggle("on", a.step === step));
  }
  function press(midi) {
    sound.play([{ at: 0, notes: [midi], duration: 1, show: () => light([midi]) }], 1.1);
  }
  function listen() {
    const beat = option.together ? 0.6 : pairs ? 0.55 : 0.5;
    let at = 0;
    const events = option.notes.map((midi, i) => {
      const event = { at, notes: [midi], duration: beat, show: () => light([midi], pairs && i % 2 === 0 ? -1 : i - 1) };
      at += beat + (pairs && i % 2 ? 0.45 : 0);
      return event;
    });
    if (option.together) {
      events.push({ at: at + 0.1, notes: option.notes, duration: 1.6, gain: 0.5, show: () => light(option.notes) });
      at += 1.8;
    }
    sound.play(events, at + 0.2);
  }
  sound.button.addEventListener("click", () => (sound.playing() ? sound.stop() : listen()));
  draw();
  root.dispose = sound.stop;
  return root;
}

/** Hai con số ở đầu khuông, kèm nghĩa của từng số, và nhịp tương ứng. */
function timeVisual({ top, bottom, means, beat }, options) {
  const inner = beatVisual(beat, options);
  inner.querySelector("figcaption").after(h("div.time-sign", h("b", String(top)), h("span", means[0]), h("b", String(bottom)), h("span", means[1])));
  return inner;
}

const TEMPOS = [["60", "Chậm, 60 BPM"], ["90", "Vừa, 90 BPM"], ["140", "Nhanh, 140 BPM"]];
const LEVELS = { pp: 0.1, p: 0.24, mf: 0.45, f: 0.72, ff: 1 };
const WORDS = { pp: "pp (pianissimo): rất nhẹ.", ff: "ff (fortissimo): rất mạnh.", p: "p (piano): nhẹ.", mf: "mf (mezzo forte): mạnh vừa.", f: "f (forte): mạnh.", cresc: "cresc. (crescendo): lớn dần từ nhẹ tới mạnh.", dim: "dim. (diminuendo): nhỏ dần từ mạnh tới nhẹ." };
const PHRASE = [60, 62, 64, 65, 67, 65, 64, 60];
const SPAN = 8; // số giây của trục ngang

/** Cùng một câu nhạc, đổi tốc độ và độ mạnh. Trục ngang là thời gian thật. */
export function phraseVisual({ caption }) {
  let tempo = "90", level = "mf";
  const stage = h("div.phrase");
  const note = h("p.theory-note", { role: "status" });
  let dots = [];
  const sound = player(() => dots.forEach((d) => d.classList.remove("on")));
  const change = (set) => (value) => {
    sound.stop();
    set(value);
    draw();
    listen();
  };
  const root = h("figure.visual.theory-visual", h("figcaption", caption),
    choice("Tốc độ", TEMPOS, tempo, change((v) => (tempo = v))),
    choice("Độ mạnh", [["pp", "pp"], ["p", "p"], ["mf", "mf"], ["f", "f"], ["ff", "ff"], ["cresc", "cresc."], ["dim", "dim."]], level, change((v) => (level = v))),
    stage, note, h("div.row", sound.button));
  root.querySelectorAll(".choice")[1].classList.add("dynamics");
  const loud = (i) => (level === "cresc" ? 0.15 + (0.85 * i) / 7 : level === "dim" ? 1 - (0.85 * i) / 7 : LEVELS[level]);
  const at = (i) => (i * 60) / tempo;
  function draw() {
    dots = PHRASE.map((midi, i) => {
      const size = 14 + 34 * loud(i);
      return h("i", { style: `left:${(100 * at(i)) / SPAN}%;bottom:${26 + (midi - 60) * 9}px;width:${size}px;height:${size}px` });
    });
    stage.replaceChildren(h("div.phrase-dots", dots), h("div.phrase-axis", Array.from({ length: SPAN }, (_, i) => h("span", { style: `left:${(100 * i) / SPAN}%` }, i ? String(i) : "0 giây"))));
    note.textContent = WORDS[level];
  }
  const listen = () => sound.play(PHRASE.map((midi, i) => ({ at: at(i), notes: [midi], duration: (60 / tempo) * 0.95, gain: loud(i), show: () => dots.forEach((d, k) => d.classList.toggle("on", k === i)) })), at(8) + 0.3);
  sound.button.addEventListener("click", () => (sound.playing() ? sound.stop() : listen()));
  draw();
  root.dispose = sound.stop;
  return root;
}

/** Chọn một trong nhiều hình; mỗi lúc chỉ một hình tồn tại. */
function pickVisual({ label, options }) {
  let inner = null;
  const host = h("div.pick-host");
  const show = (i) => {
    inner?.dispose();
    inner = theoryVisual(options[i][1]);
    host.replaceChildren(inner);
  };
  const root = h("div.theory-pick", choice(label, options.map(([name], i) => [i, name]), 0, show), host);
  show(0);
  root.dispose = () => inner.dispose();
  return root;
}

/** Các phần của một buổi tập, theo thứ tự; bấm vào để mở chỗ tập phần đó. */
function sessionVisual({ caption, parts }) {
  const root = h("figure.visual.theory-visual", h("figcaption", caption),
    h("ol.session", parts.map(([name, why, href, size]) => h("li", { style: `--size:${size}` }, h("a", { href }, h("b", name), h("span", why))))));
  root.dispose = () => {};
  return root;
}

const KINDS = { session: sessionVisual, keys: noteKeysVisual, demo: demoVisual, beat: beatVisual, degrees: keysVisual, pick: pickVisual, time: timeVisual, phrase: phraseVisual };
export const theoryVisual = (spec) => KINDS[spec.type](spec);

// ---------- hình nhỏ ở mục lục ----------

function smallKeys({ keys, from = 60, to = 72, arc }) {
  const layout = keyboardLayout(from, to);
  const at = (midi) => layout.byMidi.get(midi).x * 10;
  const picture = shape("svg", { viewBox: `0 ${arc ? -14 : 0} ${layout.width * 10} ${arc ? 46 : 32}` });
  for (const black of [false, true]) for (const key of layout.keys.filter((k) => k.black === black)) {
    picture.append(shape("rect", { class: `${black ? "black" : "white"}${keys.includes(key.midi) ? " chosen" : ""}`, x: key.x * 10 - key.width * 5 + 0.4, y: 0.4, width: key.width * 10 - 0.8, height: black ? 19 : 31, rx: 1 }));
  }
  if (arc) {
    const [a, b] = keys.map(at);
    const label = shape("text", { x: (a + b) / 2, y: -6.5, "text-anchor": "middle" });
    label.textContent = arc;
    picture.append(shape("path", { class: "arc", d: `M${a} -1Q${(a + b) / 2} -7 ${b} -1` }), label);
  }
  return picture;
}
function smallStaff({ staff, key = "C" }) {
  const { Renderer, Stave } = Vex.Flow;
  const host = h("div");
  const renderer = new Renderer(host, Renderer.Backends.SVG);
  renderer.resize(120, 90);
  new Stave(4, -10, 112, { fill_style: "currentColor" }).addClef(staff === "R" ? "treble" : "bass").addKeySignature(key).setContext(renderer.getContext()).draw();
  const picture = host.querySelector("svg");
  picture?.setAttribute("viewBox", "0 6 120 82");
  return host;
}
const smallBars = ({ bars }) => h("div.small-bars", bars.map((row) => h("span", row.map((d) => h(`i${d < 0 ? ".rest" : ""}`, { style: `flex:${Math.abs(d)}` })))));
export function thumb(spec) {
  const inner = spec.keys ? smallKeys(spec) : spec.staff ? smallStaff(spec) : spec.bars ? smallBars(spec)
    : spec.sizes ? h("div.small-dots", spec.sizes.map((s) => h("i", { style: `width:${s * 2}px;height:${s * 2}px` })))
      : spec.time ? h("div.small-time", spec.time.map((n) => h("b", String(n)))) : h("b.small-text", spec.text);
  return h("span.thumb", { "aria-hidden": "true" }, inner);
}
