/** Chạy bộ nghe thật trên âm thanh thử: node measure.mjs perf.json audio_dir [sampleRate] [model.json] */
import { readFileSync } from "node:fs";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { NoteListener } from "../../js/audio/note-listener.js";
import { NoteModel } from "../../js/audio/note-model.js";
import { THRESHOLDS, fromAudio, judge, WaitSession } from "../../js/practice/match.js";

const [, , perfFile, dir, rateArg, modelArg] = process.argv;
const sampleRate = Number(rateArg ?? 48000);
const modelFile = modelArg ?? new URL("../../assets/note-model.json", import.meta.url);

function run(performance, model) {
  const raw = readFileSync(`${dir}/${performance.id}.f32`);
  const audio = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
  const listener = new NoteListener({ sampleRate, model });
  const events = [];
  for (let i = 0; i < audio.length; i += 512) events.push(...listener.push(audio.subarray(i, i + 512)));
  const r = { one: 0, oneOk: 0, chord: 0, chordOk: 0, chordParts: 0, chordPartsOk: 0, falseWrong: 0, wrong: 0, wrongSeen: 0, wrongPassed: 0, ghosts: 0, ghostWrong: 0, decoy: 0, decoyPassed: 0, octave: 0, octavePassed: 0, omit: 0, omitPassed: 0, omitOct: 0, omitOctPassed: 0, offsets: [], fails: [], events: events.length };
  const used = new Set();
  performance.truth.forEach((truth, k) => {
    const next = performance.truth[k + 1]?.t ?? Infinity;
    const near = events.filter((e) => e.time > truth.t - 0.06 && e.time < Math.min(truth.t + 0.16, next - 0.06));
    near.forEach((e) => used.add(e));
    const heard = near.map((e) => fromAudio(e, model.lowest));
    const target = truth.wrong ? performance.truth[k + 1].midis : truth.midis;
    const attempt = (midis) => {
      const session = new WaitSession([{ notes: midis.map((midi) => ({ midi })) }]);
      const prev = performance.truth[k - 1];
      if (prev) session.recent = new Map(prev.midis.map((m) => [m, prev.t]));
      let wrongs = 0;
      for (const h of heard) if (!session.done) wrongs += session.hear(h).wrongs.length;
      return { passed: session.done, wrongs, got: midis.length - session.missing.length };
    };
    if (near[0]) r.offsets.push(near[0].time - truth.t);
    const a = attempt(target);
    if (truth.wrong) {
      r.wrong++;
      if (a.wrongs) r.wrongSeen++;
      if (a.passed) r.wrongPassed++;
      return;
    }
    if (a.wrongs) r.falseWrong++;
    if (target.length === 1) { r.one++; if (a.passed) r.oneOk++; }
    else { r.chord++; r.chordParts += target.length; r.chordPartsOk += a.passed ? target.length : a.got; if (a.passed) r.chordOk++; }
    if (!a.passed || a.wrongs) r.fails.push({ id: performance.id, t: +truth.t.toFixed(2), midis: truth.midis, onset: near.length, p: near[0] ? target.map((m) => +near[0].probs[m - model.lowest].toFixed(2)) : null, wrongs: a.wrongs, w: near.flatMap((e) => fromAudio(e, model.lowest).strong(0.8)).filter((m) => !target.includes(m)) });
    // Đổi một nốt trong đề: người chơi thực ra gõ sai so với đề đó.
    for (const shift of [1, -1, 2, -2]) { const d = [...target]; const i = k % d.length; d[i] += shift; if (new Set(d).size < d.length || target.includes(d[i])) continue; r.decoy++; if (attempt(d).passed) r.decoyPassed++; }
    // Đề có thêm một nốt mà người chơi không gõ.
    for (const add of [3, -4, 9]) { const m = target[k % target.length] + add; if (target.includes(m) || target.some((t) => [12, 19, 24, 28, 31].includes(Math.abs(t - m)))) continue; r.omit++; if (attempt([...target, m]).passed) r.omitPassed++; }
    for (const oct of [12, -12]) { const m = target[k % target.length] + oct; if (!target.includes(m) && m <= 96 && m >= 33) { r.omitOct++; if (attempt([...target, m]).passed) r.omitOctPassed++; } }
    for (const shift of [12, -12]) { const d = [...target]; const i = k % d.length; d[i] += shift; if (target.includes(d[i]) || d[i] < 33 || d[i] > 96) continue; r.octave++; if (attempt(d).passed) r.octavePassed++; }
  });
  for (const e of events) if (!used.has(e)) { r.ghosts++; const around = performance.truth.filter((t) => Math.abs(t.t - e.time) < 1.2).flatMap((t) => t.midis); if (judge(fromAudio(e, model.lowest), [], around).wrongs.length) r.ghostWrong++; }
  return r;
}

if (process.env.T) Object.assign(THRESHOLDS, JSON.parse(process.env.T));
const all = JSON.parse(readFileSync(isMainThread ? perfFile : workerData.perfFile));
if (isMainThread) {
  const N = 4;
  const parts = await Promise.all(Array.from({ length: N }, (_, i) => new Promise((ok, no) => {
    const w = new Worker(new URL(import.meta.url), { argv: process.argv.slice(2), workerData: { perfFile, i, N } });
    w.on("message", ok); w.on("error", no);
  })));
  const s = {};
  for (const r of parts.flat()) for (const [k, v] of Object.entries(r)) s[k] = Array.isArray(v) ? [...(s[k] ?? []), ...v] : (s[k] ?? 0) + v;
  const pct = (a, b) => `${((100 * a) / b).toFixed(1)}% (${a}/${b})`;
  const o = s.offsets.sort((a, b) => a - b);
  console.log(`== ${dir}`);
  console.log("nốt đơn đúng, nhận ngay     ", pct(s.oneOk, s.one));
  console.log("hợp âm/hai tay đúng đủ nốt  ", pct(s.chordOk, s.chord), " từng nốt:", pct(s.chordPartsOk, s.chordParts));
  console.log("đánh đúng mà báo có nốt lạ  ", pct(s.falseWrong, s.one + s.chord));
  console.log("đánh nhầm được báo sai      ", pct(s.wrongSeen, s.wrong), " cho qua nhầm:", pct(s.wrongPassed, s.wrong));
  console.log("đề lệch 1-2 nửa cung mà qua ", pct(s.decoyPassed, s.decoy), " lệch quãng 8 mà qua:", pct(s.octavePassed, s.octave));
  console.log("thiếu một nốt thường mà qua ", pct(s.omitPassed, s.omit), " thiếu nốt quãng 8 mà qua:", pct(s.omitOctPassed, s.omitOct));
  console.log("nghe thấy lúc không gõ      ", s.ghosts, "báo sai oan:", s.ghostWrong);
  console.log("lệch thời điểm ms p5/50/95  ", [0.05, 0.5, 0.95].map((q) => Math.round(1000 * o[Math.floor(q * (o.length - 1))])).join(" / "));
  if (process.env.FAILS) for (const f of s.fails.slice(0, Number(process.env.FAILS))) console.log(JSON.stringify(f));
} else {
  const model = new NoteModel(JSON.parse(readFileSync(modelFile)));
  parentPort.postMessage(all.filter((_, k) => k % workerData.N === workerData.i).map((p) => run(p, model)));
}
