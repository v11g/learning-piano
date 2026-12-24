/** Chế độ theo nhịp với phím chính xác, người chơi lệch nhịp nhiều kiểu: node tempo.mjs scores.json [match.js cũ] */
import { readFileSync } from "node:fs";
const lib = process.argv[3] ?? "../../js/practice/match.js";
const M = await import(lib);
const SC = JSON.parse(readFileSync(process.argv[2]));
let s0 = 5;
const rnd = () => (s0 = (s0 * 1103515245 + 12345) % 2147483648) / 2147483648,
  nrm = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
const p = SC.find((s) => s.id === "nam-not-phai");
const spt = 60 / p.tempo / p.beat;
for (const [name, sd, lag, hes, wrongp] of [
  ["đều tay, trễ micro 40ms", 0.05, 0.05, 0, 0],
  ["hơi lệch", 0.1, 0.08, 0, 0],
  ["người mới", 0.14, 0.1, 0.06, 0],
  ["người mới, hay khựng", 0.17, 0.12, 0.14, 0],
  ["micro trễ 200ms", 0.08, 0.22, 0, 0],
  ["micro trễ 300ms (Bluetooth)", 0.08, 0.32, 0, 0],
  ["người mới + 10% nhầm thật", 0.12, 0.1, 0.05, 0.1],
]) {
  let hit = 0,
    tot = 0,
    wr = 0,
    on = 0,
    right = 0;
  const hist = {};
  for (let r = 0; r < 400; r++) {
    const st = p.steps.map((q) => ({ time: q.start * spt, notes: q.notes }));
    const S = new M.TempoSession(st, p.beat * spt, 0);
    let behind = 0;
    const ev = [];
    st.forEach((q, i) => {
      if (rnd() < hes) behind += 0.3 + rnd() * 0.5;
      const w = rnd() < wrongp;
      ev.push([q.time + lag + nrm() * sd + behind, w ? q.notes[0].midi + (rnd() < 0.5 ? 1 : -1) * (rnd() < 0.5 ? 1 : 2) : q.notes[0].midi]);
      behind *= 0.35;
      if (!w) right++;
    });
    ev.sort((a, b) => a[0] - b[0]);
    for (const [t, m] of ev) S.hear(M.fromKeys(t, [m]));
    const u = S.summary();
    hit += u.hit;
    tot += u.total;
    wr += u.wrong;
    on += u.onTime;
    hist[u.hit] = (hist[u.hit] ?? 0) + 1;
  }
  console.log(
    name.padEnd(30),
    "đúng nốt thật",
    (right / 400).toFixed(1),
    "app chấm",
    (hit / 400).toFixed(1),
    "/17, đúng nhịp",
    (on / 400).toFixed(1),
    ", nốt lạ",
    (wr / 400).toFixed(1),
  );
}
