/** Chế độ theo nhịp trên âm thanh dựng: node tempo-audio.mjs thư_mục sự_kiện.json [match.js cũ] */
import { readFileSync } from "node:fs";
const [, , dir, evf, lib] = process.argv;
const M = await import(lib ?? "../../js/practice/match.js");
const runs = JSON.parse(readFileSync(dir + "/runs.json")),
  E = JSON.parse(readFileSync(evf));
const g = {};
runs.forEach((r, k) => {
  const T = r.truth.filter((t) => !t.wrong);
  if (r.truth.length !== T.length) return;
  const n = r.steps.length;
  // bản nhạc: hồi quy đều theo thời gian người chơi rồi thêm lệch
  const SC = JSON.parse(JSON.stringify(r));
  const dt = T.at(-1).t - T[0].t;
  const starts = T.map((t) => t.t);
  const beat = dt / (n - 1);
  let s0 = k * 7919 + 13;
  const rnd = () => (s0 = (s0 * 1103515245 + 12345) % 2147483648) / 2147483648,
    nrm = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
  let drift = 0;
  const lag = 0.05 + rnd() * 0.12;
  const steps = T.map((t, i) => {
    if (rnd() < 0.08) drift = 0.3 + rnd() * 0.4;
    else drift *= 0.4;
    return { time: t.t - lag - nrm() * 0.09 - drift, notes: t.midis.map((midi) => ({ midi })) };
  });
  for (let i = 1; i < steps.length; i++) steps[i].time = Math.max(steps[i].time, steps[i - 1].time + 0.12);
  const S = new M.TempoSession(steps, Math.min(1.2, Math.max(0.4, beat)), 0);
  for (const e of E[k]) S.hear(M.fromAudio(e, 28));
  const u = S.summary();
  for (const key of [r.group, "TẤT CẢ"]) {
    const a = (g[key] ??= { hit: 0, total: 0, wrong: 0, runs: 0, full: 0 });
    a.hit += u.hit;
    a.total += u.total;
    a.wrong += u.wrong;
    a.runs++;
    if (u.hit === u.total && !u.wrong) a.full++;
  }
});
for (const [k, a] of Object.entries(g).sort())
  console.log(
    k.padEnd(8),
    "nốt đúng được nhận",
    ((100 * a.hit) / a.total).toFixed(1) + "%",
    "nốt lạ oan mỗi lượt",
    (a.wrong / a.runs).toFixed(2),
    "lượt trọn điểm",
    ((100 * a.full) / a.runs).toFixed(0) + "%",
  );
