/**
 * Một cửa cho mọi cách chơi: micro, đàn điện qua MIDI, chuột và bàn phím máy tính.
 * Màn hình tập chỉ lắng nghe sự kiện "heard" và không cần biết tiếng đến từ đâu.
 */
import { audio, fromEventTime, now } from "../audio/engine.js";
import { MicrophoneError, openMicrophone } from "../audio/microphone.js";
import { fromAudio, fromKeys } from "../practice/match.js";
import { settings } from "../store.js";

// Cổng ảo của hệ điều hành, không phải đàn. Coi nhầm là đàn thì micro bị bỏ qua.
const VIRTUAL_PORT = /midi through|\biac\b|network session|loopmidi|microsoft gs/i;

class InputHub extends EventTarget {
  mic = null;
  log = null; // những gì nghe được, chỉ có trong lúc đang ghi lại
  midi = null;
  midiNames = [];
  quiet = false; // micro còn mở nhưng hệ thống đang chặn tiếng, ví dụ có cuộc gọi
  level = 0;
  #muted = []; // các khoảng thời gian app tự phát tiếng đàn
  #opening = null;

  get ready() {
    return this.source !== null;
  }
  /** Tiếng đàn đang vào từ đâu. @returns {"midi"|"mic"|null} */
  get source() {
    return this.midiNames.length ? "midi" : this.mic && !this.quiet ? "mic" : null;
  }
  #emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }

  openMicrophone() {
    if (this.mic) return Promise.resolve();
    this.#opening ??= openMicrophone({
      onOnset: (event, lowest) => {
        this.log?.push({ time: event.time, probs: event.probs, rises: event.rises, glitch: event.glitch });
        if (this.midiNames.length) return; // đã cắm đàn điện thì tin MIDI hơn micro
        if (this.#muted.some(([from, to]) => event.time > from && event.time < to)) return;
        this.#emit("heard", { ...fromAudio(event, lowest), source: "mic", probs: event.probs, lowest });
      },
      onLevel: (level) => {
        this.level = level;
        this.#emit("level", level);
      },
      onQuiet: (quiet) => {
        if (this.quiet === quiet) return;
        this.quiet = quiet;
        this.#emit("change");
      },
      onEnded: () => {
        this.mic = null;
        this.quiet = false;
        this.#emit("change");
      },
    })
      .then((mic) => {
        this.mic = mic;
        this.#emit("change");
      })
      .finally(() => (this.#opening = null));
    return this.#opening;
  }
  closeMicrophone() {
    this.mic?.close();
    this.mic = null;
    this.quiet = false;
    this.level = 0;
    this.#emit("change");
  }

  /** Ghi lại tiếng micro trong máy, chỉ khi người dùng bật. Trả về false nếu micro chưa mở. */
  startRecording() {
    if (!this.mic) return false;
    this.log = [];
    this.mic.record();
    return true;
  }
  /** @returns {Promise<{sampleRate:number, start:number, samples:Int16Array, settings:object, log:object[]}|null>} */
  async stopRecording() {
    const { log } = this;
    this.log = null;
    if (!log || !this.mic) return null;
    const audio = await this.mic.stopRecording();
    return audio && { ...audio, log };
  }

  get midiSupported() {
    return "requestMIDIAccess" in navigator;
  }
  async openMidi() {
    if (!this.midiSupported) throw new MicrophoneError("unsupported");
    audio();
    this.midi ??= await navigator.requestMIDIAccess({ sysex: false });
    const attach = () => {
      const inputs = [...this.midi.inputs.values()].filter((i) => i.state === "connected" && !VIRTUAL_PORT.test(i.name ?? ""));
      for (const input of inputs) input.onmidimessage = (event) => this.#midiMessage(event);
      this.midiNames = inputs.map((i) => i.name || "Đàn MIDI");
      this.#emit("change");
    };
    this.midi.onstatechange = attach;
    attach();
    settings.midi = true; // lần sau tự nối lại, xem reconnectMidi
    return this.midiNames;
  }
  /** Đã nối đàn điện ở lần trước và quyền vẫn còn thì nối lại ngay, không hỏi. */
  async reconnectMidi() {
    if (!settings.midi || !this.midiSupported || this.midi) return;
    try {
      if ((await navigator.permissions.query({ name: "midi" })).state === "granted") await this.openMidi();
    } catch {
      /* trình duyệt không cho hỏi trước quyền này: để người dùng tự bấm */
    }
  }
  #midiMessage({ data, timeStamp }) {
    const [status, midi, velocity] = data;
    const on = (status & 0xf0) === 0x90 && velocity > 0;
    const off = (status & 0xf0) === 0x80 || ((status & 0xf0) === 0x90 && velocity === 0);
    if (on) {
      this.#emit("heard", { ...fromKeys(fromEventTime(timeStamp), [midi]), source: "midi" });
      this.#emit("keydown", midi);
    } else if (off) this.#emit("keyup", midi);
  }

  /** Phím bấm bằng chuột, chạm hoặc bàn phím máy tính. */
  press(midi) {
    audio();
    this.#emit("heard", { ...fromKeys(now(), [midi]), source: "screen" });
    this.#emit("screenkey", midi);
  }

  /** Bỏ qua micro trong lúc app tự phát tiếng đàn, cộng thêm phần ngân. */
  mute(from, to) {
    this.#muted = this.#muted.filter(([, end]) => end > now() - 5);
    this.#muted.push([from - 0.05, to + 0.35]);
  }
  unmute() {
    const t = now();
    this.#muted = this.#muted.map(([from, to]) => [from, Math.min(to, t + 0.35)]);
  }
}

export const hub = new InputHub();
