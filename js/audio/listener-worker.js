/** Chạy NoteListener ngoài luồng chính để hình 3D không làm nghẽn việc nghe. */
import { NoteListener } from "./note-listener.js";
import { NoteModel } from "./note-model.js";

let model;
let sampleRate;
let listener;
let base = 0; // số thứ tự mẫu ứng với thời điểm 0 của listener
let expected = null;
let quiet = 0;

let recording = null; // { start, chunks, length } khi người dùng bật ghi lại
const LONGEST = 240; // giây

self.onmessage = async ({ data }) => {
  if ("record" in data) {
    if (data.record) recording = { start: null, chunks: [], length: 0 };
    else finishRecording();
    return;
  }
  sampleRate = data.sampleRate;
  model = new NoteModel(await (await fetch(data.modelUrl)).json());
  data.port.onmessage = ({ data: chunk }) => receive(chunk);
  self.postMessage({ type: "ready", lowest: model.lowest });
};

function receive({ frame, samples }) {
  if (!listener || frame !== expected) {
    // Lần đầu, hoặc luồng âm thanh bị hụt: bắt đầu lại để thời gian luôn đúng.
    listener = new NoteListener({ sampleRate, model });
    base = frame;
  }
  expected = frame + samples.length;
  if (recording && recording.length < LONGEST * sampleRate) {
    recording.start ??= frame / sampleRate;
    recording.chunks.push(Int16Array.from(samples, (v) => Math.max(-1, Math.min(1, v)) * 32767));
    recording.length += samples.length;
  }
  for (const event of listener.push(samples)) {
    self.postMessage({ type: "onset", time: base / sampleRate + event.time, probs: event.probs, rises: event.rises, glitch: event.glitch, level: event.level });
  }
  if (++quiet % 6 === 0) self.postMessage({ type: "level", level: listener.level });
}

function finishRecording() {
  if (!recording?.length) {
    recording = null;
    self.postMessage({ type: "recording", samples: null });
    return;
  }
  const samples = new Int16Array(recording.length);
  let at = 0;
  for (const chunk of recording.chunks) {
    samples.set(chunk, at);
    at += chunk.length;
  }
  self.postMessage({ type: "recording", samples, start: recording.start }, [samples.buffer]);
  recording = null;
}
