/** Chấm chế độ chờ nốt trên cả bài: node score.mjs thư_mục sự_kiện.json [match.js cũ để so]. BY=proc|snr|mic|inst tách nhóm. */
import { readFileSync } from "node:fs";
const [, , dir, evf, lib] = process.argv;
const M = await import(lib ?? "../../js/practice/match.js");
const runs = JSON.parse(readFileSync(dir + "/runs.json")),
  E = JSON.parse(readFileSync(evf));
const LOW = 28;
/** Bài chấm theo nốt chính: bỏ những lần gõ không chấm khỏi danh sách, tiếng của chúng vẫn vào bộ chấm. */
function mainOnly(run) {
  const at = new Map();
  run.main.forEach((m, i) => (m || i === 0) && at.set(i, at.size));
  const wrap = (list) => list.map((midi) => ({ midi }));
  return {
    steps: [...at.keys()].map((i) => (run.main[i] ? { notes: wrap(run.main[i].need), also: wrap(run.main[i].also) } : { notes: wrap(run.steps[i]) })),
    truth: run.truth.filter((t) => t.wrong || at.has(t.step))
      .map((t) => ({ ...t, step: at.get(t.step) ?? [...at].findLast(([i]) => i <= t.step)[1] + 1 })).filter((t) => t.step < at.size),
  };
}
export function play(run, events, stumble) {
  const { steps, truth: T } = run.main ? mainOnly(run) : { steps: run.steps.map((ms) => ({ notes: ms.map((midi) => ({ midi })) })), truth: run.truth };
  const s = new M.WaitSession(steps);
  const heard = events.map((e) => ({ ...M.fromAudio(e, LOW), e }));
  let i = 0;
  const r = { steps: 0, clean: 0, miss: 0, falseSteps: 0, wrong: 0, caught: 0, passed: 0, falseEv: [], ahead: 0 };
  const last = T.at(-1).step + 1;
  const bad = new Set(),
    missed = new Set(),
    realWrong = new Set();
  const charged = (x) => {
    (x ?? []).forEach((k) => bad.add(k));
  };
  const align = (k) => {
    if (s.index < k) {
      for (let j = s.index; j < k; j++) missed.add(j);
      if (s.dirty) bad.add(s.index);
      s.index = k;
      s.dirty = false;
      s.got = new Map();
      s.skipTo?.(k);
    } else if (s.index > k) {
      s.index = k;
      s.got = new Map();
      s.dirty = false;
    }
  };
  for (let q = 0; q < T.length; q++) {
    const t = T[q],
      nx = T[q + 1]?.t ?? 1e9,
      end = nx - (nx - t.t > 0.4 ? 0.13 : 0.05);
    let c = 0;
    if (!stumble || q === 0 || T[q - 1].wrong) align(t.step);
    else if (s.index < t.step - 1) align(t.step);
    const had = s.index;
    while (i < heard.length && heard[i].time < end) {
      if (s.done) {
        i++;
        continue;
      }
      const before = s.wrongCount;
      const h = s.hear(heard[i]);
      if (s.index > t.step + 1) r.ahead++;
      const w = s.wrongCount - before;
      c += w;
      if (w && !t.wrong)
        r.falseEv.push({
          q,
          dt: heard[i].time - t.t,
          w: h.wrongs,
          want: t.midis,
          prev: T[q - 1]?.midis,
          p: h.wrongs.map((m) => heard[i].evidence(m)),
          hit: t.midis.map((m) => heard[i].evidence(m)),
        });
      if (w) bad.add(h.step);
      i++;
    }
    if (s.settle) {
      const b = s.wrongCount;
      s.settle(end);
      const w = s.wrongCount - b;
      c += w;
      if (w) {
        bad.add(Math.min(s.index, t.step));
        if (!t.wrong) r.falseEv.push({ q, w: ["muộn"], want: t.midis });
      }
    }
    if (t.wrong) {
      r.wrong++;
      realWrong.add(t.step);
      if (c) r.caught++;
      if (s.index > had) r.passed++;
    } else if (s.index <= t.step && !stumble) missed.add(t.step);
  }
  for (let k = 0; k < last; k++) {
    if (realWrong.has(k)) continue;
    r.steps++;
    if (missed.has(k)) r.miss++;
    if (bad.has(k)) r.falseSteps++;
    else r.clean++;
  }
  return r;
}
if (process.argv[1].endsWith("score.mjs")) {
  const g = {};
  const F = [];
  for (const [k, run] of runs.entries())
    if (!process.env.SUB || (k % 5 === 0 && (process.env.SUB !== "mono" || run.steps.every((s) => s.length === 1))))
      for (const mode of [0, 1])
        for (const key of [
          run.group,
          "TẤT CẢ",
          ...(process.env.BY ? [run.group + " " + (process.env.BY === "snr" ? run.snr : run[process.env.BY])] : []),
        ]) {
          const r = play(run, E[k], mode);
          if (!mode && key === "TẤT CẢ") F.push(...r.falseEv.map((f) => ({ k, inst: run.inst, ...f })));
          const a = (g[key] ??= [{}, {}])[mode];
          for (const [n, v] of Object.entries(r)) if (typeof v === "number") a[n] = (a[n] ?? 0) + v;
          if (!mode && r.wrong === 0) {
            a.runs = (a.runs ?? 0) + 1;
            if (r.clean === r.steps) a.full = (a.full ?? 0) + 1;
          }
        }
  const p = (a, b) => ((100 * (a ?? 0)) / b).toFixed(1).padStart(5);
  for (const [k, [a, b]] of Object.entries(g).sort())
    console.log(
      k.padEnd(22),
      "bước sạch",
      p(a.clean, a.steps),
      "| oan",
      p(a.falseSteps, a.steps),
      "| không nghe ra",
      p(a.miss, a.steps),
      "| nhảy trước",
      p(a.ahead, a.steps),
      "| đánh tiếp: sạch",
      p(b.clean, b.steps),
      "| trọn bài đủ điểm",
      p(a.full, a.runs),
      "| nốt nhầm bắt được",
      p(a.caught, a.wrong),
      "cho qua",
      p(a.passed, a.wrong),
    );
  if (process.env.F) for (const f of F.slice(0, +process.env.F)) console.log(JSON.stringify(f));
}
