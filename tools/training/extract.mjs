/** scenes.py gọi: ghi lại đầu vào của mô hình ở mỗi chỗ bộ nghe thấy có tiếng gõ. */
import { readFileSync, writeFileSync } from "node:fs";
import { Worker, isMainThread, workerData } from "node:worker_threads";
import { NoteListener } from "../../js/audio/note-listener.js";
const dir = process.argv[2];
if (isMainThread) {
  const n = JSON.parse(readFileSync(dir + "/runs.json")).length;
  for (let i = 0; i < 4; i++) new Worker(new URL(import.meta.url), { argv: [dir], workerData: { i, n } });
} else {
  const { i, n } = workerData;
  const meta = [],
    rows = [];
  let last;
  const model = {
    predict: (x) => {
      last = x;
      return new Float32Array(73);
    },
    lowest: 28,
  };
  for (let k = i; k < n; k += 4) {
    const raw = readFileSync(`${dir}/${k}.f32`);
    const a = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
    const L = new NoteListener({ sampleRate: 16000, model });
    const orig = L.model.predict;
    L.model = {
      predict: (x) => {
        rows.push(Float32Array.from([...x[0], ...x[1], ...x[2]]));
        return new Float32Array(73);
      },
    };
    for (let j = 0; j < a.length; j += 512) for (const e of L.push(a.subarray(j, j + 512))) meta.push([k, e.time]);
  }
  const N = rows.length ? rows[0].length : 0;
  const all = new Float32Array(rows.length * N);
  rows.forEach((r, j) => all.set(r, j * N));
  writeFileSync(`${dir}/x${i}.f32`, Buffer.from(all.buffer));
  writeFileSync(`${dir}/x${i}.json`, JSON.stringify(meta));
}
