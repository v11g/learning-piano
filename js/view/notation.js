/**
 * Khuông nhạc chạy ngang, khắc bằng VexFlow (nạp ở index.html, biến toàn cục Vex).
 * Mỗi nốt có id riêng để tô màu, và mỗi thời điểm trong bài có tọa độ x để con trỏ chạy theo.
 */
import { NOTE_NAMES, QUARTER, voicesOf } from "../practice/score.js";

const LETTERS = "cdefgab";
const BIGGER = 1.15; // cỡ nốt so với cỡ vừa mắt
const LEFT = 14;
const NAMES = { 1: "w", 2: "h", 4: "q", 8: "8", 16: "16", 32: "32", 64: "64" };
const SVG = "http://www.w3.org/2000/svg";

const keyOf = (p) => `${LETTERS[p.step]}${{ 1: "#", "-1": "b", 2: "##", "-2": "bb" }[p.alter] ?? ""}/${p.octave}`;
const REST_KEY = { treble: "b/4", bass: "d/3" };
/** Dấu lặng của từng bè khi một tay có hai bè, theo chiều đuôi nốt. */
const VOICE_REST = { treble: { 1: "f/5", "-1": "e/4" }, bass: { 1: "f/4", "-1": "g/2" } };
/** Bè chính là bè ngoài cùng: đuôi lên ở tay phải, đuôi xuống ở tay trái. */
const stemOf = (hand, inner) => ((hand === "R") === inner ? -1 : 1);

/** Dấu hóa có sẵn ở hóa biểu, theo bậc. */
function signature(fifths) {
  const alters = Array(7).fill(0);
  const sharps = [3, 0, 4, 1, 5, 2, 6];
  for (let i = 0; i < Math.abs(fifths); i++) alters[fifths > 0 ? sharps[i] : sharps[6 - i]] = Math.sign(fifths);
  return alters;
}

/** Khóa ở đầu khuông: tay trái có bài mở đầu bằng khóa Sol. */
const openingClef = (score, hand) => score.hands[hand].events[0].clef ?? (hand === "R" ? "treble" : "bass");

export class Notation {
  /**
   * @param {HTMLElement} host
   * @param {{onMeasure?:(index:number)=>void}} options
   */
  constructor(host, { onMeasure } = {}) {
    this.host = host;
    this.onMeasure = onMeasure;
    this.scroller = document.createElement("div");
    this.scroller.className = "notation-strip";
    this.cursor = document.createElement("div");
    this.cursor.className = "notation-cursor";
    this.host.replaceChildren(this.cursor, this.scroller);
    this.x = 0;
    this.shift = 0;
    this.marks = new Map();
  }

