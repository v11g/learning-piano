/** Luyện nghe: trang chơi một hợp âm hoặc một vòng bốn hợp âm, người học đoán bằng nút hoặc bấm lại trên đàn. */
import { audio, now } from "../audio/engine.js";
import { loadPiano, playNote, stopPlaying } from "../audio/player.js";
import { lessonOfEar } from "../course/course.js";
import { pressFromComputer } from "../input/computer-keys.js";
import { hub } from "../input/hub.js";
import { earRecord, recordEar } from "../store.js";
import { STEP_WAIT, advance, autoNext } from "./advance.js";
import { h, icon } from "./dom.js";
import { inputBar } from "./input-bar.js";
import { flatKeyboard } from "./visuals.js";

/** Nốt trầm rồi ba nốt tay phải, các thế gần nhau. */
const VOICINGS = { C: [48, 60, 64, 67], G: [43, 59, 62, 67], Am: [45, 60, 64, 69], F: [41, 60, 65, 69], Dm7: [50, 60, 65, 69], G7: [43, 59, 65, 67], Cmaj7: [48, 59, 64, 67], Am7: [45, 60, 64, 67], Db7: [49, 59, 65, 68] };
const NAMES = { major: "Trưởng", minor: "Thứ", maj7: "Trưởng bảy", 7: "Át bảy", m7: "Thứ bảy", m7b5: "Nửa giảm", maj9: "Trưởng chín", 9: "Át chín", m9: "Thứ chín", "7b9": "Át chín giáng" };
/** Các nốt của một màu hợp âm, tính từ nốt gốc. */
const KINDS = { major: [0, 4, 7], minor: [0, 3, 7], maj7: [0, 4, 7, 11], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], m7b5: [0, 3, 6, 10], maj9: [0, 4, 7, 11, 14], 9: [0, 4, 7, 10, 14], m9: [0, 3, 7, 10, 14], "7b9": [0, 4, 7, 10, 13] };
const FIRST_WAIT = 4; // giây, để kịp đọc tên bài
const SPREAD = 1.2; // giây, để gom các nốt của một hợp âm gõ rải

/**
 * @param {{next:()=>object, go:function}|null} flow đang đi theo lộ trình thì đạt là tự sang bước kế
 * @param {boolean} begin trang vừa tự sang tới đây: câu đầu tự bắt đầu
 */
