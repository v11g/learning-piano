/**
 * Điền số ngón cho những nốt bản nhạc chưa ghi, để hình bàn tay luôn biết ngón nào bấm.
 * Quy hoạch động: chọn chuỗi ngón ít gượng nhất, giữ nguyên các số ngón đã ghi.
 */
const REACH = [0, 0, 2, 4, 5, 7]; // vị trí tự nhiên của ngón 1..5, tính bằng nửa cung
const BLACK = new Set([1, 3, 6, 8, 10]);
const isBlack = (midi) => BLACK.has(((midi % 12) + 12) % 12);

/** Độ gượng khi hai ngón i < j cách nhau d nửa cung (d > 0 là đúng chiều). */
function stretch(i, j, d) {
  const natural = REACH[j] - REACH[i];
  if (d <= 0) return 12;
  const slack = i === 1 ? 2 + (j - 2) * 0.5 : 1;
  const off = d > natural ? Math.max(0, d - natural - slack) : Math.max(0, natural - d - 1);
  return off * 1.6 + Math.abs(d - natural) * 0.15;
}

/** @param pitches cao độ tăng dần theo ngón (tay trái đã đổi dấu) */
function shapes(pitches, fixed) {
  const list = [];
  const pick = (k, from, used) => {
    if (k === pitches.length) {
      let cost = 0;
      for (let i = 1; i < used.length; i++) cost += stretch(used[i - 1], used[i], pitches[i] - pitches[i - 1]);
      if (used.length > 2) cost += stretch(used[0], used.at(-1), pitches.at(-1) - pitches[0]) * 0.5;
      used.forEach((f, i) => {
        if (f === 1 && isBlack(Math.abs(pitches[i]))) cost += 2;
        if (used.length > 1 && f === 4) cost += 0.4;
        if (used.length === 3 && f === 2 && pitches[2] - pitches[0] <= 7) cost += 0.6; // hợp âm ba thế gốc: 1-3-5
      });
      list.push({ fingers: used, cost, seat: used.reduce((a, f, i) => a + pitches[i] - REACH[f], 0) / used.length });
      return;
    }
    for (let f = from; f <= 5; f++) if (!fixed[k] || fixed[k] === f) pick(k + 1, f + 1, [...used, f]);
  };
  pick(0, 1, []);
  if (!list.length && fixed.some(Boolean)) return shapes(pitches, fixed.map(() => null));
  return list;
}

function move(a, b, prev, next) {
  if (a.length === 1 && b.length === 1) {
    const [i, j, d] = [prev.fingers[0], next.fingers[0], b[0] - a[0]];
    if (d === 0) return i === j ? 0 : 5.5;
    if (i === j) return 5 + Math.abs(d) * 0.15;
    const [lo, hi, dist] = i < j ? [i, j, d] : [j, i, -d];
    if (dist > 0) return Math.min(7 + dist * 0.1, stretch(lo, hi, dist) * 0.55 + 0.1);
    if (lo === 1 && hi <= 4 && -dist <= 3) return 2.2 + (hi === 4 ? 0.3 : 0); // luồn hoặc vắt ngón cái
    return 9;
  }
  const shift = Math.abs(next.seat - prev.seat); // dời cả bàn tay
  return shift < 3.75 ? shift * 0.8 : 3 + (shift - 3.75) * 0.15;
}

/** Hai bè cùng một tay: xét chung các nốt vang lên cùng lúc. */
export function fingerVoices(voices, hand) {
  if (voices.length === 1) return completeFingering(voices[0].events, hand);
  const columns = new Map();
  for (const event of voices.flatMap((v) => v.events)) {
    const fresh = event.pitches.filter((p) => !p.tied);
    if (fresh.length) columns.set(event.start, [...(columns.get(event.start) ?? []), ...fresh]);
  }
  return completeFingering([...columns].sort((a, b) => a[0] - b[0]).map(([, pitches]) => ({ pitches })), hand);
}

/** Ghi thẳng `finger` và `guessed` vào các nốt của một tay. */
export function completeFingering(events, hand) {
  const sign = hand === "R" ? 1 : -1;
  const played = events.filter((e) => e.pitches.length);
  const columns = played.map((e) => {
    const order = [...e.pitches].sort((a, b) => sign * (a.midi - b.midi));
    const pitches = order.map((p) => sign * p.midi);
    return { order, pitches, options: order.length <= 5 ? shapes(pitches, order.map((p) => p.finger)) : [] };
  }).filter((c) => c.options.length);
  columns.forEach((column, k) => {
    const before = columns[k - 1];
    for (const option of column.options) {
      option.total = option.cost;
      if (!before) continue;
      let best = Infinity;
      for (const prev of before.options) {
        const total = prev.total + move(before.pitches, column.pitches, prev, option);
        if (total < best) {
          best = total;
          option.from = prev;
        }
      }
      option.total += best;
    }
  });
  let option = columns.at(-1)?.options.reduce((a, b) => (b.total < a.total ? b : a));
  for (let k = columns.length - 1; k >= 0; k--) {
    columns[k].order.forEach((p, i) => {
      if (p.finger === null) {
        p.finger = option.fingers[i];
        p.guessed = true;
      }
    });
    option = option.from;
  }
}
