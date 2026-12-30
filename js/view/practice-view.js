/**
 * Màn hình tập một bài: khuông nhạc ở trên, bàn phím 3D ở dưới.
 * Ba kiểu xem: chỉ nốt rơi (keys), cả hai (both, mặc định), chỉ khuông nhạc (sheet). Nghe và chấm thì như nhau.
 * Ba trạng thái: chờ nốt (wait), chạy theo nhịp (tempo), nghe mẫu (demo).
 */
import { audio, now } from "../audio/engine.js";
import { compactLog, wavFile } from "../audio/recording.js";
import { loadPiano, playClick, playNote, stopPlaying } from "../audio/player.js";
import { pressFromComputer } from "../input/computer-keys.js";
import { hub } from "../input/hub.js";
import { TempoSession, WaitSession } from "../practice/match.js";
import { NOTE_NAMES, QUARTER, beatGrid, buildScore, mainSteps, midiName, stepsFor } from "../practice/score.js";
import { goodRun, recordDrill, recordPiece, settings } from "../store.js";
import { STEP_WAIT, advance, autoNext } from "./advance.js";
import { choice, h, icon } from "./dom.js";
import { FocusMode, enterFullscreen, focusWanted, keepAwake } from "./focus.js";
import { inputBar } from "./input-bar.js";
import { rangeFor } from "./keyboard-layout.js";
import { Notation } from "./notation.js";
import { Stage2D } from "./stage2d.js";
import { StageNames } from "./stage-names.js";

const HAND_LABEL = { R: "Tay phải", L: "Tay trái", RL: "Hai tay" };
const LOOKS = [["keys", "falling", "Nốt rơi"], ["both", "both", "Cả hai"], ["sheet", "sheet", "Khuông nhạc"]];
const LOW = "(max-height: 500px) and (min-width: 560px)"; // điện thoại nằm ngang, như trong app.css
const LISTEN_LAG = 0.22; // micro cần chừng này giây để báo xong một nốt
const REPLAY_AFTER = 1.2; // giây sau khi hết bài, để tiếng ngân của nốt cuối không bị coi là chơi lại
const HINT_AFTER = 6; // giây, trong bài luyện đọc nốt

