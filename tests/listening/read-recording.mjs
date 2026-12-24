/** Đọc tệp ghi một lượt tập: node read-recording.mjs tệp.wav. In ra bài, cách chấm và từng lần nghe. */
import { readFileSync } from "node:fs";

export function readRecording(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
  const chunks = {};
  for (let at = 12; at + 8 <= bytes.length;) {
    const id = String.fromCharCode(...bytes.subarray(at, at + 4));
    const size = view.getUint32(at + 4, true);
    chunks[id] = bytes.subarray(at + 8, at + 8 + size);
    at += 8 + size + (size & 1);
  }
  const fmt = new DataView(chunks["fmt "].buffer, chunks["fmt "].byteOffset);
  const pcm = chunks["data"];
  const samples = new Float32Array(pcm.length / 2);
  const data = new DataView(pcm.buffer, pcm.byteOffset, pcm.length);
  for (let i = 0; i < samples.length; i++) samples[i] = data.getInt16(i * 2, true) / 32768;
  return { sampleRate: fmt.getUint32(4, true), samples, details: chunks.tpno && JSON.parse(new TextDecoder().decode(chunks.tpno)) };
}

if (process.argv[1]?.endsWith("read-recording.mjs")) {
  const { sampleRate, samples, details } = readRecording(new Uint8Array(readFileSync(process.argv[2])));
  const { heard = [], judged = [], ...rest } = details ?? {};
  console.log(`${(samples.length / sampleRate).toFixed(1)} giây, ${sampleRate} Hz`, JSON.stringify(rest));
  for (const line of [...heard.map((e) => [e.t, "nghe", e]), ...judged.map((e) => [e.t, "chấm", e])].sort((a, b) => a[0] - b[0])) console.log(line[0].toFixed(2), line[1], JSON.stringify(line[2]));
}
