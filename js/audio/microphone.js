import { audio } from "./engine.js";

/** Lý do micro chưa dùng được, để giao diện nói đúng việc cần làm. */
export class MicrophoneError extends Error {
  /** @param {"insecure"|"unsupported"|"denied"|"missing"|"busy"|"failed"} reason */
  constructor(reason, cause) {
    super(reason, { cause });
    this.reason = reason;
  }
}

export function microphoneProblem() {
  if (!window.isSecureContext) return "insecure";
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode || !window.Worker) return "unsupported";
  return null;
}

/**
 * Âm thanh đi: micro → worklet → worker. Không có gì được gửi đi. Chỉ khi người dùng bật ghi lại
 * thì worker mới giữ âm thanh trong bộ nhớ để lưu thành tệp.
 */
export async function openMicrophone({ onOnset, onLevel, onQuiet, onEnded }) {
  const problem = microphoneProblem();
  if (problem) throw new MicrophoneError(problem);
  const ctx = audio();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      // Ba bộ lọc này làm cho giọng nói, chúng cắt mất tiếng đàn đang ngân.
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 },
    });
  } catch (error) {
    const reason = { NotAllowedError: "denied", SecurityError: "denied", NotFoundError: "missing", NotReadableError: "busy" }[error.name] ?? "failed";
    throw new MicrophoneError(reason, error);
  }
  const release = () => stream.getTracks().forEach((track) => track.stop());
  try {
    await ctx.audioWorklet.addModule(new URL("./capture-worklet.js", import.meta.url));
    const worker = new Worker(new URL("./listener-worker.js", import.meta.url), { type: "module" });
    const { port1, port2 } = new MessageChannel();
    const lowest = await new Promise((resolve, reject) => {
      worker.onerror = (event) => reject(new Error(event.message || "worker"));
      worker.onmessage = ({ data }) => data.type === "ready" && resolve(data.lowest);
      worker.postMessage({ port: port1, sampleRate: ctx.sampleRate, modelUrl: new URL("../../assets/note-model.json", import.meta.url).href }, [port1]);
    });
    let saved = null; // đang chờ worker trả bản ghi
    worker.onmessage = ({ data }) => {
      if (data.type === "onset") onOnset(data, lowest);
      else if (data.type === "level") onLevel(data.level);
      else if (data.type === "recording") {
        saved?.(data);
        saved = null;
      }
    };
    const source = ctx.createMediaStreamSource(stream);
    const capture = new AudioWorkletNode(ctx, "capture", { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: "explicit" });
    capture.port.postMessage({ port: port2 }, [port2]);
    // Safari chỉ chạy worklet khi nó nối tới đầu ra; node này luôn phát im lặng.
    source.connect(capture).connect(ctx.destination);
    const [track] = stream.getAudioTracks();
    // Cuộc gọi đến, công tắc micro, hay iPhone tạm ngắt âm thanh: track còn đó nhưng không có tiếng
    const checkQuiet = () => onQuiet(track.muted || ctx.state !== "running");
    track.onmute = track.onunmute = checkQuiet;
    ctx.addEventListener("statechange", checkQuiet);
    const close = () => {
      track.onmute = track.onunmute = null;
      ctx.removeEventListener("statechange", checkQuiet);
      capture.port.postMessage({ stop: true });
      source.disconnect();
      capture.disconnect();
      worker.terminate();
      release();
    };
    track.onended = () => {
      close();
      onEnded();
    };
    return {
      close,
      record: () => worker.postMessage({ record: true }),
      stopRecording: () => new Promise((resolve) => {
        const { echoCancellation, noiseSuppression, autoGainControl, sampleRate, latency } = track.getSettings?.() ?? {};
        saved = ({ samples, start }) => resolve(samples && { samples, start, sampleRate: ctx.sampleRate, settings: { echoCancellation, noiseSuppression, autoGainControl, sampleRate, latency } });
        worker.postMessage({ record: false });
      }),
    };
  } catch (error) {
    release();
    throw new MicrophoneError("failed", error);
  }
}
