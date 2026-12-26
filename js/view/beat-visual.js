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

const LOW = 50, HIGH = 84; // độ cao của cú nảy, điểm ảnh; cú rơi vào phách mạnh cao hơn
const REACH = 0.45; // một cái gõ thuộc về nốt gần nhất trong khoảng này (phách)
const ROOM = 0.22; // hai nốt sát nhau nhất cách nhau ít nhất chừng này giây, không thì chậm lại

const SVG = "http://www.w3.org/2000/svg";
function shape(tag, attributes, ...children) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}
/** Hình nốt theo độ dài tính bằng nốt đen: đầu rỗng hay đặc, đuôi, móc, chấm. */
function noteShape(length) {
  const plain = [4, 2, 1, 0.5, 0.25].find((v) => length >= v - 1e-6) ?? 0.25;
  const dotted = length > plain * 1.4;
  const whole = plain === 4;
  const flags = plain === 0.5 ? 1 : plain === 0.25 ? 2 : 0;
  const wide = dotted || flags;
  return shape("svg", { viewBox: `0 ${whole ? 9 : 0} ${wide ? 23 : 18} 32`, class: `note-shape${wide ? " wide" : ""}`, "aria-hidden": "true" },
    shape("ellipse", { cx: 9, cy: 25, rx: whole ? 7.2 : 6, ry: whole ? 4.8 : 4.4, transform: whole ? "" : "rotate(-22 9 25)", class: plain >= 2 ? "hollow" : "solid" }),
    ...(whole ? [] : [shape("path", { d: "M14.6 23V3" })]),
    ...Array.from({ length: flags }, (_, i) => shape("path", { d: `M14.6 ${3 + i * 6}c1 4.500 6 5 4.600 11` })),
    ...(dotted ? [shape("circle", { cx: 19.5, cy: 25, r: 2.2, class: "solid" })] : []));
}
const near = (a, b) => Math.abs(a - b) < 1e-6;
const whole = (value) => near(value, Math.round(value));
const FRACTIONS = [[1 / 4, "¼"], [1 / 3, "⅓"], [1 / 2, "½"], [3 / 4, "¾"], [3 / 2, "1½"]];
const sizeText = (size) => FRACTIONS.find(([v]) => near(v, size))?.[1] ?? String(size);

/** Lệch chừng này giây vẫn là đúng lúc; `gap` là khoảng cách hai nốt sát nhau nhất. */
export const onTime = (gap) => Math.min(0.13, Math.max(0.06, gap * 0.3));

/**
 * Xếp mỗi cái gõ vào nốt gần nhất.
 * @param {number[]} starts lúc các nốt bắt đầu (giây)
 * @param {number} reach xa hơn chừng này giây thì không thuộc nốt nào
 * @returns {{step:number, offset:number}|null} null là gõ thừa
 */
export function placeTap(starts, taken, time, reach) {
  let best = null;
  starts.forEach((start, step) => {
    const offset = time - start;
    if (!taken.has(step) && Math.abs(offset) <= reach && (!best || Math.abs(offset) < Math.abs(best.offset))) best = { step, offset };
  });
  return best;
}

/** Ghép hai hàng thành một: mỗi chỗ có nốt là một thanh, `hands` cho biết hàng nào đánh. */
export function mixRows(rows, beats) {
  const hits = [];
  rows.forEach((lengths, hand) => {
    let at = 0;
    for (const d of lengths) {
      if (d > 0) {
        const same = hits.find((hit) => near(hit.start, at));
        if (same) same.hands.push(hand);
        else hits.push({ start: at, hands: [hand] });
      }
      at += Math.abs(d);
    }
  });
  hits.sort((a, b) => a.start - b.start);
  return hits.map((hit, i) => ({ ...hit, size: (hits[i + 1]?.start ?? beats) - hit.start }));
}

/**
 * @param {object} spec
 * @param {number} spec.beats số đếm trong hình
 * @param {[string, number[], string?][]} spec.rows tên, độ dài từng nốt (số âm là lặng); "pedal" là hàng của chân, chỉ để xem
 * @param {number} [spec.unit] nốt ứng với một số đếm: 4 là nốt đen, 8 là móc đơn (nhịp 6/8, 9/8)
 * @param {number} [spec.bar] số đếm trong một ô nhịp
 * @param {number} [spec.group] cứ bấy nhiêu số đếm lại có một phách mạnh
 * @param {boolean} [spec.together] hai hàng là hai tay: thêm hàng Ghép
 * @param {number} [spec.first] hàng được chọn sẵn
 * @param {{input?:boolean}} [options] có kèm nút micro và đàn điện không
 */