  /**
   * @param {{hands:string, names:boolean, fingers:"none"|"given"|"all", stretch?:number}} view
   * @param {number} [gap] khoảng cách hai khuông; không cho thì vẽ thử một lần rồi đặt vừa đủ
   */
  render(score, view, gap = 0) {
    const { Renderer, Stave, StaveConnector, Voice, Formatter } = Vex.Flow;
    this.score = score;
    this.view = view;
    this.anchors = []; // {tick, x}
    this.scroller.replaceChildren();
    const both = Boolean(score.hands.R && score.hands.L);
    const shown = both ? ["R", "L"] : [score.hands.R ? "R" : "L"];
    this.staffY = Object.fromEntries(shown.map((h, i) => [h, 40 + i * (gap || 112)]));
    // Mép trên và mép dưới của mọi thứ vẽ ở mỗi khuông, tính từ dòng trên cùng. Khóa Sol nhô ra khỏi khuông.
    this.ink = Object.fromEntries(shown.map((h) => [h, openingClef(score, h) === "treble" ? { top: -16, bottom: 58 } : { top: -4, bottom: 46 }]));
    this.near = Object.fromEntries(shown.map((h) => [h, new Map()])); // như trên nhưng theo từng phách, để hai khuông chỉ xa nhau ở chỗ thật sự chạm

    const renderer = new Renderer(this.scroller, Renderer.Backends.SVG);
    const context = renderer.getContext();
    const placed = new Map(); // id sự kiện → StaveNote
    const stretch = view.stretch ?? 1;
    let before = null; // nhịp và giọng của ô trước

    let x = LEFT;
    this.bars = [];
    this.shared = [];
    for (const measure of score.measures) {
      const { meter } = measure;
      const first = measure.index === 0;
      this.keySignature = signature(meter.fifths);
      const parts = shown.map((hand) => this.#measure(score, hand, measure));
      const newKey = !before || before.fifths !== meter.fifths;
      const newTime = (!before && !score.continued) || (before && (before.beats !== meter.beats || before.unit !== meter.unit));
      const staves = shown.map((hand) => {
        const stave = new Stave(x, this.staffY[hand], 100);
        if (first) stave.addClef(openingClef(score, hand));
        if (newKey) stave.addKeySignature(meter.key, before?.key);
        if (newTime) stave.addTimeSignature(`${meter.beats}/${meter.unit}`);
        return stave;
      });
      before = meter;
      const head = Math.max(...staves.map((s) => s.getNoteStartX() - x));
      const joined = parts.map(({ lines }) => lines.map((line) => new Voice({ num_beats: meter.beats, beat_value: meter.unit }).setMode(Voice.Mode.SOFT).addTickables(line)));
      const voices = joined.flat();
      const formatter = new Formatter();
      joined.forEach((group) => formatter.joinVoices(group));
      const minimum = formatter.preCalculateMinTotalWidth(voices);
      const beats = (measure.end - measure.start) / meter.beat;
      const width = Math.max(minimum * 1.25 + 26, beats * 46 + 18) * stretch;
      staves.forEach((stave) => stave.setWidth(head + width + 12));
      staves.forEach((stave) => stave.setNoteStartX(x + head));
      if (measure === score.measures.at(-1) && !score.open) staves.forEach((stave) => stave.setEndBarType(Vex.Flow.Barline.type.END));
      formatter.format(voices, width - 10);
      staves.forEach((stave) => stave.setContext(context).draw());
      if (both) {
        const line = (type) => new StaveConnector(staves[0], staves[1]).setType(type).setContext(context).draw();
        line(measure === score.measures.at(-1) && !score.open ? "boldDoubleRight" : "singleRight");
        if (first) {
          line("brace");
          line("singleLeft");
        }
      }
      parts.forEach((part, i) => {
        joined[i].forEach((voice) => voice.draw(context, staves[i]));
        part.beams.forEach((beam) => beam.setContext(context).draw());
        part.tuplets.forEach((tuplet) => {
          tuplet.setContext(context).draw();
          this.#reach(shown[i], tuplet.getYPosition(), undefined, measure.start);
        });
        part.map.forEach((note, id) => placed.set(id, note));
      });
      const end = x + head + width + 12;
      this.bars.push({ x: first ? x + head - 8 : x, end, head, width, start: measure.start, stop: measure.end });
      x = end;
    }
    this.width = x + 16;
    this.svg = this.scroller.querySelector("svg");
    this.svg.setAttribute("aria-hidden", "true");
    this.under = this.svg.insertBefore(document.createElementNS(SVG, "g"), this.svg.firstChild);

    this.#ties(score, shown, placed, context);
    this.#anchors(score, shown, placed);
    this.#labels(score, shown, placed, view);
    if (both && !gap) {
      const fit = this.#fit(score);
      if (Math.abs(fit - 112) > 4) return this.render(score, view, fit);
    }
    this.opening = Math.min(...shown.flatMap((h) => voicesOf(score.hands[h])).flatMap((v) => v.events).filter((e) => !e.rest).map((e) => e.start)); // nốt đầu, bỏ qua dấu lặng mở bài
    this.#headings(score, shown[0]);
    this.#expression(score, shown);
    const last = shown.at(-1);
    this.naturalHeight = Math.max(this.staffY[last] + 40 + this.ink[last].bottom, score.pedal.length ? this.pedalY + 3 : 0) + 4 - this.y0;
    renderer.resize(this.width, this.naturalHeight);
    this.svg.setAttribute("viewBox", `0 ${this.y0} ${this.width} ${this.naturalHeight}`);
    this.#zones();
    this.#dim(view.hands);
    this.usual = this.#usualHeight(score, view, shown);
    this.grow = Math.max(1, (BIGGER * this.naturalHeight) / this.usual); // khung phải cao thêm chừng này thì nốt mới đủ cỡ
    this.host.style.setProperty("--grow", this.grow.toFixed(3));
    this.layout();
  }

  /** Chiều cao ước chừng của bản nhạc nếu chừa lề thoáng, làm mốc để cỡ nốt giữa các bài không chênh nhau nhiều. */
  #usualHeight(score, view, shown) {
    const events = (hand) => voicesOf(score.hands[hand]).flatMap((v) => v.events);
    const top = openingClef(score, shown[0]) === "treble" ? 38 : 26; // Fa trên cùng của khóa Sol, La trên cùng của khóa Fa
    const highest = Math.max(...events(shown[0]).flatMap((e) => e.pitches.map((p) => p.octave * 7 + p.step)));
    const stack = (hand) => Math.max(...events(hand).map((e) => e.pitches.length));
    const gap = shown.length < 2 ? 0 : view.names ? 136 + 13 * Math.max(0, stack("R") + stack("L") - 4) : 112;
    const ledger = Math.max(0, (highest - top - 4) * 5);
    const above = Math.max(0, -this.ink[shown[0]].top - (score.chords ? 30 : 34) - ledger);
    const below = Math.max(score.pedal.length ? 18 : 0, this.ink[shown.at(-1)].bottom - 100);
    return 108 + (score.chords ? 62 : 46) + (score.marks.length ? 20 : 0) + ledger + above + gap + below;
  }

