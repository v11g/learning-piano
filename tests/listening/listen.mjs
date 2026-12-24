/** Cho bộ nghe thật nghe một bộ âm thanh: node listen.mjs thư_mục model.json sự_kiện.json. OPT đổi tùy chọn của NoteListener. */
import { readFileSync, writeFileSync } from "node:fs";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
const [, , dir, model, out, lib] = process.argv;
const root = new URL("../../js/audio/", import.meta.url).href;
if (isMainThread) {
  const runs = JSON.parse(readFileSync(dir + "/runs.json"));
  const N = 4;
  const parts = await Promise.all(
    [...Array(N)].map(
      (_, i) =>
        new Promise((ok, no) => {
          const w = new Worker(new URL(import.meta.url), { argv: process.argv.slice(2), workerData: { i, N, n: runs.length } });
          w.on("message", ok);
          w.on("error", no);
        }),
    ),
  );
  const all = [];
  for (const p of parts) for (const [k, v] of p) all[k] = v;
  writeFileSync(out, JSON.stringify(all));
  console.log(
    "xong",
    all.reduce((a, e) => a + e.length, 0),
    "lần nghe",
  );
} else {
  const { NoteListener } = await import(lib ?? root + "note-listener.js");
  const { NoteModel } = await import(root + "note-model.js");
  const m = new NoteModel(JSON.parse(readFileSync(model)));
  const res = [];
  for (let k = workerData.i; k < workerData.n; k += workerData.N) {
    const raw = readFileSync(`${dir}/${k}.f32`);
    const a = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
    const L = new NoteListener({ sampleRate: 16000, model: m, ...JSON.parse(process.env.OPT ?? "{}") });
    const ev = [];
    for (let i = 0; i < a.length; i += 171)
      for (const e of L.push(a.subarray(i, i + 171)))
        ev.push({
          ...e,
          time: +e.time.toFixed(4),
          probs: Array.from(e.probs, (p) => +p.toFixed(3)),
          rises: Array.from(e.rises ?? [], (p) => +p.toFixed(1)),
          now: +(Math.min(a.length, i + 171) / 16000).toFixed(3),
        });
    res.push([k, ev]);
  }
  parentPort.postMessage(res);
}
