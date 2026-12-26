/** Bấm thử: hỏi vài câu ngắn, nghe phím từ micro, đàn điện, màn hình hoặc bàn phím máy tính rồi trả lời ngay. */
import { audio, now } from "../audio/engine.js";
import { loadPiano, playNote } from "../audio/player.js";
import { pressFromComputer } from "../input/computer-keys.js";
import { hub } from "../input/hub.js";
import { buildScore, midiName } from "../practice/score.js";
import { h } from "./dom.js";
import { inputBar } from "./input-bar.js";
import { Notation } from "./notation.js";
import { flatKeyboard } from "./visuals.js";

const HOLD = 6; // các nốt của một hợp âm có thể bấm lần lượt trong chừng này giây
const pitch = (midi) => ((midi % 12) + 12) % 12;

/** Các đích của một câu hỏi, đưa về cùng một dạng danh sách. */
export function targetsOf(goal) {
  if (Array.isArray(goal)) return goal;
  return [goal];
}
/** Nốt vừa bấm có trúng đích không. `last` là nốt trúng ngay trước. */
export function meets(target, midi, last) {
  if (typeof target === "string") return midi === last + Number(target);
  if (typeof target === "object") return midi === target.midi;
  return pitch(midi) === target;
}

/**
 * @param {[string, any][]} questions xem js/theory/topics.js
 * @param {{onDone?:(signal:AbortSignal)=>HTMLElement[], onAgain?:()=>void}} [options] onDone: vừa đúng câu cuối, trả về các nút đi tiếp
 */