export class PracticeView {
  /**
   * @param {HTMLElement} root
   * @param {{piece:object, hands?:string, names?:boolean, drill?:object, back:string, stage?:object,
   *   next?:object|((good:boolean)=>object), go?:(href:string)=>void}} options
   *   next: bước kế { href, label }; có `go` thì đạt là tự sang bước kế
   */
  constructor(root, options) {
    this.root = root;
    this.options = options;
    this.drill = options.drill ?? null;
    this.piece = options.piece;
    this.score = buildScore(options.piece);
    const available = Object.keys(this.score.hands);
    this.hands = options.hands && [...options.hands].every((x) => available.includes(x)) ? options.hands : available.length > 1 ? "RL" : available[0];
    this.allHands = available.length > 1 ? "RL" : available[0];
    this.mode = "wait";
    this.speed = settings.speed ?? 0.7;
    this.names = options.names ?? settings.names ?? false;
    this.namesAsked = Boolean(settings.names); // tự bật tên nốt, khác với bài đầu khóa bật sẵn
    this.look = !this.drill && LOOKS.some(([key]) => key === settings.look) ? settings.look : "both";
    this.click = settings.click ?? true;
    this.loop = null;
    this.playedOnScreen = false;
    this.running = null; // null | "demo" | "tempo"
    this.tick = 0;
    this.held = new Set();
    this.errors = new Array(this.score.measures.length).fill(0);
    this.abort = new AbortController();
    this.#build();
    this.#listen();
    this.#prepare();
    this.lastFrame = performance.now();
    this.frame = requestAnimationFrame((t) => this.#draw(t));
    keepAwake(this.abort.signal);
  }

  // ---------- giao diện ----------

  #build() {
    const { options, score } = this;
    this.notationHost = h("div.notation", { "aria-label": "Khuông nhạc. Bấm vào một ô nhịp để tập riêng ô đó." });
    this.notation = new Notation(this.notationHost, { onMeasure: (i) => this.#toggleMeasure(i) });
    this.canvas = h("canvas", { "aria-label": "Bàn phím" });
    this.coach = h("p.coach", { role: "status", "aria-live": "polite" });
    this.count = h("div.count-in", { hidden: true, "aria-hidden": "true" });
    this.input = inputBar({ compact: true });
    this.result = h("div.result", { hidden: true });

    this.playButton = h("button.primary", { type: "button", onclick: () => this.#press() });
    this.demoButton = h("button", { type: "button", onclick: () => this.#toggleDemo() }, icon("ear"), h("span", "Nghe mẫu"));
    this.loopButton = h("button", { type: "button", "aria-pressed": "false", onclick: () => this.#clearLoop() }, icon("loop"), h("span", "Chọn ô để lặp"));
    this.clickButton = h("button", { type: "button", "aria-pressed": String(this.click), onclick: () => this.#toggleClick() }, icon("click"), h("span", "Tiếng nhịp"));
    this.speedLabel = h("output", { for: "speed" });
    this.speedInput = h("input", { id: "speed", type: "range", min: 40, max: 120, step: 5, value: Math.round(this.speed * 100), "aria-label": "Tốc độ", oninput: () => this.#setSpeed(this.speedInput.value / 100) });
    this.nameButton = h("button.text", { type: "button", "aria-pressed": String(this.#named), onclick: () => {
      this.names = this.namesAsked = !this.#named;
      settings.names = this.names;
      this.#renderNotation();
    } }, "Tên nốt");
    const focusButton = h("button", { type: "button", "aria-pressed": String(focusWanted()), onclick: () => {
      settings.focus = !focusWanted();
      focusButton.setAttribute("aria-pressed", String(focusWanted()));
      if (!focusWanted()) this.focus.leave();
    } }, "Tự ẩn nút khi chơi");
    this.recordButton = h("button", { type: "button", "aria-pressed": "false", onclick: () => this.#toggleRecording() }, "Ghi lại lượt chơi");

    const hands = Object.keys(score.hands).length > 1
      ? choice("Tay", ["R", "L", "RL"].map((k) => [k, HAND_LABEL[k]]), this.hands, (k) => { this.hands = k; this.#prepare(); })
      : null;
    const modes = this.drill ? null : choice("Chế độ", [["wait", "Chờ nốt đúng"], ["tempo", "Theo nhịp"]], this.mode, (k) => { this.mode = k; this.#prepare(); });

    // Màn hình rộng: các lựa chọn nằm thẳng trên thanh dưới. Điện thoại: gom vào một bảng để nhường chỗ cho khuông nhạc và phím.
    this.optionPanel = h("div.control-options", { id: "practice-options" }, hands, modes,
      h("label.speed", h("span", "Tốc độ"), this.speedInput, this.speedLabel), this.clickButton, this.nameButton, focusButton, this.recordButton);
    this.summary = h("span.summary");
    this.optionsToggle = h("button.options-toggle", { type: "button", "aria-expanded": "false", "aria-controls": "practice-options", onclick: () => this.#openOptions(!this.optionPanel.classList.contains("open")) }, icon("settings"), this.summary);

    const looks = LOOKS.map(([key, sign, text]) => h("button", { type: "button", title: text, "aria-label": text, "aria-pressed": String(key === this.look), "data-look": key, onclick: () => this.#setLook(key) }, icon(sign), h("span", text)));
    this.lookSwitch = this.drill ? null : h("div.choice.looks", { role: "group", "aria-label": "Kiểu xem" }, looks);

    const about = [options.piece.source, this.#eased && "micro chấm nốt chính"].filter(Boolean).join(", ");
    const top = h("header.practice-top",
      h("a.icon-button", { href: options.back, "aria-label": "Quay lại" }, icon("back")),
      h("div.practice-title", h("h1", score.title), about && h("p", about)),
      this.lookSwitch, this.input);
    const bottom = h("footer.controls",
      this.drill ? null : this.optionPanel, this.drill ? null : this.optionsToggle,
      h("div.control-buttons", this.playButton, this.drill ? null : this.demoButton, this.drill ? null : this.loopButton));
    // Điện thoại nằm ngang: thanh đầu dành cho lời nhắc, nên nút chọn kiểu xem xuống thanh dưới, chỗ còn trống
    const low = window.matchMedia?.(LOW);
    const seat = () => this.lookSwitch && (low?.matches ? bottom.append(this.lookSwitch) : this.input.before(this.lookSwitch));
    seat();
    low?.addEventListener?.("change", seat, { signal: this.abort.signal });
    // Vạch tiến độ và chấm báo đang nghe là hai thứ còn lại khi các nút đã ẩn
    this.progress = h("i");
    this.dot = h("span.listening", { "aria-hidden": "true" }, h("i"));
    const stage = h("section.stage", this.canvas, h("div.progress-line", { "aria-hidden": "true" }, this.progress), this.count, this.result);
    this.main = h("main.practice", top, h("section.sheet", this.dot, this.notationHost, this.coach), stage, bottom);
    this.main.classList.toggle("is-drill", Boolean(this.drill));
    this.main.dataset.look = this.look;
    this.notation.alone = this.look === "sheet";
    this.root.replaceChildren(this.main);
    this.focus = new FocusMode(this.main, { bars: () => [top, bottom], busy: () => this.optionPanel.classList.contains("open"), signal: this.abort.signal });
    this.#setSpeed(this.speed);
    this.#openStage();
    // Hai thanh nằm đè lên trên, khuông nhạc và phím chừa chỗ theo chiều cao đo được
    const measure = () => {
      this.main.style.setProperty("--top-bar", `${top.offsetHeight}px`);
      if (bottom.offsetHeight) this.main.style.setProperty("--bottom-bar", `${bottom.offsetHeight}px`); // điện thoại nằm ngang bỏ hẳn hàng nút khi ẩn
      this.main.style.setProperty("--stage-top", `${stage.offsetTop}px`);
    };
    measure();
    this.observer = new ResizeObserver(() => {
      measure();
      this.notation.layout();
      this.#fitStage();
    });
    for (const part of [top, bottom, this.notationHost, this.canvas, this.fallingCanvas]) if (part) this.observer.observe(part);
    // Lần xếp chỗ đầu tiên không cần chuyển động
    requestAnimationFrame(() => requestAnimationFrame(() => this.main.classList.add("eased")));
  }

  #openOptions(open) {
    this.optionPanel.classList.toggle("open", open);
    this.optionsToggle.setAttribute("aria-expanded", String(open));
  }
  #summarize() {
    this.summary.replaceChildren(h("b", HAND_LABEL[this.hands]), h("small", this.mode === "tempo" ? `Theo nhịp, ${Math.round(this.speed * 100)}%` : "Chờ nốt đúng"));
  }

  /** Đổi kiểu xem ngay giữa bài: chỗ đang chơi, điểm và tiếng nghe được giữ nguyên. */
  #setLook(look) {
    if (look === this.look) return;
    const waiting = !this.running && this.coach.dataset.tone === ""; // đang nhắc nốt kế thì nhắc lại theo kiểu xem mới
    this.look = settings.look = look;
    this.main.dataset.look = look;
    for (const button of this.lookSwitch.children) button.setAttribute("aria-pressed", String(button.dataset.look === look));
    this.notation.alone = look === "sheet";
    this.#renderNotation();
    this.notation.follow(Math.max(0, this.tick));
    this.#openStage();
    if (waiting && this.result.hidden) this.#coachNext();
  }
  /** Tên nốt trên khuông. Chỉ xem khuông nhạc là để tự đọc, nên chỉ hiện khi người dùng tự bật. */
  get #named() {
    return this.names && !this.drill && (this.look !== "sheet" || this.namesAsked);
  }
  /** Đang tự đọc khuông nhạc: lời nhắc không nói tên nốt, trừ khi đã vấp hai lần ở cùng một chỗ. */
  get #reading() {
    return this.look === "sheet" && this.wrongHere < 2;
  }

  /** Hai bàn phím, mỗi kiểu xem một cái: 3D (hoặc 2D) đi cùng khuông nhạc, và bản nốt rơi có tên. Cái nào dùng tới mới dựng. */
  get #stages() {
    return [this.stage, this.falling].filter(Boolean);
  }
  get #shown() {
    return this.look === "keys" ? this.falling : this.look === "both" ? this.stage : null;
  }
  #flash(...what) {
    this.#shown?.flash(...what); // chớp chỉ sống nửa giây, bàn phím đang ẩn không cần
  }
  #markNote(...what) {
    for (const stage of this.#stages) stage.markNote(...what);
  }
  #fitStage() {
    this.#shown?.resize();
    if (this.view) this.#shown?.update({ ...this.view, delta: 0 }); // đổi cỡ làm trắng canvas, vẽ lại ngay cho khỏi chớp
  }
  #openStage() {
    this.canvas.hidden = this.look !== "both";
    if (this.fallingCanvas) this.fallingCanvas.hidden = this.look !== "keys";
    if (this.look === "keys" && !this.falling) {
      this.fallingCanvas = h("canvas.falling", { "aria-label": "Bàn phím có tên nốt" });
      this.canvas.after(this.fallingCanvas);
      this.observer?.observe(this.fallingCanvas);
      this.falling = new StageNames(this.fallingCanvas, { onKey: (midi) => hub.press(midi) });
      this.#dress(this.falling, this.stage);
    }
    if (this.look === "both" && !this.stage) this.opening ??= this.#openKeyboard();
    this.#fitStage();
  }
  /** Bàn phím vừa dựng nhận bài và những nốt đã đánh từ bàn phím kia. */
  #dress(stage, other) {
    stage.resize();
    this.#fillStage(stage);
    for (const { note, step, state } of other?.notes ?? []) if (state) stage.markNote(step, note.midi, state);
  }

  async #openKeyboard() {
    const onKey = (midi) => hub.press(midi);
    let Stage = Stage2D;
    if (!this.options.stage && settings.view !== "2d") {
      try {
        const three = await import("./stage3d.js");
        if (three.webglAvailable()) Stage = three.Stage3D;
      } catch (error) {
        console.warn("Không nạp được 3D, dùng bản 2D.", error);
      }
    }
    if (this.abort.signal.aborted) return;
    try {
      this.stage = this.options.stage ?? new Stage(this.canvas, { onKey });
    } catch (error) {
      console.warn("Không khởi tạo được 3D, dùng bản 2D.", error);
      const fresh = this.canvas.cloneNode();
      this.canvas.replaceWith(fresh);
      this.canvas = fresh;
      this.observer.observe(fresh);
      this.stage = new Stage2D(fresh, { onKey });
    }
    this.#dress(this.stage, this.falling);
    this.#fitStage();
  }

  #listen() {
    const { signal } = this.abort;
    hub.addEventListener("heard", ({ detail }) => this.#hear(detail), { signal });
    hub.addEventListener("keydown", ({ detail }) => this.held.add(detail), { signal });
    hub.addEventListener("keyup", ({ detail }) => this.held.delete(detail), { signal });
    this.source = hub.source;
    hub.addEventListener("change", () => this.#sourceChanged(), { signal });
    hub.addEventListener("screenkey", () => this.focus.screenKey(), { signal });
    hub.addEventListener("level", ({ detail }) => this.dot.style.setProperty("--level", Math.min(1, Math.sqrt(detail) * 2.2).toFixed(2)), { signal });
    this.dot.dataset.source = hub.source ?? "none";
    document.addEventListener("pointerdown", ({ target }) => this.optionPanel.contains(target) || this.optionsToggle.contains(target) || this.#openOptions(false), { signal });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.optionPanel.classList.contains("open")) {
        this.#openOptions(false);
        this.optionsToggle.focus();
        return;
      }
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === " " && !event.target.closest("button, input")) {
        event.preventDefault();
        this.#press();
        return;
      }
      pressFromComputer(event);
    }, { signal });
    document.addEventListener("visibilitychange", () => document.hidden && this.running && this.#stop(), { signal });
  }

  /** Mất tiếng đàn vào thì báo ngay, kể cả khi các nút đang ẩn. */
  #sourceChanged() {
    const before = this.source;
    this.source = hub.source;
    this.dot.dataset.source = hub.source ?? "none";
    const lost = Boolean(before) && !this.source;
    if (this.source || lost) this.focus.hold(lost);
    if (this.source === "mic" && !this.judged) this.#record();
    if (lost) {
      if (this.running === "tempo") this.#stop();
      this.#say(before === "midi" ? "Mất kết nối đàn điện. Cắm lại để chơi tiếp." : "Không còn nghe tiếng đàn. Bật lại micro để chơi tiếp.", "wrong");
    } else if (before !== this.source || !this.running) this.#coachNext();
    if (this.steps && this.eased !== this.#eased) this.#prepare(); // vừa nối hoặc rút MIDI: đổi giữa chấm đủ và chấm nốt chính
  }

  #renderNotation() {
    this.notation.render(this.score, { hands: this.hands, names: this.#named, fingers: this.drill ? "none" : "given" });
    for (const [id, state] of [...this.notation.marks]) this.notation.mark(id, state); // vẽ lại giữa bài thì các nốt đã chơi vẫn giữ màu
    this.nameButton.setAttribute("aria-pressed", String(this.#named));
    // Bài có nhiều nốt cao thấp thì khuông nhạc được chia thêm chiều cao, để nốt không nhỏ đi
    const rows = (fr) => {
      const share = Math.min(0.68, (fr / (1 + fr)) * this.notation.grow);
      return `${(share / (1 - share)).toFixed(2)}fr`;
    };
    this.main.style.setProperty("--sheet", rows(0.8));
    this.main.style.setProperty("--sheet-low", rows(1.35)); // điện thoại nằm ngang
    this.notation.showLoop(this.loop);
    if (this.mode === "wait" && this.session) this.#markWaiting();
  }

  /** Dựng lại mọi thứ sau khi đổi tay, chế độ hoặc đoạn lặp. */
  #prepare() {
    this.#stop();
    this.focus.leave();
    this.all = stepsFor(this.score, this.hands);
    this.eased = this.#eased;
    this.steps = this.eased ? mainSteps(this.all) : this.all;
    this.#renderNotation();
    this.#fillStage();
    this.#restart();
  }

  /** Bài dày hợp âm mà nghe bằng micro thì chỉ chấm nốt chính. Đàn nối MIDI thì chấm đủ. */
  get #eased() {
    return this.piece.listen === "main" && !hub.midiNames.length;
  }

  #fillStage(...only) {
    if (!this.steps) return;
    const midis = this.score.steps.flatMap((s) => s.notes.map((n) => n.midi));
    for (const stage of only.length ? only : this.#stages) {
      stage.setScore(this.score, this.drill ? [] : this.all, rangeFor(this.drill ? [48, 79, ...midis] : midis));
      stage.clearMarks();
    }
  }

  #range() {
    if (!this.loop) return [0, this.steps.length];
    const from = this.score.measures[this.loop[0]].start;
    const to = this.score.measures[this.loop[1]].end;
    const a = this.steps.findIndex((s) => s.start >= from);
    const after = this.steps.findIndex((s) => s.start >= to);
    return a < 0 ? [0, this.steps.length] : [a, after < 0 ? this.steps.length : after];
  }

  // ---------- chế độ chờ nốt ----------

  #restart() {
    this.going?.stop();
    this.going = null;
    this.result.hidden = true;
    this.errors.fill(0);
    this.notation.clearMarks();
    for (const stage of this.#stages) stage.clearMarks();
    const [from, to] = this.#range();
    this.session = new WaitSession(this.steps, from, to);
    this.tick = this.steps[from]?.start ?? 0;
    this.startedAt = null;
    this.waitingSince = now();
    this.wrongHere = 0;
    this.#markWaiting();
    this.#coachNext();
    this.#buttons();
    this.#showProgress();
    this.#record();
  }

  #markWaiting() {
    if (this.mode !== "wait" || this.running || this.session.done) return;
    for (const note of this.steps[this.session.index].notes) this.notation.mark(note.id, this.session.got.has(note.midi) ? "hit" : "now");
  }

  /** Có tiếng đàn vào chưa. Bấm phím trên màn hình cũng tính, để thôi nhắc bật micro. */
  get #ready() {
    return hub.ready || this.playedOnScreen;
  }

  #hear(heard) {
    if (heard.source === "screen") this.playedOnScreen = true;
    if (this.running === "demo") return;
    if (!this.result.hidden) return this.#hearAfter(heard);
    if (this.mode === "wait") this.#hearWaiting(heard);
    else if (this.running === "tempo") this.#hearInTempo(heard);
    else for (const midi of heard.strong(0.8)) this.#flash(midi, "hit");
  }

  /** Bảng kết quả đang mở: đánh nốt đầu của bài là chơi lại, không phải với tay ra màn hình. */
  #hearAfter(heard) {
    if (this.drill || performance.now() / 1000 - this.finishedAt < REPLAY_AFTER) return;
    const strong = heard.strong(0.8);
    if (!this.steps[0].notes.some((n) => strong.includes(n.midi))) return;
    this.focus.ready();
    if (this.mode === "tempo") {
      this.#startTempo();
      this.focus.enter();
      this.#buttons();
    } else {
      this.#restart();
      this.#hearWaiting(heard);
    }
  }

  #hearWaiting(heard) {
    const { session } = this;
    if (session.done) return;
    const first = this.startedAt === null;
    this.startedAt ??= heard.time;
    if (first) this.#buttons();
    const step = this.steps[session.index];
    const { hits, wrongs, advanced } = session.hear(heard);
    this.judged?.push({ t: heard.time, step: step.index, hits, wrongs, advanced });
    for (const midi of hits) this.#flash(midi, "hit");
    for (const note of step.notes) if (hits.includes(note.midi)) this.notation.mark(note.id, "hit");
    if (hits.length && !session.done) this.focus.played();
    if (wrongs.length) this.#showWrong(step, wrongs, { tell: !advanced, sure: heard.exact });
    else if (!advanced && hits.length) {
      const missing = step.notes.filter((n) => session.missing.includes(n.midi));
      this.#say(this.#reading ? `Còn thiếu ${missing.length} nốt. Đánh lại cả hợp âm.` : `Còn thiếu ${missing.map((n) => this.#noteLabel(n)).join(", ")}. Đánh lại cả hợp âm.`, "partial");
    }
    if (!advanced) return;
    for (const note of step.notes) this.#markNote(step.index, note.midi, "hit");
    this.waitingSince = now();
    this.wrongHere = 0;
    if (session.done) this.#finishWaiting(heard.time);
    else {
      this.#markWaiting();
      this.#coachNext();
    }
  }

  #showWrong(step, wrongs, { tell = true, sure = false } = {}) {
    this.wrongHere++;
    this.errors[this.#measureOf(step.start)]++;
    for (const midi of wrongs) this.#flash(midi, "wrong", this.#nameNear(midi));
    if (tell) this.#say(`${sure ? "Bạn vừa đánh" : "Trang nghe thấy"} ${wrongs.map((m) => this.#nameNear(m)).join(", ")}. ${this.#reading ? "Đọc lại nốt đang sáng" : `Cần ${this.#describe(step)}`}.`, "wrong");
  }

  #finishWaiting(time) {
    const { session } = this;
    const total = session.to - session.from;
    if (this.loop) {
      this.#say(session.wrongCount ? `Xong một lượt, ${session.wrongCount} nốt nhầm. Lặp lại.` : "Sạch cả đoạn. Lặp lại.", "good");
      this.loopTimer = setTimeout(() => this.#restart(), 900);
      return;
    }
    const seconds = Math.max(1, Math.round(time - this.startedAt));
    const good = goodRun(session.cleanSteps, total);
    if (this.drill) recordDrill(this.drill.id, { seconds, correct: session.cleanSteps, total });
    else recordPiece(this.score.id, { hands: this.hands, mode: "wait", accuracy: session.cleanSteps / total, speed: 1, passed: good });
    this.#showResult({
      headline: session.cleanSteps === total ? `Đúng cả ${total} lượt bấm` : `${session.cleanSteps}/${total} lượt bấm đúng ngay`,
      lines: this.drill ? [`${seconds} giây, trung bình ${(seconds / total).toFixed(1).replace(".", ",")} giây một ${this.drill.chords ? "hợp âm" : "nốt"}.`] : [],
      good,
    });
  }

  // ---------- chạy theo nhịp và nghe mẫu ----------

  get #secondsPerTick() {
    return 60 / (this.score.tempo * this.speed) / this.score.beat;
  }

  /** Nút chính, phím cách và "Chơi lại". Chỉ một lần bấm như vậy mới được xin toàn màn hình. */
  #press() {
    if (this.running) {
      this.#stop();
      return;
    }
    clearTimeout(this.loopTimer);
    enterFullscreen();
    this.focus.ready();
    if (this.mode === "tempo") {
      this.#startTempo();
      // Ẩn ngay trong lúc đếm, để khuông nhạc đứng yên từ nốt đầu. Chưa có tiếng đàn vào thì để nút micro ở đó.
      if (hub.ready) this.focus.enter();
    } else this.#restart();
    this.#buttons();
  }

  #startTempo() {
    audio();
    this.#restart();
    const spt = this.#secondsPerTick;
    const [a, b] = this.#range();
    const first = this.#measureOf(this.steps[a].start);
    const last = this.loop ? this.loop[1] : this.score.measures.length - 1;
    const from = this.score.measures[first].start;
    const { lead, beats } = beatGrid(this.score, first, last);
    const zero = now() + 0.25 + (from - lead[0].tick) * spt;
    this.clock = { zero, from, spt, lead, beats: [...lead, ...beats], until: this.score.measures[last].end };
    this.nextBeat = 0;
    this.tempoSteps = this.steps.slice(a, b);
    this.tempo = new TempoSession(this.tempoSteps.map((s) => ({ time: zero + (s.start - from) * spt, notes: s.notes })), this.score.beat * spt, hub.midiNames.length ? 0 : settings.inputDelay ?? 0);
    this.running = "tempo";
    this.#say(this.#ready ? "Đếm một ô rồi vào." : "Bật micro hoặc nối đàn để được chấm.", "");
  }

