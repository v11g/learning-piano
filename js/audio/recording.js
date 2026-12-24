/**
 * Đóng một lượt tập thành tệp WAV mono 16 bit nghe được ở mọi máy, kèm một đoạn "tpno" chứa JSON:
 * bài gì, app đã nghe thấy gì và chấm ra sao. Đọc lại bằng tests/listening/read-recording.mjs.
 */
export function wavFile({ samples, sampleRate }, details) {
  const json = new TextEncoder().encode(JSON.stringify(details));
  const extra = json.length + (json.length & 1);
  const data = samples.length * 2;
  const bytes = new Uint8Array(44 + data + 8 + extra);
  const view = new DataView(bytes.buffer);
  const text = (at, value) => [...value].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF");
  view.setUint32(4, bytes.length - 8, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, data, true);
  for (let i = 0; i < samples.length; i++) view.setInt16(44 + i * 2, samples[i], true);
  text(44 + data, "tpno");
  view.setUint32(48 + data, json.length, true);
  bytes.set(json, 52 + data);
  return bytes;
}

/** Những gì nghe được, rút gọn: mỗi lần gõ chỉ giữ các nốt có chút khả năng. */
export function compactLog(log, start, lowest = 28) {
  const round = (v) => Math.round(v * 1000) / 1000;
  return log.map(({ time, probs, rises, glitch }) => ({
    t: round(time - start),
    ...(glitch ? { glitch } : {}),
    notes: [...probs].flatMap((p, i) => (p >= 0.05 ? [[i + lowest, round(p), Math.round(rises?.[i] ?? 0)]] : [])),
  }));
}