export function earView(root, ear, random = Math.random, back = "#/luyen", flow = null, begin = false) {
  const controller = new AbortController();
  const { signal } = controller;
  const input = ear.pool ? inputBar() : null;
  const lesson = lessonOfEar(ear.id);
  const keyboard = flatKeyboard(41, 76, { onKey: ear.pool ? (midi) => hub.press(midi) : undefined, label: "Bàn phím hiện hợp âm sau khi trả lời" });
  const progress = h("p.check-step");
  const coach = h("p.coach", { role: "status", "aria-live": "polite" });
  const slots = h("ol.slots", { hidden: !ear.loops });
  const answers = h("div.answers");
  const actions = h("div.row");
  const card = h("section.check", progress, slots, coach, answers, actions, keyboard.root);
  const options = ear.pool ?? ear.kinds ?? ["major", "minor"];
  let round = 0, right = 0, asked = 0, question, given, locked = true, timer = 0, recent = [];

  const pick = (list) => list[Math.floor(random() * list.length)];
  const say = (text, tone = "") => {
    coach.textContent = text;
    coach.dataset.tone = tone;
  };
  const chordOf = (name, root) => VOICINGS[name] ?? [root - 12, ...KINDS[name].map((n) => root + n)];

  function ask() {
    clearTimeout(timer);
    round++;
    given = [];
    recent = [];
    if (ear.loops) question = pick(ear.loops.filter((l) => l !== question?.join(" "))).split(" ");
    else question = [pick(options)];
    question.root = 60 + Math.floor(random() * 8); // chỉ dùng cho trưởng, thứ
    progress.textContent = `Câu ${round} trên ${ear.rounds}`;
    keyboard.show(new Map());
    draw();
    play();
  }
  function draw() {
    slots.replaceChildren(...(ear.loops ? question.map((name, i) => h(`li${locked && given.length === 4 ? (given[i] === name ? ".right" : ".wrong") : ""}`, h("b", given[i] ?? "?"), locked && given.length === 4 && given[i] !== name && h("small", name))) : []));
    const focused = [...answers.children].indexOf(document.activeElement);
    answers.replaceChildren(...options.map((name) => h("button.answer", { type: "button", disabled: locked, onclick: () => answer(name) }, NAMES[name] ?? name)));
    if (focused >= 0) answers.children[focused].focus({ preventScroll: true });
    actions.replaceChildren(
      h("button", { type: "button", onclick: () => play() }, icon("ear"), h("span", "Nghe lại")),
      h("button", { type: "button", onclick: () => play({ broken: true }) }, "Nghe rải từng nốt"),
      ear.loops && given.length > 0 && given.length < 4 && h("button", { type: "button", onclick: () => { given.pop(); draw(); } }, "Xóa một ô") || "");
  }

  async function play({ names = question, reference = Boolean(ear.pool) && !ear.loops, broken = false } = {}) {
    audio();
    try {
      await loadPiano();
    } catch {
      say("Chưa tải được tiếng đàn. Kiểm tra mạng rồi bấm Nghe lại.", "wrong");
      return;
    }
    if (signal.aborted) return;
    stopPlaying();
    hub.unmute();
    const begin = now() + 0.1;
    let t = begin;
    const sound = (name, seconds, spread = 0) => {
      const notes = chordOf(name, question.root);
      notes.forEach((midi, i) => playNote({ midi, at: t + i * spread, duration: seconds - i * spread, gain: i ? 0.5 : 0.75 }));
      t += seconds;
    };
    if (reference) {
      sound("C", 0.9);
      t += 0.25;
    }
    for (const name of names) sound(name, broken ? 2 : ear.loops ? 1.3 : 1.8, broken ? 0.4 : 0);
    hub.mute(begin, t);
    if (!given.length && question === names) {
      locked = false;
      draw();
      say(ear.loops ? "Nghe nốt trầm, rồi chọn bốn hợp âm theo thứ tự." : reference ? "Trang chơi C làm mốc, rồi tới hợp âm cần đoán." : ear.kinds ? "Hợp âm này màu gì?" : "Trưởng hay thứ?");
    }
  }

  function answer(name) {
    if (locked) return;
    given.push(name);
    if (ear.loops && given.length < 4) {
      draw();
      return;
    }
    locked = true;
    const ok = given.filter((g, i) => g === question[i]).length;
    right += ok;
    asked += question.length;
    draw();
    const label = question.map((q) => NAMES[q]?.toLowerCase() ?? q).join(" ");
    say(ok === question.length ? `Đúng, ${label}.` : `Đáp án là ${label}. Bấm Nghe lại để so.`, ok === question.length ? "good" : "wrong");
    const midis = chordOf(question.at(-1), question.root);
    if (!ear.loops) keyboard.show(new Map(midis.map((m, i) => [m, { hand: i ? "R" : "L" }])));
    actions.append(
      !ear.pool && ok < 1 ? h("button", { type: "button", onclick: () => play({ names: ear.kinds ? [question[0], given[0]] : ["major", "minor"] }) }, ear.kinds ? "So hai màu" : "So trưởng với thứ") : "",
      h("button.primary", { type: "button", onclick: round < ear.rounds ? ask : finish }, round < ear.rounds ? "Câu sau" : "Xem kết quả"));
    if (ok === question.length && round < ear.rounds) timer = setTimeout(ask, 1600);
  }

  /** Bấm lại hợp âm trên đàn. Chỉ nhận khi khớp một lựa chọn; không khớp thì không tính là sai. */
  function hear({ detail }) {
    if (locked || !ear.pool) return;
    recent = recent.filter((r) => detail.time - r.time < SPREAD);
    for (const midi of detail.strong(0.6)) recent.push({ midi, time: detail.time });
    const classes = new Set(recent.map((r) => r.midi % 12));
    const match = options.filter((name) => VOICINGS[name].every((m) => classes.has(m % 12)));
    if (match.length !== 1) return;
    recent = [];
    if (match[0] === question[given.length]) answer(match[0]);
    else say(`Trang nghe ra ${match[0]}. Nếu đó là câu trả lời, bấm nút ${match[0]}.`, "partial");
  }

  function finish() {
    stopPlaying();
    const share = right / asked;
    recordEar(ear.id, share);
    const next = share >= 0.8 && flow ? flow.next() : null;
    const going = next && autoNext() ? advance({ next, seconds: STEP_WAIT, go: flow.go, signal }) : null;
    card.replaceChildren(h("h2", `${right}/${asked} hợp âm đúng`),
      h("p", share >= 0.8 ? next ? (going ? "Đạt. Trang tự đi tiếp, bấm Ở lại để dừng." : "Đạt.") : "Đạt. Sang bài khác được rồi." : "Từ 80% là đạt. Nghe chậm lại, hát theo nốt trầm trước khi chọn."),
      h("div.row", going ? going.nodes : next && h("a.button.primary", { href: next.href }, next.label),
        h(`button${next ? "" : ".primary"}`, { type: "button", onclick: () => earRestart() }, "Lượt mới"), h("a.button", { href: `#/bai/${lesson.id}` }, `Về bài ${lesson.number}`)));
  }
  const earRestart = () => {
    dispose();
    restart = earView(root, ear, random, back, flow);
  };
  let restart = null;

  const best = earRecord(ear.id)?.best;
  root.replaceChildren(h("main.listen",
    h("header.lesson-top", h("a.icon-button", { href: back, "aria-label": "Quay lại" }, icon("back")),
      h("div", h("h1", ear.title), h("p.goal", best ? `Tốt nhất ${Math.round(best * 100)}%.` : ear.pool ? "Trả lời bằng nút, hoặc bấm lại hợp âm trên đàn." : ear.kinds ? "Trang chơi một hợp âm, bạn chọn màu của nó." : "Trang chơi một hợp âm, bạn chọn trưởng hay thứ."))),
    card, input && h("section.check-manual", h("h2", "Trả lời bằng đàn"), input)));
  progress.textContent = `${ear.rounds} câu`;
  say(begin ? `Câu đầu bắt đầu sau ${FIRST_WAIT} giây.` : "Bấm để nghe câu đầu.");
  if (begin) timer = setTimeout(ask, FIRST_WAIT * 1000);
  actions.replaceChildren(h("button.primary", { type: "button", onclick: ask }, icon("play"), h("span", "Bắt đầu")));
  hub.addEventListener("heard", hear, { signal });
  window.addEventListener("keydown", pressFromComputer, { signal });

  function dispose() {
    clearTimeout(timer);
    controller.abort();
    stopPlaying();
    hub.unmute();
    input?.dispose();
  }
  return () => (restart ? restart() : dispose());
}