  #hearInTempo(heard) {
    const { hits, wrongs } = this.tempo.hear(heard);
    this.judged?.push({ t: heard.time, hits, wrongs });
    if (hits.length) this.focus.played();
    for (const { midi, step, offset } of hits) {
      this.#flash(midi, "hit");
      const item = this.tempoSteps[step];
      for (const note of item.notes) if (note.midi === midi) this.notation.mark(note.id, "hit");
      this.#markNote(item.index, midi, "hit");
      const late = Math.abs(offset) > this.tempo.onTime;
      this.#say(late ? (offset < 0 ? "Hơi sớm" : "Hơi trễ") : "Đúng nhịp", late ? "partial" : "good");
    }
    for (const midi of wrongs) this.#flash(midi, "wrong", this.#nameNear(midi));
    if (wrongs.length && !hits.length) this.#say(`Nốt lạ: ${wrongs.map((m) => this.#nameNear(m)).join(", ")}`, "wrong");
  }

  async #toggleDemo() {
    if (this.running) {
      this.#stop();
      return;
    }
    audio();
    this.#say("Đang tải tiếng đàn…", "");
    try {
      await loadPiano();
    } catch {
      this.#say("Chưa tải được tiếng đàn mẫu. Kiểm tra mạng rồi thử lại.", "wrong");
      return;
    }
    if (this.running || this.abort.signal.aborted) return;
    clearTimeout(this.loopTimer);
    this.focus.leave();
    const spt = this.#secondsPerTick;
    const [a] = this.#range();
    // Nghe từ chỗ đang dừng nếu đang ở giữa bài
    const start = this.mode === "wait" && !this.session.done && !this.loop ? this.session.index : a;
    const from = this.steps[start].start;
    const zero = now() + 0.15;
    const until = this.loop ? this.score.measures[this.loop[1]].end : this.score.length;
    this.clock = { zero, from, spt, until };
    for (const step of this.all.filter((s) => s.start >= from && s.start < until)) {
      for (const note of step.notes) playNote({ midi: note.midi, at: zero + (step.start - from) * spt, duration: Math.max(0.1, note.ticks * spt * 0.95), gain: note.hand === "L" ? 0.5 : 0.7 });
    }
    hub.mute(zero, zero + (until - from) * spt);
    this.running = "demo";
    this.#say("Đang nghe mẫu. Micro tạm nghỉ.", "");
    this.#buttons();
  }

  #stop() {
    clearTimeout(this.loopTimer);
    const was = this.running;
    this.running = null;
    stopPlaying();
    this.count.hidden = true;
    if (was === "demo") {
      hub.unmute();
      if (this.mode === "wait" && !this.session.done) this.tick = this.steps[this.session.index].start;
      this.#coachNext();
    } else if (was === "tempo") {
      this.tempo = null;
      this.focus.leave();
      this.#say("Đã dừng.", "");
    }
    if (this.playButton) this.#buttons();
  }

  #advanceClock() {
    const { zero, from, spt, until } = this.clock;
    const t = now();
    this.tick = from + (t - zero) / spt;
    if (this.running === "tempo") {
      const { beats, lead } = this.clock;
      // Lên lịch tiếng nhịp trước 0,15 giây
      for (; this.nextBeat < beats.length; this.nextBeat++) {
        const { tick, accent } = beats[this.nextBeat];
        const at = zero + (tick - from) * spt;
        if (at > t + 0.15) break;
        if (this.click || tick < from) playClick(at, accent);
      }
      const left = this.tick >= from ? 0 : lead.filter((b) => b.tick > this.tick).length + (this.tick >= lead[0].tick ? 1 : 0);
      this.count.hidden = left <= 0;
      if (left > 0) this.count.textContent = left;
      for (const { step, midis } of this.tempo.expire(t - (hub.midiNames.length ? 0 : LISTEN_LAG))) {
        const item = this.tempoSteps[step];
        for (const note of item.notes) if (midis.includes(note.midi)) this.notation.mark(note.id, "missed");
        for (const midi of midis) this.#markNote(item.index, midi, "missed");
      }
      // Chờ thêm người chơi chậm ở cuối bài, còn đủ nốt rồi thì dừng luôn
      const over = t - zero - (until - from) * spt - LISTEN_LAG;
      if (over > (this.tempo.complete ? 0.35 : this.tempo.reach)) this.#finishTempo();
    } else if (this.tick >= until + this.score.beat * 0.5) {
      const again = this.loop;
      this.#stop();
      if (again) this.#coachNext();
    }
  }

  #finishTempo() {
    const s = this.tempo.summary();
    const errors = [...this.errors];
    this.running = null;
    if (this.loop) {
      this.#say(`${s.hit}/${s.total} nốt đúng, ${s.onTime} đúng nhịp. Lặp lại.`, s.hit === s.total ? "good" : "partial");
      this.loopTimer = setTimeout(() => {
        this.#startTempo();
        this.#buttons();
      }, 900);
      return;
    }
    if (s.hit + s.wrong === 0) {
      // Không nghe thấy gì thường là chưa bật micro, nên không tính là một lượt chơi
      this.notation.clearMarks();
      this.errors.fill(0);
      this.#showResult({ headline: "Chưa nghe thấy nốt nào", lines: [hub.ready ? "Đưa micro lại gần đàn rồi thử lại." : "Bật micro hoặc nối đàn điện rồi chơi lại."], good: false });
      this.#buttons();
      return;
    }
    // Đúng nốt và đúng nhịp là hai chuyện: đánh đúng mà chậm vẫn là đúng nốt, nhưng muốn đạt thì phải theo được nhịp.
    // Gõ nhầm một phím thì đã mất nốt đó rồi, chỉ trừ thêm cho những nốt thừa.
    const notes = Math.max(0, s.hit - Math.max(0, s.wrong - (s.total - s.hit)) * 0.5) / s.total;
    const followed = s.steady >= s.hit * 0.75;
    const good = followed && goodRun(notes * s.total, s.total);
    recordPiece(this.score.id, { hands: this.hands, mode: "tempo", accuracy: followed ? notes : Math.min(notes, 0.85), speed: this.speed, passed: good });
    for (const { step } of s.missed) errors[this.#measureOf(this.tempoSteps[step].start)]++;
    this.errors = errors;
    const lines = [s.onTime === s.hit ? "Tất cả đúng nhịp." : `${s.onTime} nốt đúng nhịp, ${s.early} sớm, ${s.late} trễ.`];
    if (s.wrong) lines.push(`${s.wrong} lần nghe thấy nốt lạ.`);
    if (!followed) lines.push(`Nốt thì đúng, nhịp chưa đều. ${this.speed > 0.45 ? "Giảm tốc độ rồi thử lại." : "Tập ở chế độ Chờ nốt đúng cho quen tay trước."}`);
    // Lệch đều một phía và ít tản mát thường là độ trễ của micro: nhớ lại để lần sau báo sớm trễ cho đúng
    if (s.hit >= 12 && Math.abs(s.median) > 0.03 && s.spread < 0.09 && hub.source === "mic") settings.inputDelay = Math.round(((settings.inputDelay ?? 0) + s.median) * 1000) / 1000;
    this.#showResult({ headline: `${s.hit}/${s.total} nốt đúng`, lines, good });
    this.#buttons();
  }

  // ---------- kết quả, đoạn lặp, lời nhắc ----------

  /** Ghi lại lượt chơi để tìm chỗ trang nghe sai. Chỉ chạy khi người dùng bấm, và tệp nằm trong máy họ. */
  #toggleRecording() {
    this.recording = !this.recording;
    this.recordButton.setAttribute("aria-pressed", String(this.recording));
    if (!this.recording) hub.stopRecording();
    this.judged = null;
    this.#restart();
    this.#say(!this.recording ? "Không ghi nữa." : hub.source === "mic" ? "Sẽ ghi tiếng micro từ bây giờ tới hết bài. Tệp nằm trong máy bạn, trang không gửi đi đâu." : "Bật micro rồi chơi, trang sẽ ghi tới hết bài. Tệp nằm trong máy bạn, trang không gửi đi đâu.", "");
  }
  #record() {
    if (!this.recording) return;
    this.judged = hub.startRecording() ? [] : null;
  }
  /** @returns {HTMLElement|null} khối tải tệp ghi trong bảng kết quả */
  #recordingBlock(headline) {
    if (!this.recording || !this.judged) return null;
    const { judged } = this;
    this.judged = null;
    const place = h("div.recording", h("p", "Đang đóng tệp ghi…"));
    const about = { app: "tap-piano", piece: this.score.id, hands: this.hands, mode: this.mode, speed: this.speed, loop: this.loop, headline,
      steps: this.steps.map((s) => [...new Set(s.notes.map((n) => n.midi))]), ...(this.mode === "tempo" ? { zero: this.clock.zero, times: this.tempo?.items.map((it) => it.time) } : {}) };
    hub.stopRecording().then((audio) => {
      if (!audio) return place.replaceChildren(h("p", "Lượt này không có tiếng micro để lưu."));
      const at = (t) => Math.round((t - audio.start) * 1000) / 1000;
      const file = wavFile(audio, { ...about, zero: about.zero && at(about.zero), times: about.times?.map(at), microphone: audio.settings, heard: compactLog(audio.log, audio.start), judged: judged.map((j) => ({ ...j, t: at(j.t) })) });
      const url = URL.createObjectURL(new Blob([file], { type: "audio/wav" }));
      this.abort.signal.addEventListener("abort", () => URL.revokeObjectURL(url));
      place.replaceChildren(
        h("a.button", { href: url, download: `tap-piano-${this.score.id}.wav` }, icon("download"), h("span", `Lưu tệp ghi (${(file.length / 1e6).toFixed(1).replace(".", ",")} MB)`)),
        h("p", "Tệp có tiếng thu từ micro, những nốt trang nghe được và cách chấm. Chỉ bạn quyết định gửi cho ai."));
    });
    return place;
  }

  #showResult({ headline, lines, good }) {
    const worst = Math.max(...this.errors);
    const hard = this.errors.map((n, i) => ({ n, i })).filter(({ n }) => n > 0);
    const bars = !this.drill && hard.length > 0 && h("div.trouble",
      h("p", "Ô nhịp còn vấp. Bấm một cột để tập riêng."),
      h("div.trouble-bars", this.errors.map((n, i) => h("button", { type: "button", disabled: n === 0, "aria-label": `Ô ${i + 1}, ${n} lỗi`, onclick: () => this.#setLoop([i, Math.min(i + 1, this.errors.length - 1)]) },
        h("i", { style: `height:${n ? Math.round(12 + (44 * n) / worst) : 3}px` }), h("span", String(i + 1))))));
    const again = h("button.primary", { type: "button", onclick: () => {
      if (!this.drill || !this.options.again) return this.#press();
      enterFullscreen();
      this.options.again();
    } }, this.drill ? "Lượt mới" : "Chơi lại");
    // Bước kế tính sau khi đã ghi kết quả, vì bài vừa xong hay chưa là tùy lượt này
    const next = typeof this.options.next === "function" ? this.options.next(good) : this.options.next;
    const recorded = this.#recordingBlock(headline);
    // Đang ghi lại thì người chơi cần lưu tệp trước, nên không tự đi
    this.going = good && next && this.options.go && autoNext() && !recorded
      ? advance({ next, seconds: STEP_WAIT, go: this.options.go, signal: this.abort.signal, onStop: () => hint.isConnected && (hint.textContent = replay) }) : null;
    const replay = this.drill ? "" : this.mode === "tempo" ? "Đánh nốt đầu trên đàn thì trang đếm lại từ đầu." : "Đánh lại từ nốt đầu là chơi lại, không cần chạm màn hình.";
    const hint = h("p.result-hint", { role: "status" }, this.going ? `Tự đi tiếp sau ${STEP_WAIT} giây. Bấm Ở lại để dừng, đánh nốt đầu để chơi lại.` : replay);
    const goal = this.options.go && !good ? "Đúng từ 90% là sang bước kế." : null;
    if (good && next && !this.drill) again.classList.remove("primary");
    const following = this.going ? this.going.nodes : next ? [h(`a.button${good && !this.drill ? ".primary" : ""}`, { href: next.href, onclick: (event) => {
      if (!this.options.go || !good || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      this.options.go(next.href);
    } }, next.label)] : [];
    const wire = !good && !this.drill && hub.source === "mic" && hub.midiSupported && settings.instrument === "dien" ? "Đàn điện nối dây USB thì trang nhận đúng từng phím." : null;
    this.result.replaceChildren(h("div.result-card", { class: `result-card${good ? " good" : ""}` },
      h("h2", headline), [...lines, goal, wire].filter(Boolean).map((l) => h("p", l)), good ? null : bars || null, recorded,
      h("div.result-actions", good && !this.drill ? [...following, again] : [again, ...following]), hint, good ? bars || null : null));
    this.finishedAt = performance.now() / 1000;
    this.result.hidden = false;
    this.focus.leave();
    this.#say("", "");
    (this.going?.link ?? again).focus({ preventScroll: true });
  }

  #toggleMeasure(i) {
    if (this.drill || this.running) return;
    if (!this.loop) this.#setLoop([i, i]);
    else if (i < this.loop[0]) this.#setLoop([i, this.loop[1]]);
    else if (i > this.loop[1]) this.#setLoop([this.loop[0], i]);
    else this.#clearLoop();
  }
  #setLoop(range) {
    this.loop = range;
    this.#stop();
    this.notation.showLoop(range);
    this.#restart();
  }
  #clearLoop() {
    if (!this.loop) {
      this.#say(this.look === "keys" ? "Chuyển sang Cả hai hoặc Khuông nhạc để bấm chọn ô nhịp muốn lặp." : "Bấm vào ô nhịp đầu, rồi ô nhịp cuối của đoạn muốn lặp.", "");
      return;
    }
    this.loop = null;
    this.#stop();
    this.notation.showLoop(null);
    this.#restart();
  }
  #toggleClick() {
    this.click = !this.click;
    settings.click = this.click;
    this.clickButton.setAttribute("aria-pressed", String(this.click));
  }
  #setSpeed(value) {
    this.speed = value;
    settings.speed = value;
    this.speedLabel.textContent = `${Math.round(value * 100)}%`;
    this.#summarize();
    if (this.running) this.#stop();
  }

  #buttons() {
    const label = this.running === "tempo" ? "Dừng" : this.mode === "tempo" || this.startedAt === null ? "Bắt đầu" : "Từ đầu";
    this.playButton.replaceChildren(icon(this.running === "tempo" ? "stop" : "play"), h("span", label));
    this.#summarize();
    this.demoButton.lastChild.textContent = this.running === "demo" ? "Dừng nghe" : "Nghe mẫu";
    this.loopButton.setAttribute("aria-pressed", String(Boolean(this.loop)));
    this.loopButton.toggleAttribute("data-long", Boolean(this.loop)); // khung hẹp chỉ hiện chữ khi đang lặp
    this.loopButton.lastChild.textContent = this.loop ? (this.loop[0] === this.loop[1] ? `Lặp ô ${this.loop[0] + 1}` : `Lặp ô ${this.loop[0] + 1}–${this.loop[1] + 1}`) : "Chọn ô để lặp";
    this.root.querySelector(".practice")?.classList.toggle("mode-tempo", this.mode === "tempo");
  }

  /** Phần đã chơi của bài, hoặc của đoạn đang lặp. */
  #showProgress() {
    let done;
    if (this.running) done = (this.tick - (this.loop ? this.clock.from : 0)) / (this.clock.until - (this.loop ? this.clock.from : 0));
    else done = this.mode === "wait" ? (this.session.index - this.session.from) / (this.session.to - this.session.from) : 0;
    const text = `scaleX(${Math.min(1, Math.max(0, done)).toFixed(4)})`;
    if (text !== this.shownProgress) this.progress.style.transform = this.shownProgress = text;
  }

  #say(text, tone = "") {
    this.coach.textContent = text.charAt(0).toUpperCase() + text.slice(1);
    this.coach.dataset.tone = tone;
  }
  #coachNext() {
    if (this.running) return;
    if (this.mode === "tempo") {
      this.#say(this.#ready ? "Bấm Bắt đầu, trang đếm một ô rồi vào." : "Bật micro hoặc nối đàn điện, rồi bấm Bắt đầu.", "");
      return;
    }
    if (!this.session || this.session.done) return;
    const step = this.steps[this.session.index];
    if (this.drill) this.#say(this.hinting ? this.#describe(step) : this.#ready ? "Đọc nốt đang sáng rồi bấm trên đàn." : "Bật micro hoặc nối đàn điện để bắt đầu.", "");
    else if (this.#reading) this.#say(this.#ready ? "Đọc nốt đang sáng rồi bấm trên đàn." : "Bật micro hoặc nối đàn điện, rồi đọc nốt đang sáng và bấm trên đàn.", "");
    else this.#say(this.#ready ? `${this.hands === "RL" ? "" : "Bấm "}${this.#describe(step)}` : `Bật micro hoặc nối đàn điện, rồi bấm ${this.#describe(step)}`, "");
  }

  #noteLabel(note) {
    return NOTE_NAMES[note.step] + (note.alter > 0 ? " thăng" : note.alter < 0 ? " giáng" : "");
  }
  #nameNear(midi) {
    return midiName(midi, this.score.fifths < 0);
  }
  #describe(step) {
    const parts = [];
    for (const hand of ["R", "L"]) {
      const notes = [...new Map(step.notes.filter((n) => n.hand === hand).map((n) => [n.midi, n])).values()].sort((a, b) => a.midi - b.midi);
      if (!notes.length) continue;
      const fingers = !this.drill && notes.every((n) => n.finger) ? ` (ngón ${notes.map((n) => n.finger).join(" ")})` : "";
      const prefix = this.hands === "RL" ? `${HAND_LABEL[hand].toLowerCase()}: ` : "";
      parts.push(`${prefix}${notes.map((n) => this.#noteLabel(n)).join(" ")}${fingers}`);
    }
    return parts.join(", ");
  }
  #measureOf(tick) {
    const i = this.score.measures.findIndex((m) => tick < m.end);
    return i < 0 ? this.score.measures.length - 1 : i;
  }

  // ---------- vẽ ----------

  #draw(time) {
    const delta = Math.min(0.1, (time - this.lastFrame) / 1000);
    this.lastFrame = time;
    if (this.running) this.#advanceClock();
    else if (this.mode === "wait" && this.session && !this.session.done) {
      // Nốt lạ chỉ được kết luận là nhầm khi nốt đúng không tới ngay sau đó
      const wrongs = this.session.settle(now() - LISTEN_LAG);
      if (wrongs.length) {
        this.judged?.push({ t: now(), step: this.session.index, wrongs });
        this.#showWrong(this.steps[this.session.index], wrongs);
      }
      const goal = this.steps[this.session.index].start;
      this.tick += (goal - this.tick) * (1 - Math.exp(-delta * 11));
      if (Math.abs(goal - this.tick) < 0.5) this.tick = goal;
    }
    this.notation.follow(Math.max(0, this.tick));
    if (this.session) this.#showProgress();

    let targets = new Map();
    let step = 0;
    if (this.running) {
      step = Math.max(0, this.all.findLastIndex((s) => s.start <= this.tick + 6));
      const next = this.all.findIndex((s) => s.start > this.tick + 6);
      const current = this.all[step];
      if (this.running === "demo" && current) {
        for (const n of current.notes) if (this.tick < current.start + n.ticks * 0.92) targets.set(n.midi, n.hand);
      } else if (next >= 0 && this.all[next].start - this.tick < QUARTER * 0.45) {
        step = next;
        targets = new Map(this.all[next].notes.map((n) => [n.midi, n.hand]));
      } else if (current && this.tick < current.start + QUARTER * 0.3) targets = new Map(current.notes.map((n) => [n.midi, n.hand]));
    } else if (this.mode === "wait" && this.session && !this.session.done) {
      const at = this.steps[this.session.index];
      step = at.index;
      const hinting = !this.drill || this.wrongHere >= 2 || (this.#ready && now() - this.waitingSince > HINT_AFTER);
      if (hinting !== this.hinting) {
        this.hinting = hinting;
        if (this.drill && hinting) this.#coachNext();
      }
      if (this.hinting) targets = new Map(this.all[step].notes.filter((n) => !this.session.got.has(n.midi)).map((n) => [n.midi, n.hand]));
    } else if (this.mode === "tempo") targets = new Map(this.all[0].notes.map((n) => [n.midi, n.hand]));
    this.view = { tick: this.tick, step, targets, delta, held: this.held };
    this.#shown?.update(this.view);
    this.frame = requestAnimationFrame((t) => this.#draw(t));
  }

  dispose() {
    this.#stop();
    if (this.recording) hub.stopRecording();
    this.abort.abort();
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.input.dispose();
    for (const stage of this.#stages) stage.dispose();
  }
}
