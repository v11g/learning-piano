/** Chạy NoteListener ngoài luồng chính để hình 3D không làm nghẽn việc nghe. */
import { NoteListener } from "./note-listener.js";
import { NoteModel } from "./note-model.js";

let model;
let sampleRate;
let listener;
let base = 0; // số thứ tự mẫu ứng với thời điểm 0 của listener
let expected = null;
let quiet = 0;

self.onmessage = async ({ data }) => {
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
  for (const event of listener.push(samples)) {
    self.postMessage({ type: "onset", time: base / sampleRate + event.time, probs: event.probs, level: event.level });
  }
  if (++quiet % 6 === 0) self.postMessage({ type: "level", level: listener.level });
}
