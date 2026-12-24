/** Kiểm tra đầu vào: chơi vài câu ngắn để chọn bài bắt đầu. Bỏ qua phần nào, thử lại hay tự chọn bài đều được. */
import { audio, now } from "../audio/engine.js";
import { playClick, stopPlaying } from "../audio/player.js";
import { LESSONS, STAGES, lessonById, lessonsOf } from "../course/course.js";
import { startAt, startLesson } from "../course/path.js";
import { PLACEMENT, keepsTime, placementPiece, readsWell } from "../course/placement.js";
import { pressFromComputer } from "../input/computer-keys.js";
import { hub } from "../input/hub.js";
import { TempoSession, WaitSession } from "../practice/match.js";
import { buildScore, midiName, stepsFor } from "../practice/score.js";
import { settings } from "../store.js";
import { branchCards } from "./branch-view.js";
import { h, icon } from "./dom.js";
import { FocusMode, keepAwake } from "./focus.js";
import { inputBar } from "./input-bar.js";
import { rangeFor } from "./keyboard-layout.js";
import { Notation } from "./notation.js";
import { flatKeyboard } from "./visuals.js";

const LISTEN_LAG = 0.22;

export function placementView(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const input = inputBar();
  const main = h("main.listen.quiet");
  const card = h("section.check");
  const host = h("div.check-notation");
  const notation = new Notation(host);
  const count = h("p.check-count", { hidden: true, "aria-hidden": "true" });
  const coach = h("p.coach", { role: "status", "aria-live": "polite" });
  const actions = h("div.row");
  let index = 0;
  let score, steps, session, keyboard, tempo, firstAt, frame = 0, timer = 0, phase = "idle", played = false, playing = false, source = hub.source;

  /** Đang chơi dở một phần: các nút bên dưới cũng ẩn theo. */
  const setPlaying = (on) => {
    playing = on;
    main.classList.toggle("playing", on);
    focus.sync();
  };

  const say = (text, tone = "") => {
    coach.textContent = text;
    coach.dataset.tone = tone;
  };
  const step = () => PLACEMENT[index];
  const lessonOf = (s) => lessonById(s.lesson);

  // ---------- một phần ----------

  function open(at) {
    halt();
    setPlaying(false);
    index = at;
    const part = step();
    score = buildScore(placementPiece(part));
    const hands = Object.keys(score.hands).join("");
    steps = stepsFor(score, hands);
    const midis = steps.flatMap((s) => s.notes.map((n) => n.midi));
    keyboard = flatKeyboard(...rangeFor([48, 72, ...midis]), { onKey: (midi) => hub.press(midi) });
    card.replaceChildren(
      h("p.check-step", `Phần ${index + 1} trên ${PLACEMENT.length}`),
      h("h2", part.title), h("p", part.ask), host, count, coach, actions, keyboard.root);
    notation.render(score, { hands, names: false, fingers: "none" });
    session = new WaitSession(steps);
    firstAt = null;
    phase = part.kind === "read" ? "read" : "ready";
    if (phase === "read") {
      mark();
      say(hub.ready || played ? "Bấm nốt đang sáng." : "Bật micro hoặc nối đàn điện. Bấm phím trên màn hình cũng được.");
      buttons();
    } else {
      say("Bấm Bắt đầu, nghe đếm một ô rồi vào.");
      buttons(h("button.primary", { type: "button", onclick: start }, icon("play"), h("span", "Bắt đầu")));
    }
    notation.follow(0);
  }

  const buttons = (...first) => actions.replaceChildren(...first,
    h("button", { type: "button", onclick: pass }, "Phần này tôi biết rồi"),
    h("button", { type: "button", onclick: () => finish(lessonOf(step())) }, "Chưa học phần này"));

  function mark() {
    const current = steps[session.index];
    if (!current) return;
    for (const n of current.notes) notation.mark(n.id, session.got.has(n.midi) ? "hit" : "now");
    notation.follow(current.start);
  }

  function pass() {
    halt();
    if (index + 1 < PLACEMENT.length) open(index + 1);
    else finish(null);
  }

  /** Chưa đạt: nói số liệu, để người chơi quyết định, vì micro cũng có thể nghe nhầm. */
  function unsure(text) {
    phase = "done";
    setPlaying(false);
    focus.leave();
    say(`${text} Micro cũng có thể nghe nhầm.`, "partial");
    const lesson = lessonOf(step());
    actions.replaceChildren(
      h("button.primary", { type: "button", onclick: () => open(index) }, "Thử lại"),
      h("button", { type: "button", onclick: pass }, "Phần này tôi biết rồi"),
      h("button", { type: "button", onclick: () => finish(lesson) }, `Học từ bài ${lesson.number}`));
  }
  function good() {
    phase = "done";
    setPlaying(false);
    say("Ổn rồi, sang phần sau.", "good");
    actions.replaceChildren(h("button.primary", { type: "button", onclick: pass }, "Tiếp"));
    timer = setTimeout(pass, 1400);
  }

  // ---------- đọc nốt ----------

  const tellWrong = (midis) => say(`Trang nghe thấy ${midis.map((m) => midiName(m, score.fifths < 0)).join(", ")}. Thử lại nốt đang sáng.`, "wrong");
  function read(heard) {
    firstAt ??= heard.time;
    const at = steps[session.index];
    const { hits, wrongs: strange, advanced } = session.hear(heard);
    flash(hits, strange);
    for (const n of at.notes) if (hits.includes(n.midi)) notation.mark(n.id, "hit");
    if (hits.length && !session.done) {
      setPlaying(true);
      focus.played();
    }
    if (!advanced) {
      if (strange.length) tellWrong(strange);
      else {
        // Nốt lạ chỉ được kết luận là nhầm khi nốt đúng không tới ngay sau đó
        clearTimeout(timer);
        timer = setTimeout(() => {
          const late = phase === "read" ? session.settle(now() - LISTEN_LAG) : [];
          if (!late.length) return;
          flash([], late);
          tellWrong(late);
        }, 650);
      }
      return;
    }
    if (!session.done) {
      say("Bấm nốt đang sáng.");
      mark();
      return;
    }
    const result = { clean: session.cleanSteps, total: steps.length, seconds: heard.time - firstAt };
    if (readsWell(result)) good();
    else if (result.clean < result.total - 1) unsure(`${result.clean}/${result.total} chỗ đúng ngay lần đầu.`);
    else unsure(`Đúng gần hết, trung bình ${(result.seconds / result.total).toFixed(1).replace(".", ",")} giây một chỗ.`);
  }

  // ---------- gõ theo nhịp ----------

  function start() {
    halt();
    audio();
    notation.clearMarks();
    const beatSeconds = 60 / score.tempo;
    const spt = beatSeconds / score.beat;
    const zero = now() + 0.25 + score.beats * beatSeconds;
    const end = zero + score.length * spt;
    let beat = -score.beats;
    tempo = new TempoSession(steps.map((s) => ({ time: zero + s.start * spt, notes: s.notes })), beatSeconds, hub.midiNames.length ? 0 : settings.inputDelay ?? 0);
    phase = "rhythm";
    focus.ready();
    if (hub.ready) {
      setPlaying(true);
      focus.enter();
    }
    say(hub.ready ? "Nghe đếm rồi vào." : "Chưa bật micro, trang chỉ nhận phím trên màn hình.");
    buttons(h("button", { type: "button", onclick: () => open(index) }, icon("stop"), h("span", "Dừng")));
    const run = () => {
      const t = now();
      for (; zero + beat * beatSeconds < Math.min(end, t + 0.15); beat++) playClick(zero + beat * beatSeconds, beat % score.beats === 0);
      const left = Math.min(score.beats, Math.ceil((zero - t) / beatSeconds));
      count.hidden = left <= 0;
      if (left > 0) count.textContent = left;
      notation.follow(Math.max(0, (t - zero) / spt));
      if (t < end + LISTEN_LAG + 0.3) frame = requestAnimationFrame(run);
      else judgeRhythm(beatSeconds);
    };
    frame = requestAnimationFrame(run);
  }
  function rhythm(heard) {
    const { hits, wrongs: strange } = tempo.hear(heard);
    if (hits.length) {
      setPlaying(true);
      focus.played();
    }
    flash(hits.map((x) => x.midi), strange);
    for (const { step: at } of hits) for (const n of steps[at].notes) notation.mark(n.id, "hit");
  }
  function judgeRhythm(beatSeconds) {
    const { offsets, wrong: wrongs } = tempo.summary();
    const played = offsets.filter((o) => o !== null).length;
    if (!played) {
      open(index);
      focus.leave();
      say("Trang chưa nghe thấy nốt nào. Bật micro, đưa máy lại gần đàn, rồi bấm Bắt đầu.", "partial");
    } else if (keepsTime(offsets, wrongs, beatSeconds)) good();
    else unsure(played < offsets.length - 1 ? `Trang nghe được ${played}/${offsets.length} nốt.` : wrongs > 1 ? "Có nốt thừa so với khuông nhạc." : "Các nốt chưa đều với tiếng nhịp.");
  }

  // ---------- kết quả ----------

  function finish(lesson) {
    halt();
    phase = "idle";
    setPlaying(false);
    focus.leave();
    if (!lesson) {
      const first = lessonsOf(null);
      card.replaceChildren(h("h2", `Bạn đã nắm phần nền tảng, ${first.length} bài đầu`), h("p", "Chọn một nhánh để bắt đầu. Các bài trước vẫn mở khi cần xem lại."),
        branchCards((branch) => go(lessonsOf(branch.id)[0])), h("div.row", h("button", { type: "button", onclick: () => open(0) }, "Làm lại từ đầu")));
      return;
    }
    card.replaceChildren(
      h("h2", `Bắt đầu từ bài ${lesson.number}: ${lesson.title}`), h("p", lesson.goal),
      lesson.number > 12 ? h("p", h("a", { href: "#/bai/gam-do" }, "Bài 12"), " dạy luồn ngón. Trang không nghe được số ngón, nên xem qua nếu bạn chưa quen.") : "",
      h("div.row", h("button.primary", { type: "button", onclick: () => go(lesson) }, `Vào bài ${lesson.number}`), h("button", { type: "button", onclick: () => open(0) }, "Làm lại từ đầu")));
    card.querySelector("button").focus({ preventScroll: true });
  }
  function go(lesson) {
    startAt(lesson);
    location.hash = `#/bai/${lesson.id}`;
  }

  // ---------- chung ----------

  function flash(good, bad) {
    keyboard.show(new Map([...bad.map((m) => [m, { state: "wrong" }]), ...good.map((m) => [m, { state: "hit" }])]));
    setTimeout(() => !signal.aborted && keyboard.show(new Map()), 450);
  }
  function halt() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    if (phase === "rhythm") stopPlaying();
    count.hidden = true;
  }
  hub.addEventListener("heard", ({ detail }) => {
    played = true;
    if (phase === "read") read(detail);
    else if (phase === "rhythm") rhythm(detail);
  }, { signal });
  hub.addEventListener("screenkey", () => focus.screenKey(), { signal });
  hub.addEventListener("change", () => {
    const lost = Boolean(source) && !hub.source;
    source = hub.source;
    if (source || lost) focus.hold(lost);
    if (!lost) return;
    if (phase === "rhythm") open(index);
    say("Không còn nghe tiếng đàn. Bật lại micro hoặc nối lại đàn để chơi tiếp.", "wrong");
  }, { signal });
  window.addEventListener("keydown", pressFromComputer, { signal });
  document.addEventListener("visibilitychange", () => document.hidden && phase === "rhythm" && open(index), { signal });
  const observer = new ResizeObserver(() => notation.layout());
  observer.observe(host);

  const select = h("select", { id: "start-lesson" }, STAGES.map((stage, s) => h("optgroup", { label: stage.title },
    LESSONS.filter((l) => l.stage === s).map((l) => h("option", { value: l.id, selected: l.id === (startLesson()?.id ?? LESSONS[0].id) }, `Bài ${l.number}: ${l.title}`)))));
  const top = h("header.lesson-top", h("a.icon-button", { href: "#/", "aria-label": "Về trang đầu" }, icon("back")),
    h("div", h("h1", "Chọn bài bắt đầu"), h("p.goal", "Chơi vài câu ngắn. Trang dừng ở phần đầu tiên bạn chưa quen và bắt đầu từ đó.")));
  const manual = h("section.check-manual", h("h2", "Hoặc tự chọn"), h("div.row", h("label.sr", { for: "start-lesson" }, "Bài bắt đầu"), select,
    h("button", { type: "button", onclick: () => go(lessonById(select.value)) }, "Bắt đầu từ bài này")));
  main.append(top, input, card, manual);
  root.replaceChildren(main);
  const focus = new FocusMode(main, { bars: () => (playing ? [top, input, manual, actions] : [top, input, manual]), signal });
  keepAwake(signal);
  open(0);
  return () => {
    halt();
    controller.abort();
    observer.disconnect();
    input.dispose();
  };
}
