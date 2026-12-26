/** Bản nhạc xếp thành nhiều hàng như trên giấy, để xem cả bài và để in. */
import { Notation } from "./notation.js";

/** Cắt một đoạn ô nhịp của bài thành một bài nhỏ, giữ nguyên id và mốc thời gian. */
function slice(score, from, to) {
  const measures = score.measures.slice(from, to).map((m, index) => ({ ...m, index }));
  const [start, end] = [measures[0].start, measures.at(-1).end];
  const inside = (t) => t >= start && t < end;
  const cut = (voice) => {
    const events = voice.events.filter((e) => inside(e.start)).map((e) => ({ ...e }));
    events[0].clef = voice.events.findLast((e) => e.start <= start)?.clef ?? null;
    return { ...voice, events, ...(voice.inner && { inner: { ...voice.inner, events: voice.inner.events.filter((e) => inside(e.start)) } }) };
  };
  const chords = score.chords?.split("|").slice(from - (score.pickup && from > 0 ? 1 : 0), to - (score.pickup ? 1 : 0)).join("|") || null;
  return {
    ...score, measures, length: end, chords, continued: from > 0, open: to < score.measures.length,
    key: measures[0].meter.key, fifths: measures[0].meter.fifths,
    hands: Object.fromEntries(Object.entries(score.hands).map(([hand, voice]) => [hand, cut(voice)])),
    marks: score.marks.filter((m) => m.measure >= from && m.measure < to).map((m) => ({ ...m, measure: m.measure - from })),
    dynamics: score.dynamics.filter((d) => inside(d.start)),
    pedal: score.pedal.filter((p) => inside(p.start)).map((p) => ({ ...p, end: Math.min(p.end, end) })),
  };
}

/**
 * Vẽ cả bài vào `host`.
 * @param {number} width bề rộng một hàng, tính bằng đơn vị vẽ: số nhỏ thì nốt to và ít ô mỗi hàng
 *   most: nới hàng tới chừng này nếu có ô nhịp dài quá, để mọi hàng cùng một cỡ nốt
 */
export function drawLines(host, score, { width = 900, most = width, names = false, fingers = "given" } = {}) {
  const view = { hands: Object.keys(score.hands).length > 1 ? "RL" : Object.keys(score.hands)[0], names, fingers };
  const probe = new Notation(document.createElement("div"));
  probe.render(score, view);
  const room = 30 + probe.bars[0].head; // khóa, hóa biểu ở đầu mỗi hàng
  const own = probe.bars.map((b, i) => b.width * 0.74 + 12 + (i ? b.head : 0)); // giấy hẹp nên xếp sát hơn khuông chạy ngang
  width = Math.min(most, Math.max(width, room + Math.max(...own)));
  // Xếp ô vào hàng: đầy thì xuống hàng, và xuống hàng ở chỗ sang đoạn mới nếu hàng đã hơn nửa
  const starts = new Set(score.marks.map((m) => m.measure));
  const lines = [];
  let used = Infinity;
  own.forEach((w, i) => {
    if (used + w > width || (starts.has(i) && used > width * 0.55)) {
      lines.push([i, i]);
      used = room;
    }
    lines.at(-1)[1] = i + 1;
    used += w;
  });
  // Hàng cuối chỉ còn một ô lẻ thì lấy bớt một ô của hàng trên
  const [above, last] = lines.slice(-2);
  if (last && last[1] - last[0] === 1 && above[1] - above[0] > 2 && !starts.has(last[0])) above[1] = --last[0];
  const rows = lines.map(([from, to]) => {
    const part = slice(score, from, to);
    const holder = document.createElement("div");
    const notation = new Notation(holder);
    // Bề rộng từng ô đã đo ở lần vẽ thử, nên tính thẳng được độ giãn để hàng vừa đủ khổ
    const flexible = probe.bars.slice(from, to).reduce((sum, b) => sum + b.width, 0);
    const fixed = room + (to - from) * 12 + probe.bars.slice(Math.max(1, from + 1), to).reduce((sum, b) => sum + b.head, 0);
    notation.render(part, { ...view, stretch: Math.min(1.7, Math.max(0.7, (width - fixed) / flexible)) });
    const { svg } = notation;
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    const wide = notation.width > width * 0.93 ? notation.width : width;
    svg.setAttribute("viewBox", `0 ${notation.y0} ${wide} ${notation.naturalHeight}`);
    svg.style.cssText = "width:100%;height:auto;display:block";
    const row = document.createElement("div");
    row.className = "sheet-line";
    row.append(svg);
    if (from > 0) {
      const number = document.createElement("span");
      number.className = "bar-number";
      number.textContent = from + (score.pickup ? 0 : 1);
      row.append(number);
    }
    return row;
  });
  host.replaceChildren(...rows);
}
