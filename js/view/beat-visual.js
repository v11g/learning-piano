/**
 * Nhịp và độ dài nốt: bóng nảy chạm đất đúng từng phách, mỗi nốt là một thanh lấp đầy số phách của nó,
 * và người học gõ theo để thấy mình sớm hay trễ. Mọi thứ nằm trên cùng một trục ngang của một ô nhịp.
 */
import { audio, now } from "../audio/engine.js";
import { loadPiano, playClick, playNote, stopPlaying } from "../audio/player.js";
import { hub } from "../input/hub.js";
import { settings } from "../store.js";
import { h, icon } from "./dom.js";
import { inputBar } from "./input-bar.js";
import { release, takeOver } from "./visuals.js";

const BEAT = 0.8; // giây một phách
const BARS = 2; // số ô nhịp mỗi lượt
const LOW = 50, HIGH = 84; // độ cao của cú nảy, điểm ảnh; cú rơi vào phách 1 cao hơn
const NEAR = 0.45; // một cái gõ thuộc về nốt gần nhất trong khoảng này (phách)

const SVG = "http://www.w3.org/2000/svg";
function shape(tag, attributes, ...children) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}
/** Hình nốt nhạc theo số phách: đen đặc, trắng rỗng có đuôi, tròn rỗng không đuôi. */
function noteShape(beats) {
  const whole = beats >= 4;
  const head = shape("ellipse", { cx: 9, cy: 25, rx: whole ? 7.2 : 6, ry: whole ? 4.8 : 4.4, transform: whole ? "" : "rotate(-22 9 25)", class: beats >= 2 ? "hollow" : "solid" });
  return shape("svg", { viewBox: whole ? "0 9 18 32" : "0 0 18 32", class: "note-shape", "aria-hidden": "true" }, head, ...(whole ? [] : [shape("path", { d: "M14.6 23V3" })]));
}

/** Lệch chừng này giây vẫn là đúng lúc. */
export const onTime = (beat) => Math.min(0.13, Math.max(0.08, beat * 0.15));

/**
 * Xếp mỗi cái gõ vào nốt gần nhất.
 * @param {number[]} starts lúc các nốt bắt đầu (giây)
 * @returns {{step:number, offset:number}|null} null là gõ thừa
 */
export function placeTap(starts, taken, time, beat) {
  let best = null;
  starts.forEach((start, step) => {
    const offset = time - start;
    if (!taken.has(step) && Math.abs(offset) <= beat * NEAR && (!best || Math.abs(offset) < Math.abs(best.offset))) best = { step, offset };
  });
  return best;
}