export function beatVisual({ caption, beats, rows, unit = 4, bar = beats, group = bar, together = false, first = 0 }, { input: withInput = true } = {}) {
  const controller = new AbortController();
  const { signal } = controller;
  const place = (at) => `${(100 * at) / beats}%`;
  const strong = (i) => i % group === 0;

  // ---------- hình ----------

  const arcs = shape("svg", { class: "arcs", viewBox: `0 0 ${beats * 100} ${HIGH}`, preserveAspectRatio: "none", "aria-hidden": "true" },
    ...Array.from({ length: beats }, (_, i) => shape("path", { d: `M${i * 100} ${HIGH}Q${i * 100 + 50} ${HIGH - 2 * (strong(i + 1) ? HIGH - 4 : LOW)} ${i * 100 + 100} ${HIGH}` })));
  const ball = h("i.ball");
  const next = h("i.ball"); // bóng của ô sau, vào từ mép trái khi bóng này ra ở mép phải
  const numbers = Array.from({ length: beats }, (_, i) => h(`b${strong(i) ? ".first" : ""}`, { style: `left:${place(i)}` }, String((i % bar) + 1)));
  const axis = h("div.numbers", numbers);

  let index = 0;
  const lines = rows.map(([name, lengths, kind], r) => {
    const pedal = kind === "pedal";
    let at = 0;
    const tuplets = []; // chùm ba, hoặc chùm hai trong nhịp ba móc đơn
    const blocks = lengths.map((d) => {
      const size = Math.abs(d);
      const count = unit === 4 && whole(size * 3) && !whole(size) ? 3 : unit === 8 && near(size, 1.5) ? 2 : 0;
      if (count && d > 0) {
        const last = tuplets[tuplets.length - 1];
        if (last && last.notes < count) {
          last.notes++;
          last.size += size;
        } else tuplets.push({ start: at, size, notes: 1, count });
      }
      const fill = h("i");
      const text = pedal ? (d > 0 ? "nhấn giữ" : "") : d < 0 ? "lặng" : [sizeText(size), unit === 4 && h("span", " phách")];
      const node = h(`span.block${d < 0 ? ".rest" : ""}`, { style: `left:${place(at)};width:${place(size)}` }, fill,
        d > 0 && !pedal && noteShape(count ? 0.5 : (size * 4) / unit), h("small", {}, ...[text].flat()));
      const block = { node, fill, start: at, size, sounds: d > 0, hands: [r] };
      at += size;
      return block;
    });
    return line(name, blocks, { pedal, hand: together ? r : null, tuplets });
  });
  if (together) {
    const blocks = mixRows(rows.map((row) => row[1]), beats).map((hit) => {
      const fill = h("i");
      const node = h(`span.block.${hit.hands.length > 1 ? "both" : hit.hands[0] ? "left" : "right"}`, { style: `left:${place(hit.start)};width:${place(hit.size)}` }, fill);
      return { ...hit, node, fill, sounds: true };
    });
    lines.push(line("Ghép", blocks, { mix: true, hand: null, tuplets: [] }));
  }
  function line(name, blocks, { pedal = false, mix = false, hand, tuplets }) {
    const r = index++;
    const lane = h("span.lane", blocks.map((b) => b.node),
      tuplets.map((t) => h("span.tuplet", { style: `left:${place(t.start)};width:${place(t.size)}` }, h("b", String(t.count)))));
    const classes = `${pedal ? ".pedal" : ""}${hand === 0 ? ".right" : hand === 1 ? ".left" : ""}${tuplets.length ? ".has-tuplets" : ""}`;
    const root = pedal ? h(`div.beat-row${classes}`, h("span.beat-name", name), lane)
      : h(`button.beat-row${classes}`, { type: "button", "aria-label": `Nghe hàng ${name}`, onclick: () => mode !== "tap" && listen(r) }, h("span.beat-name", name), lane);
    return { root, blocks, name, pedal, mix, gap: gapOf(blocks) };
  }
  function gapOf(blocks) {
    const at = blocks.filter((b) => b.sounds).map((b) => b.start);
    return Math.min(...at.map((start, i) => (at[i + 1] ?? beats + at[0]) - start));
  }

  // Cả hình chung một tốc độ để thấy phách không nhanh lên; riêng hàng Ghép dày nốt hơn nên được chậm lại.
  const foot = lines.some((l) => l.pedal);
  const played = lines.filter((l) => !l.pedal && !l.mix);
  const base = Math.max(unit === 8 ? 0.5 : beats > 4 ? 0.6 : 0.8, ROOM / Math.min(...played.map((l) => l.gap)));
  const seconds = (l) => (l.mix ? Math.max(base, ROOM / l.gap) : base);

  const taps = h("div.lane.taps");
  const stage = h("div.beats", { tabindex: "-1" },
    h("div.beat-line", h("span"), h("div.sky", { style: `height:${HIGH}px` }, arcs, next, ball)),
    h("div.beat-line", h("span"), axis),
    lines.map((l) => l.root),
    h("div.beat-line", h("span.beat-name", "Bạn"), taps));
  const coach = h("p.beat-coach", { role: "status", "aria-live": "polite" });
  const listenButton = h("button", { type: "button", onclick: () => (mode === "listen" ? stop() : listen(chosen)) });
  const tapButton = h("button.primary", { type: "button", onclick: () => (mode === "tap" ? stop() : tapAlong()) });
  const input = withInput ? inputBar({ compact: true }) : null;
  const root = h("figure.visual.beat-visual", h("figcaption", caption), stage, coach, h("div.row", tapButton, listenButton),
    input && h("div.beat-input", h("p", "Muốn gõ bằng đàn thật thì bật micro hoặc nối đàn điện."), input));

  let mode = null; // null | "listen" | "tap"
  let chosen = first;
  let beat = base, loops = 2, reach = 0; // giây một phách, số lượt, và tầm của một nốt khi gõ theo
  let zero = 0, frame = 0, starts = [], taken = new Map(), extra = 0, lastTap = -1, dots = [];

  const say = (text, tone = "") => {
    coach.textContent = text;
    coach.dataset.tone = tone;
  };
  function buttons() {
    tapButton.replaceChildren(icon(mode === "tap" ? "stop" : "play"), h("span", mode === "tap" ? "Dừng" : "Gõ theo"));
    listenButton.replaceChildren(icon(mode === "listen" ? "stop" : "ear"), h("span", mode === "listen" ? "Dừng" : "Nghe mẫu"));
  }
  /** Những hàng chuyển động cùng hàng được chọn: hàng của chân, và cả hai tay khi đang ghép. */
  const active = () => lines.filter((l, i) => i === chosen || l.pedal || lines[chosen].mix);
  function choose(row) {
    chosen = row;
    beat = seconds(lines[row]);
    loops = Math.max(2, Math.round(7 / (beats * beat)));
    reach = Math.min(beat * REACH, (beat * lines[row].gap) / 2);
    const moving = active();
    lines.forEach((l) => {
      l.root.classList.toggle("chosen", moving.includes(l));
      l.blocks.forEach((b) => (b.fill.style.transform = "scaleX(0)"));
    });
    dots = [];
    taps.replaceChildren(...lines[row].blocks.filter((b) => b.sounds).map((b) => h("i.target", { style: `left:${place(b.start)}` })));
    // Giữa hai số đếm: chữ “và” ở nửa phách, vạch nhỏ ở những chỗ chia khác.
    const parts = moving.filter((l) => !l.pedal).flatMap((l) => l.blocks.map((b) => b.start % 1)).filter((p) => !whole(p));
    const splits = new Set();
    if (parts.some((p) => whole(p * 2) || whole(p * 4))) splits.add(1 / 2);
    if (parts.some((p) => whole(p * 4) && !whole(p * 2))) splits.add(1 / 4).add(3 / 4);
    if (parts.some((p) => whole(p * 3))) splits.add(1 / 3).add(2 / 3);
    axis.querySelectorAll(".part").forEach((node) => node.remove());
    for (let i = 0; i < beats; i++) for (const part of splits) axis.append(h(`span.part${part === 1 / 2 && unit === 4 ? "" : ".tick"}`, { style: `left:${place(i + part)}` }, part === 1 / 2 && unit === 4 ? "và" : ""));
  }

  /** Vẽ thời điểm `at` (phách, tính từ nốt đầu; âm là đang đếm vào). */
  function draw(at, playing) {
    const count = Math.floor(at);
    const part = at - count;
    const here = ((count % beats) + beats) % beats;
    const last = here === beats - 1;
    const y = -(strong(here + 1) ? HIGH - 4 : LOW) * 4 * part * (1 - part);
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
    for (const b of active().flatMap((l) => l.blocks)) {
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
    zero = now() + 0.15 + lead * beat;
    for (let i = -lead; i < loops * beats; i++) playClick(zero + i * beat, strong(i));
    buttons();
    const run = () => {
      const at = (now() - zero) / beat;
      if (kind === "tap") tick(at);
      if (at >= loops * beats + (kind === "tap" ? reach / beat : 0)) return finish(kind);
      draw(Math.min(at, loops * beats - 0.001), true);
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
    const { blocks, mix } = lines[row];
    for (let loop = 0; loop < loops; loop++) {
      for (const b of blocks.filter((x) => x.sounds)) {
        const at = zero + (loop * beats + b.start) * beat;
        // Có pedal thì tiếng ngân tới khi chân nhả, tức là sang hợp âm sau một chút.
        const duration = b.size * beat * 0.92 + (foot ? 0.2 : 0);
        for (const hand of mix ? b.hands : [2]) playNote({ midi: [76, 60, 67][hand], at, duration });
      }
    }
    hub.mute(zero, zero + loops * beats * beat);
    say(foot ? "Nhìn chỗ thanh của chân hở ra: nhả rồi nhấn lại ngay sau khi tay bấm." : mix ? "Tay phải là tiếng cao, tay trái là tiếng trầm." : "Bóng chạm đất là một phách. Nốt giữ tới khi thanh đầy.");
  }
  function tapAlong() {
    stop();
    choose(chosen);
    audio();
    taken = new Map();
    extra = 0;
    lastTap = -1;
    begin("tap", bar < 3 ? bar * 2 : bar);
    const blocks = lines[chosen].blocks.filter((b) => b.sounds);
    starts = Array.from({ length: loops }, (_, loop) => blocks.map((b) => zero + (loop * beats + b.start) * beat)).flat();
    say(`Nghe đếm ${bar < 3 ? "hai" : "một"} ô, rồi gõ ${lines[chosen].mix ? "mọi nốt của cả hai tay" : foot ? "mỗi khi tay bấm hợp âm mới" : "mỗi khi có nốt mới"}.`);
    stage.focus({ preventScroll: true });
  }
  /** Hết ô đầu thì các dấu cũ mờ đi; nốt trôi qua mà không ai gõ thì đánh dấu là lỡ. */
  function tick(at) {
    dots.forEach((d) => d.node.classList.toggle("past", at > (d.loop + 1) * beats - 0.4));
    const per = starts.length / loops;
    const targets = taps.querySelectorAll(".target");
    targets.forEach((node, i) => {
      const loop = Math.max(0, Math.floor((at - reach / beat) / beats));
      const step = loop * per + i;
      const late = at * beat - (starts[step] - zero) > reach;
      node.classList.toggle("missed", late && step < starts.length && !taken.has(step));
    });
  }
  /** Lệch đều một phía khi nghe bằng micro là độ trễ của máy, không phải lỗi của người gõ (phần trễ đã đo được thì trừ ngay lúc gõ). */
  function delay() {
    if (hub.source !== "mic") return 0;
    const offsets = [...taken.values()].sort((a, b) => a - b);
    return offsets.length < 3 ? 0 : Math.min(0.2, Math.max(-0.05, offsets[offsets.length >> 1]));
  }
  const verdict = (offset) => (Math.abs(offset) <= onTime(lines[chosen].gap * beat) ? "good" : offset < 0 ? "early" : "late");
  function tap(time, mic = false) {
    if (mic) time -= settings.inputDelay ?? 0;
    // Hai tay bấm cùng lúc ở hàng Ghép chỉ tính là một cái gõ.
    if (mode !== "tap" || time < zero - reach || time - lastTap < Math.min(0.12, reach)) return;
    lastTap = time;
    const hit = placeTap(starts, taken, time, reach);
    if (!hit) {
      extra++;
      const at = ((time - zero) / beat) % beats;
      const silent = lines[chosen].blocks.some((b) => !b.sounds && at > b.start && at < b.start + b.size);
      say(silent ? "Chỗ này là dấu lặng, không gõ." : "Nốt này còn đang ngân, chưa cần gõ lại.", "partial");
      return;
    }
    taken.set(hit.step, hit.offset);
    const offset = hit.offset - (mic ? delay() : 0);
    const result = verdict(offset);
    const at = (starts[hit.step] - zero) / beat;
    const loop = Math.floor(at / beats + 1e-6);
    const node = h(`i.tap.${result}`, { style: `left:max(-12px, ${place(at - loop * beats + offset / beat)})` }); // sớm ở phách 1 thì không đè lên tên hàng
    dots.push({ node, loop });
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
    const advice = good === total && !extra ? (played.length < 2 ? "" : " Thử hàng khác nhé.")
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
  const heavy = numbers.slice(0, bar).flatMap((_, i) => (strong(i) ? [i + 1] : []));
  say(foot ? "Bấm Nghe mẫu để thấy tay và chân lệch nhau. Gõ theo chỉ chấm phần tay."
    : together ? "Xanh là tay phải, cam là tay trái. Tập từng hàng cho đều rồi tới hàng Ghép."
    : heavy.length > 1 ? `Bóng chạm đất ở mỗi số đếm, rơi vào ${heavy.slice(0, -1).join(", ")} và ${heavy[heavy.length - 1]} từ cao hơn. Bấm một hàng để nghe.`
      : unit === 4 && played.every((l) => l.blocks.every((b) => whole(b.start * 4))) && played.some((l) => l.blocks.some((b) => near(b.start % 1, 0.5))) ? "Bóng chạm đất là phách, lên cao nhất là chữ “và”. Bấm một hàng để nghe."
        : "Mỗi phách bóng chạm đất một lần, phách 1 rơi từ cao hơn. Bấm một hàng để nghe.");
  root.dispose = () => {
    stop();
    controller.abort();
    input?.dispose();
  };
  return root;
}