  /** Khuông này có nét vẽ từ y này (tới y kia), cộng chừng 10 đơn vị cho bề cao của chữ và dấu hóa. */
  #reach(hand, from, to = from, tick = 0) {
    const beat = Math.floor(tick / this.score.beat);
    const staff = this.staffY[hand] + 40;
    const { near } = this;
    if (!near[hand].has(beat)) near[hand].set(beat, { top: 0, bottom: 40 });
    for (const ink of [this.ink[hand], near[hand].get(beat)]) {
      ink.top = Math.min(ink.top, from - staff - 10);
      ink.bottom = Math.max(ink.bottom, to - staff + 10);
    }
  }
  /** Khoảng cách nhỏ nhất giữa hai khuông để không phách nào chạm nhau. */
  #fit(score) {
    const { R, L } = this.near;
    const spoken = new Set(score.dynamics.flatMap(({ start }) => [0, 1].map((k) => Math.floor(start / score.beat) + k)));
    let fit = 88;
    for (const beat of new Set([...R.keys(), ...L.keys(), ...spoken])) {
      fit = Math.max(fit, (R.get(beat)?.bottom ?? 40) - (L.get(beat)?.top ?? 0) + 4 + (spoken.has(beat) ? 18 : 0));
    }
    return fit;
  }

  /** Dấu hóa cần viết trong một ô, xét chung các bè theo thứ tự thời gian. */
  #accidentals(events) {
    const running = new Map(); // "bậc/quãng tám" → dấu hóa đang có hiệu lực trong ô
    const needed = new Map();
    for (const event of [...events].sort((a, b) => a.start - b.start)) {
      for (const p of event.pitches) {
        const place = `${p.step}/${p.octave}`;
        const current = running.get(place) ?? this.keySignature[p.step];
        if (p.alter === current || p.tied) continue;
        needed.set(p.id, { 1: "#", "-1": "b", 0: "n", 2: "##", "-2": "bb" }[p.alter]);
        running.set(place, p.alter);
      }
    }
    return needed;
  }

  #measure(score, hand, measure) {
    const inside = (e) => e.start >= measure.start && e.start < measure.end;
    const voices = voicesOf(score.hands[hand]);
    const signs = this.#accidentals(voices.flatMap((v) => v.events.filter(inside)));
    const map = new Map();
    // Bè thứ hai trống cả ô thì ô đó vẽ như một bè
    const active = voices.filter((v, i) => i === 0 || v.events.some((e) => inside(e) && !e.hidden));
    const lines = active.map((voice, i) => this.#line(score, hand, voice, measure, { signs, map, stem: active.length > 1 ? stemOf(hand, i === 1) : 0 }));
    return { lines: lines.map((l) => l.tickables), beams: lines.flatMap((l) => l.beams), tuplets: lines.flatMap((l) => l.tuplets), map };
  }

  /** Một bè trong một ô. stem: 0 là tự chọn chiều đuôi nốt. */
  #line(score, hand, voice, measure, { signs, map, stem }) {
    const { StaveNote, GhostNote, ClefNote, NoteSubGroup, Beam, Tuplet, Accidental, Dot, Articulation, Fraction } = Vex.Flow;
    const home = openingClef(score, hand);
    const all = voice.events;
    const events = all.filter((e) => e.start >= measure.start && e.start < measure.end);
    const groups = new Map();
    const tickables = [];
    const notes = events.map((event) => {
      // Dấu đổi khóa chỉ viết ở bè chính, bè kia đi theo
      const clef = voice.prefix === hand ? event.clef ?? home : this.#clefAt(score, hand, event.start);
      const change = voice.prefix === hand && clef !== (all[all.indexOf(event) - 1]?.clef ?? home) && new ClefNote(clef, "small");
      const duration = NAMES[event.base] + "d".repeat(event.dots);
      const pitches = [...event.pitches].sort((a, b) => a.midi - b.midi);
      let note;
      if (event.hidden) {
        if (change) tickables.push(change);
        note = new GhostNote({ duration });
        note.setStemDirection(stem || 1); // chùm ba hỏi chiều đuôi của mọi nốt trong nhóm
      } else {
        note = new StaveNote({
          clef, duration: duration + (event.rest ? "r" : ""),
          keys: event.rest ? [stem ? VOICE_REST[clef][stem] : REST_KEY[clef]] : pitches.map(keyOf),
          ...(event.wholeRest ? { align_center: true } : stem ? { stem_direction: stem } : { auto_stem: !event.rest }),
        });
        for (let d = 0; d < event.dots; d++) Dot.buildAndAttach([note], { all: true });
        pitches.forEach((p, i) => signs.has(p.id) && note.addModifier(new Accidental(signs.get(p.id)), i));
        if (event.staccato) note.addModifier(new Articulation("a.").setPosition(note.getStemDirection() > 0 ? 4 : 3), 0);
        if (change) note.addModifier(new NoteSubGroup([change]), 0); // gắn vào nốt để bè kia và tay kia vẫn thẳng hàng
        note.setAttribute("id", `n-${event.id}`);
        map.set(event.id, note);
      }
      if (event.triplet !== null) {
        if (!groups.has(event.triplet)) groups.set(event.triplet, []);
        groups.get(event.triplet).push({ note, event });
      }
      tickables.push(note);
      return note;
    });
    // Nhóm \t gồm nhiều chùm ba: tách theo từng khoảng bằng hai nốt gốc của chùm.
    const tuplets = [...groups.values()].flatMap((list) => {
      const { tuplet: size, occupied } = list[0].event;
      const span = size > 3 ? Infinity : Math.min(...list.map(({ event }) => event.ticks)) * size; // chùm 5, 6, 7 luôn viết từng chùm một
      const sets = new Map();
      for (const { note, event } of list) {
        const k = Math.floor((event.start - list[0].event.start) / span + 1e-6);
        sets.set(k, [...(sets.get(k) ?? []), note]);
      }
      return [...sets.values()].flatMap((set) => {
        const tuplet = new Tuplet(set, { num_notes: size, notes_occupied: occupied, bracketed: false, ...(stem < 0 && { location: -1 }) });
        if (!set.some((n) => n instanceof GhostNote)) return [tuplet];
        if (!(set[0] instanceof GhostNote)) this.shared.push(set.filter((n) => !(n instanceof GhostNote))); // chùm ba chia cho hai tay
        return [];
      });
    });
    const { unit } = measure.meter;
    const size = unit === 8 ? new Fraction(3, 8) : new Fraction(1, unit === 2 ? 4 : unit);
    const beams = Beam.generateBeams(notes, { groups: [size], maintain_stem_directions: false, ...(stem && { stem_direction: stem }) });
    return { tickables, beams, tuplets };
  }

  #clefAt(score, hand, tick) {
    const { events } = score.hands[hand];
    return events.findLast((e) => e.start <= tick)?.clef ?? openingClef(score, hand);
  }

  #ties(score, shown, placed, context) {
    for (const { events } of shown.flatMap((hand) => voicesOf(score.hands[hand]))) {
      events.forEach((event, i) => {
        const next = events[i + 1];
        if (!event.tieNext || next?.rest) return;
        const from = [...event.pitches].sort((a, b) => a.midi - b.midi);
        const to = next ? [...next.pitches].sort((a, b) => a.midi - b.midi) : from; // nối sang hàng sau: vẽ nửa vòng cung
        from.forEach((p, k) => {
          if (!p.tieNext) return;
          const j = to.findIndex((q) => q.midi === p.midi);
          if (j < 0) return;
          new Vex.Flow.StaveTie({ first_note: placed.get(event.id), last_note: next ? placed.get(next.id) : null, first_indices: [k], last_indices: [j] }).setContext(context).draw();
        });
      });
    }
  }

  #anchors(score, shown, placed) {
    const at = new Map();
    for (const hand of shown) {
      for (const event of voicesOf(score.hands[hand]).flatMap((v) => v.events)) {
        const note = placed.get(event.id);
        if (!note || event.wholeRest) continue;
        const x = note.getAbsoluteX() + 6;
        if (!at.has(event.start) || (!event.rest && !(at.get(event.start) < x))) at.set(event.start, x);
      }
    }
    for (const bar of this.bars) if (!at.has(bar.start)) at.set(bar.start, bar.x + 14);
    at.set(score.length, this.bars.at(-1).end - 4);
    this.anchors = [...at].sort((a, b) => a[0] - b[0]).map(([tick, x]) => ({ tick, x }));
  }

  #text(x, y, content, name) {
    const node = document.createElementNS(SVG, "text");
    node.setAttribute("x", x);
    node.setAttribute("y", y);
    node.setAttribute("class", name);
    node.textContent = content;
    this.svg.append(node);
    return node;
  }

  #labels(score, shown, placed, view) {
    for (const hand of shown) {
      const above = hand === "R";
      const staffTop = this.staffY[hand] + 40;
      const staffBottom = staffTop + 40;
      const parts = voicesOf(score.hands[hand]);
      for (const event of parts.flatMap((v) => v.events)) {
        if (event.rest) continue;
        const note = placed.get(event.id);
        const second = parts.length > 1 && event.id[0] !== hand; // số ngón của bè thứ hai nằm phía trong
        const ys = note.getYs();
        let top = Math.min(...ys) - 6;
        let low = Math.max(...ys) + 6;
        this.#reach(hand, top + 2, low - 2, event.start);
        if (event.base > 1) {
          const up = note.getStemDirection() > 0;
          const { topY } = note.getStemExtents(); // đầu đuôi nốt, đã tính cả thanh ngang
          const room = event.triplet !== null ? 14 : 0; // chừa chỗ cho con số của chùm
          if (up) top = Math.min(top, topY - 2 - room);
          else low = Math.max(low, topY + 2 + room);
        }
        if (event.staccato) {
          // chấm nảy nằm ở phía đầu nốt, chừa chỗ để số ngón không đè lên
          if (note.getStemDirection() > 0) low += 9;
          else top -= 9;
        }
        this.#reach(hand, top + 7, low - 7, event.start);
        const x = note.getAbsoluteX() + 6;
        const fresh = event.pitches.filter((p) => !p.tied);
        const two = parts.length > 1; // hai bè: tên nốt nằm cùng phía với số ngón của bè đó, lùi ra ngoài
        let clear = 0;
        if (view.fingers !== "none") {
          const list = [...fresh].sort((a, b) => b.midi - a.midi).filter((p) => p.finger && (view.fingers === "all" || !p.guessed));
          if (two) clear = list.length * 12;
          list.forEach((p, i) => {
            const y = above !== second ? Math.min(staffTop - 7, top - 6) - (list.length - 1 - i) * 11 : Math.max(staffBottom + 15, low + 13) + i * 11;
            this.#text(x, y, p.finger, `finger hand-${hand}`);
            this.#reach(hand, y - 1, y - 7, event.start);
          });
        }
        if (view.names && fresh.length) {
          const under = two ? above === second : above;
          const y = under ? Math.max(staffBottom + 17, low + 14) + clear : Math.min(staffTop - 8, top - 6) - clear;
          const names = [...fresh].sort((a, b) => b.midi - a.midi).map((p) => NOTE_NAMES[p.step] + (p.alter > 0 ? "♯" : p.alter < 0 ? "♭" : ""));
          const last = (names.length - 1) * 13;
          names.forEach((n, i) => this.#text(x, under ? y + i * 13 : y - last + i * 13, n, "note-name"));
          this.#reach(hand, under ? y : y - last, (under ? y + last : y) - 7, event.start);
        }
      }
    }
    for (const notes of this.shared) {
      const x = notes.reduce((sum, n) => sum + n.getAbsoluteX() + 6, 0) / notes.length;
      const y = Math.min(...notes.map((n) => n.getStemExtents().topY)) - 6;
      this.#text(x, y, "3", "tuplet-number");
      // Số nằm ở khuông nào thì tính cho khuông đó; nét vẽ quanh nó đã tính theo từng nốt rồi
      const hand = shown.find((h) => y < this.staffY[h] + 80) ?? shown.at(-1);
      this.#reach(hand, y, undefined, -1);
    }
  }

  /** Tên hợp âm và tên đoạn, nằm ngay trên nét cao nhất. Từ đó ra mép trên của cả hình. */
  #headings(score, hand) {
    let y = this.staffY[hand] + 40 + this.ink[hand].top;
    if (score.chords) {
      score.chords.split("|").forEach((bar, i) => {
        const measure = score.measures[i + (score.pickup && !score.continued ? 1 : 0)];
        if (!measure) return;
        const list = bar.trim().split(/\s+/);
        list.forEach((name, k) => name !== "." && this.#text(this.xAt(measure.start + ((measure.end - measure.start) * k) / list.length) - 6, y - 3, name, "chord-name"));
      });
      y -= 18;
    }
    for (const { measure, text } of score.marks) this.#text(this.xAt(score.measures[measure].start) - 6, y - 3, text, "section-name");
    this.y0 = y - (score.marks.length ? 18 : 0) - 4;
  }

  /** Sắc thái giữa hai khuông và pedal vang ở dưới cùng. */
  #expression(score, shown) {
    const [first] = shown;
    for (const { start, text } of score.dynamics) {
      const beat = Math.floor(start / score.beat);
      const low = Math.max(48, ...[0, 1].map((k) => this.near[first].get(beat + k)?.bottom ?? 40));
      this.#text(this.xAt(start) - 10, this.staffY[first] + 40 + low + 12, text, "dynamic");
      if (shown.length < 2) this.ink[first].bottom = Math.max(this.ink[first].bottom, low + 16);
    }
    const last = shown.at(-1);
    this.pedalY = this.staffY[last] + 40 + this.ink[last].bottom + 12;
    for (const { start, end } of score.pedal) {
      const path = document.createElementNS(SVG, "path");
      const [from, to] = [this.xAt(start) - 4, this.xAt(end) - 9];
      path.setAttribute("d", `M${from} ${this.pedalY - 7}V${this.pedalY}H${to}V${this.pedalY - 7}`);
      path.setAttribute("class", "pedal-line");
      this.svg.append(path);
    }
  }

  /** Vùng bấm của từng ô nhịp, để chọn đoạn lặp. */
  #zones() {
    this.zones = this.bars.map((bar, i) => {
      const rect = document.createElementNS(SVG, "rect");
      rect.setAttribute("x", bar.x);
      rect.setAttribute("y", this.y0);
      rect.setAttribute("width", bar.end - bar.x);
      rect.setAttribute("height", this.naturalHeight);
      rect.setAttribute("class", "bar-zone");
      rect.setAttribute("stroke", "none");
      rect.addEventListener("click", () => this.onMeasure?.(i));
      this.under.append(rect);
      return rect;
    });
  }

  #dim(hands) {
    for (const hand of Object.keys(this.score.hands)) {
      const off = !hands.includes(hand);
      for (const event of voicesOf(this.score.hands[hand]).flatMap((v) => v.events)) this.#group(event.id)?.classList.toggle("other-hand", off);
      this.svg.querySelectorAll(`.finger.hand-${hand}`).forEach((n) => n.classList.toggle("other-hand", off));
    }
  }

  #group(eventId) {
    return this.svg.querySelector(`#vf-n-${eventId}`);
  }

  /** @param {number[]|null} range [ô đầu, ô cuối] */
  showLoop(range) {
    this.zones.forEach((zone, i) => zone.classList.toggle("in-loop", Boolean(range) && i >= range[0] && i <= range[1]));
  }

  /** Tô màu một nốt: state là "now", "hit", "wrong", "missed" hoặc null để xóa. */
  mark(pitchId, state) {
    const [eventId, order] = pitchId.split("-");
    const group = this.#group(eventId);
    if (!group) return;
    const part = this.score.hands[eventId[0].toUpperCase()];
    const event = (eventId[0] in this.score.hands ? part : part.inner).events[Number(eventId.slice(1))];
    const target = event.pitches[Number(order)];
    const index = [...event.pitches].sort((a, b) => a.midi - b.midi).indexOf(target);
    const head = group.querySelectorAll(".vf-notehead")[index] ?? group;
    for (const s of ["now", "hit", "wrong", "missed"]) head.classList.toggle(`is-${s}`, s === state);
    this.marks.set(pitchId, state);
  }
  clearMarks() {
    for (const id of this.marks.keys()) this.mark(id, null);
    this.marks.clear();
  }

  xAt(tick) {
    const a = this.anchors;
    if (tick <= a[0].tick) return a[0].x;
    let lo = 0;
    let hi = a.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (a[mid].tick <= tick) lo = mid;
      else hi = mid;
    }
    const span = a[hi].tick - a[lo].tick || 1;
    return a[lo].x + (a[hi].x - a[lo].x) * Math.min(1, (tick - a[lo].tick) / span);
  }

  /** Tính lại tỉ lệ khi khung đổi kích thước. */
  layout() {
    if (!this.svg) return;
    const height = this.host.clientHeight || this.naturalHeight;
    // Nhỉnh hơn cỡ vừa mắt một chút, nhưng không vượt ra ngoài khung
    // Đứng một mình (alone) thì chỗ cao thừa ra không làm nốt phình lên: phải nhìn trước được vài ô nhịp
    let room = height;
    if (this.alone) {
      const bar = this.bars.reduce((sum, b) => sum + b.end - b.x, 0) / this.bars.length;
      room = Math.min(this.usual * 1.4, 380, Math.max(215, (this.usual * (this.host.clientWidth || 800)) / (bar * 1.6 * BIGGER)));
    }
    this.scale = Math.min(BIGGER * Math.min(1.9, Math.max(0.55, room / this.usual)), Math.max(0.55, height / this.naturalHeight));
    // VexFlow ghi cỡ gốc vào style, và style thắng thuộc tính, nên phải đặt lại ở style.
    this.svg.style.width = `${this.width * this.scale}px`;
    this.svg.style.height = `${this.naturalHeight * this.scale}px`;
    this.scroller.style.top = `${Math.max(0, (height - this.naturalHeight * this.scale) / 2)}px`;
    this.follow(this.tick ?? 0);
  }

  /** Đưa con trỏ tới tick; bản nhạc trượt để con trỏ nằm ở khoảng 1/3 khung. */
  follow(tick) {
    this.tick = tick;
    const width = this.host.clientWidth || 800;
    const x = this.xAt(tick) * this.scale;
    const total = this.width * this.scale;
    // Nốt đầu thì còn thấy trọn khóa nhạc và số chỉ nhịp, rồi con trỏ lùi dần về một phần ba bên trái để thấy trước
    const first = this.xAt(this.opening) * this.scale;
    const start = Math.max(0, first - width * 0.75);
    const wanted = Math.max(start, Math.min(x - width * 0.34, start + (x - first) * 1.6));
    const shift = total <= width ? (total - width) / 2 : Math.min(wanted, total - width);
    this.scroller.style.transform = `translate3d(${-shift}px,0,0)`;
    this.cursor.style.transform = `translate3d(${x - shift}px,0,0)`;
  }
}