/** @param {{caption:string, beats:number, rows:[string, number[]][], first?:number}} spec */
export function beatVisual({ caption, beats, rows, first = rows.length - 1 }) {
  const controller = new AbortController();
  const { signal } = controller;
  const place = (at) => `${(100 * at) / beats}%`;

  // ---------- hình ----------

  const arcs = shape("svg", { class: "arcs", viewBox: `0 0 ${beats * 100} ${HIGH}`, preserveAspectRatio: "none", "aria-hidden": "true" },
    ...Array.from({ length: beats }, (_, i) => shape("path", { d: `M${i * 100} ${HIGH}Q${i * 100 + 50} ${HIGH - 2 * (i === beats - 1 ? HIGH - 4 : LOW)} ${i * 100 + 100} ${HIGH}` })));
  const ball = h("i.ball");
  const next = h("i.ball"); // bóng của ô sau, vào từ mép trái khi bóng này ra ở mép phải
  const numbers = Array.from({ length: beats }, (_, i) => h(`b${i === 0 ? ".first" : ""}`, { style: `left:${place(i)}` }, String(i + 1)));
  const lines = rows.map(([name, lengths], r) => {
    let at = 0;
    const blocks = lengths.map((d) => {
      const size = Math.abs(d);
      const fill = h("i");
      const node = h(`span.block${d < 0 ? ".rest" : ""}`, { style: `left:${place(at)};width:${place(size)}` }, fill, d > 0 && noteShape(d), h("small", String(size), h("span", " phách")));
      const block = { node, fill, start: at, size, sounds: d > 0 };
      at += size;
      return block;
    });
    const root = h("button.beat-row", { type: "button", "aria-label": `Nghe hàng ${name}`, onclick: () => mode !== "tap" && listen(r) }, h("span.beat-name", name), h("span.lane", blocks.map((b) => b.node)));
    return { root, blocks, name };
  });
  const taps = h("div.lane.taps");
  const stage = h("div.beats", { tabindex: "-1" },
    h("div.beat-line", h("span"), h("div.sky", { style: `height:${HIGH}px` }, arcs, next, ball)),
    h("div.beat-line", h("span"), h("div.numbers", numbers)),
    lines.map((l) => l.root),
    h("div.beat-line", h("span.beat-name", "Bạn"), taps));
  const coach = h("p.beat-coach", { role: "status", "aria-live": "polite" });
  const listenButton = h("button", { type: "button", onclick: () => (mode === "listen" ? stop() : listen(chosen)) });
  const tapButton = h("button.primary", { type: "button", onclick: () => (mode === "tap" ? stop() : tapAlong()) });
  const input = inputBar({ compact: true });
  const root = h("figure.visual.beat-visual", h("figcaption", caption), stage, coach, h("div.row", tapButton, listenButton),
    h("div.beat-input", h("p", "Muốn gõ bằng đàn thật thì bật micro hoặc nối đàn điện."), input));

  let mode = null; // null | "listen" | "tap"
  let chosen = first;
  let zero = 0, frame = 0, starts = [], taken = new Map(), extra = 0, lastTap = -1, dots = [];

  const say = (text, tone = "") => {
    coach.textContent = text;
    coach.dataset.tone = tone;
  };
  function buttons() {
    tapButton.replaceChildren(icon(mode === "tap" ? "stop" : "play"), h("span", mode === "tap" ? "Dừng" : "Gõ theo"));
    listenButton.replaceChildren(icon(mode === "listen" ? "stop" : "ear"), h("span", mode === "listen" ? "Dừng" : "Nghe mẫu"));
  }
  function choose(row) {
    chosen = row;
    lines.forEach((l, i) => {
      l.root.classList.toggle("chosen", i === row);
      l.blocks.forEach((b) => (b.fill.style.transform = "scaleX(0)"));
    });
    dots = [];
    taps.replaceChildren(...lines[row].blocks.filter((b) => b.sounds).map((b) => h("i.target", { style: `left:${place(b.start)}` })));
  }

  /** Vẽ thời điểm `at` (phách, tính từ nốt đầu; âm là đang đếm vào). */
  function draw(at, playing) {
    const beat = Math.floor(at);
    const part = at - beat;
    const here = ((beat % beats) + beats) % beats;
    const last = here === beats - 1;
    const y = -(last ? HIGH - 4 : LOW) * 4 * part * (1 - part);
    const squash = playing ? 1 - 0.28 * Math.exp(-part * 14) : 1;
    ball.style.left = place(here + part);
    next.style.left = place(part - 1);
    for (const b of [ball, next]) b.style.transform = `translate(-50%, ${y.toFixed(1)}px) scale(${(2 - squash).toFixed(3)}, ${squash.toFixed(3)})`;
    // Cuối ô: bóng này mờ đi ở mép phải trong lúc bóng của ô sau hiện ra ở mép trái, cùng rơi vào phách 1.
    const turn = last ? Math.max(0, (part - 0.7) / 0.3) : 0;
    ball.style.opacity = 1 - turn;
    next.style.opacity = turn;
    numbers.forEach((n, i) => n.classList.toggle("on", playing && i === here));
    const inBar = here + part;
    for (const b of lines[chosen].blocks) {
      const done = !playing || at < 0 ? 0 : Math.min(1, Math.max(0, (inBar - b.start) / b.size));
      b.fill.style.transform = `scaleX(${done.toFixed(3)})`;
    }
  }
  const rest = () => draw(0, false);

  // ---------- chạy ----------

  function begin(kind, lead) {
    takeOver(stop);
    mode = kind;
    root.dataset.mode = kind;
    zero = now() + 0.15 + lead * BEAT;
    for (let i = -lead; i < BARS * beats; i++) playClick(zero + i * BEAT, i % beats === 0);
    buttons();
    const run = () => {
      const at = (now() - zero) / BEAT;
      if (kind === "tap") tick(at);
      if (at >= BARS * beats + (kind === "tap" ? NEAR : 0)) return finish(kind);
      draw(Math.min(at, BARS * beats - 0.001), true);
      frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
  }
  async function listen(row) {
    stop();
    choose(row);
    audio();
    say("Đang tải tiếng đàn…");
    try {
      await loadPiano();
    } catch {
      say("Chưa tải được tiếng đàn. Kiểm tra mạng rồi thử lại.", "wrong");
      return;
    }
    if (signal.aborted || mode) return;
    begin("listen", 0);
    for (let bar = 0; bar < BARS; bar++) for (const b of lines[row].blocks) if (b.sounds) playNote({ midi: 67, at: zero + (bar * beats + b.start) * BEAT, duration: b.size * BEAT * 0.92 });
    hub.mute(zero, zero + BARS * beats * BEAT);
    say("Bóng chạm đất là một phách. Nốt giữ tới khi thanh đầy.");
  }
  function tapAlong() {
    stop();
    choose(chosen);
    audio();
    taken = new Map();
    extra = 0;
    lastTap = -1;
    begin("tap", beats);
    const blocks = lines[chosen].blocks.filter((b) => b.sounds);
    starts = Array.from({ length: BARS }, (_, bar) => blocks.map((b) => zero + (bar * beats + b.start) * BEAT)).flat();
    say("Nghe đếm một ô, rồi gõ mỗi khi có nốt mới.");
    stage.focus({ preventScroll: true });
  }
  /** Hết ô đầu thì các dấu cũ mờ đi; nốt trôi qua mà không ai gõ thì đánh dấu là lỡ. */
  function tick(at) {
    dots.forEach((d) => d.node.classList.toggle("past", at > (d.bar + 1) * beats - 0.4));
    const per = starts.length / BARS;
    const targets = taps.querySelectorAll(".target");
    targets.forEach((node, i) => {
      const bar = Math.max(0, Math.floor((at - NEAR) / beats));
      const step = bar * per + i;
      const late = at - (starts[step] - zero) / BEAT > NEAR;
      node.classList.toggle("missed", late && step < starts.length && !taken.has(step));
    });
  }
  /** Lệch đều một phía khi nghe bằng micro là độ trễ của máy, không phải lỗi của người gõ. */
  function delay() {
    if (hub.source !== "mic") return 0;
    const known = settings.inputDelay ?? 0;
    const offsets = [...taken.values()].sort((a, b) => a - b);
    return offsets.length < 3 ? known : Math.min(0.2, Math.max(-0.05, offsets[offsets.length >> 1]));
  }
  const verdict = (offset) => (Math.abs(offset) <= onTime(BEAT) ? "good" : offset < 0 ? "early" : "late");
  function tap(time, mic = false) {
    if (mode !== "tap" || time < zero - BEAT * NEAR || time - lastTap < 0.12) return;
    lastTap = time;
    const hit = placeTap(starts, taken, time, BEAT);
    if (!hit) {
      extra++;
      say("Nốt này còn đang ngân, chưa cần gõ lại.", "partial");
      return;
    }
    taken.set(hit.step, hit.offset);
    const offset = hit.offset - (mic ? delay() : 0);
    const result = verdict(offset);
    const at = (starts[hit.step] - zero) / BEAT;
    const bar = Math.floor(at / beats + 1e-6);
    const node = h(`i.tap.${result}`, { style: `left:max(-12px, ${place(at - bar * beats + offset / BEAT)})` }); // sớm ở phách 1 thì không đè lên tên hàng
    dots.push({ node, bar });
    taps.append(node);
    say({ good: "Đúng lúc", early: "Hơi sớm", late: "Hơi trễ" }[result], result === "good" ? "good" : "partial");
  }
  function finish(kind) {
    const shift = kind === "tap" ? delay() : 0;
    const results = [...taken.values()].map((o) => verdict(o - shift));
    stop();
    if (kind !== "tap") return say("Giờ bấm Gõ theo để thử.");
    dots.forEach((d) => d.node.classList.remove("past"));
    const total = starts.length;
    const good = results.filter((r) => r === "good").length;
    const early = results.filter((r) => r === "early").length;
    const late = results.length - good - early;
    const missed = total - results.length;
    if (!results.length) return say("Chưa thấy bạn gõ. Chạm vào hình, bấm phím cách, hoặc bật micro rồi gõ một phím đàn.", "partial");
    const advice = good === total && !extra ? (chosen === 0 ? "" : " Thử hàng khác nhé.")
      : extra > total / 2 ? " Chỉ gõ khi có nốt mới, không phải mỗi phách."
        : missed > early + late ? ` Còn ${missed} nốt chưa gõ.`
        : early > late ? " Bạn hay vào sớm, chờ bóng chạm đất hãy gõ." : late > early ? " Bạn hay vào trễ, gõ đúng lúc bóng chạm đất." : " Nhìn bóng và đếm thành tiếng rồi thử lại.";
    say(`${good}/${total} nốt đúng lúc.${advice}`, good >= total * 0.75 && !extra ? "good" : "partial");
  }
  function stop() {
    cancelAnimationFrame(frame);
    if (!mode) return;
    if (mode === "listen") hub.unmute();
    mode = null;
    delete root.dataset.mode;
    stopPlaying();
    release(stop);
    buttons();
    rest();
    say("");
  }

  // ---------- gõ bằng đàn, bàn phím máy tính hoặc chạm vào hình ----------

  hub.addEventListener("heard", ({ detail }) => detail.strong(0.5).length && tap(detail.time, detail.source === "mic"), { signal });
  stage.addEventListener("pointerdown", (event) => {
    if (mode !== "tap") return;
    event.preventDefault();
    tap(now());
  }, { signal });
  window.addEventListener("keydown", (event) => {
    if (mode !== "tap" || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    event.preventDefault();
    tap(now());
  }, { signal });
  document.addEventListener("visibilitychange", () => document.hidden && stop(), { signal });

  choose(chosen);
  buttons();
  rest();
  say("Mỗi phách bóng chạm đất một lần, phách 1 rơi từ cao hơn. Bấm một hàng để nghe.");
  root.dispose = () => {
    stop();
    controller.abort();
    input.dispose();
  };
  return root;
}