export function tryKeys(questions, { onDone, onAgain } = {}) {
  const controller = new AbortController();
  const { signal } = controller;
  const input = inputBar({ compact: true });
  const ask = h("p.try-ask");
  const coach = h("p.coach", { role: "status", "aria-live": "polite" });
  const host = h("div.check-notation");
  const keyboardHost = h("div");
  const actions = h("div.row");
  const root = h("section.card.try", h("h2", "Thử trên đàn"), ask, host, coach, keyboardHost, actions, input);
  let index = 0, at = 0, last = null, misses = 0, held = new Map(), keyboard = null, notation = null, timer = 0, done = false, lit = new Map();

  const goal = () => questions[index][1];
  const say = (text, tone = "") => {
    coach.textContent = text;
    coach.dataset.tone = tone;
  };
  /** Phím gợi ý: các phím đang chờ, ở vùng bàn phím đang hiện. */
  function answer() {
    const { chord, low = chord?.[0] } = goal();
    if (chord) return chord.filter((p) => ![...held.keys()].some((m) => pitch(m) === p)).map((p) => 60 + p + (p < low ? 12 : 0));
    const target = targetsOf(goal())[at];
    if (typeof target === "string") return [last + Number(target)];
    return [typeof target === "object" ? target.midi : at ? above(target) : 60 + target];
  }
  /** Nốt kế tiếp của gam: phím cùng tên gần nhất phía trên, nhưng vẫn nằm trong hình. */
  function above(p) {
    const midi = last + (((p - last) % 12) + 12) % 12;
    return midi > range()[1] ? midi - 12 : midi;
  }
  const range = () => questions[index][2] ?? (goal().midi < 60 ? [48, 64] : [60, 79]);

  function open(i) {
    clearTimeout(timer);
    onAgain?.();
    index = i;
    at = 0;
    last = null;
    misses = 0;
    held = new Map();
    done = false;
    lit = new Map();
    ask.textContent = questions[i][0];
    const show = goal().show;
    host.hidden = !show;
    notation = null;
    if (show) {
      const score = buildScore({ id: "hoi", ...show });
      notation = new Notation(host);
      notation.render(score, { hands: Object.keys(score.hands).join(""), names: false, fingers: "none" });
      notation.follow(0);
    }
    keyboard = flatKeyboard(...range(), { onKey: (midi) => hub.press(midi) });
    keyboardHost.replaceChildren(keyboard.root);
    actions.replaceChildren(h("button", { type: "button", onclick: hint }, "Chỉ cho tôi"), questions.length > 1 ? h("button", { type: "button", onclick: () => open((i + 1) % questions.length) }, "Câu khác") : "");
    say(hub.ready ? "Đang nghe bạn bấm." : "Bấm trên hình, hoặc bật micro để bấm trên đàn thật.");
  }
  function paint(extra = []) {
    keyboard.show(new Map([...lit, ...extra]));
  }
  function hint() {
    paint(answer().map((m) => [m, { hand: "R" }]));
    say(`Là phím được tô: ${answer().map((m) => midiName(m)).join(", ")}.`);
  }
  function right() {
    done = true;
    let ending = [];
    say("Đúng rồi.", "good");
    const next = index + 1;
    if (next < questions.length) timer = setTimeout(() => open(next), 1300);
    else {
      timer = 0;
      say("Đúng rồi, hết câu hỏi.", "good");
      ending = onDone?.(signal) ?? [];
    }
    actions.replaceChildren(h("button.primary", { type: "button", onclick: () => open(next % questions.length) }, next < questions.length ? "Câu kế" : "Làm lại từ đầu"));
    if (ending.length) {
      actions.firstChild.classList.remove("primary");
      actions.prepend(...ending);
    }
  }
  function wrong(midi) {
    misses++;
    paint([[midi, { state: "wrong" }]]);
    const target = targetsOf(goal())[at];
    const same = typeof target === "object" && target.midi && pitch(midi) === pitch(target.midi);
    say(same ? `Đúng tên ${midiName(midi)}, nhưng khác quãng tám.` : `Đó là ${midiName(midi, /giáng/.test(ask.textContent))}. Thử lại nhé.`, "partial");
    if (misses >= 3) hint();
  }
  /** Micro có thể nghe thêm bồi âm: trúng đích là được, chỉ báo sai khi nghe rõ mà không trúng. */
  function hear(heard) {
    if (done) return;
    const sure = heard.strong(heard.exact ? 0.5 : 0.3);
    if (goal().chord) return hearChord(heard, sure);
    const target = targetsOf(goal())[at];
    const hit = sure.find((m) => meets(target, m, last));
    if (hit === undefined) {
      const loud = heard.strong(0.8);
      // Nốt vừa trúng còn ngân thì không tính là sai
      if (loud.length && (heard.exact || !loud.includes(last))) wrong(loud[0]);
      return;
    }
    const following = targetsOf(goal())[at + 1];
    if (heard.source === "screen" && typeof following === "string") {
      const [from, to] = range(), goes = hit + Number(following);
      if (goes < from || goes > to) return say(`Phím sau đó sẽ nằm ngoài hình. Hãy chọn phím ${midiName(hit)} còn lại.`, "partial");
    }
    last = hit;
    at++;
    misses = 0;
    lit.set(hit, { state: "hit" });
    paint();
    if (at === targetsOf(goal()).length) right();
    else if (targetsOf(goal()).length > 2) say(`${midiName(hit, /Fa trưởng/.test(ask.textContent))} đúng, đi tiếp.`, "good");
    else say("Đúng, giờ tới nốt sau.", "good");
  }
  function hearChord(heard, sure) {
    const { chord, low } = goal();
    for (const [midi, time] of held) if (heard.time - time > HOLD) held.delete(midi);
    const hits = sure.filter((m) => chord.includes(pitch(m)));
    if (!hits.length) {
      const loud = heard.strong(0.8);
      if (loud.length) wrong(loud[0]);
      return;
    }
    hits.forEach((m) => held.set(m, heard.time));
    lit = new Map([...held.keys()].map((m) => [m, { state: "hit" }]));
    paint();
    if (!chord.every((p) => [...held.keys()].some((m) => pitch(m) === p))) return say(`Được ${new Set([...held.keys()].map(pitch)).size}/${chord.length} nốt.`, "good");
    const bottom = Math.min(...held.keys());
    if (low !== undefined && pitch(bottom) !== low) {
      say(`Đủ nốt, nhưng thấp nhất đang là ${midiName(bottom)}.`, "partial");
      held = new Map();
      lit = new Map();
      return;
    }
    right();
  }

  hub.addEventListener("heard", ({ detail }) => hear(detail), { signal });
  // Bấm trên màn hình hoặc phím máy tính thì trang phát tiếng thay cho đàn
  hub.addEventListener("screenkey", async ({ detail: midi }) => {
    audio();
    await loadPiano().catch(() => {});
    if (signal.aborted) return;
    const t = now() + 0.01;
    hub.mute(t, t + 0.9);
    playNote({ midi, at: t, duration: 0.9 });
  }, { signal });
  window.addEventListener("keydown", pressFromComputer, { signal });
  const observer = new ResizeObserver(() => notation?.layout());
  observer.observe(host);
  open(0);
  root.dispose = () => {
    clearTimeout(timer);
    controller.abort();
    observer.disconnect();
    input.dispose();
  };
  return root;
}
